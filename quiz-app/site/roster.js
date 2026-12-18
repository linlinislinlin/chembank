window.AS_ROSTER = [];

// IGCSE Chemistry 0620 · Qingyun 青云班（不含 Caleb Liu）
window.IG_ROSTER = [];

/* IGCSE 0620 syllabus units — used to file homework under 2 → 2.4 etc.
   Source: syllabus/cie-0620-igcse-chemistry.yaml (topics + subtopics). */
const IG_UNITS = {
  "1": "States of matter",
  "2": "Atoms, elements and compounds",
  "3": "Stoichiometry",
  "4": "Electrochemistry",
  "5": "Chemical energetics",
  "6": "Chemical reactions",
  "7": "Acids, bases and salts",
  "8": "The Periodic Table",
  "9": "Metals",
  "10": "Chemistry of the environment",
  "11": "Organic chemistry",
  "12": "Experimental techniques and chemical analysis"
};

window.ChemBankPortal = {
  async loadTeacherRoster(token) {
    const groups = await window.ChemBankSession.teacherRoster(token);
    const tester = { name: "Tester", student_no: "TESTER", class: "T" };
    window.AS_ROSTER = [{ ...tester, class_name: "AS-Test" }, ...groups.as];
    window.IG_ROSTER = [{ ...tester, class_name: "IGCSE-Test" }, ...groups.ig];
  },
  trackOf: function (a) {
    const t = String((a && a.title) || "");
    if (/^\s*(\[?igcse\]?|ig\b|0620)/i.test(t)) return "ig";
    const p = String((a && a.programme) || "").toLowerCase();
    if (p === "ig" || p === "igcse") return "ig";
    return "as";
  },
  roster: function (track) {
    return track === "ig" ? (window.IG_ROSTER || []) : (window.AS_ROSTER || []);
  },
  studentLabel: function (s) {
    const name = (s && s.name) || "Student";
    const klass = (s && s.class_name) || "";
    return klass ? name + " (" + klass + ")" : name;
  },
  classOptions: function (track) {
    if (track === "ig") {
      return [
        { value: "", label: "All IGCSE students" },
        { value: "Q", label: "Qingyun" },
        { value: "T", label: "Tester" },
      ];
    }
    return [
      { value: "", label: "All AS students" },
      { value: "C", label: "Class C" },
      { value: "F", label: "Class F" },
      { value: "T", label: "Tester" },
    ];
  },
  homeHref: function (track) {
    return track === "ig" ? "ig.html" : "as.html";
  },
  topicSlug: function (title, track) {
    const g = this.homeworkGroup(title, track);
    const map = {
      "3 Chemical bonding": "bonding",
      "2 Stoichiometry": "stoich",
      "Atomic Structure": "atomic",
      "Energetics": "energetics",
      "5 Chemical energetics": "energetics",
      "4 States of matter": "states",
      "States of matter": "states",
      "Atomic structure": "atomic",
      "Periodic table": "periodic",
      "6 Redox": "redox",
      "7 Equilibria": "equilibria",
      "8 Reaction kinetics": "kinetics",
      "9 The Periodic Table: chemical periodicity": "periodicity",
      "10 Group 2": "group2",
      "11 Group 17 Halogens": "group17",
      "Homework": "hw",
      "Other": "other",
    };
    return map[g] || "other";
  },
  /* --- IGCSE syllabus helpers -------------------------------------------- */
  /* Pull syllabus codes out of a homework title, e.g.
       "IGCSE 2.4 Ions and ionic bonds"     -> ["2.4"]
       "IGCSE 2.1–2.3 Atomic structure..."  -> ["2.1","2.2","2.3"] */
  igCodes: function (title) {
    const t = String(title || "");
    const out = [];
    const add = function (c) { if (out.indexOf(c) < 0) out.push(c); };
    const covered = [];
    let m;
    const rangeRe = /(\d{1,2})\.(\d{1,2})\s*[–—~-]\s*(\d{1,2})\.(\d{1,2})/g;
    while ((m = rangeRe.exec(t))) {
      covered.push([m.index, rangeRe.lastIndex]);
      const u1 = Number(m[1]), s1 = Number(m[2]), u2 = Number(m[3]), s2 = Number(m[4]);
      if (u1 === u2 && s1 <= s2) {
        for (let i = s1; i <= s2; i++) add(u1 + "." + i);
      } else {
        add(u1 + "." + s1);
        add(u2 + "." + s2);
      }
    }
    const oneRe = /(\d{1,2})\.(\d{1,2})/g;
    while ((m = oneRe.exec(t))) {
      const inside = covered.some(function (c) { return m.index >= c[0] && m.index < c[1]; });
      if (!inside) add(m[1] + "." + m[2]);
    }
    return out;
  },
  compressCodes: function (codes) {
    const sorted = (codes || []).slice().sort(function (a, b) {
      return a.localeCompare(b, "en", { numeric: true });
    });
    const out = [];
    let i = 0;
    while (i < sorted.length) {
      const u = Number(sorted[i].split(".")[0]);
      const base = Number(sorted[i].split(".")[1]);
      let j = i;
      while (j + 1 < sorted.length) {
        const p = sorted[j + 1].split(".");
        if (Number(p[0]) === u && Number(p[1]) === base + (j + 1 - i)) j++;
        else break;
      }
      out.push(j > i ? sorted[i] + "–" + sorted[j] : sorted[i]);
      i = j + 1;
    }
    return out.join(", ");
  },
  igUnitOf: function (title) {
    const codes = this.igCodes(title);
    for (let i = 0; i < codes.length; i++) {
      const u = codes[i].split(".")[0];
      if (IG_UNITS[u]) return u;
    }
    return "";
  },
  igGroupLabel: function (title) {
    const u = this.igUnitOf(title);
    return u ? (u + " " + IG_UNITS[u]) : "Other";
  },
  groupRank: function (name) {
    const m = String(name || "").match(/^(\d{1,2})\b/);
    return m ? Number(m[1]) : 999;
  },
  shortCode: function (a) {
    const title = String((a && a.title) || "");
    const track = this.trackOf(a);
    if (track === "ig") {
      const codes = this.igCodes(title);
      return codes.length
        ? ("IG " + this.compressCodes(codes))
        : ("IG " + String((a && a.id) || "x"));
    }
    const christmas = title.match(/^Christmas Homework (\d+)\b/i);
    if (christmas) return "AS-Christmas-" + christmas[1];
    const slug = this.topicSlug(title, track);
    /* Units split across several homeworks (Stoichiometry, Equilibria, Reaction
       kinetics) are labelled by their own numbering: "...homework 3..." -> AS-<slug>-3,
       and the Stoichiometry holiday pack -> AS-stoich-holiday. */
    if (slug === "stoich" || slug === "equilibria" || slug === "kinetics" || slug === "periodicity" || slug === "group2" || slug === "group17") {
      const hw = title.match(/homework\s*(\d+)/i);
      if (hw) return "AS-" + slug + "-" + hw[1];
      if (slug === "stoich" && /holiday|国庆|假期/i.test(title)) return "AS-stoich-holiday";
    }
    const m = title.match(/(\d+\.\d+)/);
    const num = m ? m[1] : String((a && a.id) || "x");
    return "AS-" + slug + "-" + num;
  },
  homeworkGroup: function (title, track) {
    const t = title || "";
    if (track === "ig") return this.igGroupLabel(t);
    if (/^Christmas Homework \d+\b/i.test(t)) return "Christmas";
    /* Stoichiometry has its own folder — it must NOT be filed under bonding. */
    if (/stoichiometr/i.test(t)) return "2 Stoichiometry";
    if (/^3\.\d/.test(t) || /electronegativity|ionic bonding|metallic bonding|sigma\s*\/\s*pi|shapes of molecules|intermolecular/i.test(t)) {
      return "3 Chemical bonding";
    }
    if (/^2\.\d/.test(t) || /mole\b|avogadro|empirical formula/i.test(t)) return "2 Stoichiometry";
    /* Topic 4 (states of matter / ideal gases) has its own folder. */
    if (/^4\.\d/.test(t) || /states of matter|gaseous state|ideal gas|vapour pressure|kinetic theory/i.test(t)) {
      return "4 States of matter";
    }
    if (/^1\.\d/.test(t) || /atomic structure/i.test(t)) return "Atomic Structure";
    if (/^5\.\d/.test(t) || /enthalpy|energetics/i.test(t)) return "5 Chemical energetics";
    if (/^6\.\d/.test(t) || /redox|oxidation number|electron transfer/i.test(t)) return "6 Redox";
    if (/^7\.\d/.test(t) || /equilibri|le chatelier|\bK[cp]\b|br[øoö]nsted/i.test(t)) return "7 Equilibria";
    if (/^8\.\d/.test(t) || /reaction kinetic|rate of reaction|catalyst|boltzmann|activation energy/i.test(t)) return "8 Reaction kinetics";
    if (/^9[\s.]/.test(t) || /periodic/i.test(t)) return "9 The Periodic Table: chemical periodicity";
    if (/^10[\s.]/.test(t) || /group\s*2\b/i.test(t)) return "10 Group 2";
    if (/^11[\s.]/.test(t) || /group\s*17\b|halogen|halide/i.test(t)) return "11 Group 17 Halogens";
    if (/^12[\s.]|nitrogen\s*(?:and|&)\s*sul(?:f|ph)ur/i.test(t)) return "12 Nitrogen and Sulfur";
    return "Other";
  },
  mountStudentCourse: function (track) {
    const byId = id => document.getElementById(id);
    const session = window.ChemBankSession;
    const form = byId("courseLogin");
    const workspace = byId("courseWorkspace");
    const username = byId("courseUsername");
    const studentNumber = byId("courseStudentNumber");
    const remember = byId("courseRemember");
    const status = byId("courseLoginStatus");
    const button = byId("courseSignIn");
    const rememberKey = `pr-remember-username:${track}`;
    const chemigoHome = byId("chemigoHome");
    const chemigoEntry = byId("chemigoHomeEntry");
    const chemigoHint = byId("chemigoHomeHint");
    let chemigoPending = false;
    const chemigoRequested = new URLSearchParams(location.search).get("chemigo") === "1";
    if (chemigoRequested) {
      chemigoPending = true;
      if (chemigoHint) chemigoHint.hidden = false;
      status.textContent = "Sign in to play Chemingo.";
    }

    try {
      username.value = localStorage.getItem(rememberKey) || localStorage.getItem("pr-remember-username") || "";
      remember.checked = Boolean(username.value);
    } catch (_) {}

    const showWorkspace = (student, teacherPreview = false) => {
      form.hidden = true;
      workspace.hidden = false;
      if (chemigoHome) chemigoHome.hidden = true;
      byId("courseStudent").textContent = student.name;
      let homeworkLoaded = false;
      const tiles = byId("courseTiles");
      const homework = byId("courseHomework");
      if (teacherPreview) {
        byId("coursePreviewNote").hidden = false;
        byId("courseSignOut").textContent = "Exit preview";
        for (const link of tiles.querySelectorAll("a")) {
          if (link.getAttribute("href") !== "#homework" && link.getAttribute("href") !== "micro-lessons.html") link.hidden = true;
        }
      }
      const showSection = (focus = false) => {
        const isHomework = location.hash === "#homework";
        tiles.hidden = isHomework;
        homework.hidden = !isHomework;
        if (isHomework && !homeworkLoaded) {
          homeworkLoaded = true;
          this.renderHomeworkList({ track, student: teacherPreview ? null : student, teacherPreview, box: byId("hwList"), err: byId("assignErr") });
        }
        if (focus) {
          if (isHomework) byId("courseHomeworkTitle").focus();
          else tiles.querySelector("a").focus();
        }
      };
      showSection();
      window.addEventListener("hashchange", () => showSection(true));
      if (teacherPreview) return;
      window.StampLedgerDB.studentStatus({
        name: student.name, student_no: student.student_no, class_name: student.class_name,
      }).then(stamps => {
        const count = Number(stamps.total) || 0;
        byId("courseStamps").textContent = `${count} ${count === 1 ? "stamp" : "stamps"}`;
        byId("courseStamps").hidden = false;
      }).catch(() => {});
    };

    if (chemigoEntry) {
      chemigoEntry.addEventListener("click", event => {
        if (session.student()?.track === track) return;
        event.preventDefault();
        chemigoPending = true;
        if (chemigoHint) chemigoHint.hidden = false;
        status.textContent = "Sign in to play Chemingo.";
        username.focus();
      });
    }

    const previewRequested = new URLSearchParams(location.search).get("preview") === "tester";
    let previewActive = false;

    const enterPreview = async token => {
      button.disabled = true;
      status.textContent = "Opening teacher preview…";
      try {
        await window.StampDB.configGet(token);
        session.saveTeacher(token);
        const next = new URL(location.href);
        next.searchParams.set("preview", "tester");
        history.replaceState(null, "", next);
        studentNumber.value = "";
        previewActive = true;
        showWorkspace({ name: "Tester" }, true);
      } catch (e) {
        status.textContent = "Could not open teacher preview. Re-enter your teacher passcode.";
      } finally {
        button.disabled = false;
      }
    };

    const current = session.student();
    if (chemigoRequested && current?.track === track) {
      location.href = "chemical-formula-map.html";
      return;
    }
    const previewLink = form.querySelector(".course-teacher-preview a");
    previewLink.onclick = event => {
      event.preventDefault();
      if (button.disabled) return;
      const cached = session.teacher();
      if (cached) enterPreview(cached);
      else {
        username.value = "Tester";
        status.textContent = "Enter your existing teacher passcode in the Student number field.";
        studentNumber.focus();
      }
    };
    if (previewRequested) {
      username.value = "Tester";
      const cached = session.teacher();
      if (cached) enterPreview(cached);
      else status.textContent = "Enter your existing teacher passcode in the Student number field.";
    } else if (current?.track === track) {
      showWorkspace({ name: current.name, student_no: current.no });
    }

    form.onsubmit = async event => {
      event.preventDefault();
      if (button.disabled) return;
      const enteredName = username.value.trim();
      const number = studentNumber.value.trim();
      if (enteredName.toLowerCase() === "tester") {
        await enterPreview(number);
        return;
      }
      button.disabled = true;
      status.textContent = "Signing in…";
      try {
        const account = await session.login(enteredName, number, track);
        try {
          if (remember.checked) localStorage.setItem(rememberKey, enteredName);
          else localStorage.removeItem(rememberKey);
        } catch (_) {}
        studentNumber.value = "";
        status.textContent = "";
        if (chemigoPending) {
          chemigoPending = false;
          location.href = "chemical-formula-map.html";
          return;
        }
        showWorkspace({ name: account.name, student_no: account.no });
      } catch (e) {
        status.textContent = "Could not sign in. " + e.message;
      } finally {
        button.disabled = false;
      }
    };

    byId("courseSignOut").onclick = () => {
      if (previewActive) {
        location.replace(location.pathname);
        return;
      }
      session.saveStudent(null);
      try {
        localStorage.removeItem(rememberKey);
        localStorage.removeItem("pr-remember-username");
      } catch (_) {}
      location.reload();
    };

    window.addEventListener("pageshow", event => {
      if (event.persisted) location.reload();
    });
  },
  renderHomeworkList: async function (opts) {
    const box = opts.box;
    const err = opts.err;
    const track = opts.track === "ig" ? "ig" : "as";
    const order = track === "ig"
      ? null
      : ["Atomic Structure", "2 Stoichiometry", "3 Chemical bonding", "4 States of matter", "5 Chemical energetics", "6 Redox", "7 Equilibria", "8 Reaction kinetics", "9 The Periodic Table: chemical periodicity", "10 Group 2", "11 Group 17 Halogens", "12 Nitrogen and Sulfur", "Christmas", "Other"];
    try {
      if (!window.HomeworkDB) throw new Error("HomeworkDB missing");
      const all = await window.HomeworkDB.listAssignments();
      const list = (all || []).filter(function (a) {
        if (a.status && a.status !== "published") return false;
        if (/sample/i.test(a.title || "")) return false;
        return window.ChemBankPortal.trackOf(a) === track;
      });
      box.innerHTML = "";
      if (!list.length) {
        box.innerHTML = track === "ig"
          ? '<span class="sub">No IGCSE homework published yet.</span>'
          : '<span class="sub">No AS homework published yet.</span>';
        return;
      }
      const grouped = new Map();
      list.forEach(function (a) {
        const g = window.ChemBankPortal.homeworkGroup(a.title || "", track);
        if (!grouped.has(g)) grouped.set(g, []);
        grouped.get(g).push(a);
      });
      let names;
      if (order) {
        names = order.filter(function (n) { return grouped.has(n); });
        grouped.forEach(function (_v, n) { if (names.indexOf(n) < 0) names.push(n); });
      } else {
        names = Array.from(grouped.keys()).sort(function (a, b) {
          const ra = window.ChemBankPortal.groupRank(a);
          const rb = window.ChemBankPortal.groupRank(b);
          if (ra !== rb) return ra - rb;
          return a.localeCompare(b, "en");
        });
      }
      names.forEach(function (name) {
        const items = grouped.get(name);
        if (!items || !items.length) return;
        items.sort(function (a, b) { return window.ChemBankPortal.shortCode(a).localeCompare(window.ChemBankPortal.shortCode(b), "en", { numeric: true }); });
        const sec = document.createElement("div");
        sec.className = "hw-folder";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hw-folder-btn";
        btn.innerHTML = "<span class=\"chev\">▶</span><span class=\"lab\"></span><span class=\"count\"></span>";
        btn.querySelector(".lab").textContent = name;
        btn.querySelector(".count").textContent = items.length + (items.length === 1 ? " homework" : " homeworks");
        const ul = document.createElement("div");
        ul.className = "hw-list";
        const grades = [];
        items.forEach(function (a) {
          const n = (a.question_ids || []).length;
          const link = document.createElement("a");
          link.className = "hw-item";
          link.href = "homework.html?id=" + a.id + "&track=" + track + "&v=20261108c" +
            (opts.teacherPreview ? "&tester=1" : "");
          link.innerHTML = "<b></b><div class=\"meta\"></div>";
          link.querySelector("b").textContent = window.ChemBankPortal.shortCode(a);
          link.querySelector(".meta").textContent = (a.title || "") + (n ? " · " + n + " questions" : "");
          if (opts.student) {
            const grade = document.createElement("div");
            grade.className = "hw-score";
            link.appendChild(grade);
            grades.push({ assignmentId: a.id, grade });
          }
          ul.appendChild(link);
        });
        btn.addEventListener("click", function () {
          const open = sec.classList.toggle("open");
          btn.querySelector(".chev").textContent = open ? "▼" : "▶";
          if (!open) return;
          const student = opts.student;
          for (const item of grades) {
            if (item.loaded || item.loading) continue;
            item.loading = true;
            item.grade.textContent = "Checking submission…";
            window.HomeworkDB.getSubmissionResult({
              assignmentId: item.assignmentId, name: student.name,
              studentNo: student.student_no, className: student.class_name,
            }).then(result => {
              item.loaded = true;
              if (!result?.already_submitted) item.grade.textContent = "Not submitted";
              else if (result.review === false || result.score == null || result.total_score == null) {
                item.grade.textContent = "Submitted · Score not released";
              } else item.grade.textContent = `Score: ${result.score} / ${result.total_score}`;
            }).catch(() => {
              item.grade.textContent = "Score unavailable · Reopen folder to retry";
            }).finally(() => { item.loading = false; });
          }
        });
        sec.appendChild(btn);
        sec.appendChild(ul);
        box.appendChild(sec);
      });
    } catch (e) {
      box.innerHTML = "";
      if (err) err.textContent = "Could not load homework list: " + (e.message || e);
    }
  },
};
