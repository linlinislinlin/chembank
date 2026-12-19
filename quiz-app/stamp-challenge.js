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
      <p class="stamp-rules">Earn up to two stamps each day: finish one level to earn back your entry stamp, then score at least 50% on a second level for a daily bonus. Your teacher reviews every entry fee and reward before changing your Stamp Card. Keep practising as much as you like.</p>`;
    const button = student.querySelector('button');
    const message = student.querySelector('.stamp-status');
    const render = result => {
      button.hidden = !result.active || result.joined;
      message.textContent = !result.active ? 'The challenge is closed.' : !result.joined ? 'Join to take part today.' :
        result.change === 1 ? 'Daily stamps earned — your teacher will add them.' : result.count + ' levels completed today';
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
    const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    const rewardLabel = { 'entry-fee': '参加挑战 · 扣除入场章', 'entry-back': '完成 1 关 · 赚回报名章', 'daily-bonus': '两关达标 · 每日奖励' };
    const when = value => value ? new Date(value).toLocaleString('zh-CN', {hour12:false, month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit'}) : '';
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
      } finally { busy = false; }
    }
    async function refresh() {
      try {
        const {rewards = []} = await request({action:'report',teacher_token:token});
        rewards.sort((a,b) => Number(b.status === 'pending') - Number(a.status === 'pending') || b.id - a.id);
        const pending = rewards.filter(reward => reward.status === 'pending').length;
        const pendingDebits = rewards.filter(reward => reward.status === 'pending' && reward.delta < 0).length;
        const pendingCredits = pending - pendingDebits;
        if (!rewards.length) {
          list.innerHTML = '<div class="empty">还没有打卡审核记录。学生答题后会自动出现在这里，在你审核前不会改动账本。</div>';
          return;
        }
        const rows = rewards.map(reward => {
          const delta = Number(reward.delta);
          const debit = delta < 0;
          const amount = Math.abs(delta);
          const badge = reward.status === 'voided' ? 'voided' : reward.status === 'pending' ? 'pending' : debit ? 'debited' : 'redeemed';
          const statusText = reward.status === 'voided' ? '已作废' : reward.status === 'pending' ? '待审核' : debit ? '已扣章' : '已加章';
          const action = reward.status === 'pending'
            ? `<button class="btn ${debit ? 'warn' : 'ok'}" type="button" data-approve="${reward.id}">${debit ? '扣章 −' : '加章 +'}${amount}</button> <button class="btn ghost" type="button" data-void="${reward.id}">作废</button>`
            : `<span class="muted">${when(reward.approved_at || reward.voided_at)}</span>`;
          return `<tr>
            <td><strong>${esc(reward.name)}</strong><div class="muted">${esc(reward.student_no)}${reward.class_name ? ' · ' + esc(reward.class_name) : ''}</div></td>
            <td>${esc(reward.day)}</td>
            <td>${esc(rewardLabel[reward.kind] || reward.kind)}<div class="muted">${debit ? '−' : '+'}${amount} 枚</div></td>
            <td><span class="badge ${badge}">${statusText}</span></td>
            <td>${action}</td>
          </tr>`;
        }).join('');
        list.innerHTML = `<p class="muted" style="margin:0 0 10px">${pending} 项待审核（加章 ${pendingCredits} · 扣章 ${pendingDebits}）· 只有点击对应按钮后才会写入学生的 Stamp Card；学生答题即视为参加，未点 Join 也会进入此列表。</p>
          <div style="overflow-x:auto"><table><thead><tr><th>学生</th><th>日期</th><th>项目</th><th>状态</th><th>操作</th></tr></thead><tbody>${rows}</tbody></table></div>`;
        list.querySelectorAll('button[data-approve]').forEach(button => {
          button.onclick = () => decide(rewards.find(reward => reward.id === Number(button.dataset.approve)), 'approve');
        });
        list.querySelectorAll('button[data-void]').forEach(button => {
          button.onclick = () => decide(rewards.find(reward => reward.id === Number(button.dataset.void)), 'void');
        });
      } catch (error) { list.textContent = '无法加载打卡审核：' + error.message; }
    }
    refresh();
    teacherTimer = setInterval(refresh, 30000);
  };
})();
