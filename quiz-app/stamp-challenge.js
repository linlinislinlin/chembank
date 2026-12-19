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
    amount.textContent = (change < 0 ? '−' : '+') + Math.abs(change) + ' Stamp';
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
      <p class="stamp-rules">One level earns back your entry stamp. Score at least 50% on two different levels for one bonus stamp per day. Keep practising as much as you like.</p>`;
    const button = student.querySelector('button');
    const message = student.querySelector('.stamp-status');
    const render = result => {
      button.hidden = !result.active || result.joined;
      message.textContent = !result.active ? 'The challenge is closed.' : !result.joined ? 'Join to take part today.' :
        result.change === 1 ? 'Daily stamp earned. Keep practising if you like!' : result.count + ' levels completed today';
    };
    status('status').then(render).catch(error => {message.textContent = error.message;});
    button.onclick = async () => {
      button.disabled = true;
      try {
        const result = await status('join');
        render(result);
        if (result.newlyJoined) window.showStampEvent({name:result.name,change:-1,label:'Challenge joined'});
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
                label:current.change === 1 ? 'Daily bonus earned' : 'Stamp earned back'});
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
    async function refresh() {
      try {
        const {reports} = await request({action:'report',teacher_token:token});
        const fragment = document.createDocumentFragment();
        for (const day of new Set(reports.map(row => row.day))) {
          const heading = document.createElement('h3');
          heading.textContent = day;
          fragment.append(heading);
          for (const [change,label] of [[1,'加 1 枚'],[-1,'扣 1 枚'],[0,'不变']]) {
            const row = document.createElement('p');
            const students = reports.filter(r => r.day === day && r.change === change);
            row.textContent = label + '：' + (students.map(r => r.name + '（' + r.count + ' 关，达标 ' + r.qualified + ' 关）').join('、') || '无');
            fragment.append(row);
          }
        }
        list.replaceChildren(fragment);
        if (!reports.length) list.textContent = '暂无已结算的打卡记录。';
      } catch (error) { list.textContent = '无法加载打卡结果：' + error.message; }
    }
    refresh();
    teacherTimer = setInterval(refresh, 30000);
  };
})();
