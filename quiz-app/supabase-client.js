// Supabase 客户端封装（作业系统）
// - 通过 CDN 加载 supabase-js（无需打包器）
// - createClient 后暴露作业/学生/作答的常用操作
window.HomeworkDB = (() => {
  const cfg = window.SUPABASE_CONFIG || {};
  let client = null;

  function ready() {
    if (client) return client;
    if (!cfg.url || cfg.url.indexOf("你的项目") !== -1 || !cfg.anonKey || cfg.anonKey.indexOf("你的 anon") !== -1) {
      return null; // 未配置
    }
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
    return client;
  }

  // 网络抖动（Safari 对失败的 fetch 报 "Load failed"）时自动重试，最多 3 次，
  // 指数退避。只重试真正的网络错误；认证/业务错误立即抛出、不重试。
  async function withRetry(fn, attempts = 3, baseDelay = 400) {
    let lastErr;
    for (let i = 0; i < attempts; i++) {
      try {
        return await fn();
      } catch (e) {
        lastErr = e;
        const msg = String((e && e.message) || e || "");
        const isNetwork = /load failed|failed to fetch|networkerror|network request failed|fetch failed|network/i.test(msg);
        if (!isNetwork || i === attempts - 1) throw e;
        await new Promise((r) => setTimeout(r, baseDelay * Math.pow(2, i)));
      }
    }
    throw lastErr;
  }

  function assignmentUrl() {
    const url = (cfg.assignmentEdgeUrl || "").replace(/\/+$/, "");
    if (!url) throw new Error("Homework service is not configured");
    return url;
  }

  async function callAssignment(payload) {
    return withRetry(async () => {
      const resp = await fetch(assignmentUrl(), {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: JSON.stringify(["result", "submit"].includes(payload.action) ? window.ChemBankSession.withStudent(payload) : payload),
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.status === 401 || resp.status === 403) {
        throw new Error(data.error || "Wrong teacher token or no access");
      }
      if (!resp.ok) throw new Error(data.error || ("Homework service error (HTTP " + resp.status + ")"));
      return data;
    });
  }

  async function createAssignment(input, teacherToken) {
    const data = await callAssignment({
      action: "create",
      teacher_token: teacherToken,
      title: input.title,
      instructions: input.instructions || "",
      due_at: input.dueAt || null,
      show_answers_after_submit: input.showAnswers !== false,
      show_explanations_after_submit: input.showExplanations !== false,
      questions: input.questions || [],
      programme: input.programme === "ig" ? "ig" : "as",
    });
    return data.assignment;
  }

  async function takeAssignment(id) {
    const data = await callAssignment({ action: "take", assignment_id: id });
    return data.assignment;
  }

  async function submitAssignment(input) {
    return callAssignment({
      action: "submit",
      assignment_id: input.assignmentId,
      name: input.name,
      student_no: input.studentNo,
      class_name: input.className || "",
      teacher_token: input.teacherToken || "",
      answers: input.answers || [],
    });
  }

  async function getSubmissionResult(input) {
    return callAssignment({
      action: "result",
      assignment_id: input.assignmentId,
      name: input.name,
      student_no: input.studentNo,
      class_name: input.className || "",
      teacher_token: input.teacherToken || "",
    });
  }

  // 老师清除「某个学生在某份作业」的作答记录（让他重做）。
  // dryRun=true 只预演（返回会删多少行），不传或 false 才真删。
  async function clearStudentAttempt(assignmentId, studentId, teacherToken, dryRun) {
    return callAssignment({
      action: "clearAttempt",
      assignment_id: assignmentId,
      student_id: studentId,
      dry_run: dryRun === true,
      teacher_token: teacherToken || "",
    });
  }

  // 老师用 Tester 试跑后，清除自己在**这一份作业**下的记录，以便再走一遍学生流程。
  // 只影响 Tester 预览账号，不动任何真实学生数据（后端还会再校验一次口令）。
  async function resetTesterAttempt(assignmentId, teacherToken) {
    return callAssignment({
      action: "resetTester",
      assignment_id: assignmentId,
      teacher_token: teacherToken || "",
    });
  }

  async function listAssignments() {
    const c = ready(); if (!c) throw new Error("Cloud service is not configured");
    // 列表页只拉元数据：不取 question_snapshot（每份作业的完整题面，体积大，
    // 作业越攒越多会让统计页/布置页首屏越来越慢）。快照改由
    // getAssignmentSnapshot() 在真正打开某一份作业时按需获取。
    return withRetry(async () => {
      let { data, error } = await c.from("assignments")
        .select("id, title, question_ids, created_at, due_at, instructions, status, programme")
        .order("created_at", { ascending: false });
      if (error) {
        const retry = await c.from("assignments")
          .select("id, title, question_ids, created_at, due_at")
          .order("created_at", { ascending: false });
        if (retry.error) throw retry.error;
        return retry.data || [];
      }
      return data || [];
    });
  }

  // 按需拉取单份作业的题面快照（列表页不再携带，避免整体变慢）。
  async function getAssignmentSnapshot(id) {
    const c = ready(); if (!c) throw new Error("Cloud service is not configured");
    const { data, error } = await c.from("assignments")
      .select("question_snapshot")
      .eq("id", id)
      .maybeSingle();
    if (error) return [];
    return (data && Array.isArray(data.question_snapshot)) ? data.question_snapshot : [];
  }

  async function getAssignment(id) {
    return takeAssignment(id);
  }

  async function readTeacherStats(assignmentId, teacherToken) {
    const url = (cfg.statsEdgeUrl || "").replace(/\/+$/, "");
    if (!url) throw new Error("教师统计接口未配置（config.js 的 statsEdgeUrl）");
    if (!teacherToken) throw new Error("缺少教师口令");
    const resp = await fetch(url, {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: JSON.stringify({ assignment_id: assignmentId, teacher_token: teacherToken }),
    });
    if (resp.status === 401 || resp.status === 403) {
      throw new Error("教师口令错误或无权访问");
    }
    if (!resp.ok) {
      throw new Error("统计接口错误（HTTP " + resp.status + "）");
    }
    const data = await resp.json();
    return { rows: data.rows || [], submissions: data.submissions || [], keys: data.keys || [] };
  }

  return {
    ready, createAssignment, listAssignments, getAssignment, getAssignmentSnapshot,
    takeAssignment, submitAssignment, getSubmissionResult, readTeacherStats, resetTesterAttempt,
    clearStudentAttempt,
  };
})();

// ---- 自由刷题（practice.html）专用封装 ----
// 安全模型：practice_logs 表对 anon 只开 insert/update（不能 select），
// 读回自己历史必须走 practice-log Edge Function（用姓名+学号鉴权，service_role 只读本人行）。
window.PracticeDB = (() => {
  const cfg = window.SUPABASE_CONFIG || {};

  // 调 Edge Function（text/plain + body，避免 CORS 预检，与 stats-edge 一致）
  async function callEdge(payload) {
    const url = (cfg.practiceEdgeUrl || "").replace(/\/+$/, "");
    if (!url) throw new Error("Practice sync is not configured");
    const resp = await fetch(url, {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: JSON.stringify(["getHistory", "getHomeworkMistakes", "record"].includes(payload.action) ? window.ChemBankSession.withStudent(payload) : payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.status === 401 || resp.status === 403) throw new Error("Could not confirm this name and student number");
    if (!resp.ok) throw new Error(data.error || ("Practice service error (HTTP " + resp.status + ")"));
    return data;
  }

  // 幂等地找/建学生，返回 { id, name, student_no, class_name }
  async function resolveStudent(name, studentNo) {
    const d = await callEdge({ action: "resolveStudent", name, student_no: studentNo });
    return d.student;
  }

  async function readPages(action, limit) {
    const rows = [];
    let offset = 0;
    for (;;) {
      const page = await callEdge({ action, limit, offset });
      const batch = page.rows || [];
      rows.push(...batch);
      if (!(page.next_offset > offset)) {
        return { rows, complete: page.next_offset === null || batch.length < limit };
      }
      offset = page.next_offset;
    }
  }

  async function recordPractice(input, log) {
    return callEdge({
      action: "record",
      name: input.name,
      student_no: input.studentNo,
      class_name: input.className || "",
      log: log || {},
    });
  }

  return {
    resolveStudent,
    readHistory: (_name, _studentNo, limit = 500) => readPages("getHistory", limit),
    readHomeworkMistakes: () => readPages("getHomeworkMistakes", 500),
    recordPractice,
  };
})();

// ---- 学生讨论区（comments）封装 ----
// 评论/点赞/回复走 Edge Function comments。身份用姓名+学号（与 practice-log 一致）。
window.CommentDB = (() => {
  const cfg = window.SUPABASE_CONFIG || {};

  async function callEdge(payload) {
    const url = (cfg.commentsEdgeUrl || "").replace(/\/+$/, "");
    if (!url) throw new Error("Comments service is not configured");
    const resp = await fetch(url, {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: JSON.stringify(["list", "post", "like"].includes(payload.action) ? window.ChemBankSession.withStudent(payload) : payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.status === 401 || resp.status === 403) throw new Error(data.error || "no access");
    if (!resp.ok) throw new Error(data.error || ("Comments service error (HTTP " + resp.status + ")"));
    return data;
  }

  function ident(identity) {
    // 兼容不同页面身份对象的字段名：
    //   practice.html 用 { name, no }
    //   homework.html  用 { name, studentNo }
    if (!identity) return {};
    const no = identity.no || identity.studentNo || identity.student_no || "";
    return { name: identity.name || "", student_no: no };
  }

  async function list(questionId, identity) {
    const d = await callEdge(Object.assign({ action: "list", question_id: questionId }, ident(identity)));
    return d.comments || [];
  }

  async function post(questionId, identity, body, parentId) {
    const d = await callEdge(Object.assign(
      { action: "post", question_id: questionId, body, parent_id: parentId ?? null },
      ident(identity)
    ));
    return d.comment;
  }

  async function like(commentId, identity, want) {
    return callEdge(Object.assign({ action: "like", comment_id: commentId, like: want }, ident(identity)));
  }

  async function remove(commentId, teacherToken) {
    return callEdge({ action: "delete", comment_id: commentId, teacher_token: teacherToken });
  }

  // 教师审核：拉全部评论流（最新在前），无需逐题找 ID
  async function moderate(teacherToken, limit) {
    const d = await callEdge({ action: "moderate", teacher_token: teacherToken, limit: limit || 200 });
    return d.comments || [];
  }

  return { list, post, like, remove, moderate };
})();

// ---- 幸运转盘抽奖（stamp）封装 ----
// 安全模型：抽奖完全在服务端完成（概率 + 加密随机 + 唯一约束），
// 学生只「请求抽奖」→「收到结果」，看不到概率、改不了结果。
window.StampDB = (() => {
  const cfg = window.SUPABASE_CONFIG || {};

  async function callEdge(payload) {
    const url = (cfg.stampEdgeUrl || "").replace(/\/+$/, "");
    if (!url) throw new Error("Lucky draw is not configured");
    const resp = await fetch(url, {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: JSON.stringify(["status", "draw"].includes(payload.action) ? window.ChemBankSession.withStudent(payload) : payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.status === 401 || resp.status === 403) throw new Error(data.error || "no access");
    if (!resp.ok) throw new Error(data.error || ("Lucky draw error (HTTP " + resp.status + ")"));
    return data;
  }

  function ident(identity) {
    if (!identity) return {};
    const no = identity.studentNo || identity.student_no || identity.no || "";
    return { name: identity.name || "", student_no: no, class_name: identity.className || identity.class_name || "" };
  }

  // 学生：查自己某份作业的抽奖状态
  async function status(assignmentId, identity) {
    return callEdge(Object.assign({ action: "status", assignment_id: assignmentId }, ident(identity)));
  }

  // 学生：抽奖
  async function draw(assignmentId, identity) {
    return callEdge(Object.assign({ action: "draw", assignment_id: assignmentId }, ident(identity)));
  }

  // 教师：读全部抽奖记录
  async function teacherList(teacherToken, limit) {
    return callEdge({ action: "teacherList", teacher_token: teacherToken, limit: limit || 500 });
  }

  // 教师：对奖（标记已盖章 + 自动加章到印章账本）
  async function redeem(drawId, teacherToken) {
    return callEdge({ action: "redeem", draw_id: drawId, teacher_token: teacherToken });
  }

  // 教师：批量对奖（一次提交多条，后端逐条跳过已处理记录）
  async function redeemBatch(drawIds, teacherToken) {
    return callEdge({ action: "redeemBatch", draw_ids: drawIds, teacher_token: teacherToken });
  }

  // 教师：失效（违规/迟交，作废此条，不给章）
  async function voidDraw(drawId, teacherToken) {
    return callEdge({ action: "void", draw_id: drawId, teacher_token: teacherToken });
  }

  // 教师：批量失效（已对奖的记录会被跳过）
  async function voidBatch(drawIds, teacherToken) {
    return callEdge({ action: "voidBatch", draw_ids: drawIds, teacher_token: teacherToken });
  }

  // 教师：读配置
  async function configGet(teacherToken) {
    return callEdge({ action: "configGet", teacher_token: teacherToken });
  }

  // 教师：改配置
  async function configSet(teacherToken, cfg) {
    return callEdge(Object.assign({ action: "configSet", teacher_token: teacherToken }, cfg));
  }

  return { status, draw, teacherList, redeem, redeemBatch, voidDraw, voidBatch, configGet, configSet };
})();

// ---- 上课表现印章账本（stamp-ledger）封装 ----
// 老师手动加章 / 学生查自己的章。与幸运转盘 stamp 完全独立。
window.StampLedgerDB = (() => {
  const cfg = window.SUPABASE_CONFIG || {};

  async function callEdge(payload) {
    const url = (cfg.stampLedgerEdgeUrl || "").replace(/\/+$/, "");
    if (!url) throw new Error("Stamp ledger is not configured");
    const resp = await fetch(url, {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: JSON.stringify(["studentStatus"].includes(payload.action) ? window.ChemBankSession.withStudent(payload) : payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.status === 401 || resp.status === 403) throw new Error(data.error || "no access");
    if (!resp.ok) throw new Error(data.error || ("Stamp ledger error (HTTP " + resp.status + ")"));
    return data;
  }

  // 教师：给一个/多个学生加章（entries: [{name, student_no, class_name, delta?, reason?, note?}]）
  async function addEntries(entries, teacherToken) {
    return callEdge({ action: "teacherAdd", entries: entries, teacher_token: teacherToken });
  }

  // 教师：读全部学生累计章数
  async function summary(teacherToken) {
    return callEdge({ action: "teacherSummary", teacher_token: teacherToken });
  }

  // 教师：最近盖章流水（撤销用，支持分页）
  async function history(teacherToken, limit, offset) {
    return callEdge({ action: "teacherHistory", teacher_token: teacherToken, limit: limit || 50, offset: offset || 0 });
  }

  // 教师：兑换（扣章并记录换成了什么；entries: [{name, student_no, class_name, stamps, item}]）
  async function redeem(entries, teacherToken) {
    return callEdge({ action: "teacherRedeem", entries: entries, teacher_token: teacherToken });
  }

  // 教师：撤销某笔盖章
  async function undo(ledgerId, teacherToken) {
    return callEdge({ action: "teacherUndo", ledger_id: ledgerId, teacher_token: teacherToken });
  }

  // 学生：查自己的章数与历史
  async function studentStatus(identity) {
    if (!identity) return { total: 0, history: [] };
    const no = identity.student_no || identity.studentNo || identity.no || "";
    const cn = identity.class_name || identity.className || "";
    return callEdge({ action: "studentStatus", name: identity.name || "", student_no: no, class_name: cn });
  }

  return { addEntries, redeem, summary, history, undo, studentStatus };
})();

// Sessions shared by ChemBank pages in the current tab.
window.ChemBankSession = {
  async studentRequest(payload) {
    const cfg = window.SUPABASE_CONFIG || {};
    const url = cfg.studentLoginEdgeUrl || cfg.practiceEdgeUrl?.replace(/practice-log\/?$/, "student-login");
    if (!url) throw new Error("Student sign-in is unavailable.");
    const response = await fetch(url, {
      method: "POST", headers: { "content-type": "text/plain" },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Could not complete the account request.");
    return data;
  },
  async teacherRoster(token) {
    return this.studentRequest({ action: "teacherRoster", teacher_token: token });
  },
  async login(name, number, course) {
    const data = await this.studentRequest({ action: "login", name, student_number: number, course });
    if (!data.token || !data.account) throw new Error(data.error || "Could not sign in.");
    const profile = { name: data.name, no: data.account, cloudId: data.account, track: data.course,
      token: data.token, expiresAt: data.expires_at };
    this.saveStudent(profile);
    return profile;
  },
  withStudent(payload) {
    const token = this.student()?.token;
    return token ? { ...payload, student_session: token } : payload;
  },

  student() {
    try {
      const value = JSON.parse(sessionStorage.getItem("pr-tab-session") || "null");
      return value?.name && value.no && value.token && Date.parse(value.expiresAt) > Date.now() ? value : null;
    } catch (_) { return null; }
  },
  saveStudent(value) {
    try {
      if (value) sessionStorage.setItem("pr-tab-session", JSON.stringify(value));
      else {
        const previous = this.student();
        sessionStorage.removeItem("pr-tab-session");
        if (previous) this.studentRequest({ action: "logout", token: previous.token }).catch(() => {});
      }
    } catch (_) {}
  },
  teacher() {
    try { return sessionStorage.getItem("stats-token") || ""; }
    catch (_) { return ""; }
  },
  saveTeacher(token) {
    try {
      if (token) sessionStorage.setItem("stats-token", token);
      else sessionStorage.removeItem("stats-token");
    } catch (_) {}
  },
};
