/* =====================================================================
   dapeng.uno | design — Interactive Specimen Lab
   ===================================================================== */

const VARIANTS = {
  mono: {
    code: "VARIANT A / PURE MONO LAB",
    desc: "完全承袭 lab.liuovo.com 极简黑白标本库：零彩色干扰、全等宽排印、1px 细线与 8:5 画框。",
    accentHex: "#111111 (Light) / #FFFFFF (Dark)",
    tokensCss: `:root {
  /* dapeng.uno | Variant A: Pure Mono Lab */
  --page: #ffffff;
  --canvas: #f6f6f6;
  --field: #efefef;
  --line: #eaeaea;
  --ink: #111111;
  --ink-2: #555555;
  --ink-3: #8a8a8a;
  --accent: #111111;
  --radius-stage: 8px;
  --ease-brand: cubic-bezier(0.22, 1, 0.36, 1);
}`
  },
  signal: {
    code: "VARIANT B / SWISS SIGNAL LAB",
    desc: "保留 lab.liuovo.com 极简黑白骨架，仅在 3% 关键交互（焦点、AI 光标、游戏目标）点亮工业信号橙。",
    accentHex: "#FF4F00 (Signal Orange)",
    tokensCss: `:root {
  /* dapeng.uno | Variant B: Swiss Signal Lab */
  --page: #fafaf8;
  --canvas: #f2f2ee;
  --field: #eaeae4;
  --line: #e4e4de;
  --ink: #141413;
  --ink-2: #575752;
  --ink-3: #8a8a82;
  --accent: #ff4f00;
  --radius-stage: 8px;
  --ease-brand: cubic-bezier(0.22, 1, 0.36, 1);
}`
  },
  blueprint: {
    code: "VARIANT C / BLUEPRINT GRID LAB",
    desc: "工程测绘蓝图风：淡蓝灰图纸底色 + 28px 精密坐标网格 + 技术蓝标尺标注，强化“设计约束”属性。",
    accentHex: "#2563EB (Blueprint Blue)",
    tokensCss: `:root {
  /* dapeng.uno | Variant C: Blueprint Grid Lab */
  --page: #f7f8fa;
  --canvas: #eef1f6;
  --field: #e4e9f2;
  --line: #dce2ec;
  --ink: #0f172a;
  --ink-2: #475569;
  --ink-3: #7c8aa0;
  --accent: #2563eb;
  --radius-stage: 8px;
  --ease-brand: cubic-bezier(0.22, 1, 0.36, 1);
}`
  }
};

/* =====================================================================
   dapeng.uno 唯一官方标识：D·1 印章（D-Uno Seal）
   ===================================================================== */
function getD1LogoSvg(size = 24, extraClass = "") {
  return `<svg class="${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect class="d1-frame" x="2" y="2" width="20" height="20" rx="5.5" stroke="currentColor" stroke-width="1.8"/>
  <rect class="d1-bar" x="7" y="6.5" width="3" height="11" rx="1.2" fill="var(--accent)"/>
  <path class="d1-arc" d="M12.2 6.5H13.2C16.2 6.5 18 8.7 18 12C18 15.3 16.2 17.5 13.2 17.5H12.2V14.8H13.1C14.5 14.8 15.3 13.7 15.3 12C15.3 10.3 14.5 9.2 13.1 9.2H12.2V6.5Z" fill="currentColor"/>
</svg>`;
}

const SPECIMENS = [
  {
    id: "L01",
    title: "D·1 印章标识",
    sub: "Identity / D-Uno Official Seal",
    cat: "foundation",
    catLabel: "基础",
    darkStage: true,
    stamp: "L01 / IDENTITY",
    rule: "dapeng.uno 统一采用 D·1 印章标识：24×24 网格，外框 rx=5.5，左侧竖条为 uno（1，使用 --accent），右侧几何弧为 D。最小可用尺寸 16×16px。",
    artwork: () => `
      <div class="art-logo-showcase">
        <div class="art-logo-main">${getD1LogoSvg(46)}</div>
        <div class="art-logo-specs">
          <strong>D·1 SEAL</strong>
          <span>GRID: 24 × 24</span>
          <span>RADIUS: 5.5px</span>
          <span>MIN: 16px</span>
        </div>
      </div>`
  },
  {
    id: "M01",
    title: "印章描边入场",
    sub: "Motion / Splash Stroke Draw",
    cat: "motion",
    catLabel: "动效",
    darkStage: true,
    stamp: "M01 / SPLASH",
    rule: "工具开屏入场：外框 650ms 路径描边绘制 → uno 竖条延迟 280ms 升起 → D 弧延迟 420ms 滑入落位，整体节奏控制在 0.9s 内不拖沓。",
    artwork: () => `
      <div class="art-reticle art-m01">
        ${getD1LogoSvg(48)}
      </div>`
  },
  {
    id: "M02",
    title: "百叶揭幕开屏",
    sub: "Motion / 5-Bar Shutter Reveal",
    cat: "motion",
    catLabel: "动效",
    darkStage: true,
    stamp: "M02 / REVEAL",
    rule: "页面转场与首屏揭幕：5 条等宽竖向百叶以 50ms 递增延迟向上收起（scaleY: 1 → 0），露出主体内容与 D·1 标识。",
    artwork: () => `
      <div class="art-shutter">
        ${getD1LogoSvg(28)}
        <span style="font-size:12px;font-weight:600;letter-spacing:-0.03em;">dapeng.uno</span>
        <div class="art-shutter-bars">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>`
  },
  {
    id: "M03",
    title: "级联卡片入场",
    sub: "Motion / Staggered List Cascade",
    cat: "motion",
    catLabel: "动效",
    darkStage: false,
    stamp: "M03 / STAGGER",
    rule: "笔记列表、看板卡片与画廊加载：每项以 45ms 步进延迟执行 translateY(12px) → 0 与 opacity 0 → 1，缓动统一为 --ease-brand。",
    artwork: () => `
      <div class="art-cascade">
        <div class="art-cascade-row"><span>01 · 笔记列表项</span><span>+0ms</span></div>
        <div class="art-cascade-row"><span>02 · 看板任务卡</span><span>+45ms</span></div>
        <div class="art-cascade-row"><span>03 · AI 历史记录</span><span>+90ms</span></div>
      </div>`
  },
  {
    id: "M04",
    title: "磁吸与文字解码",
    sub: "Motion / Magnetic & Mono Scramble",
    cat: "motion",
    catLabel: "动效",
    darkStage: true,
    stamp: "M04 / MICRO",
    rule: "高频微交互：主按钮支持 ±6px 柔和磁吸跟随；标题与游戏得分切换支持等宽字符快速解码（Scramble），强化工具的精密感。",
    artwork: () => `
      <div class="art-scramble">
        <div class="art-scramble-text">D4P3NG.UN0</div>
        <span class="art-scramble-pill">HOVER / SCRAMBLE ↗</span>
      </div>`
  },
  {
    id: "F01",
    title: "语义色阶与明暗",
    sub: "Foundations / Surface & Ink Tokens",
    cat: "foundation",
    catLabel: "基础",
    darkStage: true,
    stamp: "F01 / COLOR",
    rule: "禁止在工具代码中写死色值，一律引用 --page / --canvas / --line / --ink / --accent 五层语义变量。",
    artwork: () => `
      <div class="art-reticle">
        <div class="art-swatches">
          <span class="art-sw" style="background:#ffffff"></span>
          <span class="art-sw" style="background:#8a8a8a"></span>
          <span class="art-sw" style="background:#262626"></span>
          <span class="art-sw" style="background:var(--accent)"></span>
        </div>
      </div>`
  },
  {
    id: "F02",
    title: "等宽排印字阶",
    sub: "Foundations / Monospace Rhythm",
    cat: "foundation",
    catLabel: "基础",
    darkStage: true,
    stamp: "F02 / TYPE",
    rule: "界面导航、编号、时间戳与快捷键统一使用等宽字体；正文保持 14px–15px 与 1.65 行高，长文阅读克制不刺眼。",
    artwork: () => `
      <div class="art-type-hero">
        <div class="art-type-big"><span>One system.</span><br/>dapeng<span class="art-type-accent">.uno</span></div>
        <div class="art-type-line"></div>
        <div class="art-type-foot">TYPE / MONO / SCALE 10–22PX</div>
      </div>`
  },
  {
    id: "F03",
    title: "细线网格与圆角",
    sub: "Foundations / 1px Hairline & 8px Radius",
    cat: "foundation",
    catLabel: "基础",
    darkStage: false,
    stamp: "F03 / GRID",
    rule: "用 1px 细实线（inset 0 0 0 1px var(--line)）替代重阴影；容器圆角严格收敛为 6px（控件）与 8px（画框/卡片）。",
    artwork: () => `
      <div class="art-grid-box">
        <div class="art-box-cell">1px line</div>
        <div class="art-box-cell is-accent">8px radius</div>
        <div class="art-box-cell">gap 24px</div>
        <div class="art-box-cell">ratio 8:5</div>
      </div>`
  },
  {
    id: "C01",
    title: "克制按钮与反馈",
    sub: "Components / Tactile Controls",
    cat: "component",
    catLabel: "组件",
    darkStage: false,
    stamp: "C01 / BUTTON",
    rule: "每个视图仅保留 1 个主按钮（--accent）；点击态使用 1px 物理下压位移，缓动曲线统一为 cubic-bezier(.22, 1, .36, 1)。",
    artwork: () => `
      <div class="art-btn-stack">
        <span class="mock-btn primary">Primary ↗</span>
        <span class="mock-btn">Secondary</span>
      </div>`
  },
  {
    id: "C02",
    title: "命令面板与搜索",
    sub: "Components / Command ⌘K",
    cat: "component",
    catLabel: "组件",
    darkStage: false,
    stamp: "C02 / COMMAND",
    rule: "所有 dapeng.uno 工具共享同一套无框搜索与 ⌘K 命令栏视觉，右侧标明等宽快捷键提示。",
    artwork: () => `
      <div class="art-cmd">
        <div class="art-cmd-row head"><span>⌘ 搜索工具或动作...</span><span>ESC</span></div>
        <div class="art-cmd-row"><span>→ 打开笔记备忘录</span><span>N</span></div>
        <div class="art-cmd-row"><span>→ 新建 AI 对话</span><span>A</span></div>
      </div>`
  },
  {
    id: "P01",
    title: "笔记备忘录",
    sub: "Patterns / Notes & Checklist",
    cat: "pattern",
    catLabel: "工具模式",
    darkStage: false,
    stamp: "P01 / NOTES",
    rule: "笔记工具阅读区最大宽度 68ch，正文降噪留白，待办勾选态仅通过强调色方块与删除线区分。",
    artwork: () => `
      <div class="art-note">
        <div class="art-note-h">design.dapeng.uno 规范</div>
        <div class="art-note-item"><span class="art-chk on"></span><s>确定 1px 细线与 8:5 标本网格</s></div>
        <div class="art-note-item"><span class="art-chk"></span>接入 llms.txt 供 AI 编程约束</div>
        <div class="art-note-item"><span class="art-chk"></span>同步至所有子域名工具</div>
      </div>`
  },
  {
    id: "P02",
    title: "轻量看板流转",
    sub: "Patterns / Kanban Columns",
    cat: "pattern",
    catLabel: "工具模式",
    darkStage: false,
    stamp: "P02 / KANBAN",
    rule: "看板列使用 --canvas 底色与 1px 边界，卡片仅展示「状态点 + 编号 + 单行标题」，避免冗余彩色标签轰炸。",
    artwork: () => `
      <div class="art-kanban">
        <div class="art-kcol">
          <div class="art-kcard"><span class="art-kdot"></span>#14 Token 规范</div>
          <div class="art-kcard"><span class="art-kdot"></span>#15 小游戏 HUD</div>
        </div>
        <div class="art-kcol">
          <div class="art-kcard" style="opacity:0.55">#12 域名 SSL</div>
        </div>
      </div>`
  },
  {
    id: "P03",
    title: "AI 流式工作台",
    sub: "Patterns / Streaming & Code",
    cat: "pattern",
    catLabel: "工具模式",
    darkStage: true,
    stamp: "P03 / AI STUDIO",
    rule: "AI 工具拒绝浮夸渐变光效，用等宽角色头（ASSISTANT · STREAMING）与清晰块状光标表达生成状态。",
    artwork: () => `
      <div class="art-ai">
        <div class="art-ai-tag">ASSISTANT · STREAMING</div>
        <div class="art-ai-lines">已加载 dapeng.uno 设计约束：<br/>1px hairline · 8:5 stage · mono UI<span class="art-cursor"></span></div>
      </div>`
  },
  {
    id: "G01",
    title: "小游戏矩阵 HUD",
    sub: "Games / Pulse Grid & Score",
    cat: "game",
    catLabel: "小游戏",
    darkStage: true,
    stamp: "G01 / GAME",
    rule: "Web 小游戏沿用暗色画布、等宽计分 HUD（SCORE / COMBO）与高对比高亮格，保持与工具家族一致的极客美学。",
    artwork: () => `
      <div class="art-game">
        <span class="art-gcell"></span><span class="art-gcell"></span><span class="art-gcell"></span>
        <span class="art-gcell"></span><span class="art-gcell lit"></span><span class="art-gcell"></span>
        <span class="art-gcell"></span><span class="art-gcell"></span><span class="art-gcell"></span>
      </div>`
  }
];

let state = {
  variant: "mono",
  mode: "light",
  filter: "all",
  query: ""
};

/* ---------- 渲染画廊（带级联入场动效） ---------- */
const gridEl = document.getElementById("lab-grid");
const emptyEl = document.getElementById("lab-empty");

function renderGrid() {
  const q = state.query.trim().toLowerCase();
  const filtered = SPECIMENS.filter((item) => {
    const matchCat = state.filter === "all" || item.cat === state.filter;
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.sub.toLowerCase().includes(q) ||
      item.catLabel.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  emptyEl.classList.toggle("hidden", filtered.length > 0);
  gridEl.innerHTML = filtered
    .map(
      (item, idx) => `
      <button class="lab-card is-entering" style="animation-delay:${Math.min(idx, 8) * 40}ms" type="button" data-open-id="${item.id}">
        <div class="lab-card-visual ${item.darkStage ? "is-dark-stage" : ""}">
          <div class="stage-inner">
            <div class="stage-top">
              <span>${item.stamp}</span>
              <span class="stage-cross">+</span>
            </div>
            <div class="stage-center">
              ${item.artwork()}
            </div>
            <div class="stage-bot">
              <span class="stage-cross">+</span>
              <span>DAPENG.UNO SPEC</span>
            </div>
          </div>
        </div>
        <div class="lab-card-caption">
          <div class="card-meta-left">
            <div class="card-title-row">
              <h2 class="card-title">${item.title}</h2>
              <span class="card-id">${item.id}</span>
            </div>
            <span class="card-sub">${item.sub}</span>
          </div>
          <div class="card-meta-right">
            <span class="card-cat">${item.catLabel}</span>
            <span class="card-arrow">↗</span>
          </div>
        </div>
      </button>`
    )
    .join("");
}

/* ---------- 切换版本与明暗 ---------- */
function applyVariant(v) {
  if (!VARIANTS[v]) return;
  state.variant = v;
  document.documentElement.setAttribute("data-variant", v);
  document.querySelectorAll("[data-variant-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.variantBtn === v);
  });
}

function applyMode(m) {
  state.mode = m;
  document.documentElement.setAttribute("data-mode", m);
  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    const active = btn.dataset.modeBtn === m;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-checked", String(active));
  });
}

document.querySelectorAll("[data-variant-btn]").forEach((btn) => {
  btn.addEventListener("click", () => applyVariant(btn.dataset.variantBtn));
});

document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
  btn.addEventListener("click", () => applyMode(btn.dataset.modeBtn));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    renderGrid();
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  state.query = e.target.value;
  renderGrid();
});

/* ---------- 键盘快捷键 1/2/3/D/Esc ---------- */
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    return;
  }
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "1") applyVariant("mono");
  if (e.key === "2") applyVariant("signal");
  if (e.key === "3") applyVariant("blueprint");
  if (e.key.toLowerCase() === "d") applyMode(state.mode === "light" ? "dark" : "light");
});

/* ---------- 弹窗交互实验 ---------- */
const modalEl = document.getElementById("specimen-modal");
const modalBody = document.getElementById("modal-body");
const modalCopyBtn = document.getElementById("modal-copy-btn");
let activeCopyText = "";

function openModal({ id, title, sub, bodyHtml, copyText, copyLabel = "复制本条 AI 约束" }) {
  document.getElementById("modal-id").textContent = id;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-sub").textContent = sub;
  modalBody.innerHTML = bodyHtml;
  activeCopyText = copyText;
  modalCopyBtn.textContent = copyLabel;
  modalEl.classList.remove("hidden");
}

function closeModal() {
  modalEl.classList.add("hidden");
}

document.getElementById("modal-close").addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});

modalCopyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(activeCopyText);
    const prev = modalCopyBtn.textContent;
    modalCopyBtn.textContent = "已复制 ✓";
    setTimeout(() => (modalCopyBtn.textContent = prev), 1400);
  } catch {
    modalCopyBtn.textContent = "请手动复制";
  }
});

/* ---------- 全屏开屏动画实机预览（带真实页面承接过渡） ---------- */
let splashTimers = [];

function triggerSiteReveal() {
  const site = document.querySelector(".lab-site");
  site.classList.remove("is-revealing");
  void site.offsetWidth;
  site.classList.add("is-revealing");
  renderGrid();
  splashTimers.push(setTimeout(() => site.classList.remove("is-revealing"), 760));
}

function playFullSplash(type) {
  splashTimers.forEach((t) => clearTimeout(t));
  splashTimers = [];

  const overlay = document.getElementById("splash-overlay");
  overlay.className = "splash-overlay";

  if (type === "stroke") {
    overlay.classList.add("splash-stroke");
    overlay.innerHTML = `
      <div class="splash-center-lockup">
        <div class="play-d1-once">${getD1LogoSvg(64)}</div>
        <div style="font-size:12px;letter-spacing:0.16em;opacity:0.75;animation:cardEnter 0.5s var(--ease-brand) 0.42s both;">DAPENG.UNO</div>
      </div>`;

    /* 0.95s 标识轻盈上浮淡出，幕布同步向上卷起，真实页面承接浮现 */
    splashTimers.push(
      setTimeout(() => {
        overlay.classList.add("is-exiting");
        triggerSiteReveal();
      }, 950)
    );
    splashTimers.push(
      setTimeout(() => {
        overlay.className = "splash-overlay hidden";
        overlay.innerHTML = "";
      }, 1780)
    );
  } else {
    overlay.classList.add("splash-shutter");
    overlay.innerHTML = `
      <div class="splash-shutter-grid" id="live-shutter-bars">
        <span></span><span></span><span></span><span></span><span></span>
      </div>
      <div class="splash-center-lockup" id="live-shutter-lockup">
        <div class="play-d1-once">${getD1LogoSvg(46)}</div>
        <span style="font-size:16px;font-weight:600;letter-spacing:-0.03em;animation:cardEnter 0.42s var(--ease-brand) 0.2s both;">dapeng.uno</span>
      </div>`;

    /* 0.58s 标识先轻盈退场 */
    splashTimers.push(
      setTimeout(() => {
        const lockup = document.getElementById("live-shutter-lockup");
        if (lockup) lockup.classList.add("is-leaving");
      }, 580)
    );
    /* 0.72s 五列百叶直接从真实页面上方逐条收起，页面同步微幅上浮定格 */
    splashTimers.push(
      setTimeout(() => {
        const bars = document.getElementById("live-shutter-bars");
        if (bars) bars.classList.add("is-open");
        triggerSiteReveal();
      }, 720)
    );
    splashTimers.push(
      setTimeout(() => {
        overlay.className = "splash-overlay hidden";
        overlay.innerHTML = "";
      }, 1760)
    );
  }
}

/* ---------- 等宽字符解码工具 ---------- */
function runScramble(el, targetText) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/.#";
  let frame = 0;
  clearInterval(el._scrambleTimer);
  el._scrambleTimer = setInterval(() => {
    el.textContent = targetText
      .split("")
      .map((ch, idx) => {
        if (idx < frame / 2) return ch;
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");
    frame += 1;
    if (frame > targetText.length * 2) {
      clearInterval(el._scrambleTimer);
      el.textContent = targetText;
    }
  }, 28);
}

/* 点击任意标本卡打开统一结构的详细交互实验弹窗 */
gridEl.addEventListener("click", (e) => {
  const card = e.target.closest("[data-open-id]");
  if (!card) return;
  const spec = SPECIMENS.find((s) => s.id === card.dataset.openId);
  if (!spec) return;

  let interactiveHtml = "";
  let customCode = `[${spec.id} ${spec.title}]\nVariant: ${VARIANTS[state.variant].code}\nRule: ${spec.rule}`;
  let copyLabel = "复制本条 AI 约束";

  if (spec.id === "L01") {
    interactiveHtml = `
      <div class="demo-stage" id="l01-stage">
        <div class="motion-controls" style="margin-bottom:10px;">
          <span style="font-size:11px;color:var(--ink-3);">D·1 印章官方标识 · 多尺寸清晰度检视</span>
          <div class="pill-group" id="l01-bg-pills">
            <button class="pill-opt active" data-bg="canvas" type="button">浅色画布</button>
            <button class="pill-opt" data-bg="dark" type="button">深色舞台</button>
          </div>
        </div>
        <div class="logo-scale-row" id="l01-scales" style="border-radius:6px;transition:background-color 0.2s ease;">
          ${[16, 24, 36, 56]
            .map(
              (sz) => `
            <div class="logo-scale-item">
              <div>${getD1LogoSvg(sz)}</div>
              <span>${sz}px</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
    customCode = getD1LogoSvg(24);
    copyLabel = "复制 D·1 Logo SVG";
  } else if (spec.id === "F01") {
    const cs = getComputedStyle(document.documentElement);
    const tokenList = [
      { varName: "--page", label: "页面底色" },
      { varName: "--canvas", label: "画框舞台" },
      { varName: "--field", label: "控件表面" },
      { varName: "--line", label: "1px 细线" },
      { varName: "--ink", label: "主文字" },
      { varName: "--ink-2", label: "次级文字" },
      { varName: "--ink-3", label: "辅助标注" },
      { varName: "--accent", label: "品牌强调" }
    ];
    interactiveHtml = `
      <div class="demo-stage">
        <div class="motion-controls" style="margin-bottom:10px;">
          <span style="font-size:11px;color:var(--ink-3);">点击任意色块复制 CSS 变量（实时读取当前模式）</span>
          <button class="pill-opt" id="f01-toggle-mode" type="button">切换浅色/深色对照</button>
        </div>
        <div class="token-swatch-grid" id="f01-swatches">
          ${tokenList
            .map((t) => {
              const val = cs.getPropertyValue(t.varName).trim();
              return `
              <button class="token-swatch-btn" data-copy-var="var(${t.varName})" type="button">
                <span class="token-swatch-chip" style="background:var(${t.varName})"></span>
                <span class="token-swatch-meta">
                  <span class="token-swatch-var">${t.varName}</span>
                  <span class="token-swatch-val">${t.label} · ${val}</span>
                </span>
              </button>`;
            })
            .join("")}
        </div>
      </div>`;
    customCode = VARIANTS[state.variant].tokensCss;
    copyLabel = "复制完整色阶 CSS";
  } else if (spec.id === "F02") {
    interactiveHtml = `
      <div class="demo-stage">
        <input class="modal-input" id="f02-input" type="text" value="dapeng.uno · 一套系统衍生多种个人工具 2026" placeholder="输入任意中英文或数字实时预览字阶..." />
        <div class="type-tester-rows" id="f02-rows">
          <div class="type-tester-row">
            <span class="f02-preview" style="font-size:20px;font-weight:600;letter-spacing:-0.04em;">dapeng.uno · 一套系统衍生多种个人工具 2026</span>
            <span class="type-tester-tag">20px / 600</span>
          </div>
          <div class="type-tester-row">
            <span class="f02-preview" style="font-size:14px;font-weight:500;">dapeng.uno · 一套系统衍生多种个人工具 2026</span>
            <span class="type-tester-tag">14px / 500</span>
          </div>
          <div class="type-tester-row">
            <span class="f02-preview" style="font-size:12px;color:var(--ink-2);">dapeng.uno · 一套系统衍生多种个人工具 2026</span>
            <span class="type-tester-tag">12px / 400</span>
          </div>
          <div class="type-tester-row">
            <span class="f02-preview" style="font-size:10px;color:var(--ink-3);letter-spacing:0.04em;">dapeng.uno · 一套系统衍生多种个人工具 2026</span>
            <span class="type-tester-tag">10px / META</span>
          </div>
        </div>
      </div>`;
    customCode = `/* F02: 等宽排印字阶 */
--font-mono: "JetBrains Mono", ui-monospace, "PingFang SC", "Microsoft YaHei", monospace;
--text-title: 20px; --text-card: 14px; --text-nav: 12px; --text-meta: 10px;`;
    copyLabel = "复制字体字阶 CSS";
  } else if (spec.id === "F03") {
    interactiveHtml = `
      <div class="demo-stage">
        <div class="motion-controls">
          <div class="pill-group" id="f03-radius-pills">
            <span style="font-size:11px;color:var(--ink-3);">圆角:</span>
            <button class="pill-opt" data-rad="4px" type="button">4px</button>
            <button class="pill-opt active" data-rad="8px" type="button">8px (标准)</button>
            <button class="pill-opt" data-rad="12px" type="button">12px</button>
          </div>
          <div class="pill-group" id="f03-gap-pills">
            <span style="font-size:11px;color:var(--ink-3);">间距:</span>
            <button class="pill-opt" data-gap="8px" type="button">8px</button>
            <button class="pill-opt active" data-gap="14px" type="button">14px</button>
            <button class="pill-opt" data-gap="22px" type="button">22px</button>
          </div>
        </div>
        <div class="grid-preview-wrap" id="f03-grid" style="gap:14px;">
          <div class="grid-preview-cell" style="border-radius:8px;">8:5 · A</div>
          <div class="grid-preview-cell" style="border-radius:8px;">8:5 · B</div>
          <div class="grid-preview-cell" style="border-radius:8px;">8:5 · C</div>
        </div>
      </div>`;
    customCode = `/* F03: 细线网格与圆角 */
.stage { aspect-ratio: 8 / 5; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--line); }
.grid  { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 34px 24px; }`;
    copyLabel = "复制网格规范 CSS";
  } else if (spec.id === "C01") {
    interactiveHtml = `
      <div class="demo-stage">
        <div class="motion-controls" style="margin-bottom:12px;">
          <span style="font-size:11px;color:var(--ink-3);">点击各按钮体验 1px 物理按压与加载态切换</span>
          <span id="c01-counter" style="font-size:11px;color:var(--accent);font-weight:600;">CLICKS: 0</span>
        </div>
        <div class="btn-matrix" id="c01-matrix">
          <button class="action-btn" data-btn-demo="primary" type="button">Primary 主操作 ↗</button>
          <button class="action-btn secondary" data-btn-demo="secondary" type="button">Secondary 次级</button>
          <button class="action-btn ghost" data-btn-demo="ghost" type="button">Ghost 幽灵</button>
          <button class="action-btn secondary" id="c01-loading-btn" type="button">测试加载态</button>
          <button class="action-btn secondary" disabled type="button">Disabled 禁用</button>
        </div>
      </div>`;
    customCode = `/* C01: 克制按钮与按压态 */
.btn { padding: 7px 14px; border-radius: 6px; border: 1px solid var(--accent); transition: transform .1s ease; }
.btn:active { transform: translateY(1px); }`;
    copyLabel = "复制按钮规范 CSS";
  } else if (spec.id === "C02") {
    interactiveHtml = `
      <div class="demo-stage">
        <input class="modal-input" id="c02-input" type="text" placeholder="⌘ 输入关键词筛选命令（如：深色 / 蓝图 / 开屏）..." />
        <div class="cmd-list" id="c02-list"></div>
      </div>`;
    customCode = `/* C02: 命令面板交互约束 */
Shortcut: Cmd/Ctrl + K 打开，ESC 关闭，↑/↓ 选择，Enter 执行动作。`;
    copyLabel = "复制命令面板规范";
  } else if (spec.id === "P01") {
    interactiveHtml = `
      <div class="demo-stage">
        <div style="font-size:13px;font-weight:600;margin-bottom:4px;">dapeng.uno 笔记待办试玩</div>
        <div style="font-size:11px;color:var(--ink-3);">点击勾选状态或新增一条备忘，体验克制的笔记阅读密度</div>
        <div class="note-check-list" id="p01-list">
          <label class="note-check-row done"><input type="checkbox" checked /><span>锁定 D·1 印章作为全站统一标识</span></label>
          <label class="note-check-row"><input type="checkbox" /><span>为所有 14 个标本卡片补齐实时交互预览</span></label>
          <label class="note-check-row"><input type="checkbox" /><span>将 design.dapeng.uno 规范接入下一个 AI 工具</span></label>
        </div>
        <form id="p01-form" style="display:flex;gap:8px;">
          <input class="modal-input" id="p01-input" type="text" placeholder="输入新备忘并回车..." />
          <button class="action-btn secondary" type="submit">添加</button>
        </form>
      </div>`;
    customCode = `/* P01: 笔记备忘录约束 */
.prose { max-width: 68ch; font-size: 14px; line-height: 1.7; color: var(--ink); }`;
    copyLabel = "复制笔记排版规范";
  } else if (spec.id === "P02") {
    interactiveHtml = `
      <div class="demo-stage">
        <div class="motion-controls">
          <span style="font-size:11px;color:var(--ink-3);">点击任意任务卡在「进行中」与「已完成」间流转</span>
          <button class="pill-opt" id="p02-add" type="button">+ 新增卡片</button>
        </div>
        <div class="mini-kanban">
          <div class="mini-kcol">
            <div class="mini-kcol-head"><span>进行中</span><span id="p02-c1">2</span></div>
            <div id="p02-doing" style="display:flex;flex-direction:column;gap:6px;">
              <button class="mini-kcard" data-st="doing" type="button"><span><span class="art-kdot"></span>#14 统一详情交互</span><span style="color:var(--ink-3)">→</span></button>
              <button class="mini-kcard" data-st="doing" type="button"><span><span class="art-kdot"></span>#15 小游戏音效</span><span style="color:var(--ink-3)">→</span></button>
            </div>
          </div>
          <div class="mini-kcol">
            <div class="mini-kcol-head"><span>已完成</span><span id="p02-c2">1</span></div>
            <div id="p02-done" style="display:flex;flex-direction:column;gap:6px;">
              <button class="mini-kcard is-done" data-st="done" type="button"><span>#12 D·1 印章定稿</span><span style="color:var(--ink-3)">←</span></button>
            </div>
          </div>
        </div>
      </div>`;
    customCode = `/* P02: 轻量看板卡片约束 */
单卡仅呈现：状态圆点(--accent) + 编号(#14) + 单行任务标题，禁止超过 2 个彩色标签。`;
    copyLabel = "复制看板卡片规范";
  } else if (spec.id === "M01") {
    interactiveHtml = `
      <div class="motion-stage" id="m01-stage">
        <div class="play-d1-once" id="m01-target">${getD1LogoSvg(64)}</div>
        <span style="font-size:10px;opacity:0.6;letter-spacing:0.12em;">DAPENG.UNO · D1 STROKE DRAW</span>
      </div>
      <div class="motion-controls">
        <span style="font-size:11px;color:var(--ink-3);">节奏：外框 650ms → 竖条 +280ms → D 弧 +420ms</span>
        <div class="motion-btn-group">
          <button class="action-btn secondary" id="m01-replay" type="button">↻ 重播舞台</button>
          <button class="action-btn" id="m01-splash" type="button">⛶ 全屏开屏预览</button>
        </div>
      </div>`;
    customCode = `/* M01: D·1 印章描边入场 */
.d1-frame { stroke-dasharray: 76; animation: d1StrokeOnce .65s cubic-bezier(.22,1,.36,1) both; }
.d1-bar   { transform-origin: bottom; animation: d1BarOnce .45s cubic-bezier(.22,1,.36,1) .28s both; }
.d1-arc   { animation: d1ArcOnce .45s cubic-bezier(.22,1,.36,1) .42s both; }`;
    copyLabel = "复制 M01 动效 CSS";
  } else if (spec.id === "M02") {
    interactiveHtml = `
      <div class="motion-stage" id="m02-stage">
        <div style="display:flex;align-items:center;gap:10px;">
          ${getD1LogoSvg(36)}
          <span style="font-size:16px;font-weight:600;letter-spacing:-0.03em;">dapeng.uno</span>
        </div>
        <div class="splash-shutter-grid" id="m02-bars">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="motion-controls">
        <span style="font-size:11px;color:var(--ink-3);">5 列竖向百叶，50ms 递增收起揭幕</span>
        <div class="motion-btn-group">
          <button class="action-btn secondary" id="m02-replay" type="button">↻ 重播揭幕</button>
          <button class="action-btn" id="m02-splash" type="button">⛶ 全屏开屏预览</button>
        </div>
      </div>`;
    customCode = `/* M02: 5 列百叶揭幕 */
.shutter-bar { transform-origin: top; animation: shutterOnce .72s cubic-bezier(.22,1,.36,1) forwards; }
.shutter-bar:nth-child(n) { animation-delay: calc((n - 1) * 50ms); }`;
    copyLabel = "复制 M02 动效 CSS";
  } else if (spec.id === "M03") {
    interactiveHtml = `
      <div class="motion-stage motion-stage-light">
        <div class="stagger-demo-list" id="m03-list">
          <div class="stagger-demo-item" style="animation-delay:0ms"><span>01 · 笔记备忘录 · Notes</span><span style="color:var(--ink-3)">0ms</span></div>
          <div class="stagger-demo-item" style="animation-delay:55ms"><span>02 · 轻量看板 · Kanban</span><span style="color:var(--ink-3)">55ms</span></div>
          <div class="stagger-demo-item" style="animation-delay:110ms"><span>03 · AI 工作台 · Studio</span><span style="color:var(--ink-3)">110ms</span></div>
          <div class="stagger-demo-item" style="animation-delay:165ms"><span>04 · 反应小游戏 · Pulse Grid</span><span style="color:var(--ink-3)">165ms</span></div>
        </div>
      </div>
      <div class="motion-controls">
        <span style="font-size:11px;color:var(--ink-3);">适用于所有工具列表、卡片墙与弹窗内容入场</span>
        <button class="action-btn secondary" id="m03-replay" type="button">↻ 重播级联入场</button>
      </div>`;
    customCode = `/* M03: 级联卡片入场 */
@keyframes cardEnter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
.item { animation: cardEnter .45s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--i) * 45ms); }`;
    copyLabel = "复制 M03 动效 CSS";
  } else if (spec.id === "M04") {
    interactiveHtml = `
      <div class="motion-stage">
        <div id="m04-text" style="font-size:20px;font-weight:600;letter-spacing:0.08em;">DAPENG.UNO</div>
        <div class="magnetic-wrap" id="m04-mag-wrap">
          <button class="magnetic-btn" id="m04-mag-btn" type="button">
            ${getD1LogoSvg(18)}
            <span>悬停体验磁吸 & 点击解码</span>
          </button>
        </div>
      </div>
      <div class="motion-controls">
        <span style="font-size:11px;color:var(--ink-3);">鼠标靠近按钮感受 ±8px 磁吸，点击触发文字解码</span>
        <button class="action-btn secondary" id="m04-scramble-btn" type="button">⚡ 解码文字</button>
      </div>`;
    customCode = `/* M04: 磁吸按钮核心位移 */
const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
btn.style.transform = \`translate(\${dx}px, \${dy}px)\`;`;
    copyLabel = "复制 M04 微交互代码";
  } else if (spec.id === "G01") {
    interactiveHtml = `
      <div class="demo-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
          <span>PULSE GRID 试玩（点击高亮格得分）</span>
          <span id="m-score" style="font-weight:600;color:var(--accent);">SCORE: 00</span>
        </div>
        <div class="mini-game-grid" id="m-game">
          ${Array.from({ length: 9 }, (_, i) => `<button class="mini-game-cell" data-idx="${i}" type="button">0${i + 1}</button>`).join("")}
        </div>
      </div>`;
  } else if (spec.id === "P03") {
    interactiveHtml = `
      <div class="demo-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-size:11px;color:var(--ink-3);">AI STREAMING DEMO</span>
          <button class="action-btn secondary" id="m-ai-btn" type="button">▶ 模拟流式输出</button>
        </div>
        <pre class="code-block" id="m-ai-out">点击上方按钮，查看当前风格的流式输出排版...</pre>
      </div>`;
  }

  /* 统一三段式结构：1. 可交互舞台  2. 约束规则条  3. 可复制代码/规范块 */
  const fullBodyHtml = `
    ${interactiveHtml}
    <div class="rule-banner">${spec.rule}</div>
    <pre class="code-block" id="modal-code-preview"></pre>`;

  openModal({
    id: spec.id,
    title: spec.title,
    sub: spec.sub,
    bodyHtml: fullBodyHtml,
    copyText: customCode,
    copyLabel
  });
  document.getElementById("modal-code-preview").textContent = customCode;

  /* ---------- 各标本交互绑定 ---------- */
  if (spec.id === "L01") {
    const scales = document.getElementById("l01-scales");
    document.getElementById("l01-bg-pills").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-bg]");
      if (!btn) return;
      ev.currentTarget.querySelectorAll(".pill-opt").forEach((b) => b.classList.toggle("active", b === btn));
      const isDark = btn.dataset.bg === "dark";
      scales.style.background = isDark ? "var(--stage-dark)" : "transparent";
      scales.style.color = isDark ? "var(--stage-dark-ink)" : "var(--ink)";
      if (isDark && state.variant === "mono" && state.mode === "light") {
        scales.style.setProperty("--accent", "#ffffff");
      } else {
        scales.style.removeProperty("--accent");
      }
    });
  }

  if (spec.id === "F01") {
    document.getElementById("f01-swatches").addEventListener("click", async (ev) => {
      const btn = ev.target.closest("[data-copy-var]");
      if (!btn) return;
      const val = btn.dataset.copyVar;
      try { await navigator.clipboard.writeText(val); } catch {}
      const meta = btn.querySelector(".token-swatch-val");
      const prev = meta.textContent;
      meta.textContent = `已复制 ${val} ✓`;
      setTimeout(() => (meta.textContent = prev), 1200);
    });
    document.getElementById("f01-toggle-mode").addEventListener("click", () => {
      applyMode(state.mode === "light" ? "dark" : "light");
    });
  }

  if (spec.id === "F02") {
    document.getElementById("f02-input").addEventListener("input", (ev) => {
      const txt = ev.target.value || "dapeng.uno";
      document.querySelectorAll("#f02-rows .f02-preview").forEach((el) => {
        el.textContent = txt;
      });
    });
  }

  if (spec.id === "F03") {
    const g = document.getElementById("f03-grid");
    document.getElementById("f03-radius-pills").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-rad]");
      if (!btn) return;
      ev.currentTarget.querySelectorAll(".pill-opt").forEach((b) => b.classList.toggle("active", b === btn));
      g.querySelectorAll(".grid-preview-cell").forEach((c) => (c.style.borderRadius = btn.dataset.rad));
    });
    document.getElementById("f03-gap-pills").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-gap]");
      if (!btn) return;
      ev.currentTarget.querySelectorAll(".pill-opt").forEach((b) => b.classList.toggle("active", b === btn));
      g.style.gap = btn.dataset.gap;
    });
  }

  if (spec.id === "C01") {
    let clicks = 0;
    const counter = document.getElementById("c01-counter");
    document.getElementById("c01-matrix").addEventListener("click", (ev) => {
      const btn = ev.target.closest("button");
      if (!btn || btn.disabled) return;
      clicks += 1;
      counter.textContent = `CLICKS: ${clicks}`;
    });
    const loadBtn = document.getElementById("c01-loading-btn");
    loadBtn.addEventListener("click", () => {
      if (loadBtn.dataset.busy === "1") return;
      loadBtn.dataset.busy = "1";
      loadBtn.textContent = "处理中...";
      loadBtn.style.opacity = "0.65";
      setTimeout(() => {
        loadBtn.dataset.busy = "0";
        loadBtn.textContent = "测试加载态";
        loadBtn.style.opacity = "1";
      }, 1100);
    });
  }

  if (spec.id === "C02") {
    const commands = [
      { name: "切换浅色 / 深色模式", kbd: "D", run: () => applyMode(state.mode === "light" ? "dark" : "light") },
      { name: "切换至版本 A · 极致黑白", kbd: "1", run: () => applyVariant("mono") },
      { name: "切换至版本 B · 信号点缀", kbd: "2", run: () => applyVariant("signal") },
      { name: "切换至版本 C · 工程蓝图", kbd: "3", run: () => applyVariant("blueprint") },
      { name: "全屏播放 D·1 描边开屏动画", kbd: "M01", run: () => { closeModal(); playFullSplash("stroke"); } }
    ];
    const listEl = document.getElementById("c02-list");
    const renderCmds = (q = "") => {
      const items = commands.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
      listEl.innerHTML = items.length
        ? items.map((c, idx) => `<button class="cmd-item" data-cidx="${idx}" type="button"><span>→ ${c.name}</span><kbd>${c.kbd}</kbd></button>`).join("")
        : `<div style="font-size:11px;color:var(--ink-3);padding:8px;">无匹配命令</div>`;
      listEl.querySelectorAll(".cmd-item").forEach((btn, i) => {
        btn.addEventListener("click", () => items[i].run());
      });
    };
    renderCmds();
    document.getElementById("c02-input").addEventListener("input", (ev) => renderCmds(ev.target.value));
  }

  if (spec.id === "P01") {
    const list = document.getElementById("p01-list");
    list.addEventListener("change", (ev) => {
      if (ev.target.type === "checkbox") {
        ev.target.closest(".note-check-row").classList.toggle("done", ev.target.checked);
      }
    });
    document.getElementById("p01-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const inp = document.getElementById("p01-input");
      const val = inp.value.trim();
      if (!val) return;
      const row = document.createElement("label");
      row.className = "note-check-row";
      row.innerHTML = `<input type="checkbox" /><span></span>`;
      row.querySelector("span").textContent = val;
      list.appendChild(row);
      inp.value = "";
    });
  }

  if (spec.id === "P02") {
    const doingEl = document.getElementById("p02-doing");
    const doneEl = document.getElementById("p02-done");
    let seq = 16;
    const syncCounts = () => {
      document.getElementById("p02-c1").textContent = doingEl.children.length;
      document.getElementById("p02-c2").textContent = doneEl.children.length;
    };
    const toggleCard = (ev) => {
      const btn = ev.target.closest(".mini-kcard");
      if (!btn) return;
      const toDone = btn.dataset.st === "doing";
      btn.dataset.st = toDone ? "done" : "doing";
      btn.classList.toggle("is-done", toDone);
      btn.lastElementChild.textContent = toDone ? "←" : "→";
      (toDone ? doneEl : doingEl).appendChild(btn);
      syncCounts();
    };
    doingEl.addEventListener("click", toggleCard);
    doneEl.addEventListener("click", toggleCard);
    document.getElementById("p02-add").addEventListener("click", () => {
      const btn = document.createElement("button");
      btn.className = "mini-kcard";
      btn.type = "button";
      btn.dataset.st = "doing";
      btn.innerHTML = `<span><span class="art-kdot"></span>#${seq++} 新建工具任务</span><span style="color:var(--ink-3)">→</span>`;
      doingEl.appendChild(btn);
      syncCounts();
    });
  }

  /* 绑定 M01 描边重播 & 全屏开屏 */
  if (spec.id === "M01") {
    document.getElementById("m01-replay").addEventListener("click", () => {
      const target = document.getElementById("m01-target");
      target.classList.remove("play-d1-once");
      void target.offsetWidth;
      target.classList.add("play-d1-once");
    });
    document.getElementById("m01-splash").addEventListener("click", () => {
      closeModal();
      playFullSplash("stroke");
    });
  }

  /* 绑定 M02 百叶重播 & 全屏开屏 */
  if (spec.id === "M02") {
    const triggerM02Preview = () => {
      const bars = document.getElementById("m02-bars");
      if (!bars) return;
      bars.classList.remove("is-open");
      void bars.offsetWidth;
      requestAnimationFrame(() => bars.classList.add("is-open"));
    };
    setTimeout(triggerM02Preview, 120);
    document.getElementById("m02-replay").addEventListener("click", triggerM02Preview);
    document.getElementById("m02-splash").addEventListener("click", () => {
      closeModal();
      playFullSplash("shutter");
    });
  }

  /* 绑定 M03 级联重播 */
  if (spec.id === "M03") {
    document.getElementById("m03-replay").addEventListener("click", () => {
      const list = document.getElementById("m03-list");
      const html = list.innerHTML;
      list.innerHTML = "";
      void list.offsetWidth;
      list.innerHTML = html;
    });
  }

  /* 绑定 M04 磁吸按钮 & 文字解码 */
  if (spec.id === "M04") {
    const textEl = document.getElementById("m04-text");
    const wrap = document.getElementById("m04-mag-wrap");
    const btn = document.getElementById("m04-mag-btn");
    const labels = ["DAPENG.UNO", "ONE_SYSTEM", "DESIGN_LAB", "D1_STUDIO"];
    let labelIdx = 0;

    wrap.addEventListener("mousemove", (ev) => {
      const rect = btn.getBoundingClientRect();
      const dx = (ev.clientX - rect.left - rect.width / 2) * 0.24;
      const dy = (ev.clientY - rect.top - rect.height / 2) * 0.24;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    wrap.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0px, 0px)";
    });
    const triggerScramble = () => {
      labelIdx = (labelIdx + 1) % labels.length;
      runScramble(textEl, labels[labelIdx]);
    };
    btn.addEventListener("click", triggerScramble);
    document.getElementById("m04-scramble-btn").addEventListener("click", triggerScramble);
  }

  /* 绑定 G01 迷你小游戏 */
  if (spec.id === "G01") {
    const cells = Array.from(document.querySelectorAll("#m-game .mini-game-cell"));
    const scoreEl = document.getElementById("m-score");
    let score = 0;
    let target = Math.floor(Math.random() * 9);
    cells[target].classList.add("target");
    cells.forEach((cell, idx) => {
      cell.addEventListener("click", () => {
        if (idx === target) {
          score += 10;
          scoreEl.textContent = `SCORE: ${String(score).padStart(2, "0")}`;
          cells[target].classList.remove("target");
          target = (target + 1 + Math.floor(Math.random() * 8)) % 9;
          cells[target].classList.add("target");
        }
      });
    });
  }

  /* 绑定 P03 AI 流式输出 */
  if (spec.id === "P03") {
    const btn = document.getElementById("m-ai-btn");
    const out = document.getElementById("m-ai-out");
    btn.addEventListener("click", () => {
      const sample = `// dapeng.uno AI UI Constraint\n1. 采用 ${VARIANTS[state.variant].code} 语义变量\n2. 流式输出期间禁止布局抖动，使用等宽状态头 + 块状光标\n3. 代码块与正文分离，提供一键复制动作。`;
      let i = 0;
      out.textContent = "";
      const timer = setInterval(() => {
        i += 2;
        out.textContent = sample.slice(0, i) + (i < sample.length ? "▍" : "");
        if (i >= sample.length) clearInterval(timer);
      }, 22);
    });
  }
});

/* 页脚 AI 规范预览 & 顶部「复制给 AI 的引导指令」 */
document.getElementById("copy-ai-prompt-btn").addEventListener("click", async (ev) => {
  const btn = ev.currentTarget;
  const v = VARIANTS[state.variant];
  const origin = location.origin.startsWith("http") ? location.origin : "https://design.dapeng.uno";
  const prompt = `请先阅读 ${origin}/llms.txt（及 ${origin}/tokens.css），基于 shadcn/ui + Tailwind CSS 开发本项目，并严格遵循 dapeng.uno 的视觉规范（当前偏好：${v.code}）、D·1 印章 Logo（${origin}/logo.svg）以及动效与站点外壳约束。`;
  try {
    await navigator.clipboard.writeText(prompt);
    btn.textContent = "已复制 ✓";
    setTimeout(() => (btn.textContent = "复制 AI 引导"), 1600);
  } catch {
    btn.textContent = "请打开 llms.txt";
  }
});

document.getElementById("open-llms-btn").addEventListener("click", async () => {
  let txt = "";
  try {
    const res = await fetch("./llms.txt");
    txt = await res.text();
  } catch {
    txt = "请通过本地/线上 HTTP 服务访问 /llms.txt 查看完整 AI 规范文档。";
  }
  openModal({
    id: "AI",
    title: "llms.txt — AI 编程规范总纲",
    sub: "继承 shadcn/ui + dapeng.uno 站点/Logo/动效约束",
    bodyHtml: `<pre class="code-block">${txt.replace(/</g, "&lt;")}</pre>`,
    copyText: txt,
    copyLabel: "复制完整 llms.txt"
  });
});

/* 初始化 */
document.getElementById("header-logo-mark").innerHTML = getD1LogoSvg(22);
applyVariant("mono");
applyMode("light");
renderGrid();
