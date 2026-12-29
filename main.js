/* 誤放的 CSS 已停用，樣式由 style.css 管理。
:root {
  --bg-outer: #2D261E;
  --bg-parchment: #C8BA9E;
  --bg-parchment-2: #D6C9B0;
  --bg-panel: #E0D5BE;
  --bg-panel-alt: #CFC1A5;
  --bronze-dark: #3D3124;
  --bronze-mid: #5C4934;
  --brass-accent: #B38B4D;
  --rust-copper: #A65341;
  --verdigris-teal: #527A70;
  --slate-blue: #5A7285;
}

* {
  box-sizing: border-box;
  user-select: none;
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100vh;
  background-color: var(--bg-outer);
  background-image:
    radial-gradient(circle at 18% 22%, rgba(179, 139, 77, 0.14), transparent 48%),
    radial-gradient(circle at 82% 78%, rgba(82, 122, 112, 0.14), transparent 48%);
  font-family: 'Noto Sans TC', sans-serif;
  color: var(--bronze-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

 彈性主舞台：全螢幕與非全螢幕都能完整顯示，不裁切 
#app-stage {
  width: 100%;
  max-width: 1280px;
  min-height: min(92vh, 720px);
  background-color: var(--bg-parchment);
  background-image:
    radial-gradient(rgba(61, 49, 36, 0.08) 1px, transparent 1px),
    linear-gradient(145deg, rgba(224, 213, 190, 0.45) 0%, rgba(179, 139, 77, 0.16) 100%);
  background-size: 16px 16px, 100% 100%;
  border: 4px solid var(--bronze-dark);
  box-shadow:
    0 0 0 2px var(--brass-accent),
    0 20px 50px rgba(15, 11, 7, 0.78),
    inset 0 0 36px rgba(61, 49, 36, 0.25);
  border-radius: 14px;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.font-serif-tc { font-family: 'Noto Serif TC', serif; }
.font-cinzel { font-family: 'Cinzel', 'Noto Serif TC', serif; }
.font-mono-brass { font-family: 'Courier Prime', monospace; }

 黃銅鉚釘浮雕面板 
.steam-panel {
  background-color: var(--bg-panel);
  border: 2px solid var(--bronze-dark);
  box-shadow:
    inset 0 1px 0 rgba(255, 250, 238, 0.65),
    0 3px 0 rgba(61, 49, 36, 0.42);
  border-radius: 10px;
  position: relative;
}
.steam-panel::before,
.steam-panel::after {
  content: "";
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #E7CFA0, #7A5934);
  border: 1px solid #3D3124;
  top: 5px;
  pointer-events: none;
}
.steam-panel::before { left: 5px; }
.steam-panel::after { right: 5px; }

 蒸氣龐克機械按鈕 
.steam-btn {
  border: 2px solid var(--bronze-dark);
  border-radius: 8px;
  box-shadow: 0 2.5px 0 var(--bronze-dark), inset 0 1px 0 rgba(255, 252, 242, 0.5);
  transition: transform 0.12s ease, filter 0.15s ease, box-shadow 0.12s ease;
  cursor: pointer;
}
.steam-btn:hover:not(:disabled) {
  filter: brightness(1.05);
  transform: translateY(-1px);
}
.steam-btn:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 0.5px 0 var(--bronze-dark);
}
.steam-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
  filter: grayscale(0.35);
}

.btn-brass { background: linear-gradient(180deg, #C79F5E 0%, #A27B3E 100%); color: #261C12; }
.btn-copper { background: linear-gradient(180deg, #BA6552 0%, #964837 100%); color: #FAF4EB; }
.btn-verdigris { background: linear-gradient(180deg, #649186 0%, #486E65 100%); color: #FAF6EF; }
.btn-slate { background: linear-gradient(180deg, #6B8599 0%, #4D6577 100%); color: #FAF6EF; }
.btn-parchment { background: linear-gradient(180deg, #E8DEC9 0%, #CFC1A5 100%); color: #3D3124; }

.nav-tab.active {
  background: linear-gradient(180deg, #B38B4D 0%, #8C6A43 100%);
  color: #FFFDF8;
  border-color: #3D3124;
  box-shadow: inset 0 2px 4px rgba(38, 28, 18, 0.35);
}

 卡片與懸浮效果 
.acg-card {
  background: linear-gradient(165deg, #EAE2CF 0%, #D2C3A6 100%);
  border: 2px solid var(--bronze-dark);
  border-radius: 9px;
  box-shadow: 0 3px 0 rgba(61, 49, 36, 0.5), inset 0 0 0 1px rgba(179, 139, 77, 0.45);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}
.acg-card:hover {
  transform: translateY(-2px);
  border-color: var(--rust-copper);
  box-shadow: 0 5px 10px rgba(45, 38, 30, 0.25);
}

.tech-card {
  background: linear-gradient(165deg, #E2DAC8 0%, #C7B99E 100%);
  border: 2px solid var(--verdigris-teal);
  border-radius: 9px;
  box-shadow: 0 3px 0 rgba(56, 84, 77, 0.5);
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}
.tech-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 10px rgba(45, 38, 30, 0.22);
}

.clue-hint {
  border-bottom: 2px dotted #A65341;
  background-color: rgba(179, 139, 77, 0.24);
  padding: 0 3px;
  border-radius: 3px;
  font-weight: 700;
  color: #3D3124;
}

@keyframes spinGearCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes spinGearCCW { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
.gear-cw { animation: spinGearCW 30s linear infinite; transform-origin: center; }
.gear-ccw { animation: spinGearCCW 24s linear infinite; transform-origin: center; }
*/

/* ==========================================================================
   1. Web Audio API 音效與爵士八音盒引擎
   ========================================================================== */
const AudioEngine = {
  ctx: null,
  isPlaying: false,
  bgmTimer: null,
  step: 0,

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.ctx = new AudioContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },

  toggle() {
    this.init();
    this.isPlaying ? this.stopBGM() : this.startBGM();
  },

  startBGM() {
    this.init();
    if (this.isPlaying || !this.ctx) return;
    this.isPlaying = true;
    const icon = document.getElementById('bgm-icon');
    if (icon) icon.textContent = '🎷';

    const bassLine = [
      130.81, 164.81, 196.00, 220.00,
      146.83, 174.61, 220.00, 246.94,
      196.00, 246.94, 293.66, 329.63,
      130.81, 196.00, 164.81, 146.83
    ];

    this.bgmTimer = setInterval(() => {
      if (!this.isPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      const idx = this.step % bassLine.length;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(bassLine[idx], now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
      this.step++;
    }, 420);
  },

  stopBGM() {
    this.isPlaying = false;
    clearInterval(this.bgmTimer);
    const icon = document.getElementById('bgm-icon');
    if (icon) icon.textContent = '🔇';
  },

  playSFX(type) {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    if (type === 'coin') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now);
      osc.frequency.setValueAtTime(1318.51, now + 0.07);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.06);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    }
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }
};

function toggleAudio() { AudioEngine.toggle(); }
function startGameWithAudio() {
  closeModal('tutorial-modal');
  AudioEngine.startBGM();
}

/* ==========================================================================
   2. 遊戲狀態與資料
   ========================================================================== */
const GameState = {
  money: 130,
  rep: 80,
  brush: 10,
  maxBrush: 10,
  canvas: 3,
  rankLevel: 1,
  galleryWorks: [
    { id: 1, title: '自然藤蔓習作', style: '工藝美術運動', income: 18, color: '#527A70' },
    { id: 2, title: '黃銅花園速寫', style: '新藝術運動', income: 22, color: '#B38B4D' },
    { id: 3, title: '理性齒輪構成', style: '包豪斯學派', income: 24, color: '#5A7285' }
  ],
  gallerySlots: [
    { id: 0, workId: 1, title: '自然藤蔓習作', style: '工藝美術運動', income: 18, color: '#527A70' },
    { id: 1, title: null, style: null, income: 0, color: null },
    { id: 2, title: null, style: null, income: 0, color: null }
  ]
};

const RANK_NAMES = [
  '階級 I・破舊小巷畫攤',
  '階級 II・霧都轉角畫室',
  '階級 III・黃銅沙龍藝廊',
  '階級 IV・皇家蒸氣美術館'
];

const ALL_DESIGNERS = [
  { id: 'morris', name: '威廉·莫里斯', era: '工藝美術運動', eraYear: '1880s 英國', tags: ['自然花卉', '復古手作'], accentHex: '#527A70', unlocked: true, quote: '「拒絕粗製濫造的蒸氣量產，讓自然藤蔓重回工藝靈魂！」', historyFact: '提倡回歸中世紀手工藝精神與自然植物紋樣，反對粗劣的機器製品。' },
  { id: 'mucha', name: '阿爾豐斯·慕夏', era: '新藝術運動', eraYear: '1890s 法國', tags: ['優雅曲線', '浪漫光環'], accentHex: '#B38B4D', unlocked: true, quote: '「以黃銅齒輪光環與流動花蔓，為日常注入永恆的詩意。」', historyFact: '善用流暢優美的植物藤蔓曲線、溫潤色調與拜占庭式光環構圖。' },
  { id: 'gropius', name: '華特·格羅佩斯', era: '包豪斯學派', eraYear: '1919 德國', tags: ['幾何機能', '現代主義'], accentHex: '#5A7285', unlocked: true, quote: '「形式追隨機能！精密齒輪與幾何秩序才是工業美學的解答。」', historyFact: '創立包豪斯（Bauhaus），奠定現代建築與產品設計的幾何簡潔與機能主義。' },
  { id: 'warhol', name: '安迪·沃荷', era: '普普藝術', eraYear: '1960s 美國', tags: ['高彩撞色', '大眾文化'], accentHex: '#A65341', unlocked: true, quote: '「轉動印刷滾筒吧！每個人都能在海報上成名十五分鐘！」', historyFact: '以絹印版畫、大膽撞色與康寶濃湯罐頭等大眾符號打破藝術與商業的界線。' },
  { id: 'dali', name: '薩爾瓦多·達利', era: '超現實主義', eraYear: '1930s 西班牙', tags: ['夢境幻想', '時間扭曲'], accentHex: '#7A5C7E', unlocked: false, price: 85, quote: '「齒輪懷錶正在融化！這不是故障，而是潛意識的傑作。」', historyFact: '將夢境與潛意識具象化，《記憶的永恆》中軟化的懷錶是經典符號。' },
  { id: 'brunel', name: '伊桑巴德·布魯內爾', era: '工業革命', eraYear: '1830s 英國', tags: ['蒸汽機械', '鑄鐵結構'], accentHex: '#5C4934', unlocked: false, price: 90, quote: '「讓巨大的蒸氣汽缸與鐵橋跨越這個時代！」', historyFact: '英國維多利亞時代最偉大的工程師，以宏偉的鐵路橋樑、蒸氣輪船與鑄鐵建築聞名。' },
  { id: 'bernini', name: '濟安·貝尼尼', era: '巴洛克', eraYear: '1620s 義大利', tags: ['強烈光影', '動態宏偉'], accentHex: '#6E4E42', unlocked: false, price: 95, quote: '「凝固戲劇性的張力，讓石雕與光影在空間中舞動！」', historyFact: '巴洛克藝術代表大師，擅長戲劇化光影、動態曲線與宏偉壯麗的雕塑及建築空間。' }
];

const ALL_STYLE_CARDS = [
  { id: 'bold_outlines', name: '粗線條輪廓', tags: ['粗線條', '強烈張力'], accentHex: '#B38B4D', unlocked: true, desc: '強化銅版畫外輪廓粗線條，大幅提升視覺張力。' },
  { id: 'high_chroma', name: '高彩度撞色', tags: ['高彩撞色', '鮮明活潑'], accentHex: '#A65341', unlocked: true, desc: '注入互補礦物顏料對比，營造普普版畫般躍動感。' },
  { id: 'flowing_curves', name: '流動曲線設計', tags: ['優雅曲線', '植物韻律'], accentHex: '#527A70', unlocked: true, desc: '以新藝術派有機藤蔓長曲線串聯畫面韻律。' },
  { id: 'geometric_grid', name: '理性幾何網格', tags: ['幾何機能', '理性結構'], accentHex: '#5A7285', unlocked: true, desc: '以黃金比例製圖網格與基礎幾何形塊重構秩序。' },
  { id: 'industrial_rev', name: '工業革命', tags: ['蒸汽機械', '鑄鐵結構'], accentHex: '#5C4934', unlocked: false, desc: '注入蒸汽齒輪、鉚釘與鑄鐵結構的厚重工業機械美學。' },
  { id: 'surreal_collage', name: '超現實拼貼重組', tags: ['夢境幻想', '時間扭曲'], accentHex: '#7A5C7E', unlocked: false, desc: '打破透視法則，將齒輪、懷錶與奇幻意象重組。' },
  { id: 'baroque', name: '巴洛克風格', tags: ['強烈光影', '動態宏偉'], accentHex: '#6E4E42', unlocked: false, desc: '運用劇烈的明暗對比與斜線動態構圖，營造戲劇性的皇家宏偉感。' }
];

const MUSEUM_EXHIBITS = [
  { title: '維多利亞花卉壁畫', era: '工藝美術運動', year: '1884', color: '#527A70', unlockType: 'designer', unlockId: 'morris', desc: '強調誠實工藝與自然植物紋樣，反對粗製濫造的機器大量生產。' },
  { title: '四季黃銅海報', era: '新藝術運動', year: '1896', color: '#B38B4D', unlockType: 'designer', unlockId: 'mucha', desc: '以柔美有機的曲線、花卉與金色光環描繪現代女性與詩意自然。' },
  { title: '包豪斯構成圖表', era: '包豪斯學派', year: '1923', color: '#5A7285', unlockType: 'designer', unlockId: 'gropius', desc: '透過紅黃藍三原色與圓、方、三角，探索「形式追隨機能」的理性秩序。' },
  { title: '康寶罐頭絹印', era: '普普藝術', year: '1962', color: '#A65341', unlockType: 'designer', unlockId: 'warhol', desc: '將日常消費商品放大為高彩度藝術符號，擁抱大眾文化與複製美學。' },
  { title: '融化的齒輪懷錶', era: '超現實主義', year: '1931', color: '#7A5C7E', unlockType: 'style', unlockId: 'surreal_collage', desc: '打破現實邏輯與線性時間，呈現潛意識與夢境中的奇異意象。點擊研習可解鎖「超現實拼貼重組」與大師「達利」！' },
  { title: '水晶宮鑄鐵藍圖', era: '工業革命', year: '1851', color: '#5C4934', unlockType: 'style', unlockId: 'industrial_rev', desc: '蒸氣動力、鋼鐵桁架與鉚釘結構，象徵工業時代的技術飛躍。點擊研習可解鎖「工業革命」與大師「布魯內爾」！' },
  { title: '聖彼得廣場光影', era: '巴洛克風格', year: '1656', color: '#6E4E42', unlockType: 'style', unlockId: 'baroque', desc: '以戲劇性的明暗法、動態斜線與華麗雕飾營造莊嚴宏偉的空間感。點擊研習可解鎖「巴洛克風格」與大師「貝尼尼」！' }
];

// 學習新風格時同步解鎖的對應設計師／藝術家
const STYLE_TO_DESIGNER = {
  surreal_collage: 'dali',
  industrial_rev: 'brunel',
  baroque: 'bernini'
};

// 學習特定新風格後，才會加入街頭隨機抽取池的專屬顧客
const UNLOCKABLE_CUSTOMERS = {
  industrial_rev: {
    name: '查爾斯爵士', job: '皇家鐵道投資人', mood: '豪爽', color: '#5C4934',
    targetEra: '工業革命',
    targetTags: ['蒸汽機械', '鑄鐵結構'],
    reward: 95, rep: 9,
    dialogues: [
      {
        line: '「新的蒸氣車站需要展現<span class="clue-hint">鋼鐵桁架與齒輪鉚釘</span>的厚重工業力量！」',
        clue: '偏好：蒸汽機械、鑄鐵結構',
        options: [
          { text: '「交給布魯內爾風格的工業革命建築美學吧！」', ok: true },
          { text: '「改用輕盈的粉彩花卉裝飾如何？」', ok: false }
        ]
      },
      {
        line: '「色彩上我希望是<span class="clue-hint">深古銅與煙燻鑄鐵</span>的沉穩感。」',
        clue: '色系：深古銅、鑄鐵灰',
        options: [
          { text: '「沒問題！我將以黃銅與鑄鐵色澤展現鋼鐵氣勢。」', ok: true },
          { text: '「全部改成螢光撞色海報吧。」', ok: false }
        ]
      },
      {
        line: '「整張設計要讓人感受到<span class="clue-hint">蒸氣時代的技術突破與野心</span>。」',
        clue: '氛圍：技術變革、宏偉機械',
        options: [
          { text: '「這正是工業革命最令人熱血的地方！」', ok: true },
          { text: '「那做成極簡全白的說明書吧。」', ok: false }
        ]
      }
    ]
  },
  surreal_collage: {
    name: '夢遊者馬克西姆', job: '午夜馬戲團團長', mood: '神祕', color: '#7A5C7E',
    targetEra: '超現實主義',
    targetTags: ['夢境幻想', '時間扭曲'],
    reward: 100, rep: 10,
    dialogues: [
      {
        line: '「我要一張像<span class="clue-hint">夢境一樣打破物理與時間法則</span>的馬戲團海報！」',
        clue: '偏好：夢境幻想、時間扭曲',
        options: [
          { text: '「用超現實拼貼把漂浮的懷錶與齒輪重組！」', ok: true },
          { text: '「嚴格遵守理性幾何網格來排版。」', ok: false }
        ]
      },
      {
        line: '「我希望觀眾看了會覺得<span class="clue-hint">奇幻、怪誕卻又著迷</span>。」',
        clue: '氛圍：奇幻怪誕、潛意識',
        options: [
          { text: '「打破透視法則，讓潛意識躍然紙上！」', ok: true },
          { text: '「畫成規規矩矩的植物學標本圖。」', ok: false }
        ]
      },
      {
        line: '「別忘了加上一點<span class="clue-hint">蒸氣紫霧與融化的鐘錶</span>元素。」',
        clue: '細節：紫霧、融化懷錶',
        options: [
          { text: '「馬上為您調配夢境般的紫銅色調！」', ok: true },
          { text: '「我只打算用黑白直線條。」', ok: false }
        ]
      }
    ]
  },
  baroque: {
    name: '羅倫佐樞機主教', job: '大教堂藝術贊助人', mood: '莊嚴', color: '#6E4E42',
    targetEra: '巴洛克風格',
    targetTags: ['奢華張揚', '明顯光影對比', '強烈光影', '動態宏偉'],
    reward: 105, rep: 10,
    dialogues: [
      {
        line: '「大教堂的慶典掛畫需要<span class="clue-hint">奢華張揚的氣勢</span>，並帶有<span class="clue-hint">明顯的光影對比</span>與動態張力！」',
        clue: '偏好：奢華張揚、明顯光影對比',
        options: [
          { text: '「明白！用戲劇性的斜線動態與強烈明暗對比來呈現！」', ok: true },
          { text: '「改成安靜平淡的網格表格吧。」', ok: false }
        ]
      },
      {
        line: '「我希望觀眾抬頭時能感受到<span class="clue-hint">震撼人心的神聖、宏偉與繁複雕飾</span>。」',
        clue: '氛圍：宏偉華麗、戲劇張力',
        options: [
          { text: '「強化聚光燈般的焦點，讓空間充滿動態與華麗感！」', ok: true },
          { text: '「把背景全部留白什麼都不畫。」', ok: false }
        ]
      },
      {
        line: '「別忘了以<span class="clue-hint">深褐暗影襯托璀璨金銅</span>，讓奢華感躍然紙上。」',
        clue: '色系：深褐暗影、金銅光輝',
        options: [
          { text: '「收到，我將以極致的明暗對比刻畫金銅光輝！」', ok: true },
          { text: '「全部用粉紅與亮黃撞色如何？」', ok: false }
        ]
      }
    ]
  }
};

// 基礎街頭行人池（學習新風格後會自動加入 UNLOCKABLE_CUSTOMERS 中的專屬顧客）
const STREET_POOL = [
  {
    name: '奧利弗紳士', job: '鐘錶行老闆', mood: '期待', color: '#527A70',
    targetEra: '工藝美術運動',
    targetTags: ['自然花卉', '復古手作'],
    reward: 65, rep: 6,
    dialogues: [
      {
        line: '「我受夠冰冷粗糙的機器量產貨了，我想找回<span class="clue-hint">手作溫度與自然植物藤蔓</span>！」',
        clue: '偏好：手作工藝、自然花卉',
        options: [
          { text: '「莫里斯的工藝美術運動正是您的首選！」', ok: true },
          { text: '「來點高彩度普普撞色海報如何？」', ok: false }
        ]
      },
      {
        line: '「店裡的櫥窗需要<span class="clue-hint">溫潤的復古紋樣</span>來襯托黃銅懷錶。」',
        clue: '氛圍：復古紋樣、溫潤手作',
        options: [
          { text: '「我將以細膩植物曲線雕琢出古典質感。」', ok: true },
          { text: '「用冰冷的工業幾何網格排版吧。」', ok: false }
        ]
      },
      {
        line: '「希望作品像中世紀職人一樣<span class="clue-hint">誠實且充滿生命力</span>。」',
        clue: '核心：誠實工藝、自然生命力',
        options: [
          { text: '「沒問題！每一筆都會注入職人靈魂。」', ok: true },
          { text: '「直接影印大量罐頭圖案最省事！」', ok: false }
        ]
      }
    ]
  },
  {
    name: '克拉拉小姐', job: '皇家植物園畫師', mood: '浪漫', color: '#B38B4D',
    targetEra: '新藝術運動',
    targetTags: ['優雅曲線', '浪漫光環'],
    reward: 70, rep: 7,
    dialogues: [
      {
        line: '「我想替春季花展設計一張充滿<span class="clue-hint">流動曲線與金色光環</span>的海報。」',
        clue: '偏好：流動曲線、浪漫光環',
        options: [
          { text: '「慕夏風格的新藝術海報最能襯托這份詩意！」', ok: true },
          { text: '「全部改成直線條的方格表格吧。」', ok: false }
        ]
      },
      {
        line: '「人物周圍如果能有<span class="clue-hint">柔美花蔓與拜占庭式裝飾</span>就太好了。」',
        clue: '細節：花蔓裝飾、柔美優雅',
        options: [
          { text: '「交給我！用黃銅光環與有機曲線串聯畫面。」', ok: true },
          { text: '「把背景全部留白什麼都不畫。」', ok: false }
        ]
      },
      {
        line: '「整體色調希望能呈現<span class="clue-hint">溫潤典雅的羊皮紙金</span>。」',
        clue: '色系：溫潤典雅、黃銅金',
        options: [
          { text: '「這正是新藝術運動最經典的魅力！」', ok: true },
          { text: '「改成高對比螢光霓虹色吧。」', ok: false }
        ]
      }
    ]
  },
  {
    name: '亞瑟工程師', job: '蒸氣鐵道總監', mood: '務實', color: '#5A7285',
    targetEra: '包豪斯學派',
    targetTags: ['幾何機能', '現代主義'],
    reward: 75, rep: 7,
    dialogues: [
      {
        line: '「車站時刻表需要<span class="clue-hint">絕對理性與清晰的幾何秩序</span>，別搞多餘花邊！」',
        clue: '偏好：幾何機能、理性秩序',
        options: [
          { text: '「形式追隨機能！包豪斯網格最適合您。」', ok: true },
          { text: '「多加幾朵玫瑰藤蔓會更漂亮。」', ok: false }
        ]
      },
      {
        line: '「我希望乘客一眼就能看出資訊，<span class="clue-hint">簡潔就是最高效率</span>。」',
        clue: '核心：簡潔高效、現代主義',
        options: [
          { text: '「以基礎幾何形塊與理性排版重構視覺！」', ok: true },
          { text: '「加上融化的懷錶營造夢境感吧。」', ok: false }
        ]
      },
      {
        line: '「色彩上偏好<span class="clue-hint">沉穩克制的工業藍與深古銅</span>。」',
        clue: '色系：石板藍、克制理性',
        options: [
          { text: '「收到！馬上為您繪製精密的現代主義圖表。」', ok: true },
          { text: '「改用大面積粉紅與高彩撞色如何？」', ok: false }
        ]
      }
    ]
  },
  {
    name: '艾薇編輯', job: '霧都潮流週報', mood: '活潑', color: '#A65341',
    targetEra: '普普藝術',
    targetTags: ['高彩撞色', '大眾文化'],
    reward: 80, rep: 8,
    dialogues: [
      {
        line: '「這一期的週報封面要夠大膽，最好有<span class="clue-hint">強烈的高彩度撞色與漫畫張力</span>！」',
        clue: '偏好：高彩撞色、強烈張力',
        options: [
          { text: '「用普普藝術與粗線條輪廓引爆話題吧！」', ok: true },
          { text: '「保持安靜克制的留白極簡風。」', ok: false }
        ]
      },
      {
        line: '「我希望融入<span class="clue-hint">街頭大眾文化與印刷海報感</span>，年輕人一定愛。」',
        clue: '元素：大眾文化、潮流拼貼',
        options: [
          { text: '「轉動印刷滾筒，讓每個細節都鮮明躍動！」', ok: true },
          { text: '「畫成嚴肅的中世紀宗教壁畫。」', ok: false }
        ]
      },
      {
        line: '「記住，要讓讀者在報攤前<span class="clue-hint">第一眼就被吸引住</span>！」',
        clue: '目標：鮮明活潑、視覺焦點',
        options: [
          { text: '「包在我身上，這就是普普藝術的魔法！」', ok: true },
          { text: '「全部用淡淡的米白與淺灰就好。」', ok: false }
        ]
      }
    ]
  },
  {
    name: '巴納比子爵', job: '自稱靈感評論家', mood: '挑剔', color: '#8C3B32',
    isTroublemaker: true,
    targetEra: '混沌拼貼（奧客）',
    targetTags: ['五彩斑斕的黑', '奢華的極簡', '會動的靜物'],
    reward: 0, rep: 0,
    dialogues: [
      {
        line: '「我要一張<span class="clue-hint">極簡留白但每個角落都要塞滿黃銅雕花</span>的海報，聽懂了嗎？」',
        clue: '邏輯混亂：極簡 × 塞滿雕花',
        options: [
          { text: '「這……聽起來完全矛盾啊！」', ok: false },
          { text: '「我盡量幫您保留……一半空一半滿？」', ok: false }
        ]
      },
      {
        line: '「顏色嘛，一定要那種<span class="clue-hint">五彩斑斕的黑</span>，最好還要帶點<span class="clue-hint">低調的螢光金</span>！」',
        clue: '風格混雜：五彩斑斕的黑',
        options: [
          { text: '「子爵，物理上不太可能畫出五彩斑斕的黑……」', ok: false },
          { text: '「我試著把所有顏色混在一起看看。」', ok: false }
        ]
      },
      {
        line: '「反正你先免費畫一張給我看看，<span class="clue-hint">滿意了我才考慮給你一個讚</span>！」',
        clue: '危險警訊：疑似不付錢的奧客！',
        options: [
          { text: '「這根本是白嫖吧？！」', ok: false },
          { text: '「還是先忍耐畫畫看……」', ok: false }
        ]
      }
    ]
  },
  {
    name: '薇薇安夫人', job: '無端挑剔的貴婦', mood: '暴躁', color: '#6E3B4A',
    isTroublemaker: true,
    targetEra: '前後矛盾（奧客）',
    targetTags: ['溫柔的強烈對比', '復古的未來', '看不見的線條'],
    reward: 0, rep: 0,
    dialogues: [
      {
        line: '「幫我畫出<span class="clue-hint">像巴洛克一樣張揚、但又像極簡一樣完全沒東西</span>的肖像！」',
        clue: '邏輯混亂：張揚華麗 × 完全沒東西',
        options: [
          { text: '「夫人，這兩個風格完全相反耶……」', ok: false },
          { text: '「那我把畫框畫得很華麗，裡面留白？」', ok: false }
        ]
      },
      {
        line: '「我希望線條要<span class="clue-hint">粗獷豪邁到像大砲，但又溫柔到幾乎看不見</span>！」',
        clue: '風格混雜：粗獷 × 看不見',
        options: [
          { text: '「這到底要我怎麼下筆……」', ok: false },
          { text: '「我先隨便撇幾筆看看？」', ok: false }
        ]
      },
      {
        line: '「對了，我的貓昨天心情不好，所以就算你畫到 <span class="clue-hint">100% 我也可能一毛錢都不付</span>喔！」',
        clue: '危險警訊：完成 100% 也會拒付！',
        options: [
          { text: '「既然這樣還來委託什麼？！」', ok: false },
          { text: '「忍氣吞聲接下試試……」', ok: false }
        ]
      }
    ]
  }
];

let currentVisitors = STREET_POOL.slice(0, 3);

/* ==========================================================================
   2.5 蒸氣龐克日系 SVG 角色頭貼與半身立繪產生器
   (以使用者提供之蒸氣工程師角色設計為視覺標準：微捲髮、護目鏡、領巾、紅褐背心、翻領大衣)
   ========================================================================== */

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('hidden');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('hidden');
}

function updateHUD() {
  document.getElementById('hud-money').textContent = `$${GameState.money}`;
  document.getElementById('hud-rep').textContent = `${GameState.rep}/100`;
  document.getElementById('hud-brush').textContent = `${GameState.brush}/${GameState.maxBrush}`;
  document.getElementById('hud-canvas').textContent = `${GameState.canvas}張`;
  document.getElementById('gallery-rank-label').textContent = RANK_NAMES[GameState.rankLevel - 1];
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'steam-panel px-3 py-2 text-xs font-bold';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function renderMuseum() {
  const main = document.getElementById('main-view');
  main.innerHTML = `
    <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      ${MUSEUM_EXHIBITS.map((exhibit, index) => `
        <button onclick="studyExhibit(${index})" class="tech-card text-left p-4">
          <div class="text-[10px] font-bold" style="color:${exhibit.color}">${exhibit.year} · ${exhibit.era}</div>
          <h2 class="font-serif-tc font-black text-base mt-1">${exhibit.title}</h2>
          <p class="text-xs leading-relaxed mt-2">${exhibit.desc}</p>
        </button>
      `).join('')}
    </div>`;
}

function studyExhibit(index) {
  const exhibit = MUSEUM_EXHIBITS[index];
  if (!exhibit) return;
  if (exhibit.unlockType === 'designer') {
    const designer = ALL_DESIGNERS.find(item => item.id === exhibit.unlockId);
    if (designer) {
      designer.unlocked = true;
      showToast(`已研習：${designer.name}`);
    }
  } else {
    const style = ALL_STYLE_CARDS.find(item => item.id === exhibit.unlockId);
    if (style) {
      style.unlocked = true;
      const designerId = STYLE_TO_DESIGNER[style.id];
      const designer = ALL_DESIGNERS.find(item => item.id === designerId);
      if (designer) designer.unlocked = true;
      showToast(`已解鎖：${style.name}${designer ? '・' + designer.name : ''}`);
    }
  }
  AudioEngine.playSFX('coin');
}

function renderStudio() {
  const main = document.getElementById('main-view');
  main.innerHTML = `
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-serif-tc font-black text-lg">霧都街頭委託</h2>
      <button onclick="refreshVisitors()" class="steam-btn btn-brass px-3 py-1.5 text-xs font-bold">重新招攬</button>
    </div>
    <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      ${currentVisitors.map((visitor, index) => `
        <article class="acg-card p-4">
          <div class="text-xs font-bold" style="color:${visitor.color}">${visitor.job} · ${visitor.mood}</div>
          <h3 class="font-serif-tc font-black text-lg mt-1">${visitor.name}</h3>
          <p class="text-xs leading-relaxed mt-2">${visitor.dialogues[0].line}</p>
          <button onclick="talkToVisitor(${index})" class="steam-btn btn-copper w-full mt-3 py-2 text-xs font-bold">詢問委託</button>
        </article>
      `).join('')}
    </div>`;
}

function refreshVisitors() {
  const pool = STREET_POOL.filter(visitor => !visitor.isTroublemaker);
  const additional = Object.entries(UNLOCKABLE_CUSTOMERS)
    .filter(([styleId]) => ALL_STYLE_CARDS.find(card => card.id === styleId)?.unlocked)
    .map(([, visitor]) => visitor);
  const combined = [...pool, ...additional];
  currentVisitors = combined.sort(() => Math.random() - 0.5).slice(0, 3);
  renderStudio();
}

function talkToVisitor(index) {
  const visitor = currentVisitors[index];
  if (!visitor) return;
  const content = document.getElementById('ai-review-content');
  const options = visitor.dialogues.map((dialogue, dialogueIndex) => `
    <div class="mb-3">
      <p class="text-xs leading-relaxed mb-2">${dialogue.line}</p>
      ${dialogue.options.map((option, optionIndex) => `
        <button onclick="answerVisitor(${index},${dialogueIndex},${optionIndex})" class="steam-btn btn-parchment w-full text-left px-3 py-2 mb-1.5 text-xs">${option.text}</button>
      `).join('')}
    </div>
  `).join('');
  content.innerHTML = `<h2 class="font-serif-tc font-black text-lg mb-3">${visitor.name}的委託</h2>${options}`;
  openModal('ai-review-modal');
}

function answerVisitor(visitorIndex, dialogueIndex, optionIndex) {
  const visitor = currentVisitors[visitorIndex];
  const option = visitor?.dialogues[dialogueIndex]?.options[optionIndex];
  if (!option) return;
  if (option.ok) {
    GameState.money += visitor.reward;
    GameState.rep = Math.min(100, GameState.rep + visitor.rep);
    showToast(`委託完成：+$${visitor.reward}，聲望+${visitor.rep}`);
    AudioEngine.playSFX('coin');
  } else {
    showToast('這位顧客對這個回答不滿意');
  }
  closeModal('ai-review-modal');
  updateHUD();
}

function renderGallery() {
  const worksNotHung = GameState.galleryWorks.filter(work =>
    !GameState.gallerySlots.some(slot => slot.workId === work.id)
  );

  document.getElementById('main-view').innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div>
        <h2 class="font-serif-tc font-black text-lg">畫廊布置</h2>
        <p class="text-xs mt-1">掛畫、移動展位或修改作品資料</p>
      </div>
      <button onclick="openNewGalleryWork()" class="steam-btn btn-brass px-3 py-2 text-xs font-bold">新增作品至作品庫</button>
    </div>

    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-4">
      ${GameState.gallerySlots.map((slot, index) => `
        <article class="gallery-slot acg-card min-h-44 p-4 flex flex-col" style="${slot.color ? `border-top:6px solid ${slot.color}` : ''}">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-bold">展位 ${index + 1}</span>
            ${slot.title ? `<button onclick="unhangArtwork(${slot.workId})" class="steam-btn btn-parchment px-2 py-1 text-[10px] font-bold">卸下</button>` : ''}
          </div>
          ${slot.title ? `
            <div class="flex-1 flex flex-col justify-center items-center text-center py-3">
              <div class="gallery-artwork" style="background:${slot.color}"><span>${slot.title}</span></div>
              <div class="text-sm font-bold mt-2">${slot.title}</div>
              <div class="text-xs mt-1">${slot.style} · 租金 $${slot.income}</div>
            </div>
            <div class="flex items-center justify-between gap-1">
              <button onclick="moveArtwork(${index},-1)" class="steam-btn btn-parchment px-2 py-1 text-xs" ${index === 0 ? 'disabled' : ''}>←</button>
              <button onclick="editArtwork(${slot.workId})" class="steam-btn btn-slate flex-1 px-2 py-1 text-xs font-bold">修改作品</button>
              <button onclick="moveArtwork(${index},1)" class="steam-btn btn-parchment px-2 py-1 text-xs" ${index === GameState.gallerySlots.length - 1 ? 'disabled' : ''}>→</button>
            </div>
          ` : `
            <div class="flex-1 flex items-center justify-center border border-dashed border-[#5C4934] rounded-md my-3 text-xs text-center px-3">空置展位</div>
            ${worksNotHung.length ? `
              <select id="hang-work-${index}" class="w-full border border-[#5C4934] rounded-md px-2 py-2 text-xs mb-2">
                ${worksNotHung.map(work => `<option value="${work.id}">${work.title}</option>`).join('')}
              </select>
              <button onclick="hangArtwork(${index})" class="steam-btn btn-verdigris w-full px-2 py-1.5 text-xs font-bold">掛上作品</button>
            ` : '<div class="text-xs text-center">作品庫已全部掛上</div>'}
          `}
        </article>
      `).join('')}
    </div>

    <div class="steam-panel p-3">
      <h3 class="font-serif-tc font-black text-sm mb-2">作品庫</h3>
      ${worksNotHung.length ? `
        <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          ${worksNotHung.map(work => `
            <div class="tech-card p-3">
              <strong class="text-sm">${work.title}</strong>
              <div class="text-xs mt-1">${work.style} · 租金 $${work.income}</div>
            </div>
          `).join('')}
        </div>
      ` : '<p class="text-xs">作品庫中的作品均已掛上展位。</p>'}
    </div>

    <div id="gallery-edit-modal" class="hidden fixed inset-0 bg-[#2D261E]/75 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div class="steam-panel max-w-md w-full p-5">
        <div class="flex items-center justify-between border-b-2 border-[#B38B4D] pb-2 mb-3">
          <h3 class="font-serif-tc font-black text-base">作品資料</h3>
          <button onclick="closeModal('gallery-edit-modal')" class="text-sm font-bold">✕</button>
        </div>
        <div class="space-y-2">
          <input id="gallery-work-title" class="w-full border border-[#5C4934] rounded-md px-3 py-2 text-sm" placeholder="作品名稱">
          <input id="gallery-work-style" class="w-full border border-[#5C4934] rounded-md px-3 py-2 text-sm" placeholder="流派或技法">
          <input id="gallery-work-income" type="number" min="0" class="w-full border border-[#5C4934] rounded-md px-3 py-2 text-sm" placeholder="租金">
          <input id="gallery-work-color" type="color" value="#527A70" class="w-full h-10 border border-[#5C4934] rounded-md px-1 py-1">
          <button onclick="saveGalleryWork()" class="steam-btn btn-brass w-full px-3 py-2 text-sm font-bold">儲存作品</button>
        </div>
      </div>
    </div>`;
}

let editingGalleryWorkId = null;

function hangArtwork(slotIndex) {
  const select = document.getElementById(`hang-work-${slotIndex}`);
  const workId = Number(select?.value);
  const work = GameState.galleryWorks.find(item => item.id === workId);
  if (!work) return;
  const slot = GameState.gallerySlots[slotIndex];
  if (!slot) return;
  Object.assign(slot, work, { workId: work.id });
  showToast(`已掛上：${work.title}`);
  AudioEngine.playSFX('coin');
  renderGallery();
}

function unhangArtwork(workId) {
  const slot = GameState.gallerySlots.find(item => item.workId === workId);
  if (!slot) return;
  Object.assign(slot, { workId: null, title: null, style: null, income: 0, color: null });
  showToast('作品已收回作品庫');
  renderGallery();
}

function moveArtwork(slotIndex, direction) {
  const targetIndex = slotIndex + direction;
  if (targetIndex < 0 || targetIndex >= GameState.gallerySlots.length) return;
  const currentSlot = GameState.gallerySlots[slotIndex];
  GameState.gallerySlots[slotIndex] = GameState.gallerySlots[targetIndex];
  GameState.gallerySlots[targetIndex] = currentSlot;
  showToast('展位位置已更新');
  renderGallery();
}

function editArtwork(workId) {
  const work = GameState.galleryWorks.find(item => item.id === workId);
  if (!work) return;
  editingGalleryWorkId = workId;
  document.getElementById('gallery-work-title').value = work.title;
  document.getElementById('gallery-work-style').value = work.style;
  document.getElementById('gallery-work-income').value = work.income;
  document.getElementById('gallery-work-color').value = work.color;
  openModal('gallery-edit-modal');
}

function saveGalleryWork() {
  const title = document.getElementById('gallery-work-title').value.trim();
  const style = document.getElementById('gallery-work-style').value.trim();
  const income = Math.max(0, Number(document.getElementById('gallery-work-income').value) || 0);
  const color = document.getElementById('gallery-work-color').value;
  if (!title) return showToast('請輸入作品名稱');

  if (editingGalleryWorkId) {
    const work = GameState.galleryWorks.find(item => item.id === editingGalleryWorkId);
    if (work) Object.assign(work, { title, style: style || '未分類', income, color });
    GameState.gallerySlots.forEach(slot => {
      if (slot.workId === editingGalleryWorkId) Object.assign(slot, { title, style: style || '未分類', income, color });
    });
    showToast('作品資料已修改');
  } else {
    const id = Math.max(0, ...GameState.galleryWorks.map(item => item.id)) + 1;
    GameState.galleryWorks.push({ id, title, style: style || '未分類', income, color });
    showToast('作品已加入作品庫');
  }

  editingGalleryWorkId = null;
  closeModal('gallery-edit-modal');
  renderGallery();
}

function openNewGalleryWork() {
  editingGalleryWorkId = null;
  document.getElementById('gallery-work-title').value = '';
  document.getElementById('gallery-work-style').value = '';
  document.getElementById('gallery-work-income').value = '';
  document.getElementById('gallery-work-color').value = '#527A70';
  openModal('gallery-edit-modal');
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('hidden');
}

function renderShop() {
  document.getElementById('main-view').innerHTML = `
    <h2 class="font-serif-tc font-black text-lg mb-3">齒輪商會</h2>
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <button onclick="buyCanvas()" class="tech-card p-4 text-left"><strong>補充畫布</strong><p class="text-xs mt-1">花費 $25，增加 1 張畫布</p></button>
      <button onclick="repairBrush()" class="tech-card p-4 text-left"><strong>保養畫筆</strong><p class="text-xs mt-1">花費 $20，恢復全部耐久</p></button>
      <button onclick="renderBackpack()" class="tech-card p-4 text-left"><strong>管理藏品</strong><p class="text-xs mt-1">查看已解鎖設計師與風格</p></button>
    </div>`;
}

function buyCanvas() {
  if (GameState.money < 25) return showToast('銀幣不足');
  GameState.money -= 25;
  GameState.canvas++;
  updateHUD();
  showToast('已補充 1 張畫布');
}

function repairBrush() {
  if (GameState.money < 20) return showToast('銀幣不足');
  GameState.money -= 20;
  GameState.brush = GameState.maxBrush;
  updateHUD();
  showToast('畫筆耐久已恢復');
}

function renderBackpack() {
  const unlockedDesigners = ALL_DESIGNERS.filter(item => item.unlocked);
  const unlockedStyles = ALL_STYLE_CARDS.filter(item => item.unlocked);
  document.getElementById('main-view').innerHTML = `
    <h2 class="font-serif-tc font-black text-lg mb-3">藏品圖鑑</h2>
    <div class="grid gap-3 md:grid-cols-2">
      ${unlockedDesigners.map(item => `<div class="acg-card p-4"><div class="text-xs" style="color:${item.accentHex}">${item.era} · ${item.eraYear}</div><strong>${item.name}</strong><p class="text-xs mt-1">${item.historyFact}</p></div>`).join('')}
    </div>
    <h3 class="font-serif-tc font-black mt-4 mb-2">技法卡</h3>
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      ${unlockedStyles.map(item => `<div class="tech-card p-3"><strong class="text-sm">${item.name}</strong><p class="text-xs mt-1">${item.desc}</p></div>`).join('')}
    </div>`;
}

function switchTab(tab) {
  document.querySelectorAll('.nav-tab').forEach(button => button.classList.remove('active'));
  const tabButton = document.getElementById(`tab-${tab}`);
  if (tabButton) tabButton.classList.add('active');
  const renderers = { museum: renderMuseum, studio: renderStudio, gallery: renderGallery, shop: renderShop, backpack: renderBackpack };
  (renderers[tab] || renderStudio)();
}

window.addEventListener('DOMContentLoaded', () => {
  updateHUD();
  switchTab('studio');
});