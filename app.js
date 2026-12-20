(() => {
const KEY = 'ard-course-v1';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 公開的 GitHub Pages 預設給學生；本機與私人線上版預設教師試做
let S = { mode: location.hostname.endsWith('github.io') ? 'student' : 'teacher', theme: {}, url: '', steps: {}, quiz: {}, notes: {}, pass: {}, parts: {}, data: {}, code: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { S.updated = Date.now(); store(); SYNC.push(); };
// 進度依身分分開：教師試做與學生作業互不覆蓋
const bucket = k => (S[k][S.mode] = S[k][S.mode] || {});
const partName = id => (PARTS.find(p => p[0] === id) || [id, id])[1];
// 沒有手動勾選過時，以照片盤點結果為預設
const has = id => S.parts[id] !== undefined ? S.parts[id] : (PARTS.find(p => p[0] === id) || [])[2] === 'yes';

const ICON = { home: '🏠', board: '🧭', l0: '💡', l1: '🚦', l2: '⏱️', l3: '🌈', l4: '📡', l5: '🌡️', l6: '🗑️', l7: '📺', l8: '🔑', l9: '🔊', e1: '🦇', e2: '🔬', c1: '🏆',
  value: '🤔', schools: '🏫', parts: '🧰', console: '🖥️', sound: '📈', led: '🌟', boltz: '📐', portfolio: '📒', interview: '🎤', advanced: '🚀', recorder: '📷', cloud: '☁️', report: '💾' };
const STAGE = { 入門: '先讓燈亮起來，認識程式怎麼指揮板子', 感測: '讓作品看得到距離、感覺得到溫度', 控制: '讓作品動起來、聽遙控器指揮',
  整合: '把好幾個零件組成一個完整的作品', 物理實驗: '用自己做的裝置量出物理數值', 總整專題: '解決一個生活中的問題' };
const icon = id => `<span class="ic" aria-hidden="true">${ICON[id] || '•'}</span>`;
const reportName = () => S.mode === 'teacher' ? '試做報告與備份' : '備份進度';

const themeKey = () => S.theme[S.mode] || 'a';
function eff(l) {
  if (l.id !== 'c1') return Object.assign({ stepsKey: l.id }, l);
  const t = THEMES.find(x => x.key === themeKey()) || THEMES[0];
  const o = Object.assign({}, l, { stepsKey: t.key === 'a' ? 'c1' : 'c1' + t.key, theme: t });
  if (t.key !== 'a') Object.assign(o, { title: '總整專題 ' + t.name, goal: t.pain, parts: t.parts, libs: t.libs.length ? t.libs : null, wiring: t.wiring, sketches: t.sketches, steps: t.steps, record: t.record, hours: t.hours,
    concepts: l.concepts.slice(0, 2).concat([['本主題的物理與技術', t.physics], ['怎樣算解決', t.metric]]),
    explain: [['const ... = ...', '程式開頭的常數就是可調參數，用自己的量測值決定並記錄理由。'], ['LABELS: / DATA:', '固定格式讓序列埠控制台能標名稱、畫曲線。']],
    trouble: [['LCD 沒字', '調背面旋鈕，或把位址 0x27 改 0x3F。'], ['行為和預期不同', '先在序列埠看原始讀值，再檢查門檻是否合理。']],
    challenge: ['把資料貼進試算表做統計圖。', '做第二代並比較前後數據。'], quiz: l.quiz.filter((_, i) => i !== 1) });
  ['concepts', 'explain', 'trouble', 'challenge', 'quiz', 'wiringNote', 'analysis', 'derive', 'ask'].forEach(k => { if (t.key !== 'a' && t[k]) o[k] = t[k]; });
  return o;
}
function progress(l0) {
  const l = eff(l0);
  const done = (bucket('steps')[l.stepsKey] || []).filter(Boolean).length;
  return Math.round(done / l.steps.length * 100);
}
const quizBest = id => bucket('quiz')[id];

/* ---------- 導覽 ---------- */
const TOOLS = [['value', '值不值得學'], ['schools', '相近科系參考'], ['parts', '器材盤點'], ['console', '序列埠控制台'], ['sound', '音速分析'], ['led', 'LED 能隙分析'], ['boltz', '波茲曼常數分析'],
  ['portfolio', '學習歷程'], ['interview', '面談教戰'], ['advanced', '進階／Webduino'], ['recorder', '紀錄工具安裝'], ['cloud', '雲端同步（試算表）'], ['report', '']];

function nav(cur) {
  const link = (id, t, extra = '') => `<a href="#${id}"${cur === id ? ' aria-current="page"' : ''}>${icon(id)}<span>${esc(t)}${extra}</span></a>`;
  let h = link('home', '課程地圖') + link('board', '認識板子');
  let stage = '';
  LESSONS.forEach(l => {
    if (l.stage !== stage) { stage = l.stage; h += `<h4>${stage}</h4>`; }
    const p = progress(l);
    h += link(l.id, eff(l).title, p === 100 ? ' <span class="ok">✓</span>' : p ? ` <span class="pct">${p}%</span>` : '');
  });
  h += '<h4>工具與指南</h4>' + TOOLS.map(([i, t]) => link(i, i === 'report' ? reportName() : t)).join('');
  $('nav').innerHTML = h;
}

/* ---------- 接線圖（由接線表自動產生） ---------- */
const PIN_COLOR = p => p === 'GND' ? 'var(--w-gnd)' : (p === '5V' || p === '3.3V') ? 'var(--w-vcc)' : p[0] === 'A' ? 'var(--w-ana)' : 'var(--w-dig)';
function diagram(wiring) {
  const H = 30, G = 14;
  let y = G, body = '';
  wiring.forEach(w => {
    const top = y, h = w.rows.length * H;
    body += `<rect class="box" x="400" y="${top}" width="210" height="${h}" rx="6"/><text class="lbl" x="505" y="${top - 3}" text-anchor="middle">${esc(w.c)}</text>`;
    w.rows.forEach(([pin, term, res]) => {
      const m = y + H / 2;
      body += `<rect class="pin" x="10" y="${y + 4}" width="70" height="${H - 8}" rx="4"/><text x="45" y="${m + 5}" text-anchor="middle">${esc(pin)}</text>`;
      body += `<line x1="80" y1="${m}" x2="400" y2="${m}" stroke="${PIN_COLOR(pin)}" stroke-width="3"/>`;
      if (res) body += `<rect class="res" x="205" y="${m - 10}" width="64" height="20" rx="3"/><text x="237" y="${m + 5}" text-anchor="middle">${esc(res)}</text>`;
      body += `<text x="410" y="${m + 5}">${esc(term)}</text>`;
      y += H;
    });
    y += G + 8;
  });
  return `<div class="scroll"><svg class="wire" viewBox="0 0 620 ${y}" role="img" aria-label="接線圖，內容同下方接線表">${body}</svg></div>`;
}

/* ---------- 程式碼 ---------- */
function codeBlock(key) {
  return `<div class="code"><div><span>${key}.ino</span><button type="button" data-copy="${key}">複製</button></div><pre><code>${esc(SKETCHES[key] || '')}</code></pre></div>`;
}
document.addEventListener('click', async e => {
  const key = e.target.dataset && e.target.dataset.copy;
  if (!key) return;
  const text = key === '_report' ? $('reporttext').value : SKETCHES[key];
  try { await navigator.clipboard.writeText(text); e.target.textContent = '已複製'; }
  catch (err) {
    const t = key === '_report' ? $('reporttext') : e.target.closest('.code').querySelector('code');
    const r = document.createRange(); r.selectNodeContents(t);
    if (t.select) t.select(); else { getSelection().removeAllRanges(); getSelection().addRange(r); }
    e.target.textContent = '請按 Ctrl+C';
  }
});

/* ---------- 學生自己的程式備份 ---------- */
const CODE_MAX = 20000;
function codeBackup(l) {
  const c = bucket('code')[l.stepsKey] || {};
  const where = window.claude && window.claude.use ? '儲存後跟著帳號同步到雲端。'
    : SYNC.config().code ? '儲存後自動備份到試算表的「程式」工作表，每一版都會留著。'
    : '尚未設定雲端同步，目前<b>只存在這個瀏覽器</b>。<a href="#cloud">前往設定</a>';
  return `<div class="card"><b>我的程式備份</b><p>${where}</p>
    <p>在 Arduino IDE 按 Ctrl+S 存檔，再選那個 .ino 檔（通常在「文件 → Arduino」裡）；也可以把程式貼到下面的框。</p>
    <p><label for="codefile">選 .ino 檔</label> <input id="codefile" type="file" accept=".ino,.txt"></p>
    <textarea id="mycode" rows="8" spellcheck="false" aria-label="我的程式">${esc(c.text || '')}</textarea>
    <p><button type="button" id="savecode">儲存這一版</button> <span id="codemsg" role="status">${c.at ? '上次儲存：' + new Date(c.at).toLocaleString('zh-TW') : ''}</span></p></div>`;
}
function bindCodeBackup(l) {
  const put = () => {
    const text = $('mycode').value, msg = t => { $('codemsg').textContent = t; };
    if (!text.trim()) return msg('沒有內容，未儲存。');
    if (text.length > CODE_MAX) return msg('超過 ' + CODE_MAX + ' 字，未儲存。');
    bucket('code')[l.stepsKey] = { text, at: Date.now() }; save(); msg('已儲存：' + new Date().toLocaleString('zh-TW'));
  };
  $('savecode').onclick = put;
  $('codefile').onchange = async e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > CODE_MAX * 4) { $('codemsg').textContent = '檔案太大，請確認選的是 .ino 檔。'; return; }
    $('mycode').value = await f.text(); put(); e.target.value = '';
  };
}

/* ---------- 課程頁 ---------- */
function lessonPage(base) {
  const l = eff(base);
  const i = LESSONS.indexOf(base), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  const li = a => a.map(x => `<li>${x}</li>`).join('');
  const checked = bucket('steps')[l.stepsKey] || [];
  const teacher = S.mode === 'teacher';
  const pass = S.pass[l.id] || {};
  const rec = S.url ? `<p><a class="btn" target="_blank" rel="noopener" href="${esc(S.url)}?l=${l.id}&m=${S.mode}">開啟紀錄工具（本課）</a></p>`
    : '<p class="src">尚未設定紀錄工具網址，請到「<a href="#recorder">紀錄工具安裝</a>」。</p>';

  const head = (n, t) => `<h3 id="s${n}"><span class="num">${n}</span>${t}</h3>`;
  const jumps = ['準備器材', '懂觀念', '接線', '動手做', '程式', '卡住了', '小測驗', '做紀錄'];
  $('view').innerHTML = `
  <div class="hero lesson-hero"><div class="big" aria-hidden="true">${ICON[l.id]}</div><div>
    <p class="src">${l.stage}・大約 ${l.hours} 小時</p><h2>${l.title}</h2><p class="lead">${l.goal}</p></div></div>
  <div class="jumps" aria-label="跳到本課段落">${jumps.map((t, n) => `<button type="button" data-jump="s${n + 1}">${n + 1} ${t}</button>`).join('')}</div>
  ${l.theme ? chooser() : ''}
  ${l.id === 'l0' ? '<p class="note">🧭 第一次玩板子嗎？先花幾分鐘<a href="#board">認識板子</a>。</p>' : ''}
  ${head(1, '先把器材找齊')}<p class="src">有 ✓ 的是器材盤點裡你已經有的。</p><ul class="chips">${l.parts.map(p => `<li${has(p) ? ' class="have"' : ''}>${partName(p)}</li>`).join('')}</ul>
  ${l.libs ? `<p><b>還要在 Arduino IDE 安裝這些函式庫：</b></p><ul>${li(l.libs)}</ul>` : ''}
  ${head(2, '先搞懂這幾件事')}${l.concepts.map(([t, d]) => `<div class="card"><b>${t}</b><p>${d}</p></div>`).join('')}
  ${l.derive ? `<p><b>一步步推導：</b>先自己想，再點開對照。</p>${l.derive.map(([t, d], n) => `<details><summary>${n + 1}. ${t}</summary><p>${d}</p></details>`).join('')}` : ''}
  ${head(3, '照著圖接線')}<p class="warn">🔌 接線或改線之前，先把 USB 拔掉。</p>${diagram(l.wiring)}
  <div class="tbl"><table><tr><th>元件</th><th>元件端子</th><th>Arduino</th><th>串聯電阻</th></tr>
  ${l.wiring.map(w => w.rows.map(r => `<tr><td>${w.c}</td><td>${r[1]}</td><td><b>${r[0]}</b></td><td>${r[2] || '—'}</td></tr>`).join('')).join('')}</table></div>
  ${l.wiringNote ? `<p class="note">${l.wiringNote}</p>` : ''}
  ${head(4, '一步一步做，做完就打勾')}<p class="stepbar"><progress id="stepp" max="${l.steps.length}" value="0"></progress> <span id="stept" role="status"></span></p>
  <ol class="steps">${l.steps.map((s, k) => `<li><label><input type="checkbox" data-step="${k}"${checked[k] ? ' checked' : ''}><span>${s}</span></label></li>`).join('')}</ol>
  ${l.sketches.length ? `${head(5, '把程式傳進板子')}<p class="src">按「複製」，貼到 Arduino IDE，再按左上角的 → 上傳。</p>${l.sketches.map(codeBlock).join('')}
  <div class="tbl"><table><tr><th>關鍵寫法</th><th>白話意思</th></tr>${l.explain.map(([c, d]) => `<tr><td><code>${esc(c)}</code></td><td>${d}</td></tr>`).join('')}</table></div>
  ${codeBackup(l)}` : `${head(5, '這個專題不用寫程式')}<p class="note">UNO 只當 5V 電源，接上 USB 就可以量測。</p>`}
  ${l.analysis ? `<p><a class="btn primary" href="#${l.analysis}">📈 開啟數據分析工具</a></p>` : ''}
  ${head(6, '卡住了？點開看看')}<p class="src">卡住很正常，解決它的過程就是很好的學習紀錄。</p>${l.trouble.map(([p, f]) => `<details><summary>${p}</summary><p>${f}</p></details>`).join('')}
  <h3>💪 行有餘力，挑戰看看</h3><ul>${li(l.challenge)}</ul>
  ${head(7, '小測驗：考考自己')}<form id="quiz"></form>
  ${l.ask ? `<h3>🎤 面試可能這樣追問</h3><ul>${li(l.ask)}</ul>` : ''}
  ${head(8, '把今天的成果記下來')}<ul>${li(l.record)}</ul>${rec}
  <label for="note">我的筆記：看到什麼現象？為什麼？怎麼改好的？</label>
  <textarea id="note" rows="5" placeholder="例：綠燈一直不亮，後來發現長短腳接反了。">${esc(bucket('notes')[l.id] || '')}</textarea>
  ${teacher ? `<div class="teach"><h3>👩‍🏫 老師試做筆記</h3><ul>${li(l.teacher)}</ul>
    <label class="inline"><input type="checkbox" id="pass"${pass.ok ? ' checked' : ''}> 我已親自接線、上傳、功能正常（試做通過）</label>
    <label for="mins">實際花費（分鐘）</label><input id="mins" type="number" min="0" value="${esc(pass.mins || '')}">
    <label for="tnote">學生可能卡住的地方</label><textarea id="tnote" rows="3">${esc(pass.note || '')}</textarea></div>` : ''}
  <p class="pager">${prev ? `<a class="btn" href="#${prev.id}">← ${prev.title}</a>` : '<span></span>'}${next ? `<a class="btn primary" href="#${next.id}">下一課：${next.title} →</a>` : ''}</p>`;

  const stepInfo = () => {
    const n = $('view').querySelectorAll('[data-step]:checked').length;
    $('stepp').value = n;
    $('stept').textContent = n === l.steps.length ? '🎉 全部完成！接著做小測驗。' : `完成 ${n} / ${l.steps.length} 步`;
  };
  stepInfo();
  $('view').querySelectorAll('[data-jump]').forEach(b => b.onclick = () => $(b.dataset.jump).scrollIntoView({ behavior: 'smooth' }));
  $('view').querySelectorAll('[data-step]').forEach(c => c.onchange = () => {
    const a = bucket('steps')[l.stepsKey] || [];
    a[+c.dataset.step] = c.checked; bucket('steps')[l.stepsKey] = a; save(); nav(l.id); stepInfo();
  });
  $('note').oninput = e => { bucket('notes')[l.id] = e.target.value; save(); };
  if (teacher) {
    const put = () => { S.pass[l.id] = { ok: $('pass').checked, mins: $('mins').value, note: $('tnote').value, date: new Date().toLocaleDateString('zh-TW') }; save(); };
    $('pass').onchange = $('mins').oninput = $('tnote').oninput = put;
  }
  $('view').querySelectorAll('[data-theme]').forEach(b => b.onclick = () => { S.theme[S.mode] = b.dataset.theme; save(); const y = scrollY; lessonPage(base); nav(base.id); scrollTo(0, y); });
  if (l.sketches.length) bindCodeBackup(l);
  quiz(l);
}

const GROUPS = [['make', '🛠️ 喜歡動手做、解決生活問題', '做出真的能用的裝置。需要接觸程式。'],
  ['measure', '🔬 喜歡量測、像研究員一樣找答案', '重點是數據和分析，程式大多現成。'],
  ['theory', '🧮 喜歡推導、算數學物理，不太想寫程式', '重點是推導和計算，實驗只用來驗證。']];
const OTHERS = [['太陽能板在不同光照、角度下的最大功率', '同屬半導體，貼近能源議題。需另購太陽能板。', '中'],
  ['LED 導通電壓隨溫度的變化', '適合接在「LED 的顏色」後面當第二階段。', '中'],
  ['用 Python 模擬量子井的能階', '很貼近電子物理，但要真的懂才撐得住追問，也要寫程式。', '高'],
  ['粒子在盒子裡：量子點為什麼越小越偏藍', '純推導，不用器材。沒有自己的數據，容易像讀書報告。', '中高'],
  ['先修大學普物，寫自己的筆記與解題', '不用器材，適合偏理論的人。', '中'],
  ['用手機感測器做力學或磁場實驗', '最快上手，但做的人多。', '低']];
function chooser() {
  const card = (t, i) => `<div class="card theme${t.key === themeKey() ? ' on' : ''}"><small>${t.tag}</small><b>${'ABCDEFG'[i]}. ${t.name}</b>
    <p>${t.pain}</p><p class="src">程式：${t.code}<br>物理：${t.physics}<br>成效指標：${t.metric}<br>難度：${t.level}・約 ${t.hours} 小時<br>加購：${t.buy}</p><p class="src">${t.fit}</p>
    <button type="button" data-theme="${t.key}" aria-pressed="${t.key === themeKey()}">${t.key === themeKey() ? '✓ 已選' : '選這個'}</button></div>`;
  return `<div class="note"><b>怎麼選？先問自己三件事</b>
    <ol><li>哪一刻最讓你開心：做出會動的東西、量到漂亮的數據，還是推出一個式子？</li><li>願意花時間寫程式嗎？</li><li>有多少時間？時間少就做「認識板子 → 第 0～2 課 → 一個專題」。</li></ol>
    <p>選自己真的好奇的那一題。有自己的問題、自己量的數據、說得出哪裡不準，比題目少見更重要。</p></div>
    ${GROUPS.map(([g, name, d]) => `<h3>${name}</h3><p class="src">${d}</p><div class="grid">${THEMES.map((t, i) => t.group === g ? card(t, i) : '').join('')}</div>`).join('')}
    <details><summary>還沒有喜歡的？看看其他方向（本站沒有逐步教學）</summary><div class="tbl"><table><tr><th>題目</th><th>特色</th><th>難度</th></tr>${OTHERS.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div></details>`;
}

function quiz(l) {
  const f = $('quiz');
  const items = l.quiz.map(([q, opts, why]) => {
    const order = opts.map((t, k) => ({ t, ok: k === 0 }));
    for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
    return { q, why, order };
  });
  const best = quizBest(l.id);
  f.innerHTML = (best != null ? `<p class="src">最高紀錄：${best} / ${l.quiz.length}</p>` : '') +
    items.map((it, n) => `<fieldset><legend>${n + 1}. ${esc(it.q)}</legend>${it.order.map((o, k) => `<label class="inline"><input type="radio" name="q${n}" value="${k}"> ${esc(o.t)}</label>`).join('')}<p class="why" hidden></p></fieldset>`).join('') +
    '<p><button>交卷</button> <button type="button" id="again">重做</button> <b id="score" role="status"></b></p>';
  f.onsubmit = e => {
    e.preventDefault();
    if (items.some((_, n) => !f.querySelector(`input[name=q${n}]:checked`))) { $('score').textContent = '還有題目沒作答。'; return; }
    let score = 0;
    items.forEach((it, n) => {
      const pick = it.order[+f.querySelector(`input[name=q${n}]:checked`).value];
      const fs = f.querySelectorAll('fieldset')[n], w = fs.querySelector('.why');
      if (pick.ok) score++;
      fs.className = pick.ok ? 'right' : 'wrong';
      w.hidden = false;
      w.textContent = (pick.ok ? '✓ 答對。' : `✗ 正解：${it.order.find(o => o.ok).t}。`) + it.why;
    });
    $('score').textContent = `${score} / ${items.length}` + (score >= items.length - 1 ? '，通過！' : '，回頭看觀念再試一次（最多錯 1 題才通過）。');
    bucket('quiz')[l.id] = Math.max(score, quizBest(l.id) || 0); save();
  };
  $('again').onclick = () => quiz(l);
}

/* ---------- 首頁、器材、報告 ---------- */
function home() {
  const teacher = S.mode === 'teacher';
  const done = LESSONS.filter(l => progress(l) === 100).length;
  const hours = LESSONS.reduce((s, l) => s + l.hours, 0);
  const next = LESSONS.find(l => progress(l) < 100) || LESSONS[LESSONS.length - 1];
  const started = LESSONS.some(l => progress(l) > 0);
  const card = l => {
    const p = progress(l), q = quizBest(l.id);
    const tag = p === 100 ? ['done', '✅ 完成了'] : p ? ['doing', '⏳ 做到 ' + p + '%'] : ['todo', '還沒開始'];
    return `<a class="card link lesson" href="#${l.id}"><span class="big" aria-hidden="true">${ICON[l.id]}</span><b>${eff(l).title}</b><span class="goal">${eff(l).goal}</span>
      <span class="meta"><span class="tag ${tag[0]}">${tag[1]}</span><small>約 ${eff(l).hours} 小時${q != null ? '・測驗 ' + q + ' 分' : ''}${teacher && (S.pass[l.id] || {}).ok ? '・試做通過' : ''}</small></span></a>`;
  };
  const stages = [...new Set(LESSONS.map(l => l.stage))];
  $('view').innerHTML = `
  <div class="hero">
    <h2>${teacher ? '👋 老師好！先自己玩一遍，再帶學生' : '👋 嗨！一起動手做出自己的作品'}</h2>
    <p class="lead">從讓一顆小燈閃爍開始，最後做出能解決生活問題的裝置。不用先會寫程式，照著步驟做就可以。</p>
    <p class="actions"><a class="btn primary" href="#${next.id}">▶ ${started ? '接著做' : '從這裡開始'}：${eff(next).title}</a> <a class="btn" href="#board">🧭 先認識板子</a></p>
    <p class="bar"><progress max="${LESSONS.length}" value="${done}"></progress> 完成 ${done} / ${LESSONS.length} 課・全部約 ${hours} 小時</p>
  </div>
  ${teacher ? `<div class="note"><b>老師試做三步驟</b>
    <ol><li>到「<a href="#parts">器材盤點</a>」對照手邊的實物。</li><li>每一課親自做完，在最下面勾「試做通過」，寫下卡住的地方。</li>
    <li>到「<a href="#report">試做報告</a>」確認都通過，再讓學生開始（右上角身分選「學生」）。</li></ol></div>
  <p class="warn"><b>學生若是高三：</b>116 學測是 2027/1/22–24，考完前請先不要開始。詳見「<a href="#value">值不值得學</a>」。</p>` : ''}
  <h3>每一課怎麼進行？</h3>
  <div class="how"><div class="card"><span class="big" aria-hidden="true">👀</span><b>1. 看懂</b><p>用白話認識原理和零件。</p></div>
    <div class="card"><span class="big" aria-hidden="true">🔌</span><b>2. 動手做</b><p>照圖接線，複製程式，上傳到板子。</p></div>
    <div class="card"><span class="big" aria-hidden="true">📝</span><b>3. 記下來</b><p>做小測驗、拍照、寫下怎麼解決問題。</p></div></div>
  <h3>課程地圖</h3>
  ${stages.map((s, n) => `<section class="stage s${n}"><h4>${s}<small>${STAGE[s] || ''}</small></h4><div class="grid">${LESSONS.filter(l => l.stage === s).map(card).join('')}</div></section>`).join('')}
  <p><a class="btn" href="#c1">🏆 看看期末專題（依興趣挑一個）</a></p>
  ${teacher ? '' : '<p class="src">你是老師、想先試做嗎？<button type="button" id="beteacher" class="textbtn">切換成老師身分</button></p>'}`;
  if (!teacher) $('beteacher').onclick = () => { $('mode').value = 'teacher'; $('mode').onchange({ target: $('mode') }); };
}

function parts() {
  $('view').innerHTML = `<h2>器材盤點</h2>
  <p class="lead">已依你 2026/12/20 的器材照片預先勾選。標「請確認」的請拿起實物核對，有就打勾。</p>
  <p class="warn">收納盒裡有電池盒、裸露線頭和金屬零件混放，可能短路發熱。不用時請取出電池，或把線頭用膠帶包起來。</p>
  <div class="tbl"><table><tr><th>有</th><th>器材</th><th>照片盤點</th><th>用在哪幾課</th></tr>
  ${PARTS.map(([id, n, st, memo]) => `<tr><td><input type="checkbox" data-part="${id}" aria-label="${esc(n)}"${has(id) ? ' checked' : ''}></td><td>${n}</td><td>${{ yes: '有', check: '請確認', no: '沒看到' }[st]}${memo ? '<br><small>' + memo + '</small>' : ''}</td><td>${LESSONS.filter(l => l.parts.includes(id)).map(l => `<a href="#${l.id}">${l.id}</a>`).join(' ') || '—'}</td></tr>`).join('')}
  </table></div>
  <h3>缺件清單</h3><p id="missing"></p>
  <h3>加購優先順序</h3><ol><li>焊接工具（第8課前；也可向學校借）</li><li>三用電表（除錯和實驗二都用得到）</li><li>確認後仍缺的蜂鳴器、光敏電阻、microSD 卡、各阻值電阻</li><li>ESP32 開發板（全部做完想上網時）</li></ol>`;
  const miss = () => $('missing').textContent = PARTS.filter(p => !has(p[0])).map(p => p[1]).join('、') || '都齊了！';
  $('view').querySelectorAll('[data-part]').forEach(c => c.onchange = () => { S.parts[c.dataset.part] = c.checked; save(); miss(); });
  miss();
}

function report() {
  const rows = LESSONS.map(l => ({ l, p: S.pass[l.id] || {} }));
  const n = rows.filter(r => r.p.ok).length;
  const text = `Arduino 課程教師試做報告（通過 ${n}/${LESSONS.length}）\n` + rows.map(({ l, p }) => `${p.ok ? '[通過]' : '[未完成]'} ${l.title}｜${p.mins ? p.mins + ' 分鐘' : '未記時間'}${l.id === 'c1' ? '｜主題：' + eff(l).theme.name : ''}${p.note ? '｜卡點：' + p.note.replace(/\n/g, ' ') : ''}`).join('\n');
  $('view').innerHTML = `<h2>${reportName()}</h2>
  ${S.mode === 'teacher' ? `<p class="lead">已通過 ${n} / ${LESSONS.length} 課。全部通過再交給學生。</p>
  <textarea id="reporttext" rows="18" readonly>${esc(text)}</textarea><p><button type="button" data-copy="_report">複製</button></p>` : '<p class="lead">把目前的進度複製起來保存，需要時貼回來就能接著做。</p>'}
  <h3>備份與還原（搬到另一個網站或瀏覽器時用）</h3>
  <p><button type="button" id="bk">產生備份文字</button> <button type="button" id="rs">用下面的文字還原</button> <b id="bkmsg" role="status"></b></p>
  <textarea id="bktext" rows="5" aria-label="備份文字" placeholder="按「產生備份文字」後全選複製；還原時貼在這裡"></textarea>`;
  $('bk').onclick = () => { $('bktext').value = JSON.stringify(S); $('bktext').select(); $('bkmsg').textContent = '請按 Ctrl+C 複製'; };
  $('rs').onclick = () => {
    let d;
    try { d = JSON.parse($('bktext').value); if (!d || !d.steps || !d.notes) throw 0; }
    catch (e) { $('bkmsg').textContent = '這不是備份文字。'; return; }
    SYNC.merge(S, d, true); save(); $('mode').value = S.mode; report(); nav('report'); $('bkmsg').textContent = '已還原。';
  };
}

/* ---------- 面談練習 ---------- */
let timer = 0;
function interview() {
  $('view').innerHTML = PAGES.interview;
  let last = -1;
  $('qbank').innerHTML = QUESTIONS.map(([c, q, h, f]) => `<details><summary><small>${c}</small> ${esc(q)}</summary><p>${esc(h)}</p><p class="src">追問：${esc(f)}</p></details>`).join('');
  $('qnext').onclick = () => {
    let i; do { i = Math.floor(Math.random() * QUESTIONS.length); } while (i === last);
    last = i;
    const [c, q, h, f] = QUESTIONS[i];
    $('qcat').textContent = c; $('qtext').textContent = q; $('qhint').textContent = `${h}　追問：${f}`;
    $('qhint').parentElement.open = false; clearInterval(timer); $('qclock').textContent = '';
  };
  $('qtimer').onclick = () => {
    clearInterval(timer);
    let s = 60; $('qclock').textContent = s + ' 秒';
    timer = setInterval(() => { s--; $('qclock').textContent = s > 0 ? s + ' 秒' : '時間到'; if (s <= 0) clearInterval(timer); }, 1000);
  };
}

/* ---------- 試算表同步設定 ---------- */
function cloudPage() {
  $('view').innerHTML = PAGES.cloud;
  const form = $('cform');
  if (window.claude && window.claude.use) { form.innerHTML = '<p class="note">你現在用的是 claude.ai 線上版，進度會跟著帳號自動同步，不用設定。下面的試算表同步用於 GitHub 版與本機版。</p>'; return; }
  const cfg = SYNC.config(), msg = t => { $('cmsg').textContent = t; };
  $('curl').value = cfg.url || ''; $('ccode').value = cfg.code || '';
  $('cout').hidden = !cfg.code;
  $('csave').onclick = async () => {
    const url = $('curl').value.trim().split('?')[0], code = $('ccode').value.trim();
    if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(url) && !/^http:\/\/127\.0\.0\.1/.test(url)) return msg('網址應為 https://script.google.com/…/exec');
    if (!code) return msg('請輸入同步碼。');
    msg('測試連線中…');
    try { await SYNC.connect(url, code); location.reload(); }
    catch (e) { msg('連不上：' + e.message); }
  };
  $('cout').onclick = async () => {
    msg('儲存中…');
    try { await SYNC.logout(); location.reload(); }
    catch (e) { msg('還沒存到試算表，為避免遺失，沒有清除。'); }
  };
}

// 給老師在試算表看的摘要
function summary() {
  const done = LESSONS.filter(l => progress(l) === 100).length;
  return (S.mode === 'teacher' ? '教師' : '學生') + ` 完成 ${done}/${LESSONS.length} 課｜` +
    LESSONS.filter(l => progress(l) || quizBest(l.id) != null).map(l => `${l.id} ${progress(l)}%${quizBest(l.id) != null ? ' 測驗' + quizBest(l.id) : ''}`).join('、');
}

/* ---------- 路由 ---------- */
function render() {
  clearInterval(timer);
  const h = location.hash.slice(1) || 'home';
  const lesson = LESSONS.find(l => l.id === h);
  if (lesson) lessonPage(lesson);
  else if (h === 'board') { BOARD.render($('view')); quiz({ id: 'board', quiz: BOARD.quiz }); }
  else if (h === 'parts') parts();
  else if (h === 'report') report();
  else if (h === 'cloud') cloudPage();
  else if (h === 'interview') interview();
  else if (h === 'console') TOOLSET.console($('view'));
  else if (h === 'sound') TOOLSET.sound($('view'), bucket('data'), save);
  else if (h === 'led') TOOLSET.led($('view'), bucket('data'), save);
  else if (h === 'boltz') TOOLSET.boltz($('view'), bucket('data'), save);
  else if (PAGES[h]) {
    $('view').innerHTML = PAGES[h].replace(/\{\{(\w+)\}\}/g, (_, k) => codeBlock(k));
    $('view').querySelectorAll('[data-jump]').forEach(b => b.onclick = () => $(b.dataset.jump).scrollIntoView({ behavior: 'smooth' }));
  }
  else home();
  if (h === 'recorder') {
    $('recurl').value = S.url;
    $('recurl').oninput = e => {
      const v = e.target.value.trim().split('?')[0];
      const ok = /^https:\/\/script\.google\.com\/.+\/exec$/.test(v);
      S.url = ok ? v : ''; save();
      $('recmsg').textContent = !v ? '' : ok ? '已儲存。各課頁面會出現「開啟紀錄工具」按鈕。' : '網址應為 https://script.google.com/…/exec';
    };
  }
  nav(h);
  document.body.classList.remove('open');
  scrollTo(0, 0);
}

$('mode').value = S.mode;
$('mode').onchange = e => { S.mode = e.target.value; save(); render(); };
$('menu').onclick = () => document.body.classList.toggle('open');
addEventListener('hashchange', render);
render();
// 收到另一台裝置的資料後重畫；正在打字時不打斷
SYNC.start(() => S, () => {
  store();
  $('mode').value = S.mode;
  const f = document.activeElement;
  if (f && /^(TEXTAREA|INPUT)$/.test(f.tagName) && !/^(checkbox|radio)$/.test(f.type)) nav(location.hash.slice(1) || 'home');
  else { const y = scrollY; render(); scrollTo(0, y); }
}, summary);
})();
