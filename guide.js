// 升學、歷程、面談、進階等說明頁。招生資訊查證日期：2026-12-20。
const CAC = 'https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_013192.htm?v=1.0';
const NYCU_PDF = 'https://aa.nycu.edu.tw/userfiles/aach/files/20260109091255959.pdf';
const NYCU_PAGE = 'https://aa.nycu.edu.tw/aa/ch/app/data/view?module=nycu0073&id=4476&serno=300f531d-fa52-4dae-8a39-b263ab64be48';
const CEEC = 'https://www.ceec.edu.tw/';
const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

window.PAGES = {};

PAGES.value = `
<h2>值不值得投資時間？</h2>
<p class="lead"><b>值得，但有兩個條件：</b>不能擠掉學測與物理數學成績；作品要做到「量測、分析、解決問題」，只讓燈閃爍不足以讓人看出差別。</p>
<h3>交大電物（電子物理組 013192）116 學年度</h3>
<div class="tbl"><table>
<tr><th>項目</th><th>官方內容</th></tr>
<tr><td>名額</td><td>11 人（預計甄試 50 人）</td></tr>
<tr><td>學測檢定</td><td>國文、數A、自然 皆須前標</td></tr>
<tr><td>第一階段篩選</td><td>國文、數A、自然，倍率 4.5（篩選順序以簡章為準）</td></tr>
<tr><td>甄選總成績</td><td><b>學測 50%</b>（國×1、數A×2、自×2）<br><b>審查資料 45%</b><br><b>性向測驗（團體面談）5%</b>，未參加不予錄取</td></tr>
<tr><td>審查項目</td><td>修課紀錄、自然科學探究與實作成果、自主學習、社團、幹部、特殊優良表現、多元表現綜整心得、學習歷程反思、就讀動機、學習計畫</td></tr>
<tr><td>日期</td><td>資料繳交截止 2027/5/4，甄試 5/19，榜示 5/28</td></tr>
</table></div>
<p class="src">來源：${a(CAC, '大學甄選入學委員會 116 校系分則')}。同系另有光電與奈米科學組（013182），條件不同，請另查。</p>
<h3>系上自己怎麼說（115 學年度指引）</h3>
<ul>
<li>學習歷程自述歡迎分享：「專題研究：理論、實驗、程式..皆可」「DIY、工藝、<b>製作電子裝置</b>、製作科學玩具」。</li>
<li>多元表現希望看到：專題研究過程中<b>遇到的挑戰、解決方式、學習心得</b>。</li>
<li>修課紀錄看重<b>物理、數學</b>表現。</li>
</ul>
<p class="src">來源：${a(NYCU_PDF, '陽明交大電子物理組審查準備指引（115）')}。116 版截至查證日尚未找到，屆時請重新核對。</p>
<h3>依目前年級決定</h3>
<div class="tbl"><table>
<tr><th>現在是</th><th>建議</th></tr>
<tr><td><b>高三（116 申請）</b></td><td><b>2027/1/22–24 學測結束前不要做。</b>2/25 成績公布、確認可能通過篩選後，做精簡版：第0、4課＋實驗一＋小型的書桌守護站（估 15–20 小時）。新作品能否列入中央資料庫、能否自行上傳，<b>務必先問學校註冊組</b>。</td></tr>
<tr><td><b>高二</b></td><td>寒假做第0–5課，下學期做第6–9課與實驗一，暑假做實驗二與專題。申請成自主學習計畫。</td></tr>
<tr><td><b>高一</b></td><td>最有利。完整做完後可把專題延伸成科展。</td></tr>
</table></div>
<p class="src">學測日期來源：${a(CEEC, '大考中心 116 學年度重要試務日期')}。時數是估計值。</p>
<h3>誠實的利弊</h3>
<ul>
<li><b>加分處：</b>和半導體、感測、量測直接相關；能累積可追問的真實經驗。</li>
<li><b>限制：</b>Arduino 作品很常見，照抄教學的成品幾乎沒有辨識度。差異來自你自己提的問題、自己的數據、失敗與改良。</li>
<li><b>不能取代：</b>學測（占 50% 且決定能否進二階）和在校物理數學成績。</li>
<li>這不是錄取保證；我沒有資料能量化「做了這些會提高多少錄取率」。</li>
</ul>`;

PAGES.portfolio = `
<h2>學習歷程製作</h2>
<p class="lead">原則：邊做邊記，不要做完才回想。失敗照片比成功照片更珍貴。</p>
<h3>建議收錄的三件成果（少而精）</h3>
<ol>
<li><b>實驗一：超音波量音速</b> → 探究與實作／自主學習，展現量測與誤差分析。</li>
<li><b>書桌守護站</b> → 自主學習成果，展現解決問題與改良。</li>
<li><b>實驗二：LED 與能隙</b> → 連結電子物理與半導體。</li>
</ol>
<h3>單件成果的結構（建議 3–6 頁）</h3>
<ol>
<li><b>動機與問題：</b>我在生活或課堂觀察到什麼？要回答什麼？</li>
<li><b>假設與設計：</b>方塊圖、接線圖、為何這樣選零件。</li>
<li><b>過程與失敗：</b>至少一次失敗：現象 → 我怎麼縮小範圍 → 原因 → 改法。</li>
<li><b>數據與分析：</b>表格、圖、誤差。</li>
<li><b>結論與限制：</b>解決到什麼程度？還有什麼沒解決？</li>
<li><b>反思：</b>我學到什麼？下一步？和想讀的科系有何關聯？</li>
</ol>
<h3>反思的寫法</h3>
<div class="tbl"><table>
<tr><th>空泛</th><th>具體（示意，請換成你自己的事實）</th></tr>
<tr><td>我學到很多，很有成就感。</td><td>蓋子會自己亂開，我把讀值印出來才發現偶爾出現 3 cm 的假讀值；改用三次取中位數後，20 次測試的誤觸從 __ 次降到 __ 次。</td></tr>
</table></div>
<h3>自主學習計畫範本（18 週）</h3>
<div class="tbl"><table>
<tr><th>週次</th><th>內容</th><th>產出</th></tr>
<tr><td>1–2</td><td>環境、第0–1課</td><td>接線照、流程圖</td></tr>
<tr><td>3–5</td><td>第2–4課</td><td>反應時間與距離校正數據</td></tr>
<tr><td>6–8</td><td>第5–7課</td><td>三件小作品影片</td></tr>
<tr><td>9–10</td><td>第8–9課</td><td>資料流程圖</td></tr>
<tr><td>11–12</td><td>實驗一、二</td><td>圖表與誤差分析</td></tr>
<tr><td>13–17</td><td>書桌守護站兩代改良</td><td>測試紀錄</td></tr>
<tr><td>18</td><td>整理與發表</td><td>成果報告、綜整心得素材</td></tr>
</table></div>
<h3>學術誠信（很重要）</h3>
<ul>
<li>教師試做的照片、數據、文字<b>不能</b>給學生當成果。紀錄工具用身分分開存放。</li>
<li>本站程式是教學範例，報告中要註明出處，並說明<b>自己改了什麼</b>。</li>
<li>陽明交大 115 年的說明：若使用 AI 工具，須簡要說明使用的具體方式。（${a(NYCU_PAGE, '審查資料準備指引頁')}）本網站由 AI 協助編寫，學生參考時也應如實說明。</li>
<li>上傳件數、頁數與格式限制我沒有查到可靠的 116 版本，請以簡章總則和學校公告為準。</li>
</ul>`;

PAGES.advanced = `
<h2>進階：連上網路與 Webduino</h2>
<p class="lead">完成第9課代表你已經會「硬體 × 網頁」的核心觀念：感測 → 傳輸 → 呈現 → 控制。接下來只是把 USB 換成 WiFi。</p>
<h3>路線</h3>
<ol>
<li><b>Web Serial（已完成）：</b>網頁經 USB 控制 UNO。</li>
<li><b>ESP32 網頁伺服器（建議加購）：</b>內建 WiFi，手機直接開網頁控制。下面是起步程式。</li>
<li><b>雲端紀錄：</b>ESP32 定時把資料送到 Google 試算表（Apps Script）。</li>
<li><b>推播通知：</b>可研究 Telegram Bot 或 LINE Messaging API。舊教學常用的 LINE Notify 已在 2025 年停止服務。</li>
</ol>
<h3>ESP32 起步</h3>
<ol>
<li>IDE「開發板管理員」安裝 esp32（Espressif Systems）。</li>
<li>改掉 WiFi 名稱與密碼後上傳。<b>分享程式或截圖前記得把密碼刪掉。</b></li>
<li>監控視窗速率 115200，用同一個 WiFi 的手機開啟顯示的網址。</li>
</ol>
<p class="warn">這支程式需要 ESP32 硬體，我沒有編譯或實測過。ESP32 是 3.3V 邏輯，不能直接接 5V 訊號（例如 HC-SR04 的 Echo 要分壓）。</p>
{{adv_esp32_web}}
<h3>關於 Webduino</h3>
<p>Webduino 是台灣團隊推出、用網頁與積木操作開發板的平台，使用的主要是自家 ESP 系列板子，<b>和你手上的 UNO 用法不同</b>。我沒有查到它目前版本與板子支援狀況的可靠近期資料，加購前請先到官網確認。在此之前，本站的「序列埠控制台」就能讓你用 UNO 練到同樣的網頁控制觀念。</p>
<h3>專題延伸點子</h3>
<ul>
<li>藥盒提醒器（長輩）：時間到發聲，開蓋偵測。</li>
<li>植物照護：土壤濕度（加購）＋自動記錄。</li>
<li>教室噪音或 CO₂ 監測（加購感測器）。</li>
<li>冰箱門忘關警報。</li>
</ul>
<p class="warn">安全：本課程全部使用 USB 或電池低壓電。<b>不要</b>用繼電器控制 110V 家電。</p>`;

PAGES.recorder = `
<h2>紀錄工具安裝（拍照上傳）</h2>
<p class="lead">資料夾裡的 Code.gs 和 Index.html 是手機拍照上傳工具。裝一次，之後每課按按鈕就能記錄。</p>
<ol>
<li>在 Google 雲端硬碟新增一份試算表。</li>
<li>「擴充功能 → Apps Script」。把 <b>Code.gs</b> 內容貼到 Code.gs。</li>
<li>按「＋ → HTML」，檔名輸入 <b>Index</b>，貼上 Index.html 的內容（是外層資料夾那一個，不是本網站的 index.html）。</li>
<li>上方選函式 <b>setup</b> 按「執行」，依畫面授權。回到試算表「設定」工作表可看到通行碼。</li>
<li>「部署 → 新增部署作業 → 網頁應用程式」：執行身分「我」，存取權「所有人」。</li>
<li>複製網址（結尾是 /exec），貼到下面欄位。</li>
</ol>
<label for="recurl">紀錄工具網址</label>
<input id="recurl" type="url" placeholder="https://script.google.com/macros/s/…/exec">
<p id="recmsg" role="status" class="src"></p>
<p class="warn">通行碼只給學生本人，試算表不要公開共用。拍照時避免拍到臉、姓名、學生證。</p>`;

PAGES.cloud = `
<h2>雲端同步（Google 試算表）</h2>
<p class="lead">填一次，打勾、測驗、筆記、實驗數據和你的程式就會自動存到老師的試算表。換電腦填同樣兩欄，接著做。</p>
<div id="cform">
<h3>學生：填這兩欄</h3>
<label for="curl">同步網址（老師提供，結尾是 /exec）</label><input id="curl" type="url" placeholder="https://script.google.com/macros/s/…/exec">
<label for="ccode">我的同步碼（k 開頭，只給你本人）</label><input id="ccode" type="text" autocomplete="off" autocapitalize="none">
<p><button type="button" id="csave">儲存並開始同步</button> <button type="button" id="cout" hidden>共用電腦：登出並清除本機資料</button></p>
<p id="cmsg" role="status"></p>
</div>
<p class="note">右上角出現「已雲端同步」才代表存好了。筆記老師看得到，請不要寫個人資料。</p>
<h3>老師：第一次設定</h3>
<ol>
<li>照「<a href="#recorder">紀錄工具安裝</a>」部署 Apps Script（用最新的 Code.gs）。存取權要選「所有人」。</li>
<li><b>之前部署過的：</b>貼上新的 Code.gs 後，到「部署 → 管理部署作業 → 編輯」，版本選「新版本」再部署，網址才不會變。</li>
<li>重新整理試算表，選單「實作紀錄 → 新增學生同步碼」，每人一組。自己也建一組。</li>
<li>把網址和個人同步碼分別交給學生。<b>不要寫進 GitHub 或公開的地方。</b></li>
<li>學生在各課「我的程式備份」儲存的程式，會一版一列列在「程式」工作表。</li>
<li>「進度」工作表可看每個人的摘要。請不要手動修改「版本」和「資料」欄。</li>
</ol>`;

// 面談題庫：[類別, 問題, 回答思路, 追問]
window.QUESTIONS = [
  ['動機', '為什麼想讀電子物理，而不是電機或物理系？', '先說一個自己的具體經驗引出興趣，再說電物在物理基礎與元件應用之間的定位；提一個你查過的系上研究方向。', '你知道本系有哪些研究領域？'],
  ['動機', '你喜歡理論推導還是動手驗證？', '系上指引明列會問這類問題。誠實回答偏好，並舉例說明另一邊你也怎麼做。', '舉一個理論和實驗對不起來的例子。'],
  ['動機', '除了物理，你對化學有興趣嗎？', '系上指引提到會確認對數理、科學及化學的興趣。可從半導體材料、LED 發光材料切入。', '半導體為什麼要摻雜？'],
  ['專題', '用一分鐘介紹你最滿意的作品。', '問題 → 做法 → 一個困難 → 結果數字 → 限制。不要背零件清單。', '如果重做，會先改哪裡？'],
  ['專題', '遇到最大的困難是什麼？', '說現象、你的假設、如何逐一排除、最後原因。重點是方法。', '怎麼確定那就是真正原因？'],
  ['專題', '這個東西市面上已經有了，你做的意義在哪？', '不必硬說創新。說你理解了原理、針對自己的情境調整了什麼、量化了什麼。', '和市售品比，你的缺點是什麼？'],
  ['專題', '程式是你自己寫的嗎？', '如實說明哪些參考範例或 AI、哪些自己改，並能解釋任一段。', '請解釋為何不用 delay。'],
  ['物理', '超音波怎麼量距離？誤差來源有哪些？', '來回時間×音速÷2；溫度影響音速、反射角度與材質、固定延遲、量尺起點。', '溫度差 10°C 對 1 m 的距離影響多大？（音速約差 6 m/s，約 1.8%，約 1.8 cm）'],
  ['物理', '為什麼用斜率求音速比單點好？', '固定偏差進到截距，不影響斜率；多點也能看出是否線性。', '斜率的不確定度怎麼估？'],
  ['物理', 'LED 為什麼要串電阻？', '二極體電流隨電壓急速上升，電阻限制電流；用歐姆定律算給老師看。', '兩顆 LED 並聯共用一個電阻會怎樣？'],
  ['物理', '藍光 LED 的電壓為什麼比紅光高？', 'E = hc/λ，波長短能量大，需要較大能隙，對應較高導通電壓。不確定的部分直接說。', '藍光 LED 為什麼獲得諾貝爾獎？（2014，高效率藍光讓白光照明可行）'],
  ['物理', 'RFID 卡沒有電池，怎麼運作？', '讀卡機交變磁場 → 卡內線圈感應電動勢（法拉第定律）→ 晶片回傳資料。', '距離拉遠為什麼讀不到？'],
  ['電子', 'PWM 是真正的類比電壓嗎？', '不是，是快速開關的占空比；平均效果像類比。', '什麼情況下這個差別會造成問題？'],
  ['電子', 'analogRead 的解析度是多少？', '10 位元、0–1023、約 4.9 mV 一階。', '想量 1 mV 的變化怎麼辦？'],
  ['思考', '你的提醒器如果一直誤報，使用者關掉它了，你怎麼辦？', '分析誤報情境、調整門檻與判斷時間、讓使用者可暫停；承認取捨。', '怎麼用數據決定門檻？'],
  ['思考', '如果給你半年和更多經費，想研究什麼？', '從現有限制延伸一個可行、和系上領域有關的問題。', '第一步會做什麼？'],
  ['團體', '（聽完別人回答後）你同意他的看法嗎？', '先肯定一點，再補充不同角度；不打斷、不攻擊。', '那你們的差別在哪裡？'],
  ['個性', '最近讀過或看過什麼科學內容？', '挑真的看過的一件，說出你的疑問。', '你有去查證嗎？']
];

PAGES.interview = `
<h2>二階面談教戰手冊</h2>
<p class="lead">116 學年度交大電物電子物理組的指定項目是審查資料與<b>性向測驗（團體面談）5%</b>，沒有筆試。</p>
<h3>團體面談怎麼進行（依 115 指引）</h3>
<ul>
<li>依考生人數分成二或三組，與三位招生工作小組委員口試。</li>
<li><b>不需再準備備審資料</b>，採輕鬆聊天、問答方式。</li>
<li>確認：申請動機、對數理／科學／化學是否有濃厚興趣、喜歡理論還是動手驗證。</li>
</ul>
<p class="src">來源：${a(NYCU_PDF, '審查準備指引（115）')}、${a(CAC, '116 校系分則')}。</p>
<h3>五個原則</h3>
<ol>
<li>回答控制在 1 分鐘左右，先講結論。</li>
<li>用自己做過的事當證據。</li>
<li>不懂就說「我不確定，我的推測是…，我會這樣查」。</li>
<li>聽別人說話，可回應但不搶話。</li>
<li>面談只占 5%，但會讓人看出歷程是否真的是你做的。</li>
</ol>
<h3>模擬練習</h3>
<div class="card"><p id="qcat" class="src"></p><p id="qtext" class="q">按「抽一題」開始</p>
<p><button id="qnext" type="button">抽一題</button> <button id="qtimer" type="button">計時 60 秒</button> <b id="qclock" aria-live="polite"></b></p>
<details><summary>回答完再看：思路與追問</summary><p id="qhint"></p></details></div>
<h3>完整題庫</h3>
<div id="qbank"></div>
<p class="src">題庫是依系上指引與本課程內容推擬的練習題，不是歷屆考題。</p>`;

/* 相近科系（116 學年度，2026/12/20 由大學甄選入學委員會校系分則原始頁面產生） */
PAGES.schools = `
<h2>相近科系參考（116 學年度申請入學）</h2>
<p class="src">由 116 學年度校系分則原始頁面自動整理（大學甄選入學委員會，2026/12/20 讀取；當時「簡章修正事項」沒有任何公告）。每張卡都能打開官方分則原頁，以官方分則為準。★ 是本課程的主要目標。</p>
<div class="card"><b>🔎 要查其他校系的參採科目？</b><p><a class="btn primary" href="https://claude.ai/artifact/HjBCygDdhVhnaqVpZMRyMZ" target="_blank" rel="noopener">開啟「116 申請入學學測參採查詢」↗</a></p><p class="src">自製的整理網站；正式資料請以各系的 116 校系分則為準。</p></div>
<div class="note"><b>每張卡片由上往下看</b>
<ol><li><b>檢定門檻：</b>每一科都要達到，才能進入篩選。</li><li><b>倍率篩選：</b>依學測級分篩出進第二階段的人。</li><li><b>超額篩選：</b>倍率篩選的最後同級分人數太多時，依序比這幾項。</li><li><b>總成績：</b>學測（各科加權）加第二階段，決定錄取。</li></ol></div>
<p class="jumps"><button type="button" data-jump="sch0">陽明交大</button><button type="button" data-jump="sch1">臺灣大學</button><button type="button" data-jump="sch2">清華大學</button><button type="button" data-jump="sch3">成功大學</button><button type="button" data-jump="sch4">中央大學</button><button type="button" data-jump="sch5">中山大學</button><button type="button" data-jump="sch6">中興大學</button><button type="button" data-jump="sch7">中正大學</button><button type="button" data-jump="sch8">淡江大學（備用）</button><button type="button" data-jump="sch9">元智大學（備用）</button><button type="button" data-jump="sch10">中原大學（備用）</button></p>
<h3>依自己的強項看</h3>
<div class="how"><div class="card"><span class="big" aria-hidden="true">✏️</span><b>喜歡推導、算題</b><p>有筆試的：臺大物理（學測占 0%，物理與數學筆試共 55%）、清大物理、中興物理。</p></div>
<div class="card"><span class="big" aria-hidden="true">🔬</span><b>有扎實的專題成果</b><p>審查比重高的：中央光電 60%，臺大物理、交大電物各 45%。</p></div>
<div class="card"><span class="big" aria-hidden="true">🗣️</span><b>善於說明自己的想法</b><p>口試或面試比重高的：交大光電 45%，中央物理、中正物理 40%。</p></div></div>
<h2 class="part">中字輩以上</h2>
<h3 id="sch0">陽明交大</h3>
<article class="adm goal"><header>電子物理學系電子物理組 ★ 主要目標<small>名額 11・甄試 5/19</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_013192.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 前標</span><span>數A 前標</span><span>自然 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>國文 4.5 倍</b></span><span><b>數A 4.5 倍</b></span><span><b>自然 4.5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>國文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 50%（國文×1、數A×2、自然×2）<br>審查資料 45%、團體面談 5%</dd></dl></article>
<article class="adm"><header>電子物理學系光電與奈米科學組<small>名額 15・甄試 5/19</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_013182.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 前標</span><span>英文 前標</span><span>數A 前標</span><span>自然 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 3 倍</b></span><span><b>自然 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>國文、英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 50%（國文×1、英文×2、數A×2、自然×2）<br>審查資料 45%、團體面談 5%</dd></dl></article>
<article class="adm"><header>光電工程學系甲組(智慧系統組)<small>名額 10・甄試 5/20</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_013042.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 前標</span><span>數A 前標</span><span>自然 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>國＋英＋自 8 倍</b></span><span><b>自然 6 倍</b></span><span><b>英文 5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>國文、英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 20%（英文×1、自然×2）<br>審查資料 35%、口試 45%</dd></dl></article>
<article class="adm"><header>光電工程學系乙組(半導體光電組)<small>名額 9・甄試 5/20</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_013052.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 前標</span><span>數A 前標</span><span>自然 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 8 倍</b></span><span><b>自然 8 倍</b></span><span><b>英文 5.5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 20%（英文×2、數A×1、自然×2）<br>審查資料 35%、口試 45%</dd></dl></article>
<h3 id="sch1">臺灣大學</h3>
<article class="adm"><header>物理學系<small>名額 27・甄試 5/14</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_001102.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a><a class="gsd" href="https://claude.ai/artifact/HjBCygDdhVhnaqVpZMRyMZ#d-9" target="_blank" rel="noopener">🔎 在參採查詢網站看本系 ↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 均標</span><span>英文 均標</span><span>數A 前標</span><span>自然 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>自然 6 倍</b></span><span><b>數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>國文、英文、數學A、自然的級分總和</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 0%（不採計）<br>審查資料 45%（需達 60分）、物理筆試 30%（需達 30分）、數學筆試 25%（需達 30分）</dd></dl></article>
<h3 id="sch2">清華大學</h3>
<article class="adm"><header>物理學系物理組(甲組一般組)<small>名額 24・甄試 5/15</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_011222.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 均標</span><span>英文 前標</span><span>數A 前標</span><span>自然 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 5 倍</b></span><span><b>數A＋自 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>國文、英文、數學A、自然的級分總和</li><li>數學A級分</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 45%（英文×1、數A×2、自然×2）<br>審查資料 35%、筆試 20%</dd></dl></article>
<article class="adm"><header>物理學系物理組(乙組天文物理組)<small>名額 5・甄試 5/15</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_011232.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 均標</span><span>英文 前標</span><span>數A 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 10 倍</b></span><span><b>數A＋自 5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>國文、英文、數學A、自然的級分總和</li><li>數學A級分</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 45%（英文×1、數A×2、自然×2）<br>審查資料 35%、筆試 20%</dd></dl></article>
<article class="adm"><header>物理學系光電物理組<small>名額 10・甄試 5/15</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_011242.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 均標</span><span>英文 前標</span><span>數A 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 10 倍</b></span><span><b>數A＋自 5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>國文、英文、數學A、自然的級分總和</li><li>數學A級分</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 45%（英文×1、數A×2、自然×2）<br>審查資料 35%、筆試 20%</dd></dl></article>
<h3 id="sch3">成功大學</h3>
<article class="adm"><header>物理學系<small>名額 23・甄試 5/15</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_004062.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 均標</span><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>英文 6 倍</b></span><span><b>數A 3 倍</b></span><span><b>自然 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>國文、英文、數學A、自然的級分總和</li><li>數學A級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 30%（英文×1、數A×1.5、自然×1.5）<br>審查資料 40%、面試 30%</dd></dl></article>
<article class="adm"><header>光電科學與工程學系(半導體組)<small>名額 9・甄試 5/20</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_004092.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 前標</span><span>自然 前標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>英＋數A＋自 8 倍</b></span><span><b>自然 5.5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 50%（英文×1、數A×1.5、自然×1.5）<br>審查資料 35%、面試及認識本系 15%</dd></dl></article>
<article class="adm"><header>光電科學與工程學系(前瞻智慧組)<small>名額 6・甄試 5/20</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_004102.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 前標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>英＋數A＋自 8 倍</b></span><span><b>數A 5.5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 50%（英文×1、數A×1.5、自然×1.5）<br>審查資料 35%、面試及認識本系 15%</dd></dl></article>
<h3 id="sch4">中央大學</h3>
<article class="adm"><header>物理學系<small>名額 26・甄試 5/19</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_016072.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 6 倍</b></span><span><b>自然 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 30%（英文×1、數A×1.5、自然×1.5）<br>審查資料 30%、面試 40%</dd></dl></article>
<article class="adm"><header>光電科學與工程學系<small>名額 16・無甄試日期</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_016092.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 均標</span><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>自然 5 倍</b></span><span><b>英文 4 倍</b></span><span><b>數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>國文、英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 40%（國文×1、英文×1.5、數A×1.5、自然×1.5）<br>審查資料 60%（未列面試或筆試）</dd></dl></article>
<h3 id="sch5">中山大學</h3>
<article class="adm"><header>物理學系<small>名額 12・甄試 5/15</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_027082.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>國文 均標</span><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>英文 4 倍</b></span><span><b>數A 4 倍</b></span><span><b>自然 4 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>國文、英文、數學A、自然的級分總和</li><li>數學A級分</li><li>英文級分</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 30%（國文×1、英文×2、數A×1.5、自然×1.5）<br>審查資料 40%、面談 30%</dd></dl></article>
<article class="adm"><header>物理學系量子科技組(全英)<small>名額 11・甄試 5/15</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_027092.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>英文 4.5 倍</b></span><span><b>數A 4.5 倍</b></span><span><b>自然 4.5 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>英文、數學A、自然的級分總和</li><li>英文級分</li><li>數學A級分</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 30%（英文×2、數A×1.5、自然×1.5）<br>審查資料 40%、面談 30%</dd></dl></article>
<article class="adm"><header>光電工程學系<small>名額 14・甄試 5/17</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_027192.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>自然 4 倍</b></span><span><b>數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>英文、數學A、自然的級分總和</li><li>數學A級分</li><li>自然級分</li><li>英文級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 50%（英文×1、數A×2、自然×2）<br>審查資料 25%、面試 25%</dd></dl></article>
<article class="adm"><header>光電工程學系全英語組<small>名額 14・甄試 5/17</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_027202.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 前標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>自然 4 倍</b></span><span><b>數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>英文、數學A、自然的級分總和</li><li>數學A級分</li><li>自然級分</li><li>英文級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 50%（英文×1.5、數A×2、自然×2）<br>審查資料 25%、面試 25%</dd></dl></article>
<h3 id="sch6">中興大學</h3>
<article class="adm"><header>物理學系一般物理組<small>名額 15・甄試 5/14</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_003152.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 6 倍</b></span><span><b>英文 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 40%（英文×1、數A×1、自然×1）<br>審查資料 30%、物理筆試 30%</dd></dl></article>
<article class="adm"><header>物理學系光電物理組<small>名額 12・甄試 5/14</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_003162.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 6 倍</b></span><span><b>英文 4 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 40%（英文×1、數A×1.5、自然×1）<br>審查資料 30%、物理筆試 30%</dd></dl></article>
<h3 id="sch7">中正大學</h3>
<article class="adm"><header>物理學系<small>名額 33・甄試 5/14</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_041072.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>英文 均標</span><span>數A 均標</span><span>自然 均標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>英文 10 倍</b></span><span><b>自然 6 倍</b></span><span><b>數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 30%（英文×1、數A×1、自然×1）<br>審查資料 30%、面試 40%</dd></dl></article>
<h2 class="part">備用選擇：三所中字輩以外的學校</h2>
<p>依據天下《Cheers》<a href="https://www2.nchu.edu.tw/news-detail/id/61149" target="_blank" rel="noopener">2026 企業最愛大學生調查</a>（企業人資主管票選）和是否有相關科系挑選。調查反映企業的印象，<b>不代表學風</b>，學風建議實際參訪、問在學學長姐。</p>
<h3 id="sch8">淡江大學<small>企業最愛調查全國第 11、私校第 1</small></h3>
<article class="adm"><header>物理學系(量子材料組)<small>名額 50・甄試 5/14–16</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_014342.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>數A 後標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 6 倍</b></span><span><b>自然 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 30%（數A×1、自然×1）<br>審查資料 30%、面試 40%</dd></dl></article>
<article class="adm"><header>物理學系(天文與基礎物理組)<small>名額 10・甄試 5/14–15</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_014352.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>數A 後標</span><span>自然 後標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>數A 6 倍</b></span><span><b>自然 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>英文、數學A、自然的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 30%（英文×1、數A×1.5、自然×2）<br>審查資料 30%、面試 40%</dd></dl></article>
<h3 id="sch9">元智大學<small>全國第 17</small></h3>
<article class="adm"><header>電機工程學系(丙組)<small>名額 39・無甄試日期</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_040262.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>數A 後標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>國＋英＋數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd>國文、英文、數學A的級分總和</dd>
<dt>④ 總成績</dt><dd>學測 50%（國文×1、英文×1、數A×1）<br>審查資料 50%（未列面試或筆試）</dd></dl></article>
<h3 id="sch10">中原大學<small>名次進步 3 名，名次未查到</small></h3>
<article class="adm"><header>物理學系物理組<small>名額 33・甄試 5/15–16</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_008022.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>數A 後標</span><span>自然 後標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>自然 6 倍</b></span><span><b>數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>數學A、自然的級分總和</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 40%（數A×1、自然×1）<br>審查資料 40%（需達 60分）、面試 20%（需達 60分）</dd></dl></article>
<article class="adm"><header>物理學系光電與材料科學組<small>名額 38・甄試 5/15–16</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_008032.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>數A 後標</span><span>自然 後標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>自然 6 倍</b></span><span><b>數A 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>數學A、自然的級分總和</li><li>自然級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 40%（數A×1、自然×1）<br>審查資料 40%（需達 60分）、面試 20%（需達 60分）</dd></dl></article>
<article class="adm"><header>電子工程學系<small>名額 101・甄試 5/15–16</small><a class="gsd" href="https://www.cac.edu.tw/apply116/system/ColQry_116ApplyxForStudent_F75reOza/html/116_008182.htm?v=1.0" target="_blank" rel="noopener">📄 看 116 校系分則（官方）↗</a></header>
<dl><dt>① 檢定門檻</dt><dd class="chips2"><span>自然 後標</span></dd>
<dt>② 倍率篩選</dt><dd class="chips2"><span><b>英文 3 倍</b></span></dd>
<dt>③ 超額篩選</dt><dd><ol><li>英文、數學A、自然的級分總和</li><li>數學A級分</li></ol></dd>
<dt>④ 總成績</dt><dd>學測 50%（英文×1.5、數A×1.5、自然×1）<br>審查資料 40%、面試 10%（需達 60分）</dd></dl></article>
<p class="note"><b>另可留意臺北科技大學</b>（調查全國第 9）的光電工程系、電子工程系。高中生走「科技校院四年制申請入學」，是另一套管道，名額與規定請查<a href="https://www.jctv.ntut.edu.tw/caac/" target="_blank" rel="noopener">該招生委員會</a>簡章，本頁未能取得官方數字。</p>
<h3>挑志願前要注意</h3>
<ul><li>申請入學可選的校系數有上限（歷年為 6 個），以當年簡章為準。</li>
<li>甄試日期相同的可能撞期：5/14（臺大、中興、中正）、5/15（清大、成大物理、中山物理）、5/19（交大電物、中央物理）、5/20（交大光電、成大光電）。備用學校集中在 5/14～16。</li>
<li>成大光電兩個組，第一階段只能擇一。</li>
<li>各系可能另有備註條件，請點系名看原始頁面。</li></ul>`;
