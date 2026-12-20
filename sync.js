// 雲端同步：只在 claude.ai 線上版啟用（每人只讀得到自己的資料）。
// 本機開檔或放在其他網站時自動略過，資料只存瀏覽器。
window.SYNC = (() => {
  let ref = null, ready = false, timer = 0, busy = false, again = false, get = null;
  const isObj = v => v !== null && typeof v === 'object';
  const status = t => { const e = document.getElementById('sync'); if (e) e.textContent = t; };

  // 把 src 併進 dst（保留 dst 物件本身）。srcWins 為 false 時只補 dst 沒有的值
  function merge(dst, src, srcWins) {
    for (const k of Object.keys(src)) {
      const s = src[k];
      if (s === null || s === undefined || k === '__proto__') continue;
      if (isObj(s)) {
        if (!isObj(dst[k])) dst[k] = Array.isArray(s) ? [] : {};
        merge(dst[k], s, srcWins);
      } else if (dst[k] === undefined || dst[k] === null || dst[k] === '' || srcWins) dst[k] = s;
    }
    return dst;
  }

  async function write() {
    if (busy) { again = true; return; }
    busy = true;
    const S = get();
    try { await ref.set({ json: JSON.stringify(S), updated: S.updated || 0 }); status('已雲端同步'); }
    catch (e) { status('同步失敗，先存本機'); }
    busy = false;
    if (again) { again = false; push(); }
  }
  // 還沒讀到雲端資料前不寫入，避免空白資料蓋掉舊進度
  function push() {
    if (!ready) return;
    status('儲存中…');
    clearTimeout(timer);
    timer = setTimeout(write, 1500);
  }

  async function start(getState, apply) {
    get = getState;
    const c = window.claude;
    if (!c || !c.use) return status('只存本機');
    status('連接雲端…');
    try {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      const id = user && await user.id();
      if (!db || !id) return status('只存本機');
      ref = db.doc('data/users/' + id + '/state');
      let first = true;
      const slow = setTimeout(() => status('雲端暫時連不上'), 10000);
      ref.onSnapshot(snap => {
        if (snap.metadata && snap.metadata.fromCache) return;
        clearTimeout(slow);
        let remote = null;
        try { if (snap.exists) remote = JSON.parse(snap.data().json); } catch (e) {}
        const S = get(), mine = S.updated || 0, theirs = (remote && remote.updated) || 0;
        if (remote && (first || theirs > mine)) {
          merge(S, remote, theirs > mine);
          S.updated = Math.max(mine, theirs);
          apply();
        }
        if (first) { first = false; ready = true; if (mine > theirs) push(); }
        status('已雲端同步');
      }, () => { clearTimeout(slow); ready = false; status('同步失敗，先存本機'); });
    } catch (e) { status('只存本機'); }
  }

  return { start, push, merge };
})();
