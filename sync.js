// 進度同步，兩種來源擇一：
//  1. Google 試算表（本機與 GitHub 版，需在「雲端同步」頁填網址與同步碼）
//  2. claude.ai 線上版的個人資料空間（自動）
// 兩者都沒有時只存瀏覽器。
window.SYNC = (() => {
  const CFG = 'ard-sync', DATA = 'ard-course-v1';
  let get = null, apply = null, summarize = null, push_ = () => {};
  let ready = false, timer = 0, busy = false, again = false;
  const isObj = v => v !== null && typeof v === 'object';
  const status = t => { const e = document.getElementById('sync'); if (e) e.textContent = t; };
  const config = () => { try { return JSON.parse(localStorage.getItem(CFG)) || {}; } catch (e) { return {}; } };

  // 把 src 併進 dst（保留 dst 物件本身）。srcWins 為 false 時只補 dst 沒有的值
  function merge(dst, src, srcWins) {
    for (const k of Object.keys(src)) {
      const s = src[k];
      if (s === null || s === undefined || k === '__proto__') continue;
      if (typeof s.at === 'number' && typeof s.text === 'string') {   // 程式備份：各課保留較新的一份
        if (!dst[k] || !(dst[k].at >= s.at)) dst[k] = { text: s.text, at: s.at };
      } else if (isObj(s)) {
        if (!isObj(dst[k])) dst[k] = Array.isArray(s) ? [] : {};
        merge(dst[k], s, srcWins);
      } else if (dst[k] === undefined || dst[k] === null || dst[k] === '' || srcWins) dst[k] = s;
    }
    return dst;
  }
  function absorb(remote) {
    const S = get(), mine = S.updated || 0, theirs = remote.updated || 0;
    merge(S, remote, theirs > mine);
    S.updated = Math.max(mine, theirs);
    apply();
  }
  function push() { push_(); }

  /* 同時間只送一筆；連續修改停 1.5 秒後才送 */
  function scheduler(write) {
    const run = async () => {
      if (busy) { again = true; return; }
      busy = true;
      try { await write(); status('已雲端同步'); }
      catch (e) { status('同步失敗，先存本機'); }
      busy = false;
      if (again) { again = false; push(); }
    };
    push_ = () => {
      if (!ready) return;          // 還沒讀到雲端前不寫入，避免空白蓋掉舊進度
      status('儲存中…');
      clearTimeout(timer);
      timer = setTimeout(run, 1500);
    };
    return run;
  }

  /* ---------- Google 試算表 ---------- */
  async function post(url, payload) {
    // 不加自訂標頭，Apps Script 才能接受跨網站請求
    const res = await fetch(url, { method: 'POST', body: JSON.stringify(payload), signal: AbortSignal.timeout(20000) });
    const out = await res.json();
    if (out.error) throw new Error(out.error);
    return out;
  }
  function startSheet({ url, code }) {
    let seen = 0;
    const write = scheduler(async () => {
      const S = get(), sent = S.updated || 0;
      const r = await post(url, { action: 'save', code, base: seen, state: S, summary: summarize() });
      if (r.conflict) {            // 另一台裝置先存過：合併後再送一次
        if (r.state) absorb(r.state);
        seen = r.updated; again = true;
      } else seen = sent;
    });
    const pull = async () => {
      try {
        const r = await post(url, { action: 'load', code });
        const first = !ready;
        if (r.state && (first || r.updated !== seen)) absorb(r.state);
        seen = r.updated; ready = true;
        if (first && get().updated) push(); else status('已雲端同步');
      } catch (e) { status('連不上試算表，先存本機'); }
    };
    status('連接試算表…');
    pull();
    // 切回這個分頁時，取回別台裝置的進度
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !busy) pull(); });
    startSheet.flush = async () => { clearTimeout(timer); if (!ready) await pull(); if (!ready) throw new Error('尚未連上'); await write(); if (again) { again = false; await write(); } };
  }

  /* 切換或登出學生：確認新同步碼有效後，才清掉別人留在這台電腦的資料 */
  async function connect(url, code) {
    await post(url, { action: 'load', code });
    const last = config().last;
    if (last && last !== code) localStorage.removeItem(DATA);
    localStorage.setItem(CFG, JSON.stringify({ url, code, last: code }));
  }
  async function logout() {
    await startSheet.flush();
    const s = document.getElementById('sync');
    if (s && s.textContent === '同步失敗，先存本機') throw new Error('尚未存到試算表');
    push_ = () => {}; ready = false;
    localStorage.removeItem(DATA); localStorage.removeItem(CFG);
  }

  /* ---------- claude.ai ---------- */
  async function startClaude(c) {
    status('連接雲端…');
    try {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      const id = user && await user.id();
      if (!db || !id) return status('只存本機');
      const ref = db.doc('data/users/' + id + '/state');
      scheduler(async () => { const S = get(); await ref.set({ json: JSON.stringify(S), updated: S.updated || 0 }); });
      let first = true;
      const slow = setTimeout(() => status('雲端暫時連不上'), 10000);
      ref.onSnapshot(snap => {
        if (snap.metadata && snap.metadata.fromCache) return;
        clearTimeout(slow);
        let remote = null;
        try { if (snap.exists) remote = JSON.parse(snap.data().json); } catch (e) {}
        const mine = get().updated || 0, theirs = (remote && remote.updated) || 0;
        if (remote && (first || theirs > mine)) absorb(remote);
        if (first) { first = false; ready = true; if (mine > theirs) push(); }
        status('已雲端同步');
      }, () => { clearTimeout(slow); ready = false; status('同步失敗，先存本機'); });
    } catch (e) { status('只存本機'); }
  }

  function start(getState, onRemote, getSummary) {
    get = getState; apply = onRemote; summarize = getSummary || (() => '');
    const cfg = config();
    if (window.claude && window.claude.use) return startClaude(window.claude);
    if (cfg.url && cfg.code) return startSheet(cfg);
    status('💾 存在這台電腦');
  }

  return { start, push, merge, config, connect, logout };
})();
