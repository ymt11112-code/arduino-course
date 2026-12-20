// 工具：序列埠控制台、音速分析、LED 能隙分析、波茲曼常數
(() => {
const $ = id => document.getElementById(id);

/* 最小平方直線 y = m x + b，回傳斜率、截距、各自的標準誤差與 R² */
function fit(pts) {
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
  let sxx = 0, sxy = 0, syy = 0;
  pts.forEach(([x, y]) => { sxx += (x - mx) ** 2; sxy += (x - mx) * (y - my); syy += (y - my) ** 2; });
  if (!sxx) return null;
  const m = sxy / sxx, b = my - m * mx;
  const sse = pts.reduce((s, [x, y]) => s + (y - m * x - b) ** 2, 0);
  const se = n > 2 ? Math.sqrt(sse / (n - 2) / sxx) : NaN;
  return { m, b, se, r2: syy ? 1 - sse / syy : 1 };
}
const parse = text => text.split('\n').map(l => l.trim().split(/[\s,，\t]+/).map(Number)).filter(a => a.length >= 2 && a.slice(0, 2).every(Number.isFinite));

/* 單一系列散佈圖＋擬合線 */
function plot(pts, line, xl, yl) {
  const W = 620, H = 360, L = 64, R = 16, T = 16, B = 48;
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const px = (x1 - x0) * 0.08 || 1, py = (y1 - y0) * 0.08 || 1;
  x0 -= px; x1 += px; y0 -= py; y1 += py;
  const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => H - B - (y - y0) / (y1 - y0) * (H - T - B);
  const f = v => Math.abs(v) >= 100 ? v.toFixed(0) : +v.toPrecision(3);
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const x = x0 + (x1 - x0) * i / 4, y = y0 + (y1 - y0) * i / 4;
    g += `<line class="gridline" x1="${L}" y1="${Y(y)}" x2="${W - R}" y2="${Y(y)}"/><text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${f(y)}</text><text x="${X(x)}" y="${H - B + 18}" text-anchor="middle">${f(x)}</text>`;
  }
  if (line) g += `<line class="fitline" x1="${X(x0)}" y1="${Y(line.m * x0 + line.b)}" x2="${X(x1)}" y2="${Y(line.m * x1 + line.b)}" clip-path="url(#clip)"/>`;
  g += pts.map(([x, y]) => `<circle class="dot" cx="${X(x)}" cy="${Y(y)}" r="5"><title>${xl}：${x}\n${yl}：${y}</title></circle>`).join('');
  return `<div class="scroll"><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${yl} 對 ${xl} 的散佈圖">
  <clipPath id="clip"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}"/></clipPath>${g}
  <text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle">${xl}</text><text transform="translate(14 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">${yl}</text></svg></div>
  <p class="src">圓點：你的量測值；直線：最小平方擬合。滑到點上可看數值。</p>`;
}

function sound(view, store, save) {
  view.innerHTML = `<h2>音速分析（實驗一）</h2>
  <p class="lead">每行一筆：<b>距離(cm) 平均時間(µs)</b>，用空格、逗號或直接從試算表貼上。至少 3 筆。</p>
  <textarea id="sd" rows="10" placeholder="例（格式示意，請換成自己的數據）&#10;10 590&#10;20 1170"></textarea>
  <label for="temp">實驗時溫度 (°C)</label><input id="temp" type="number" step="0.1">
  <div id="out"></div>`;
  $('sd').value = store.sound || ''; $('temp').value = store.temp || '';
  const run = e => {
    if (e) { store.sound = $('sd').value; store.temp = $('temp').value; save(); }
    const raw = parse($('sd').value);
    if (raw.length < 3) { $('out').innerHTML = `<p class="src">目前 ${raw.length} 筆，至少需要 3 筆。</p>`; return; }
    const pts = raw.map(([cm, us]) => [+(cm * 2 / 100).toFixed(4), us]);   // 來回距離(m), 時間(µs)
    const r = fit(pts);
    if (!r || r.m <= 0) { $('out').innerHTML = '<p class="warn">距離要有變化，且時間應隨距離增加。</p>'; return; }
    const v = 1e6 / r.m, dv = v * r.se / r.m;
    const T = parseFloat($('temp').value), th = 331.3 + 0.606 * T;
    $('out').innerHTML = `<div class="stats"><div><small>實驗音速</small><b>${v.toFixed(1)} ± ${dv.toFixed(1)} m/s</b></div>
    <div><small>理論值</small><b>${Number.isFinite(T) ? th.toFixed(1) + ' m/s' : '請填溫度'}</b></div>
    <div><small>相差</small><b>${Number.isFinite(T) ? ((v - th) / th * 100).toFixed(1) + ' %' : '—'}</b></div>
    <div><small>截距 t₀</small><b>${r.b.toFixed(1)} µs</b></div><div><small>R²</small><b>${r.r2.toFixed(5)}</b></div></div>
    <p class="src">± 是斜率的 1 倍標準誤差換算而得，未含量尺與溫度的不確定度。</p>${plot(pts, r, '來回距離 (m)', '飛行時間 (µs)')}`;
  };
  $('sd').oninput = $('temp').oninput = run;
  run();
}

const COLORS = [['red', '紅', 625], ['yellow', '黃', 590], ['green', '綠', 525], ['blue', '藍', 470]];
function led(view, store, save) {
  store.led = store.led || {};
  view.innerHTML = `<h2>LED 能隙分析（實驗二）</h2>
  <p class="lead">每行一筆：<b>V_LED(V) I(mA)</b>，可直接貼序列埠輸出。只有電流大於下限的點用來做直線外推。</p>
  <label for="imin">外推使用的電流下限 (mA)</label><input id="imin" type="number" step="0.1" value="${store.led.imin || 0.8}">
  ${COLORS.map(([k, n, w]) => `<div class="card"><b>${n}色 LED</b><label for="w-${k}">波長 (nm)，預設為典型值，請改成你量的或規格值</label><input id="w-${k}" type="number" value="${store.led['w' + k] || w}">
  <label for="d-${k}">數據</label><textarea id="d-${k}" rows="6"></textarea><div id="o-${k}"></div></div>`).join('')}
  <h3>V₀ 對 1/λ</h3><div id="out"></div>`;
  COLORS.forEach(([k]) => $('d-' + k).value = store.led[k] || '');
  const run = e => {
    const imin = parseFloat($('imin').value) || 0;
    if (e) store.led.imin = $('imin').value;
    const final = [];
    COLORS.forEach(([k, n]) => {
      if (e) { store.led[k] = $('d-' + k).value; store.led['w' + k] = $('w-' + k).value; }
      const pts = parse($('d-' + k).value);
      const use = pts.filter(p => p[1] >= imin), r = use.length >= 3 ? fit(use) : null;
      if (!pts.length) { $('o-' + k).innerHTML = ''; return; }
      if (!r || r.m <= 0) { $('o-' + k).innerHTML = `<p class="src">電流 ≥ ${imin} mA 的點需至少 3 筆。</p>` + plot(pts, null, 'V_LED (V)', 'I (mA)'); return; }
      const v0 = -r.b / r.m, wl = parseFloat($('w-' + k).value);
      $('o-' + k).innerHTML = `<p>外推導通電壓 <b>V₀ = ${v0.toFixed(2)} V</b>（用 ${use.length} 點）</p>` + plot(pts, r, 'V_LED (V)', 'I (mA)');
      if (wl > 0) final.push([+(1000 / wl).toFixed(4), +v0.toFixed(3), n]);   // 1/µm, V
    });
    if (e) save();
    const r = final.length >= 3 ? fit(final) : null;
    if (!r) { $('out').innerHTML = '<p class="src">完成至少 3 種顏色後顯示。</p>'; return; }
    const hce = r.m * 1e-6, h = hce * 1.602e-19 / 2.998e8;
    $('out').innerHTML = `<div class="stats"><div><small>斜率 hc/e</small><b>${(hce * 1e6).toFixed(2)} ×10⁻⁶ V·m</b></div><div><small>估計普朗克常數</small><b>${(h * 1e34).toFixed(2)} ×10⁻³⁴ J·s</b></div>
    <div><small>與公認值 6.63 的差距</small><b>${(Math.abs(h * 1e34 - 6.626) / 6.626 * 100).toFixed(1)} %</b></div><div><small>R²</small><b>${r.r2.toFixed(3)}</b></div></div>
    ${plot(final, r, '1/λ (1/µm)', 'V₀ (V)')}<div class="tbl"><table><tr><th>顏色</th><th>1/λ (1/µm)</th><th>V₀ (V)</th></tr>${final.map(p => `<tr><td>${p[2]}</td><td>${p[0]}</td><td>${p[1]}</td></tr>`).join('')}</table></div>`;
  };
  view.oninput = null;
  ['imin', ...COLORS.flatMap(([k]) => ['w-' + k, 'd-' + k])].forEach(id => $(id).onchange = run);
  run();
}

/* ---------- 波茲曼常數 ---------- */
function boltz(view, store, save) {
  view.innerHTML = `<h2>波茲曼常數分析</h2>
  <p class="lead">每行一筆：<b>電阻(kΩ) 電晶體電壓(V)</b>，用空格、逗號或直接從試算表貼上。至少 4 筆。</p>
  <textarea id="bd" rows="10" aria-label="量測數據" placeholder="例（格式示意，請換成自己的數據）&#10;10 0.62&#10;100 0.56"></textarea>
  <label for="bvs">5V 腳實際電壓 (V)</label><input id="bvs" type="number" step="0.001">
  <label for="btemp">室溫 (°C)</label><input id="btemp" type="number" step="0.1">
  <label for="brm">電表量電壓時的內阻 (MΩ)，填 0 表示不修正</label><input id="brm" type="number" step="1">
  <div id="out"></div>`;
  const ids = { bd: 'boltz', bvs: 'bvs', btemp: 'btemp', brm: 'brm' };
  Object.entries(ids).forEach(([id, k]) => $(id).value = store[k] !== undefined ? store[k] : id === 'brm' ? '10' : '');
  const run = e => {
    if (e) { Object.entries(ids).forEach(([id, k]) => store[k] = $(id).value); save(); }
    const vs = parseFloat($('bvs').value), T = parseFloat($('btemp').value) + 273.15, rm = parseFloat($('brm').value) || 0;
    const say = t => { $('out').innerHTML = `<p class="src">${t}</p>`; };
    if (!(vs > 0) || !(T > 0)) return say('請填 5V 腳電壓和室溫。');
    const pts = parse($('bd').value).map(([rk, v]) => {
      const I = (vs - v) / (rk * 1000) - (rm ? v / (rm * 1e6) : 0);    // 流進電晶體的電流 (A)
      return rk > 0 && I > 0 ? [v, +Math.log(I).toFixed(5)] : null;
    }).filter(Boolean);
    if (pts.length < 4) return say(`可用的數據 ${pts.length} 筆，至少需要 4 筆。`);
    const r = fit(pts);
    if (!r || r.m <= 0) return say('電壓應隨電阻變大而降低，請檢查欄位順序。');
    const k = 1.602176634e-19 / (r.m * T), dk = k * r.se / r.m, ref = 1.380649e-23;
    $('out').innerHTML = `<div class="stats"><div><small>斜率 q/kT</small><b>${r.m.toFixed(2)} 1/V</b></div>
    <div><small>波茲曼常數 k</small><b>${(k * 1e23).toFixed(3)} ± ${(dk * 1e23).toFixed(3)} ×10⁻²³ J/K</b></div>
    <div><small>和公認值 1.381 的差距</small><b>${(Math.abs(k - ref) / ref * 100).toFixed(1)} %</b></div>
    <div><small>電流 10 倍的電壓差</small><b>${(Math.LN10 / r.m * 1000).toFixed(1)} mV</b></div><div><small>R²</small><b>${r.r2.toFixed(5)}</b></div></div>
    <p class="src">± 只來自斜率的 1 倍標準誤差，還要自己加上溫度的不確定度。</p>${plot(pts, r, '電壓 V (V)', 'ln I（I 以安培計）')}`;
  };
  Object.keys(ids).forEach(id => $(id).oninput = run);
  run();
}

/* ---------- 序列埠控制台（Web Serial） ---------- */
let port = null, writer = null, reader = null, lines = [], series = [], buffer = '';
let labels = [];

function speak(t) {
  if (!('speechSynthesis' in window) || !$('voice') || !$('voice').checked) return;
  const u = new SpeechSynthesisUtterance(t); u.lang = 'zh-TW';
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function spark(values, label) {
  const W = 300, H = 90;
  let lo = Math.min(...values), hi = Math.max(...values);
  if (lo === hi) { lo -= 1; hi += 1; }
  const pts = values.map((v, i) => `${(i / Math.max(1, values.length - 1) * W).toFixed(1)},${(H - 6 - (v - lo) / (hi - lo) * (H - 12)).toFixed(1)}`).join(' ');
  return `<div class="spark"><small>${label.replace(/[<>&]/g, '')}</small><b>${values[values.length - 1]}</b><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${pts}"/></svg><small>最小 ${lo}　最大 ${hi}</small></div>`;
}
function handle(line) {
  lines.push(line); if (lines.length > 200) lines.shift();
  if (line.startsWith('LABELS:')) { labels = line.slice(7).split(','); series = []; }
  if (line.startsWith('SAY:')) speak(line.slice(4));
  if (line.startsWith('DATA:')) {
    const v = line.slice(5).split(',').map(Number);
    if (v.every(Number.isFinite)) { series.push(v); if (series.length > 120) series.shift(); }
  }
  show();
}
function show() {
  const log = $('log'); if (!log) return;
  log.textContent = lines.join('\n'); log.scrollTop = log.scrollHeight;
  const n = series.length ? series[series.length - 1].length : 0;
  const same = series.filter(r => r.length === n);
  $('charts').innerHTML = Array.from({ length: n }, (_, i) => spark(same.map(r => r[i]), labels[i] || '欄位' + (i + 1))).join('');
  $('state').textContent = port ? '已連接' : '未連接';
}
async function disconnect() {
  const p = port; port = null;
  try { if (reader) await reader.cancel(); } catch (e) {}
  try { if (writer) writer.releaseLock(); } catch (e) {}
  writer = reader = null;
  try { if (p) await p.close(); } catch (e) {}
  show();
}
async function connect() {
  try {
    const p = await navigator.serial.requestPort();
    await p.open({ baudRate: 9600 });
    port = p; writer = p.writable.getWriter(); show();
    const dec = new TextDecoder();
    reader = p.readable.getReader();
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += dec.decode(value, { stream: true });
        const parts = buffer.split('\n'); buffer = parts.pop();
        parts.forEach(s => handle(s.trim()));
      }
    } finally { if (reader) reader.releaseLock(); }
  } catch (e) {
    handle('［連接失敗或中斷］' + e.message + '（請確認已關閉 Arduino IDE 的序列埠監控視窗）');
    await disconnect();
  }
}
const send = async t => { if (writer) { await writer.write(new TextEncoder().encode(t + '\n')); handle('→ ' + t); } };

function consolePage(view) {
  const ok = 'serial' in navigator;
  view.innerHTML = `<h2>序列埠控制台</h2>
  <p class="lead">第9課與總整專題使用。連接狀態：<b id="state">未連接</b></p>
  ${ok ? '' : '<p class="warn">這個瀏覽器不支援 Web Serial。請用電腦版 Chrome 或 Edge。</p>'}
  <p class="note">claude.ai 線上版無法連接序列埠；要用這個功能，請把網站資料夾下載到電腦，用 Chrome／Edge 開 index.html。連接前先關閉 Arduino IDE 的監控視窗。</p>
  <p><button type="button" id="con"${ok ? '' : ' disabled'}>連接板子</button> <button type="button" id="dis">中斷</button>
  <button type="button" id="on">開燈</button> <button type="button" id="off">關燈</button> <button type="button" id="test">測試語音</button></p>
  <label class="inline"><input type="checkbox" id="voice" checked> 唸出 SAY: 開頭的訊息</label>
  <div id="charts" class="sparks"></div><pre id="log" class="log" aria-live="polite"></pre>`;
  $('con').onclick = () => { if (!port) connect(); };
  $('dis').onclick = disconnect;
  $('on').onclick = () => send('LED:1');
  $('off').onclick = () => send('LED:0');
  $('test').onclick = () => speak('語音測試，你好');
  show();
}

window.TOOLSET = { sound, led, boltz, console: consolePage };
})();
