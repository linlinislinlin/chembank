(() => {
  const styles = document.createElement('style');
  styles.textContent = `
    .stamp-challenge{margin:26px 0;padding:26px;background:linear-gradient(135deg,#f5fbef,#e0f5ec);border:1px solid #bbd9c8;border-radius:24px;color:#123c30}
    .stamp-header{display:flex;align-items:center;gap:16px}.stamp-header h2,.stamp-header p{margin:0}.stamp-header h2{font-size:25px}.stamp-header p{color:#365d4e}
    .stamp-emblem{width:54px;height:54px;display:grid;place-items:center;border-radius:18px;background:#ffdf87;color:#674309;font-size:28px;flex-shrink:0}
    .stamp-challenge button{margin-top:18px;padding:13px 22px;min-height:52px;border:0;border-radius:13px;background:#126446;color:#fff;font:700 17px system-ui;cursor:pointer;box-shadow:0 4px 0 #0b4731}
    .stamp-challenge button:active{transform:translateY(2px);box-shadow:0 2px 0 #0b4731}.stamp-challenge button:focus-visible{outline:3px solid #175a96;outline-offset:4px}.stamp-challenge button span{margin-left:12px}
    .stamp-rules{color:#365d4e;font-size:14px;line-height:1.5;margin:18px 0 0}.stamp-status:empty{display:none}
    .stamp-events{position:fixed;z-index:5000;inset:auto 16px max(20px,env(safe-area-inset-bottom));display:grid;justify-items:center;pointer-events:none}
    .stamp-toast{display:flex;align-items:center;gap:15px;border:2px solid #a9e9bb;border-radius:19px;background:#143e32;color:white;padding:11px 16px;max-width:min(100%,360px);box-shadow:0 10px 32px #10271c55;font:600 16px system-ui;animation:stamp-slide .34s cubic-bezier(.2,.8,.2,1) both}
    .stamp-toast[data-negative="true"]{border-color:#ffcf7b}.stamp-toast small{display:block;color:#d4e7de;margin-top:3px;font-weight:400}.stamp-toast strong{background:#bff3c9;color:#133d24;padding:7px 10px;border-radius:10px;white-space:nowrap}.stamp-toast[data-negative="true"] strong{background:#ffdf9d;color:#62440b}
    .stamp-history{position:fixed;z-index:4999;right:16px;bottom:max(16px,env(safe-area-inset-bottom));width:min(280px,calc(100% - 32px));display:grid;gap:7px;pointer-events:none}
    .stamp-history-item{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border:1px solid #a9e9bb;border-radius:13px;background:#f0fff2;color:#143e32;box-shadow:0 4px 16px #10271c28;font:600 14px system-ui}
    .stamp-history-item strong{white-space:nowrap;color:#126446}
    @keyframes stamp-slide{from{transform:translateY(40px);opacity:0}to{transform:translateY(0);opacity:1}}
    @media(prefers-reduced-motion:reduce){.stamp-toast{animation:none}}
  `;
  document.head.append(styles);
  const queue = [];
  let showing = false;
  function showNext() {
    if (showing || !queue.length) return;
    showing = true;
    const {name, change, label} = queue.shift();
    let region = document.querySelector('.stamp-events');
    if (!region) {
      region = document.createElement('div');
      region.className = 'stamp-events';
      region.setAttribute('role','status');
      document.body.append(region);
    }
    const toast = document.createElement('div');
    toast.className = 'stamp-toast';
    toast.dataset.negative = String(change < 0);
    const message = document.createElement('span');
    message.textContent = name;
    const detail = document.createElement('small');
    detail.textContent = label;
    message.append(detail);
    const amount = document.createElement('strong');
    amount.textContent = (change < 0 ? '−' : '+') + Math.abs(change) + ' Stamp · 待审核';
    toast.append(message, amount);
    region.replaceChildren(toast);
    setTimeout(() => {toast.remove();showing = false;showNext();}, 2800);
  }
  function keepReward(event) {
    let history = document.querySelector('.stamp-history');
    if (!history) {
      history = document.createElement('aside');
      history.className = 'stamp-history';
      history.setAttribute('aria-label', 'Stamps earned on this page');
      document.body.append(history);
    }
    const item = document.createElement('div');
    item.className = 'stamp-history-item';
    const label = document.createElement('span');
    label.textContent = event.label;
    const amount = document.createElement('strong');
    amount.textContent = '+1 Stamp';
    item.append(label, amount);
    history.append(item);
  }
  window.showStampEvent = event => {
    for (let i = 0; i < Math.abs(event.change); i++) {
      const notification = {...event,change:Math.sign(event.change),label:event.change === 2 && i === 0 ? 'Stamp earned back' : event.label};
      if (notification.change > 0) keepReward(notification);
      queue.push(notification);
    }
    showNext();
  };
})();
(() => {
  const bank = window.ChemBankSession;
  const host = window.SUPABASE_CONFIG?.url?.replace(/\/+$/, '');
  if (!bank || !host) return;
  const request = async payload => {
    const response = await fetch(host + '/functions/v1/chemistry-challenge', {
      method:'POST', headers:{'content-type':'text/plain'}, body:JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw Error(data.error || 'Could not load the challenge.');
    return data;
  };
  const status = action => request(bank.withStudent({action}));
  const student = document.querySelector('#challenge-student');
  if (student && bank.student()?.track === 'as') {
    student.classList.add('stamp-challenge');
    student.innerHTML = `<div class="stamp-header"><span class="stamp-emblem" aria-hidden="true">★</span><div><h2>Stamp Challenge</h2><p>Practise chemistry. Earn a stamp.</p></div></div>
      <button hidden>Join Challenge <span aria-hidden="true">→</span></button>
      <p class="stamp-status" role="status">Loading challenge…</p>
      <p class="stamp-rules">Earn up to two stamps each day: finish one level to earn back your entry stamp, then finish two different levels with at least 50% on each for a daily bonus. Your teacher reviews every entry fee and reward before changing your Stamp Card. Keep practising as much as you like.</p>`;
    const button = student.querySelector('button');
    const message = student.querySelector('.stamp-status');
    const render = result => {
      button.hidden = !result.active || result.joined;
      message.textContent = !result.active ? 'The challenge is closed.' : !result.joined ? 'Join to take part today.' :
        result.count + (result.count === 1 ? ' level completed today' : ' levels completed today') +
        (result.change === 1 ? ' · Daily bonus earned.' : '');
    };
    status('status').then(render).catch(error => {message.textContent = error.message;});
    button.onclick = async () => {
      button.disabled = true;
      try {
        const result = await status('join');
        render(result);
        if (result.newlyJoined) window.showStampEvent({name:result.name,change:-1,label:'Challenge joined · pending teacher review'});
      } catch (error) { message.textContent = error.message; }
      finally { button.disabled = false; }
    };
  }

  if (document.querySelector('[data-stamp-challenge-game]') && bank.student()?.track === 'as') {
    let observed = status('status').catch(() => null);
    const originalFetch = window.fetch.bind(window);
    window.fetch = async (url, options) => {
      const response = await originalFetch(url,options);
      if (response.ok && typeof url === 'string' && /^\/functions\/v1\/(bonding-game|formula-game|periodicity-game)$/.test(url.slice(host.length)) && url.startsWith(host)) {
        let action;
        try { action = JSON.parse(options?.body).action; } catch {}
        if (action === 'answer') {
          observed = observed.then(async previous => {
            const current = await status('status');
            if (current.active && current.joined && previous?.joined && previous.day === current.day &&
                current.change > previous.change) {
              window.showStampEvent({name:current.name,change:current.change-previous.change,
                label:current.change === 1 ? 'Daily bonus earned · pending teacher review' : 'Stamp earned back · pending teacher review'});
            }
            return current;
          }).catch(() => null);
        }
      }
      return response;
    };
  }

  let teacherTimer;
  window.loadChemistryChallengeReport = token => {
    const list = document.getElementById('challenge-report');
    if (!list) return;
    clearInterval(teacherTimer);
    let busy = false;
    let reportRows = [];
    const selected = new Set();
    const openProcessed = new Set();
    const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    const rewardLabel = { 'entry-fee': '参加挑战 · 扣除入场章', 'entry-back': '完成 1 关 · 赚回报名章', 'daily-bonus': '两关达标 · 每日奖励' };
    const kindOrder = { 'entry-fee': 0, 'entry-back': 1, 'daily-bonus': 2 };
    const when = value => value ? new Date(value).toLocaleString('zh-CN', {hour12:false, month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit'}) : '';
    const signed = value => value > 0 ? '+' + value : value < 0 ? '−' + Math.abs(value) : '0';
    const isPending = reward => reward.status === 'pending';
    const pendingRows = () => reportRows.filter(isPending);

    function groupedRewards() {
      const map = new Map();
      for (const reward of reportRows) {
        const key = reward.day + '|' + (reward.student_no || reward.name);
        if (!map.has(key)) map.set(key, { key, day: reward.day, name: reward.name, studentNo: reward.student_no, className: reward.class_name, items: [] });
        map.get(key).items.push(reward);
      }
      const groups = [...map.values()].map(group => {
        group.items.sort((a, b) => (kindOrder[a.kind] ?? 9) - (kindOrder[b.kind] ?? 9) || b.id - a.id);
        group.pending = group.items.filter(isPending);
        group.processed = group.items.filter(item => !isPending(item));
        group.approved = group.processed.filter(item => item.status === 'approved');
        group.appliedNet = group.approved.reduce((total, item) => total + item.delta, 0);
        group.credits = group.pending.filter(item => item.delta > 0);
        group.debits = group.pending.filter(item => item.delta < 0);
        group.net = group.pending.reduce((total, item) => total + item.delta, 0);
        return group;
      });
      groups.sort((a, b) => b.day.localeCompare(a.day) || Number(b.pending.length > 0) - Number(a.pending.length > 0) || a.name.localeCompare(b.name));
      groups.forEach((group, index) => { group.index = index; });
      return groups;
    }

    async function decide(reward, action) {
      if (busy) return;
      const approving = action === 'approve';
      const delta = Number(reward.delta);
      const debit = delta < 0;
      const amount = Math.abs(delta);
      const prompt = approving
        ? `${debit ? `从 ${reward.name} 的印章账本扣 ${amount} 枚章` : `给 ${reward.name} 的印章账本加 ${amount} 枚章`}？\n${rewardLabel[reward.kind] || reward.kind} · ${reward.day}`
        : `作废 ${reward.name} 的这条${debit ? '扣章' : '加章'}记录？作废后不会改动印章账本。`;
      if (!confirm(prompt)) return;
      busy = true;
      try {
        const result = await request({action, teacher_token: token, reward_id: reward.id});
        const applied = Math.abs(Number(result.delta ?? delta));
        if (approving) alert(result.already ? '这条记录已经审核入账了。' : debit ? `已从 ${reward.name} 的账本扣了 ${applied} 枚章。` : `已给 ${reward.name} 的账本加了 ${applied} 枚章。`);
        else alert(result.already ? '这条记录已经作废。' : `已作废 ${reward.name} 的这条记录。`);
        await refresh();
      } catch (error) {
        alert(error.message || '操作失败，请重试。');
        await refresh();
      } finally { busy = false; renderReport(); }
    }

    async function runBatch(action) {
      if (busy) return;
      const valid = new Map(pendingRows().map(reward => [reward.id, reward]));
      const ids = [...selected].filter(id => valid.has(id));
      if (!ids.length) { alert('请先勾选待审核的项目。'); return; }
      const rows = ids.map(id => valid.get(id));
      const approving = action === 'approve';
      const credits = rows.filter(row => row.delta > 0);
      const debits = rows.filter(row => row.delta < 0);
      const added = credits.reduce((total, row) => total + row.delta, 0);
      const deducted = Math.abs(debits.reduce((total, row) => total + row.delta, 0));
      const prompt = approving
        ? `确定通过所选的 ${ids.length} 条记录并写入真实印章账本吗？\n加章 ${credits.length} 条（+${added} 枚）· 扣章 ${debits.length} 条（−${deducted} 枚）· 净变化 ${signed(added - deducted)} 枚。`
        : `确定作废所选的 ${ids.length} 条记录吗？\n作废后不会改动任何学生的印章账本。`;
      if (!confirm(prompt)) return;
      busy = true;
      renderReport();
      try {
        const result = await request({action: approving ? 'approve_batch' : 'void_batch', teacher_token: token, reward_ids: ids});
        const processed = Number(result.processed) || 0;
        const passed = (Number(result.already) || 0) + (Number(result.skipped) || 0);
        if (approving) {
          alert(`已通过 ${processed} 条：加章 ${Number(result.added) || 0} 枚，扣章 ${Number(result.deducted) || 0} 枚，净变化 ${signed(Number(result.net) || 0)} 枚。` + (passed ? `有 ${passed} 条已处理或不可用，已跳过。` : ''));
        } else {
          alert(`已作废 ${processed} 条记录。` + (passed ? `有 ${passed} 条已处理或不可用，已跳过。` : ''));
        }
      } catch (error) {
        alert(error.message || '批量操作失败，请重试。');
      } finally {
        busy = false;
        selected.clear();
        await refresh();
      }
    }

    function renderReport() {
      const pending = pendingRows();
      const validIds = new Set(pending.map(reward => reward.id));
      for (const id of [...selected]) if (!validIds.has(id)) selected.delete(id);
      if (!reportRows.length) {
        list.innerHTML = '<div class="empty">还没有打卡审核记录。学生答题后会自动出现在这里，在你审核前不会改动账本。</div>';
        return;
      }

      const chosen = pending.filter(reward => selected.has(reward.id));
      const chosenCredits = chosen.filter(reward => reward.delta > 0);
      const chosenDebits = chosen.filter(reward => reward.delta < 0);
      const creditTotal = chosenCredits.reduce((total, reward) => total + reward.delta, 0);
      const debitTotal = Math.abs(chosenDebits.reduce((total, reward) => total + reward.delta, 0));
      const allSelected = pending.length > 0 && chosen.length === pending.length;
      const selectionSummary = chosen.length
        ? `已选 ${chosen.length} 条 · 加章 ${chosenCredits.length} 项 +${creditTotal} · 扣章 ${chosenDebits.length} 项 −${debitTotal} · 净变化 ${signed(creditTotal - debitTotal)} 枚`
        : '已选 0 条';
      const toolbar = `<div class="review-bar ch-review-bar">
        <button class="btn ghost" id="chSelectAll" type="button" ${busy || !pending.length ? 'disabled' : ''}>${allSelected ? '取消全选' : '全选待审核'} (${pending.length})</button>
        <span class="selection" id="chSelectionSummary">${selectionSummary}</span>
        <button class="btn warn" id="chVoidSelected" type="button" ${busy || !chosen.length ? 'disabled' : ''}>作废所选 (${chosen.length})</button>
        <button class="btn blue" id="chApproveSelected" type="button" ${busy || !chosen.length ? 'disabled' : ''}>通过所选 (${chosen.length})</button>
      </div>`;

      const groups = groupedRewards();
      const cards = groups.map(group => {
        const groupIds = group.pending.map(item => item.id);
        const chosenInGroup = groupIds.filter(id => selected.has(id)).length;
        const groupChecked = groupIds.length > 0 && chosenInGroup === groupIds.length;
        const netClass = group.net > 0 ? 'plus' : group.net < 0 ? 'minus' : 'zero';
        const renderItem = reward => {
          const delta = Number(reward.delta);
          const debit = delta < 0;
          const amount = Math.abs(delta);
          const pendingItem = isPending(reward);
          const checked = selected.has(reward.id) ? 'checked' : '';
          const badge = reward.status === 'voided' ? 'voided' : pendingItem ? 'pending' : debit ? 'debited' : 'redeemed';
          const statusText = reward.status === 'voided' ? '已作废' : pendingItem ? '待审核' : debit ? '已扣章' : '已加章';
          const action = pendingItem
            ? `<button class="btn ${debit ? 'warn' : 'ok'}" type="button" data-approve="${reward.id}" ${busy ? 'disabled' : ''}>${debit ? '扣章 −' : '加章 +'}${amount}</button> <button class="btn ghost" type="button" data-void="${reward.id}" ${busy ? 'disabled' : ''}>作废</button>`
            : `<span class="muted">${when(reward.approved_at || reward.voided_at)}</span>`;
          return `<div class="ch-item${pendingItem ? '' : ' is-processed'}">
            <div class="ch-item-check">${pendingItem ? `<input type="checkbox" data-reward-check="${reward.id}" aria-label="选择 ${esc(reward.name)} 的${esc(rewardLabel[reward.kind] || reward.kind)}" ${checked}>` : ''}</div>
            <div class="ch-item-main"><strong>${esc(rewardLabel[reward.kind] || reward.kind)}</strong><div class="muted">${debit ? '答题即参加 · 每个挑战日一次' : '达到挑战规则后排队 · 等待老师确认'}</div></div>
            <div class="ch-change ${debit ? 'minus' : 'plus'}">${debit ? '−' : '+'}${amount} 章</div>
            <div class="ch-item-status"><span class="badge ${badge}">${statusText}</span></div>
            <div class="ch-item-actions">${action}</div>
          </div>`;
        };
        const pendingMarkup = group.pending.length ? `<div class="ch-items">${group.pending.map(renderItem).join('')}</div>` : '';
        const processedMarkup = group.processed.length ? group.processed.map(renderItem).join('') : '';

        if (!group.pending.length) {
          const openKey = 'group:' + group.key;
          const appliedClass = group.appliedNet > 0 ? 'plus' : group.appliedNet < 0 ? 'minus' : 'zero';
          const appliedSummary = group.approved.length
            ? `<span class="ch-net ${appliedClass}">入账净变化 ${signed(group.appliedNet)} 枚</span>`
            : '<span class="muted">未改动账本</span>';
          return `<details class="ch-group is-done" data-group="${group.index}" data-open-key="${esc(openKey)}" ${openProcessed.has(openKey) ? 'open' : ''}>
            <summary class="ch-group-head ch-done-summary">
              <span class="check-cell"></span>
              <div class="ch-group-who"><strong>${esc(group.name)}</strong><span class="muted">${esc(group.studentNo || '')}${group.className ? ' · ' + esc(group.className) : ''}</span></div>
              <div class="ch-group-meta"><span class="ch-date">${esc(group.day)}</span><span class="badge redeemed">已处理 ${group.processed.length} 项</span>${appliedSummary}</div>
            </summary>
            <div class="ch-items">${processedMarkup}</div>
          </details>`;
        }

        const processedKey = 'processed:' + group.key;
        const processedDetails = group.processed.length
          ? `<details class="ch-processed" data-open-key="${esc(processedKey)}" ${openProcessed.has(processedKey) ? 'open' : ''}>
              <summary>已处理 ${group.processed.length} 项 · 点击查看明细</summary>
              <div class="ch-items ch-processed-items">${processedMarkup}</div>
            </details>`
          : '';
        return `<section class="ch-group" data-group="${group.index}">
          <div class="ch-group-head">
            <input type="checkbox" data-group-check="${group.index}" aria-label="选择 ${esc(group.name)} 在 ${esc(group.day)} 的全部待审核项目" ${groupChecked ? 'checked' : ''} ${busy ? 'disabled' : ''}>
            <div class="ch-group-who"><strong>${esc(group.name)}</strong><span class="muted">${esc(group.studentNo || '')}${group.className ? ' · ' + esc(group.className) : ''}</span></div>
            <div class="ch-group-meta"><span class="ch-date">${esc(group.day)}</span><span class="badge pending">待审核 ${group.pending.length} 项</span><span class="ch-net ${netClass}">净变化 ${signed(group.net)} 枚</span></div>
          </div>
          ${pendingMarkup}
          ${processedDetails}
        </section>`;
      }).join('');
      list.innerHTML = toolbar + `<div class="ch-groups">${cards}</div>`;

      list.querySelectorAll('details[data-open-key]').forEach(details => {
        details.addEventListener('toggle', () => {
          const key = details.dataset.openKey;
          if (details.open) openProcessed.add(key); else openProcessed.delete(key);
        });
      });

      const selectAllButton = list.querySelector('#chSelectAll');
      if (selectAllButton) selectAllButton.onclick = () => {
        if (busy) return;
        if (allSelected) selected.clear(); else pending.forEach(reward => selected.add(reward.id));
        renderReport();
      };
      const approveSelected = list.querySelector('#chApproveSelected');
      if (approveSelected) approveSelected.onclick = () => runBatch('approve');
      const voidSelected = list.querySelector('#chVoidSelected');
      if (voidSelected) voidSelected.onclick = () => runBatch('void');
      list.querySelectorAll('input[data-reward-check]').forEach(checkbox => {
        checkbox.onchange = () => {
          const id = Number(checkbox.dataset.rewardCheck);
          if (checkbox.checked) selected.add(id); else selected.delete(id);
          renderReport();
        };
      });
      list.querySelectorAll('input[data-group-check]').forEach(checkbox => {
        const group = groups[Number(checkbox.dataset.groupCheck)];
        checkbox.indeterminate = group.pending.some(item => selected.has(item.id)) && !group.pending.every(item => selected.has(item.id));
        checkbox.onchange = () => {
          for (const item of group.pending) {
            if (checkbox.checked) selected.add(item.id); else selected.delete(item.id);
          }
          renderReport();
        };
      });
      list.querySelectorAll('button[data-approve]').forEach(button => {
        button.onclick = () => decide(reportRows.find(reward => reward.id === Number(button.dataset.approve)), 'approve');
      });
      list.querySelectorAll('button[data-void]').forEach(button => {
        button.onclick = () => decide(reportRows.find(reward => reward.id === Number(button.dataset.void)), 'void');
      });
    }

    async function refresh() {
      try {
        const {rewards = []} = await request({action:'report',teacher_token:token});
        reportRows = rewards.map(reward => ({...reward, delta:Number(reward.delta), id:Number(reward.id)}));
        renderReport();
      } catch (error) { list.textContent = '无法加载打卡审核：' + error.message; }
    }
    refresh();
    teacherTimer = setInterval(refresh, 30000);
  };
})();
