/* =====================================================================
 * 视觉与动效图鉴 · Motion Atlas —— 数据文件
 * ---------------------------------------------------------------------
 * 本文件是工作台唯一数据源（index.html 通过 <script src> 直接加载，双击即可打开）。
 * AI 定时调研 / 做视频前都读写这里。新增条目时：
 *   1. 追加到对应数组（styles / motions / terms / refs），id 全局唯一，date 用 YYYY-MM-DD；
 *   2. 样图放到 assets/，image 字段写相对路径 "assets/xxx.jpg"；
 *   3. 在 logs 追加一期调研记录；
 *   4. 写完运行 tools/check.py 做语法与渲染校验。
 * 风格条目可只填 token 字段，prompts 会由 buildStylePrompts() 自动生成；也可手写 prompts 覆盖。
 * ===================================================================== */
(function () {
  const TODAY_SEED = "2026-12-27"; // 第 0 期种子库入库日

  const products = [
    { id: "clicker",   name: "点击器",        en: "GC Auto Click",     note: "仅做 16:9 横版；严禁游戏/社媒点赞/领金币等暗示" },
    { id: "screen",    name: "屏幕控制",      en: "Screen Control",    note: "专注/戒刷屏/睡眠；情绪偏安静克制" },
    { id: "couple",    name: "情侣倒数日",    en: "Couple Countdown",  note: "纪念日/恋爱天数/小组件；温暖、浪漫" },
    { id: "watermark", name: "水印相机",      en: "Timestamp Camera",  note: "时间/GPS 水印防伪；外勤、工程、旅行" },
    { id: "prompter",  name: "提词器",        en: "Teleprompter",      note: "口播/录制/声控滚动；创作者效率" },
    { id: "cleaner",   name: "新排水/扬声器清洁", en: "Speaker Cleaner", note: "声波排水、音量增强；声波可视化" },
    { id: "hotspot",   name: "个人热点",      en: "Personal Hotspot",  note: "一键热点/多设备共享/扫码秒连/旅途办公不断网" }
  ];

  /* ------------------------------------------------------------------
   * 风格 Prompt 自动生成
   * ------------------------------------------------------------------ */
  function buildStylePrompts(s) {
    const pal = s.palette.map(c => `${c.role} ${c.hex}`).join(" | ");
    const tl = (s.timeline || []).map(([t, d]) => `- ${t}｜${d}`).join("\n");
    const overview =
`【风格】${s.name}（${s.id}）· ${s.en}
【一句话】${s.summary}
【适配产品】${s.products.map(p => (products.find(x => x.id === p) || {}).name || p).join(" / ")}

一、Design Tokens
- 色彩层级：${pal}
- 字体排版：${s.fonts}
- 质感装饰：${s.texture}
- 手机样机：${s.phone}

二、三尺寸独立构图
- 9:16 竖版：${s.layout.v}
- 16:9 横版：${s.layout.h}
- 1:1 方版：${s.layout.s}

三、推荐分镜时间轴（15–20s，按真实功能演示自然展开）
${tl}

四、动效与镜头
- 动效积木：${(s.motions || []).join("、")}
- 运镜光影：${(s.terms || []).join("、")}

五、避雷
${s.avoid}`;

    const imagePrompt = s.imagePrompt ||
`Vertical 9:16 mobile app advertising key visual in "${s.en}" style. ${s.imgDesc}
Color palette strictly: ${s.palette.map(c => c.hex).join(", ")}.
A modern smartphone mockup showing a clean app UI (placeholder screen, front-facing, readable, not heavily tilted).
Typography: ${s.fontsEn || "bold modern sans-serif headline, small uppercase eyebrow label"}.
Commercial, premium, high detail, balanced negative space, no watermark, no store badges, no random text gibberish.`;

    const videoPrompt = s.videoPrompt ||
`按「${s.name}（${s.id}）」风格制作投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 先把下方 CSS 变量写入 :root，全片只用这套色板，强调色只给 CTA / 关键数字 / 高亮框。
2. 字体：${s.fonts}
3. 质感：${s.texture}
4. 构图：9:16 → ${s.layout.v}；16:9 → ${s.layout.h}；1:1 → ${s.layout.s}
5. 动效：优先组合 ${(s.motions || []).join("、")}（见工作台「常用动效」），入场 0.4–0.6s，ease-out，避免全片同一种入场。
6. 镜头：${(s.terms || []).join("、")}（见「运镜与光影」）。
7. 时间轴参考：
${tl}
8. 避雷：${s.avoid}
9. 真实产品截图必须清晰正面可读；系统机型严格匹配 iOS / Android（遵循 Google视频 技能第三节）。`;

    const codeSnippet = s.codeSnippet ||
`:root{
${s.palette.map((c, i) => `  --c${i + 1}: ${c.hex}; /* ${c.role} */`).join("\n")}
}
${s.css || ""}`;
    return { overview, imagePrompt, videoPrompt, codeSnippet };
  }

  /* ------------------------------------------------------------------
   * 视觉风格（种子 14 套，后续由定时调研持续追加）
   * ------------------------------------------------------------------ */
  const styles = [
    {
      id: "sty-apple-keynote", name: "苹果发布会 · 暗场聚光", en: "Apple Keynote Dark", category: "高端发布", tier: "S", date: TODAY_SEED,
      products: ["screen", "prompter", "watermark", "clicker"],
      palette: [{ hex: "#000000", role: "纯黑底" }, { hex: "#F5F5F7", role: "主字白" }, { hex: "#2997FF", role: "苹果蓝强调" }, { hex: "#86868B", role: "辅字灰" }],
      fonts: "超大粗体无衬线主标题（96–140px，字距 -0.02em），一屏只说一句话；辅字 28px 灰色",
      texture: "纯黑无纹理，靠顶部柔光聚光与产品边缘轮廓光（rim light）制造体积感；大量留白",
      phone: "居中正面手机，占画面高度 55–65%，屏幕自发光，机身边缘一道冷白轮廓光",
      layout: { v: "上 1/3 大字标题，下 2/3 手机居中，字与机分开出场", h: "左 40% 大字 + 右 60% 手机 / 或全屏大字后推近手机", s: "大字压在手机上方，手机下沿出画" },
      timeline: [["0–2s", "黑场中一句超大字逐词亮起（blur-in）"], ["2–5s", "聚光从顶部扫下，手机从暗处推近（push-in）"], ["5–12s", "屏幕内真实功能演示，关键处局部放大 1.8×"], ["12–16s", "单句卖点大字 + 数字滚动定格"], ["16–18s", "图标 + 产品名 + 蓝色 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-stagger-up", "mo-number-roll", "mo-shimmer-cta"], terms: ["cam-push-in", "lt-rim", "lt-spotlight", "rh-hold"],
      avoid: "不要加花哨装饰与多色；不要让手机大角度倾斜；字不要多于两行；苹果蓝只用于 CTA。",
      summary: "纯黑舞台 + 超大单句标题 + 顶部聚光推出产品，一屏一句话的极简高级感。",
      scenes: "Pro 会员转化、核心功能首发、品牌形象片",
      imgDesc: "Pitch black stage, a single soft top spotlight, the phone emerges from darkness with a thin cool-white rim light, huge minimal white headline above.",
      source: { name: "Apple 产品页 / Keynote 视觉语言", url: "https://www.apple.com/" },
      preview: { bg: "#000", ink: "#F5F5F7", label: "KEYNOTE · DARK", title: "Just Focus.", sub: "纯黑舞台 + 顶部聚光 + 单句大字", ctaText: "Get Pro", cta: "background:#2997FF;color:#fff", phone: "border:1.5px solid #3a3a3c;border-radius:16px;background:#111;color:#86868B;box-shadow:0 0 30px rgba(255,255,255,.08)", deco: "spot", dc: "rgba(255,255,255,.18)" },
      css: ".hero{font-size:120px;font-weight:700;letter-spacing:-.02em;color:var(--c2)}\n.spot{background:radial-gradient(50% 60% at 50% 0%,rgba(255,255,255,.16),transparent 70%)}"
    },
    {
      id: "sty-stripe-mesh", name: "流体极光 Mesh 白卡", en: "Stripe Mesh Gradient", category: "现代科技", tier: "S", date: TODAY_SEED,
      products: ["couple", "screen", "prompter", "cleaner"],
      palette: [{ hex: "#635BFF", role: "靛紫" }, { hex: "#FF7A59", role: "珊瑚橙" }, { hex: "#00D4FF", role: "天蓝" }, { hex: "#FFFFFF", role: "白卡" }, { hex: "#0A2540", role: "深海蓝字" }],
      fonts: "几何无衬线（Segoe UI / Inter 600），主标题 72px 深海蓝，卡内字 24–32px",
      texture: "缓慢流动的多色网格渐变背景（每 6s 色团漂移一圈），上面托起高质感纯白悬浮卡片（圆角 28px + 大柔阴影）",
      phone: "手机与 2–3 张白色功能卡片错层悬浮，卡片带轻微视差",
      layout: { v: "渐变背景 + 中部手机，上下各一张悬浮白卡", h: "左文案右手机，背后渐变斜切 -12°（Stripe 斜带）", s: "手机居中，四角漂浮小卡" },
      timeline: [["0–2s", "渐变色团流入，白卡弹出痛点句"], ["2–6s", "手机从下方浮起，卡片错峰进入（视差）"], ["6–13s", "真实功能演示，白卡同步标注步骤"], ["13–17s", "三个卖点卡片堆叠洗牌"], ["17–19s", "CTA 白底胶囊 + 渐变描边"]],
      motions: ["mo-spring-pop", "mo-card-stack", "mo-phone-float", "mo-stagger-up"], terms: ["cam-parallax", "lt-soft-shadow", "rh-beat-sync"],
      avoid: "渐变不要超过 4 色；文字不要直接压在高饱和渐变上（放白卡里）；避免渐变闪烁过快。",
      summary: "靛紫-珊瑚-天蓝流体渐变托起纯白悬浮卡，大厂 SaaS 级现代审美。",
      scenes: "多数据展示、功能列表、情侣倒数日小组件、清新科技感",
      imgDesc: "Flowing soft mesh gradient background of indigo, coral and sky blue, a diagonal gradient band, clean white floating UI cards with large soft shadows around a phone.",
      source: { name: "Stripe.com 首页 Mesh Gradient", url: "https://stripe.com/" },
      preview: { bg: "linear-gradient(125deg,#635BFF 0%,#FF7A59 55%,#00D4FF 100%)", ink: "#fff", label: "MESH · SAAS", title: "Fluid Glow.", sub: "多色流体渐变 + 悬浮白卡", ctaText: "Get Free", cta: "background:#fff;color:#0A2540", phone: "background:#fff;border-radius:16px;color:#635BFF;box-shadow:0 20px 40px rgba(10,37,64,.3)" },
      css: ".mesh{background:radial-gradient(at 20% 20%,#635BFF 0,transparent 50%),radial-gradient(at 80% 30%,#FF7A59 0,transparent 50%),radial-gradient(at 50% 90%,#00D4FF 0,transparent 55%),#fff}\n.card{background:#fff;border-radius:28px;box-shadow:0 30px 60px -20px rgba(10,37,64,.35)}"
    },
    {
      id: "sty-linear-glow", name: "Linear 暗夜微光", en: "Linear Dark Glow", category: "暗场科技", tier: "S", date: TODAY_SEED,
      products: ["clicker", "prompter", "screen"],
      palette: [{ hex: "#08090A", role: "近黑底" }, { hex: "#5E6AD2", role: "靛蓝光" }, { hex: "#F7F8F8", role: "主字" }, { hex: "#8A8F98", role: "辅字" }, { hex: "#1C1D21", role: "卡片" }],
      fonts: "Inter Display 风格中粗体，主标题 64–80px，标题文字带从白到灰的竖向渐变",
      texture: "近黑底 + 顶部一束靛蓝柔光；卡片 1px 半透明白描边（rgba(255,255,255,.08)）+ 内发光；细网格若隐若现",
      phone: "手机正面，屏幕外围一圈靛蓝外发光；周围用 1px 细线框标注 UI 区块",
      layout: { v: "顶部标题渐变字，中部手机，底部三枚细描边特性标签", h: "左侧标题+特性列表，右侧大面积 UI 画布（可放大截图局部）", s: "手机居中，四周细线连接标注卡" },
      timeline: [["0–2s", "靛蓝光从顶部亮起，渐变字上浮"], ["2–6s", "细线框逐条描绘（highlight-box），手机淡入"], ["6–14s", "真实操作演示，关键按钮外发光脉冲"], ["14–17s", "特性标签错峰出现"], ["17–19s", "图标 + CTA（描边按钮 hover 光）"]],
      motions: ["mo-highlight-box", "mo-stagger-up", "mo-blur-in", "mo-tap-ripple"], terms: ["lt-glow", "lt-rim", "cam-rack-focus"],
      avoid: "强调色只用一种靛蓝；不要大面积纯色块；描边保持 1px，粗了就廉价。",
      summary: "近黑底 + 靛蓝顶光 + 1px 细描边玻璃卡，开发者工具级精致暗色。",
      scenes: "点击器效率/自动化流程、提词器专业版、工具类高级感",
      imgDesc: "Near-black background with a subtle indigo glow from the top, thin 1px translucent outlined glass cards, white-to-grey gradient headline, faint grid lines.",
      source: { name: "Linear.app 官网视觉", url: "https://linear.app/" },
      preview: { bg: "radial-gradient(70% 60% at 50% -10%,rgba(94,106,210,.55),transparent 70%),#08090A", ink: "#F7F8F8", label: "LINEAR · GLOW", title: "Built for Flow.", sub: "近黑 + 靛蓝顶光 + 1px 细描边", ctaText: "Start", cta: "border:1px solid rgba(255,255,255,.25);color:#fff", phone: "border:1px solid rgba(255,255,255,.14);border-radius:16px;background:#1C1D21;color:#8A8F98;box-shadow:0 0 40px rgba(94,106,210,.45)", deco: "grid", dc: "rgba(255,255,255,.035)" },
      css: ".title{background:linear-gradient(180deg,#F7F8F8,#8A8F98);-webkit-background-clip:text;color:transparent}\n.glass{border:1px solid rgba(255,255,255,.08);background:rgba(28,29,33,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}"
    },
    {
      id: "sty-neo-brutal", name: "新粗野主义 · 黑框亮黄", en: "Neo Brutalism", category: "高燃排版", tier: "A", date: TODAY_SEED,
      products: ["clicker", "cleaner", "screen"],
      palette: [{ hex: "#FDE047", role: "亮黄底" }, { hex: "#111318", role: "黑框/黑字" }, { hex: "#FFFFFF", role: "白卡" }, { hex: "#FF5C8A", role: "跳色粉" }],
      fonts: "超粗无衬线（Arial Black / 900），全大写短句，字号极大，可倾斜 -3°",
      texture: "2.5–3px 纯黑粗边框 + 实心黑色硬投影（6px 6px 0 #111，无模糊）；纯平色块",
      phone: "手机带粗黑框与硬投影，像贴纸一样贴在版面上",
      layout: { v: "顶部巨型痛点问句，下方手机贴纸 + 箭头标注", h: "左右两张对比卡（Before/After）硬投影并排", s: "四宫格色块，中心手机" },
      timeline: [["0–1.5s", "巨型问句砸入（spring-pop + 屏幕抖动）"], ["1.5–5s", "手机贴纸弹出，箭头标注痛点"], ["5–13s", "功能演示，按钮按下时硬投影归零（按压感）"], ["13–16s", "Before/After 对比卡"], ["16–18s", "黑底黄字 CTA"]],
      motions: ["mo-spring-pop", "mo-glitch", "mo-tap-ripple", "mo-marquee"], terms: ["cam-whip-pan", "rh-beat-sync", "cam-snap-zoom"],
      avoid: "颜色最多 3 个主色；阴影必须硬边无模糊；不要用圆润渐变按钮。",
      summary: "高饱和亮黄底 + 粗黑边框 + 实心硬投影，街头海报式视觉冲击，强力截停滑动。",
      scenes: "强痛点反问 Hook、高点击首帧、促销转化",
      imgDesc: "Neo-brutalist poster: saturated yellow background, thick black outlines, solid hard drop shadows with no blur, giant bold uppercase headline, sticker-like phone.",
      source: { name: "Neo-Brutalism UI 趋势（Gumroad / Figma 社区）", url: "https://gumroad.com/" },
      preview: { bg: "#FDE047", ink: "#111318", label: "NEO · BRUTAL", title: "STOP NOW!", sub: "亮黄 + 粗黑框 + 硬投影", ctaText: "Fix It!", cta: "background:#111318;color:#FDE047;border-radius:4px", phone: "background:#fff;border:3px solid #111318;border-radius:10px;box-shadow:6px 6px 0 #111318;color:#111318", font: "display" },
      css: ".brutal{border:3px solid #111318;box-shadow:6px 6px 0 #111318;border-radius:10px}\n.brutal:active{transform:translate(6px,6px);box-shadow:0 0 0 #111318}"
    },
    {
      id: "sty-bento", name: "Bento 便当格 · 功能总览", en: "Bento Grid", category: "现代科技", tier: "S", date: TODAY_SEED,
      products: ["couple", "watermark", "screen", "clicker", "prompter", "cleaner"],
      palette: [{ hex: "#F5F5F7", role: "浅灰底" }, { hex: "#FFFFFF", role: "格子卡" }, { hex: "#1D1D1F", role: "主字" }, { hex: "#0A84FF", role: "系统蓝" }, { hex: "#FF9F0A", role: "橙点缀" }],
      fonts: "系统无衬线 600，格子内大数字 / 短标题，层级清晰",
      texture: "大小不一的圆角格子（24px）拼成网格，每格一个卖点（数字、图标、截图局部、小动画）",
      phone: "手机作为 Bento 中最大的一格，或真机截图被切成多个格子局部",
      layout: { v: "2 列不等高格子，手机占左上 2×2", h: "4×2 宽屏格子，手机居中 2×2，两侧卖点格", s: "3×3 格子，中心手机" },
      timeline: [["0–2s", "标题 + 空格子骨架出现"], ["2–8s", "格子错峰填充：数字滚动、图标弹出、截图滑入"], ["8–14s", "镜头推近其中一格做真实操作演示"], ["14–17s", "拉回全景，所有格子同时微动"], ["17–19s", "CTA"]],
      motions: ["mo-stagger-up", "mo-number-roll", "mo-spring-pop", "mo-zoom-through"], terms: ["cam-push-in", "cam-pull-out", "rh-beat-sync"],
      avoid: "格子内容必须是真实功能；不要每格都放大段文字；格子间距统一（16–20px）。",
      summary: "苹果式 Bento 网格把多个卖点一次铺开，信息量大但秩序感极强。",
      scenes: "多功能总览、小组件展示、横版宽屏（尤其适合点击器 16:9）",
      imgDesc: "Apple-style bento grid layout on light grey, rounded white tiles of different sizes, each tile shows one feature (big number, icon, UI crop), the largest tile holds a phone.",
      source: { name: "Apple 产品页 Bento / bentogrids.com", url: "https://bentogrids.com/" },
      preview: { bg: "#F5F5F7", ink: "#1D1D1F", label: "BENTO · GRID", title: "All in One.", sub: "大小格子一次铺开多卖点", ctaText: "Explore", cta: "background:#0A84FF;color:#fff", phone: "background:#fff;border-radius:18px;color:#0A84FF;box-shadow:0 10px 30px rgba(0,0,0,.08)" },
      css: ".bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:220px;gap:18px}\n.bento>div{background:#fff;border-radius:24px;padding:28px}"
    },
    {
      id: "sty-liquid-glass", name: "液态玻璃 · iOS 新拟态", en: "Liquid Glass", category: "现代科技", tier: "S", date: TODAY_SEED,
      products: ["couple", "screen", "watermark"],
      palette: [{ hex: "#E8EEF7", role: "雾蓝底" }, { hex: "#FFFFFF", role: "玻璃高光" }, { hex: "#1C1C1E", role: "主字" }, { hex: "#7C5CFF", role: "紫强调" }, { hex: "#FF6FAE", role: "粉强调" }],
      fonts: "SF / Segoe UI 600，圆润，标题 64px",
      texture: "半透明磨砂玻璃面板（backdrop-filter: blur(24px) saturate(180%)）+ 边缘高光折射 + 背后柔和彩色光斑缓慢移动",
      phone: "手机前方漂浮玻璃小组件（倒数日卡 / 专注计时），玻璃下能看到模糊的色斑",
      layout: { v: "背景彩斑 + 手机，前景 2 枚玻璃组件压在手机边缘", h: "左文案玻璃面板，右手机+组件", s: "手机居中，玻璃组件环绕" },
      timeline: [["0–2s", "彩色光斑流动，玻璃面板从模糊到清晰"], ["2–6s", "手机浮入，组件玻璃卡依次贴合"], ["6–13s", "真实功能演示"], ["13–17s", "组件数字滚动 / 进度环填充"], ["17–19s", "玻璃胶囊 CTA"]],
      motions: ["mo-blur-in", "mo-phone-float", "mo-progress-fill", "mo-spring-pop"], terms: ["lt-refraction", "cam-parallax", "lt-soft-shadow"],
      avoid: "iOS 风格仅用于 iOS 投放（Android 投放改用 Material You 圆角与色彩）；玻璃后必须有色彩才看得出质感。",
      summary: "苹果 Liquid Glass 式半透明折射玻璃组件 + 流动彩斑，轻盈通透。",
      scenes: "小组件、情侣倒数日、专注计时（iOS 投放首选）",
      imgDesc: "Translucent frosted liquid-glass widgets with edge refraction highlights floating in front of a phone, soft colorful blurred light blobs behind, airy pastel atmosphere.",
      source: { name: "Apple Liquid Glass 设计语言", url: "https://developer.apple.com/design/" },
      preview: { bg: "radial-gradient(40% 50% at 25% 30%,#C4B5FD,transparent),radial-gradient(40% 50% at 80% 70%,#FBCFE8,transparent),#E8EEF7", ink: "#1C1C1E", label: "LIQUID · GLASS", title: "Feel Light.", sub: "磨砂玻璃 + 折射高光 + 流动彩斑", ctaText: "Try Now", cta: "background:rgba(255,255,255,.55);border:1px solid #fff;color:#1C1C1E", phone: "background:rgba(255,255,255,.45);border:1px solid rgba(255,255,255,.9);border-radius:18px;color:#7C5CFF;backdrop-filter:blur(10px);box-shadow:0 10px 30px rgba(124,92,255,.2)" },
      css: ".glass{background:rgba(255,255,255,.35);backdrop-filter:blur(24px) saturate(180%);border:1px solid rgba(255,255,255,.7);box-shadow:inset 0 1px 1px rgba(255,255,255,.9),0 20px 40px rgba(31,38,135,.12);border-radius:28px}"
    },
    {
      id: "sty-swiss-grid", name: "瑞士国际主义网格", en: "Swiss International", category: "印刷版画", tier: "A", date: TODAY_SEED,
      products: ["prompter", "watermark", "clicker"],
      palette: [{ hex: "#F2F0EB", role: "纸白底" }, { hex: "#111111", role: "黑字" }, { hex: "#E30613", role: "瑞士红" }],
      fonts: "Helvetica / Arial Bold 左对齐，超大字号与小字号强对比，编号 01/02/03",
      texture: "严格 12 栏网格，可见细参考线；红色色块/圆形做唯一强调；无阴影无渐变",
      phone: "手机严格贴网格线放置，旁边小号编号与说明文字",
      layout: { v: "左对齐大字占上半，手机靠右下贴栏线", h: "12 栏：左 5 栏文字编号，右 7 栏手机与截图", s: "红色大圆 + 手机 + 编号" },
      timeline: [["0–2s", "网格线描出，红块切入"], ["2–5s", "大字按栏逐行遮罩揭示（mask-wipe）"], ["5–13s", "手机滑到栏线，功能分 01/02/03 步演示"], ["13–16s", "编号步骤汇总"], ["16–18s", "红色 CTA 方块"]],
      motions: ["mo-mask-wipe", "mo-stagger-up", "mo-highlight-box"], terms: ["cam-static-lock", "rh-hold", "cam-match-cut"],
      avoid: "不要居中对称；只用一个红色；不要加圆角大阴影卡片。",
      summary: "纸白底 + 黑色粗体左对齐 + 唯一瑞士红，网格秩序感，理性专业。",
      scenes: "步骤教程类、提词器专业感、水印相机防伪说明",
      imgDesc: "Swiss international typographic style poster, off-white paper, strict grid with thin guide lines, huge left-aligned bold black Helvetica headline, one red circle accent, numbered steps.",
      source: { name: "Josef Müller-Brockmann 网格系统", url: "https://www.swissted.com/" },
      preview: { bg: "#F2F0EB", ink: "#111", label: "SWISS · GRID", title: "01 Clear.", sub: "12 栏网格 + 黑字 + 唯一瑞士红", ctaText: "Start", cta: "background:#E30613;color:#fff;border-radius:0", phone: "background:#fff;border:1.5px solid #111;border-radius:6px;color:#E30613", deco: "grid", dc: "rgba(0,0,0,.05)" },
      css: ".swiss{display:grid;grid-template-columns:repeat(12,1fr);column-gap:24px;font-family:Helvetica,Arial,sans-serif;text-align:left}"
    },
    {
      id: "sty-kinetic-type", name: "动态大字 · 节奏排版", en: "Kinetic Typography", category: "高燃排版", tier: "S", date: TODAY_SEED,
      products: ["prompter", "cleaner", "screen", "couple"],
      palette: [{ hex: "#0B0B0B", role: "黑底" }, { hex: "#FFFFFF", role: "白字" }, { hex: "#FF3B30", role: "红高亮" }, { hex: "#FFD60A", role: "黄高亮" }],
      fonts: "超粗紧凑字体，单词撑满画面宽度（自适应字号），关键词换色",
      texture: "纯色底，文字即画面；单词随口播节拍逐个砸入/缩放/替换；偶尔负形文字遮罩露出手机",
      phone: "手机在第 2 段从文字的负形（镂空字）中露出",
      layout: { v: "每屏 1–3 个巨字竖排堆叠", h: "单行巨字横贯全屏，手机穿插右侧", s: "3 行巨字方阵" },
      timeline: [["0–3s", "口播关键词逐词砸入，跟随节拍（beat sync）"], ["3–5s", "镂空大字遮罩里露出手机"], ["5–12s", "功能演示，字幕关键词放大高亮"], ["12–16s", "三个卖点词快速轮换"], ["16–18s", "品牌名大字定格"]],
      motions: ["mo-kinetic-swap", "mo-spring-pop", "mo-zoom-through", "mo-typewriter"], terms: ["rh-beat-sync", "cam-snap-zoom", "cam-match-cut"],
      avoid: "多语言版本要给长词种（德/葡/西）动态缩字号；节奏必须对齐口播，否则很乱。",
      summary: "文字就是画面：关键词跟随口播节拍逐个砸入、缩放、替换，强节奏抓眼。",
      scenes: "口播类、强卖点 Hook、提词器（文字天然契合）",
      imgDesc: "Bold kinetic typography poster, giant condensed white words filling the frame on black, one keyword highlighted in red, a phone revealed through a knocked-out letter.",
      source: { name: "Kinetic Type 趋势（Motion Design School）", url: "https://motiondesign.school/" },
      preview: { bg: "#0B0B0B", ink: "#fff", label: "KINETIC · TYPE", title: "SAY IT BIG.", sub: "关键词随节拍砸入", ctaText: "Record", cta: "background:#FF3B30;color:#fff", phone: "border:2px solid #FFD60A;border-radius:14px;color:#FFD60A", font: "display", tc: "#fff" },
      css: ".word{font:900 180px/0.9 'Arial Black',sans-serif;text-transform:uppercase;letter-spacing:-.03em}\n.word em{color:var(--c3);font-style:normal}"
    },
    {
      id: "sty-soft-clay", name: "软萌 3D 黏土", en: "Soft 3D Clay", category: "温暖生活", tier: "A", date: TODAY_SEED,
      products: ["couple", "cleaner", "screen"],
      palette: [{ hex: "#FDF2F8", role: "奶粉底" }, { hex: "#A0E7E5", role: "薄荷" }, { hex: "#FFAEBC", role: "樱粉" }, { hex: "#B4A7FF", role: "淡紫" }, { hex: "#3D2C4E", role: "深紫字" }],
      fonts: "圆体 / 圆角粗体（Nunito 800 风格），标题 64px",
      texture: "哑光黏土质感 3D 小物（爱心、日历、喇叭、水滴、月亮），柔和漫反射、无硬阴影；按钮也像软糖",
      phone: "圆润手机被 3D 黏土小物环绕，轻微弹跳",
      layout: { v: "手机居中，3D 小物上下飘浮", h: "左 3D 主物件大特写，右手机", s: "手机 + 环绕 4 个小物" },
      timeline: [["0–2s", "3D 小物弹跳落地（spring）"], ["2–6s", "手机弹出，小物绕手机轨道运动"], ["6–13s", "功能演示，完成时小物欢呼弹跳"], ["13–16s", "卖点胶囊标签"], ["16–18s", "软糖 CTA 按压回弹"]],
      motions: ["mo-spring-pop", "mo-orbit", "mo-phone-float"], terms: ["lt-soft-shadow", "cam-orbit"],
      avoid: "3D 物件需 AI 生图后抠图使用，风格要统一；不要混入写实照片。",
      summary: "马卡龙色哑光黏土 3D 小物 + 软糖按钮，可爱治愈、亲和力强。",
      scenes: "情侣倒数日、扬声器清洁（水滴/喇叭）、年轻女性向",
      imgDesc: "Soft matte 3D clay render, pastel mint pink and lavender, cute clay objects (heart, calendar, water drop, speaker) floating around a rounded phone, soft diffuse lighting, no harsh shadows.",
      source: { name: "Dribbble 3D Clay 趋势 / Spline 社区", url: "https://spline.design/" },
      preview: { bg: "linear-gradient(160deg,#FDF2F8,#E0F7F6)", ink: "#3D2C4E", label: "SOFT 3D CLAY", title: "So Easy.", sub: "黏土 3D 小物 + 软糖按钮", ctaText: "Try It", cta: "background:#FFAEBC;color:#3D2C4E;box-shadow:0 4px 0 #e98ea0", phone: "background:#fff;border-radius:22px;color:#B4A7FF;box-shadow:0 14px 28px rgba(180,167,255,.35)" },
      css: ".clay{border-radius:32px;background:#fff;box-shadow:inset -6px -6px 12px rgba(0,0,0,.06),inset 6px 6px 12px rgba(255,255,255,.9),0 18px 30px rgba(180,167,255,.3)}"
    },
    {
      id: "sty-terminal", name: "极客终端绿光", en: "Terminal Hacker", category: "暗场科技", tier: "A", date: TODAY_SEED,
      products: ["clicker", "prompter"],
      palette: [{ hex: "#0A0E0C", role: "终端黑" }, { hex: "#22C55E", role: "荧光绿" }, { hex: "#E2E8F0", role: "主字" }, { hex: "#64748B", role: "注释灰" }],
      fonts: "等宽字体（JetBrains Mono / Consolas），参数与数字全部等宽",
      texture: "终端窗口 + 光标闪烁 + 逐行打印；扫描线（极淡）；绿色只用于成功状态与 CTA",
      phone: "手机旁边并排终端窗口，实时打印手机里的操作参数（间隔 100ms、次数 x20）",
      layout: { v: "上终端窗口，下手机", h: "左终端日志 / 右手机，双屏同步", s: "终端窗口作为背景，手机居中" },
      timeline: [["0–2s", "光标闪烁，逐字打出痛点命令"], ["2–6s", "手机出现，终端同步打印配置参数"], ["6–13s", "自动执行演示，日志逐行滚动 + 进度条"], ["13–16s", "✔ DONE 汇总"], ["16–18s", "绿色 Execute CTA"]],
      motions: ["mo-typewriter", "mo-progress-fill", "mo-number-roll"], terms: ["lt-glow", "cam-static-lock"],
      avoid: "点击器禁止暗示游戏外挂/刷量；终端里的参数必须是真实功能里存在的配置项。",
      summary: "终端黑底 + 荧光绿等宽逐行打印 + 进度条，硬核极客的效率感。",
      scenes: "点击器自动执行参数、提词器极客风、效率自动化演示",
      imgDesc: "Dark terminal window with neon green monospace log lines and blinking cursor beside a phone showing an automation app, faint scanlines, hacker efficiency vibe.",
      source: { name: "Developer Tool Launch 视频（Warp / Vercel）", url: "https://www.warp.dev/" },
      preview: { bg: "#0A0E0C", ink: "#E2E8F0", label: "TERMINAL · HACK", title: "> run --auto", sub: "终端逐行打印参数", ctaText: "Execute", cta: "background:#22C55E;color:#0A0E0C;border-radius:4px", phone: "border:1.5px solid #22C55E;border-radius:12px;color:#22C55E;box-shadow:0 0 20px rgba(34,197,94,.35)", font: "mono", tc: "#22C55E", deco: "scan", dc: "rgba(34,197,94,.05)" },
      css: ".term{font-family:'JetBrains Mono',Consolas,monospace;color:#E2E8F0;background:#0A0E0C}\n.ok{color:#22C55E}.cursor{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}"
    },
    {
      id: "sty-warm-editorial", name: "暖白杂志编辑风", en: "Warm Editorial", category: "温暖生活", tier: "A", date: TODAY_SEED,
      products: ["couple", "watermark", "prompter"],
      palette: [{ hex: "#FAF6F0", role: "暖白纸" }, { hex: "#1F1B16", role: "墨黑字" }, { hex: "#C2410C", role: "赤陶强调" }, { hex: "#A8A29E", role: "暖灰" }],
      fonts: "衬线大标题（Playfair / 思源宋体 斜体），正文无衬线小字，杂志式栏目编号",
      texture: "纸张细噪点颗粒，真实照片带白边相框微倾斜叠放，手写体日期章",
      phone: "手机与真实照片（情侣/外勤/旅行）叠放，像杂志拼贴页",
      layout: { v: "上衬线大标题 + 中照片叠放 + 下手机局部", h: "杂志跨页：左照片拼贴，右标题与手机", s: "照片 + 手机 + 衬线大字三角构图" },
      timeline: [["0–2s", "纸张底 + 衬线标题斜体淡入"], ["2–6s", "照片一张张落下叠放（带白边）"], ["6–13s", "手机演示功能，照片与界面数据联动"], ["13–16s", "手写日期章盖下"], ["16–18s", "赤陶色 CTA"]],
      motions: ["mo-card-stack", "mo-blur-in", "mo-stagger-up"], terms: ["lt-film-grain", "cam-slow-drift", "lt-golden-hour"],
      avoid: "照片要真实高清且无第三方水印；衬线字体在非拉丁语种要换成对应语言的衬线字体或无衬线。",
      summary: "暖白纸感 + 衬线斜体大标题 + 照片白边叠放，杂志编辑式的温暖故事感。",
      scenes: "情侣纪念日故事、水印相机旅行/记录、品牌温度",
      imgDesc: "Warm editorial magazine layout, off-white paper texture with subtle grain, elegant italic serif headline, real photos with white borders slightly tilted and stacked, terracotta accent.",
      source: { name: "Kinfolk / Cereal 杂志版式", url: "https://www.kinfolk.com/" },
      preview: { bg: "#FAF6F0", ink: "#1F1B16", label: "EDITORIAL · WARM", title: "Our Story.", sub: "衬线斜体 + 白边照片叠放", ctaText: "Begin", cta: "background:#C2410C;color:#fff", phone: "background:#fff;border:6px solid #fff;border-radius:6px;color:#C2410C;box-shadow:0 10px 24px rgba(31,27,22,.18);transform:rotate(-4deg)", font: "serif", deco: "noise" },
      css: ".serif{font-family:'Playfair Display',Georgia,serif;font-style:italic}\n.photo{background:#fff;padding:12px 12px 36px;box-shadow:0 10px 24px rgba(31,27,22,.18);transform:rotate(-3deg)}"
    },
    {
      id: "sty-dopamine", name: "多巴胺高饱和撞色", en: "Dopamine Pop", category: "高燃排版", tier: "A", date: TODAY_SEED,
      products: ["couple", "cleaner", "clicker"],
      palette: [{ hex: "#FF5FA2", role: "多巴胺粉" }, { hex: "#FFD23F", role: "柠檬黄" }, { hex: "#3BCEAC", role: "薄荷绿" }, { hex: "#7B61FF", role: "电光紫" }, { hex: "#1A1A2E", role: "深色字" }],
      fonts: "圆润超粗无衬线，标题带描边或错位阴影",
      texture: "大面积撞色色块分屏切换，贴纸、星星、波浪线等小装饰；每 1–1.5s 换一次底色",
      phone: "手机在不断切换的撞色背景上保持不动（锚点），制造节奏",
      layout: { v: "上下两色分屏，手机骑在分界线", h: "三色竖条分屏", s: "四色象限" },
      timeline: [["0–2s", "底色快速三连切 + 标题弹出"], ["2–6s", "手机作为锚点出现，背景继续卡点换色"], ["6–13s", "功能演示，完成时贴纸爆开"], ["13–16s", "卖点贴纸依次贴上"], ["16–18s", "CTA"]],
      motions: ["mo-spring-pop", "mo-marquee", "mo-orbit"], terms: ["rh-beat-sync", "cam-whip-pan"],
      avoid: "撞色区域里的文字必须高对比；切色节奏要对 BGM，避免频闪（>3 次/秒）。",
      summary: "粉黄绿紫高饱和撞色 + 卡点切底色 + 贴纸装饰，年轻活力、能量感强。",
      scenes: "年轻用户、节日活动、轻松趣味型卖点",
      imgDesc: "Dopamine pop design, bold color-blocking in hot pink, lemon yellow, mint and electric purple, playful stickers and squiggles, a phone anchored in the center.",
      source: { name: "Dopamine Design 趋势（Behance）", url: "https://www.behance.net/" },
      preview: { bg: "linear-gradient(90deg,#FF5FA2 0 33%,#FFD23F 33% 66%,#3BCEAC 66%)", ink: "#1A1A2E", label: "DOPAMINE · POP", title: "Yay! Done.", sub: "撞色分屏 + 贴纸装饰", ctaText: "Let's Go", cta: "background:#7B61FF;color:#fff", phone: "background:#fff;border:3px solid #1A1A2E;border-radius:18px;color:#7B61FF" },
      css: ".pop-title{-webkit-text-stroke:3px #1A1A2E;text-shadow:6px 6px 0 #7B61FF;color:#FFD23F}"
    },
    {
      id: "sty-hud-data", name: "HUD 数据仪表 · 坐标定位", en: "HUD Data Interface", category: "暗场科技", tier: "S", date: TODAY_SEED,
      products: ["watermark", "screen", "cleaner"],
      palette: [{ hex: "#050B14", role: "深蓝黑底" }, { hex: "#38BDF8", role: "冰青线" }, { hex: "#F59E0B", role: "琥珀锚点" }, { hex: "#E2E8F0", role: "主字" }],
      fonts: "等宽数字（tabular-nums）+ 细眉标大写字距 0.18em；坐标、时间、分贝等读数全部等宽",
      texture: "细线 HUD 框、刻度尺、雷达扫描环、定位脉冲环；点阵地球 / 声波读数；冰青线 + 琥珀锚点双色",
      phone: "手机屏幕外延伸出 HUD 读数线（GPS 坐标 / 时间戳 / 分贝 / 专注时长）",
      layout: { v: "手机居中，四周 HUD 读数卡用引线连接", h: "左侧大雷达/地球，右侧手机 + 读数列表", s: "雷达环套住手机" },
      timeline: [["0–2s", "雷达扫描环展开，读数快速跳动"], ["2–5s", "定位脉冲锁定（琥珀锚点）"], ["5–13s", "手机功能演示，引线读数同步变化"], ["13–16s", "关键读数放大定格（数字滚动）"], ["16–18s", "CTA"]],
      motions: ["mo-number-roll", "mo-orbit", "mo-highlight-box", "mo-typewriter"], terms: ["lt-glow", "cam-push-in", "rh-hold"],
      avoid: "读数需真实合理（坐标/时间格式按目标地区）；线条保持 1–1.5px，太粗会像游戏 UI。",
      summary: "深蓝黑底 + 冰青细线 HUD + 琥珀定位锚点，数据可信、专业防伪感。",
      scenes: "水印相机 GPS/时间防伪、扬声器清洁分贝读数、专注时长数据",
      imgDesc: "Dark navy HUD interface, thin ice-cyan lines, radar sweep rings and amber location pulse, tabular coordinate readouts connected by leader lines to a phone screen.",
      source: { name: "Magic UI Globe / HUD 设计", url: "https://magicui.design/" },
      preview: { bg: "radial-gradient(50% 60% at 30% 50%,rgba(56,189,248,.18),transparent),#050B14", ink: "#E2E8F0", label: "HUD · 37.77° N", title: "Verified.", sub: "冰青细线 + 琥珀锚点读数", ctaText: "Locate", cta: "background:#F59E0B;color:#050B14", phone: "border:1px solid #38BDF8;border-radius:14px;color:#38BDF8;box-shadow:0 0 0 6px rgba(56,189,248,.08),0 0 0 12px rgba(56,189,248,.05)", font: "mono", deco: "grid", dc: "rgba(56,189,248,.06)" },
      css: ".readout{font-variant-numeric:tabular-nums;letter-spacing:.18em;font-family:'JetBrains Mono',monospace;color:#38BDF8}\n.anchor{background:#F59E0B;border-radius:50%;box-shadow:0 0 0 8px rgba(245,158,11,.25)}"
    },
    {
      id: "sty-zen-matcha", name: "日系抹茶极简治愈", en: "Zen Matcha", category: "温暖生活", tier: "A", date: TODAY_SEED,
      products: ["screen", "couple"],
      palette: [{ hex: "#EEF2EC", role: "雾绿米白" }, { hex: "#3F624D", role: "抹茶绿" }, { hex: "#1F2933", role: "墨色字" }, { hex: "#D9C7A7", role: "原木" }],
      fonts: "细圆体 / Light 字重，大字距，大量留白，标题 56px",
      texture: "低饱和雾绿 + 米白，纤细圆角卡片，自然光影（窗影/叶影投射）缓慢移动",
      phone: "手机安静放在留白中央，叶影从画面掠过",
      layout: { v: "上方大留白 + 一句轻标题，手机下沉", h: "左 1/3 留白标题，右手机 + 一枚细卡", s: "手机居中，四周留白" },
      timeline: [["0–3s", "叶影缓慢掠过，标题淡入（慢节奏）"], ["3–7s", "手机浮现"], ["7–14s", "功能演示（专注/睡眠），节奏舒缓"], ["14–17s", "进度环缓慢填满"], ["17–20s", "抹茶绿 CTA"]],
      motions: ["mo-blur-in", "mo-progress-fill", "mo-stagger-up"], terms: ["lt-dappled", "cam-slow-drift", "rh-hold"],
      avoid: "节奏不能快；不要高饱和色；BGM 选舒缓钢琴/环境音。",
      summary: "低饱和雾绿米白 + 叶影光斑 + 大量留白，传递安静松弛不焦虑。",
      scenes: "屏幕控制（戒刷屏/睡眠/专注）、生活打卡、治愈系",
      imgDesc: "Japanese zen minimal design, misty sage green and off-white, soft dappled leaf shadows across the scene, a phone placed calmly with lots of negative space, thin rounded cards.",
      source: { name: "日系极简生活美学（MUJI 视觉）", url: "https://www.muji.com/" },
      preview: { bg: "#EEF2EC", ink: "#1F2933", label: "ZEN · MATCHA", title: "Quiet Mind.", sub: "雾绿米白 + 叶影 + 大留白", ctaText: "Focus", cta: "background:#3F624D;color:#fff", phone: "background:#fff;border-radius:18px;color:#3F624D;box-shadow:0 8px 24px rgba(63,98,77,.12)" },
      css: ".leaf-shadow{background:url(leaf.png) center/cover;mix-blend-mode:multiply;opacity:.18;animation:drift 12s ease-in-out infinite alternate}"
    },
    /* ---------- 第 1 期定时调研（2026-12-28）新增 ---------- */
    {
      id: "sty-glossy-keycap", name: "玻璃键帽 · 暗夜工作台", en: "Glossy Keycap Dark", category: "暗场科技", tier: "S", date: "2026-12-28",
      products: ["clicker", "prompter"],
      palette: [{ hex: "#07080A", role: "蓝调近黑底" }, { hex: "#FF6363", role: "珊瑚红强调" }, { hex: "#F4F4F5", role: "主字" }, { hex: "#9CA3AF", role: "辅字灰" }, { hex: "#16181D", role: "键帽/卡片深灰" }],
      fonts: "Inter 600 主标题 64–88px，字距 +0.01em；快捷键、参数、点位编号用 GeistMono / JetBrains Mono 等宽小字",
      texture: "蓝调近黑底 + 高光泽 3D 机械键帽（顶部棚拍高光 + 底部 AO 软影 + 多层阴影）；UI 卡片 1px rgba(255,255,255,.08) 描边与内高光；背景一道 -18° 珊瑚红斜向光带",
      phone: "Android 挖孔直屏手机正面，屏幕为点位列表 + 间隔参数 + 珊瑚红开始键；3–4 枚键帽在手机周围错层漂浮，其中一枚珊瑚红键帽是“开始”",
      layout: { v: "（点击器不投竖版，仅提词器等可用）上标题，中手机，键帽围绕手机上下错层漂浮", h: "左 45% 标题 + 一排可按压键帽（Start / Interval / Repeat），右 55% 手机正面演示；斜向红光带贯穿全画面", s: "手机居中，四角各一枚键帽，按压其中一枚触发屏幕动作" },
      timeline: [["0–2s", "黑场中一枚珊瑚红键帽从上方落下并被按下（按压回弹），手机屏幕随之点亮"], ["2–5s", "键帽排成一行逐个按下，对应手机里依次添加点位（数字圆点 1/2/3 出现）"], ["5–12s", "真实功能演示：设置间隔 / 次数 / 开始，参数用等宽字同步显示在键帽上"], ["12–16s", "三枚键帽翻面露出卖点短句"], ["16–18s", "红色键帽 CTA 按下 + 图标产品名，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-tap-ripple", "mo-stagger-up", "mo-shimmer-cta"], terms: ["lt-rim", "lt-soft-shadow", "cam-parallax", "rh-hold"],
      avoid: "点击器只做 16:9，严禁游戏/刷量/领金币/社媒点赞暗示；键帽上的字只写真实功能参数；红色只给开始键与 CTA；不要做成电竞 RGB 键盘风。",
      summary: "蓝调近黑底 + 高光泽 3D 键帽按压 + 一道珊瑚红斜光，键盘优先的效率工具质感。",
      scenes: "点击器 16:9 横版功能演示、提词器快捷键/遥控翻页、效率工具 Pro 转化",
      imgDesc: "Blue-tinted near-black studio background, glossy dark 3D mechanical keycaps with studio reflections floating around an Android phone, one coral red keycap with a cursor icon, a thin diagonal coral light stripe, 1px translucent outlined UI cards.",
      source: { name: "Raycast 官网视觉（3D 键帽 / 暗色 macOS 质感）", url: "https://www.raycast.com/" },
      preview: { bg: "linear-gradient(160deg,transparent 52%,rgba(255,99,99,.35) 53%,transparent 56%),#07080A", ink: "#F4F4F5", label: "KEYCAP · DARK", title: "Tap. Repeat.", sub: "高光泽键帽 + 珊瑚红斜光", ctaText: "Start", cta: "background:#FF6363;color:#07080A;border-radius:10px;box-shadow:0 4px 0 #b84545", phone: "border:1px solid rgba(255,255,255,.12);border-radius:16px;background:#16181D;color:#9CA3AF;box-shadow:0 20px 40px rgba(0,0,0,.6)", font: "mono", deco: "dots", dc: "rgba(255,255,255,.05)" },
      image: "assets/research_261228_01.jpg",
      css: ".keycap{background:linear-gradient(180deg,#2a2d35,#16181D);border-radius:14px;border:1px solid rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 6px 0 #0b0c0f,0 18px 30px rgba(0,0,0,.55)}\n.keycap.press{transform:translateY(5px);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 1px 0 #0b0c0f,0 8px 16px rgba(0,0,0,.5)}"
    },
    {
      id: "sty-scrapbook", name: "结构化手账拼贴", en: "Structured Scrapbook", category: "温暖生活", tier: "S", date: "2026-12-28",
      products: ["couple", "watermark"],
      palette: [{ hex: "#F6EFE3", role: "奶油牛皮纸底" }, { hex: "#E5533D", role: "番茄红强调" }, { hex: "#F4B6C2", role: "樱粉胶带" }, { hex: "#9DB89A", role: "鼠尾草绿胶带" }, { hex: "#2B2420", role: "墨色字" }],
      fonts: "手写马克笔体标题（Caveat / Gochi Hand 风格）+ 无衬线正文小字；天数等关键数字用粗体圆体",
      texture: "牛皮纸 / 笔记本纸扫描质感，半透明和纸胶带、撕纸毛边、拍立得白边照片、邮票与模切贴纸、圆珠笔涂鸦箭头与小爱心；所有元素对齐隐形网格（结构化拼贴，不凌乱）",
      phone: "Android 挖孔直屏手机像被两条和纸胶带贴在手账页面中央，正面可读，屏幕显示恋爱天数爱心进度环",
      layout: { v: "上手写标题，中手机被两条胶带固定，左上与右下各一张拍立得微倾 ±4°，空白处邮票与涂鸦箭头指向屏幕", h: "手账跨页：左页照片拼贴 + 右页手机与天数大字", s: "手机居中，四角分别放照片 / 贴纸 / 邮票 / 涂鸦" },
      timeline: [["0–2s", "胶带“撕—贴”音效，拍立得照片一张张贴上（轻微回弹）"], ["2–5s", "手机被胶带贴到页面中央，屏幕亮起恋爱天数"], ["5–12s", "真实功能演示：添加纪念日 → 天数滚动 → 桌面小组件，圆珠笔涂鸦箭头描出指向关键处"], ["12–16s", "三张卖点贴纸依次“啪”地贴上"], ["16–18s", "番茄红邮票式 CTA 盖章，停稳 ≥2s"]],
      motions: ["mo-card-stack", "mo-spring-pop", "mo-number-roll", "mo-highlight-box"], terms: ["lt-film-grain", "lt-golden-hour", "cam-slow-drift", "rh-beat-sync"],
      avoid: "照片必须是授权图或 AI 生成且无第三方水印；拼贴元素必须对齐网格，避免杂乱；手写字体在非拉丁语种换成对应语言手写体；不出现婚恋交友暗示。",
      summary: "奶油牛皮纸 + 和纸胶带 + 拍立得与贴纸的结构化手账拼贴，有人味、反 AI 冰冷感。",
      scenes: "情侣倒数日纪念日故事、小组件展示、情人节/周年节点；水印相机旅行手账",
      imgDesc: "Structured scrapbook collage on warm cream kraft paper, polaroid photos held by pink and sage washi tape, torn paper edges, a heart postage stamp sticker, ballpoint doodles, an Android phone taped in the center showing a days-together counter.",
      source: { name: "Structured Scrapbook 拼贴趋势（Kittl 设计趋势报告）", url: "https://www.kittl.com/blogs/" },
      preview: { bg: "#F6EFE3", ink: "#2B2420", label: "SCRAPBOOK · LOVE", title: "Every Day.", sub: "胶带 + 拍立得 + 贴纸手账", ctaText: "Count Days", cta: "background:#E5533D;color:#fff;border-radius:4px;transform:rotate(-2deg)", phone: "background:#fff;border-radius:16px;color:#E5533D;box-shadow:0 8px 20px rgba(43,36,32,.18);transform:rotate(2deg)", font: "serif", deco: "noise" },
      image: "assets/research_261228_03.jpg",
      css: ".tape{position:absolute;width:120px;height:34px;background:rgba(244,182,194,.7);transform:rotate(-8deg)}\n.polaroid{background:#fff;padding:10px 10px 40px;box-shadow:0 8px 18px rgba(43,36,32,.2);transform:rotate(-4deg)}\n.hand{font-family:'Caveat','Gochi Hand',cursive}"
    },
    {
      id: "sty-lyric-glow", name: "歌词式逐词点亮", en: "Lyric Glow", category: "高燃排版", tier: "S", date: "2026-12-28",
      products: ["prompter", "couple"],
      palette: [{ hex: "#2A1B3D", role: "深梅紫底" }, { hex: "#C2417A", role: "洋红色流" }, { hex: "#F2A65A", role: "琥珀色流" }, { hex: "#FFFFFF", role: "激活行白" }, { hex: "#B8AFC4", role: "未激活行灰紫" }],
      fonts: "超粗圆润无衬线（Inter 800 / SF Pro Display Heavy）40–64px，左对齐多行，行距 1.15；激活行 100% 白，其余行 35% 透明度",
      texture: "从画面主色取色的流体渐变 + 重度高斯模糊（blur 80px）缓慢流动（≥8s 一圈）；激活行逐词左→右填充高光；过去行上移并模糊 1–2px，未来行低透明度等待",
      phone: "Android 挖孔直屏手机立在迷你三脚架上，屏幕显示提词器滚动稿件，激活行逐词点亮；画面大字与屏幕内文字同步",
      layout: { v: "上 55% 歌词式巨字三行（中间行点亮），下 45% 手机提词器界面 + 创作者半身", h: "左 50% 歌词式大字竖向滚动，右手机 + 创作者半身", s: "巨字以 35% 透明度铺满背景，手机居中，激活行压在手机上沿" },
      timeline: [["0–2s", "模糊色流淡入，第一句口播按逐词填充点亮（Hook：录视频总忘词？）"], ["2–5s", "镜头拉出露出三脚架上的手机，屏幕内同一句在滚动"], ["5–12s", "真实功能演示：导入稿件 → 调节滚动速度 → 开始录制，激活行随语速逐词点亮"], ["12–16s", "三个卖点像歌词一样逐行上滚、逐词点亮"], ["16–18s", "白色胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-karaoke-fill", "mo-blur-in", "mo-kinetic-swap", "mo-stagger-up"], terms: ["cam-pull-out", "cam-rack-focus", "rh-beat-sync"],
      avoid: "只借鉴歌词视觉语言，不出现任何音乐 App 图标/界面与版权音乐暗示；“声控跟读”等功能须为本品真实存在才可展示；色流不能快；长词语种要动态缩字号。",
      summary: "模糊色流背景 + 歌词式逐词点亮的巨字滚动，把提词器“跟着读不忘词”直接可视化。",
      scenes: "提词器口播 Hook、滚动速度/跟读演示、创作者效率；情侣倒数日情话文案",
      imgDesc: "Blurred color-wash background of deep plum, magenta and amber, huge lyric-style bold lines with the active line glowing white and the others dimmed, a creator holding an Android phone on a mini tripod showing a teleprompter with the active line highlighted.",
      source: { name: "Apple Music Sing 逐词歌词视觉语言", url: "https://www.apple.com/apple-music/" },
      preview: { bg: "radial-gradient(60% 50% at 20% 20%,#C2417A,transparent),radial-gradient(60% 50% at 85% 80%,#F2A65A,transparent),#2A1B3D", ink: "#fff", label: "LYRIC · GLOW", title: "Speak.", sub: "模糊色流 + 逐词点亮", ctaText: "Start Reading", cta: "background:#fff;color:#2A1B3D", phone: "background:rgba(0,0,0,.35);border-radius:18px;color:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.15)", font: "display" },
      image: "assets/research_261228_05.jpg",
      css: ".lyric{font:800 56px/1.15 'Inter',sans-serif;color:rgba(255,255,255,.35)}\n.lyric.on{background:linear-gradient(90deg,#fff 50%,rgba(255,255,255,.35) 50%) 100% 0/200% 100% no-repeat;-webkit-background-clip:text;background-clip:text;color:transparent}\n.bgwash{filter:blur(80px) saturate(140%)}"
    },
    {
      id: "sty-dot-matrix", name: "点阵工业 · 信号红", en: "Dot Matrix Industrial", category: "现代科技", tier: "S", date: "2026-12-28",
      products: ["cleaner", "screen", "clicker"],
      palette: [{ hex: "#F2F2F0", role: "工业灰白底" }, { hex: "#0A0A0A", role: "纯黑" }, { hex: "#D71921", role: "信号红" }, { hex: "#8C8C8C", role: "中灰" }, { hex: "#FFFFFF", role: "白" }],
      fonts: "点阵字体（可商用替代：Doto / DotGothic16）做标题与读数；正文用等宽或窄体无衬线小字，全大写，字距 0.08em",
      texture: "细点阵网格底；黑白为主、唯一信号红点缀；点阵同心声波环、点阵数字读数；工业细节（编号 01/02、规格小字、细引线）",
      phone: "Android 挖孔直屏手机正面，屏幕黑底点阵 UI：圆形点阵声波 + Hz 读数 + 红色圆形开始键；底部扬声器处水滴被声波推出",
      layout: { v: "上点阵大标题，中手机，手机底部外扩点阵声波环与飞溅水滴", h: "左点阵标题 + 参数规格表，右手机与外扩声波环", s: "点阵同心环套住手机，四角规格小字" },
      timeline: [["0–2s", "点阵逐点亮起拼出痛点（扬声器声音发闷？）配 8-bit 提示音"], ["2–5s", "手机出现，按下红色开始键（点击涟漪）"], ["5–12s", "真实功能演示：点阵频率读数跳动，点阵声波环外扩，水滴从扬声器被推出"], ["12–16s", "点阵进度 0→100% 填满，CLEAR 点阵定格"], ["16–18s", "红点 CTA，停稳 ≥2s"]],
      motions: ["mo-eq-bars", "mo-progress-fill", "mo-tap-ripple", "mo-number-roll"], terms: ["lt-caustics", "cam-snap-zoom", "rh-beat-sync"],
      avoid: "不出现 Nothing 品牌标识，点阵字体用可商用替代；不承诺修复硬件损坏、不写 100%/最快；红色只给开始键与关键读数；点阵不要过密以免缩略图发糊。",
      summary: "灰白点阵网格 + 黑白工业 + 唯一信号红，用点阵声波与读数把“声波排水”讲得硬核可信。",
      scenes: "扬声器清洁声波排水演示、音量增强读数、屏幕控制极简数据、科技极简品牌片",
      imgDesc: "Off-white background with fine dot grid, dot-matrix headline, an Android phone with a black dot-matrix sound-wave UI and a red round button, concentric dotted sound rings in black and one red, water droplets ejected from the bottom speaker.",
      source: { name: "Nothing 品牌设计语言（Ndot 点阵字体 / Glyph）", url: "https://nothing.tech/" },
      preview: { bg: "#F2F2F0", ink: "#0A0A0A", label: "DOT · MATRIX", title: "WATER OUT", sub: "点阵声波 + 信号红读数", ctaText: "● Start", cta: "background:#D71921;color:#fff;border-radius:999px", phone: "background:#0A0A0A;border-radius:18px;color:#fff", font: "mono", deco: "dots", dc: "rgba(0,0,0,.14)" },
      image: "assets/research_261228_06.jpg",
      css: ".dot-bg{background-image:radial-gradient(#0A0A0A 1.2px,transparent 1.4px);background-size:12px 12px;opacity:.12}\n.dot-type{font-family:'Doto','DotGothic16',monospace;letter-spacing:.08em;text-transform:uppercase}\n.signal{color:#D71921}"
    },
    /* ---------- 第 2 期定时调研（2026-12-28）新增 ---------- */
    {
      id: "sty-blueprint-cad", name: "工程蓝图 · 坐标制图", en: "Blueprint CAD", category: "印刷版画", tier: "S", date: "2026-12-28",
      products: ["clicker", "watermark"],
      palette: [{ hex: "#0E4B8A", role: "工程蓝图底" }, { hex: "#F1F5F9", role: "制图白线/主字" }, { hex: "#38BDF8", role: "冰蓝细网格" }, { hex: "#F97316", role: "信号橙启动键" }, { hex: "#082F59", role: "深蓝图纸框" }],
      fonts: "等宽工程体或粗体几何无衬线全大写主标题（SET IT. TAP IT. REPEAT.），尺寸与坐标全部用等宽数字（tabular-nums）配细白引线",
      texture: "普鲁士蓝工程图纸底 + 细密坐标网格 + 四周刻度尺与对位准星 + 手机线框与 1/2/3 坐标靶点引线 + 左下角 REV/SCALE 图纸标题栏",
      phone: "Android 居中挖孔直屏线框化样机，屏幕内清晰展示 1/2/3 点击点位坐标、Interval / Repeat 参数与橙色 START 按钮（点击器仅做 16:9 横版）",
      layout: { v: "仅用于水印相机等竖版产品：上蓝图大标题，中手机线框，下坐标参数栏", h: "点击器标准 16:9 横版：左 45% 巨型三行标语 + 左下角工程图纸标题栏，右 55% 手机蓝图 + X/Y 坐标引线与点位圈", s: "手机居中线框，四角引出 X/Y 坐标读数与刻度边框" },
      timeline: [["0–2s", "蓝图网格线与刻度尺逐条描出，三行大字按节拍砸入"], ["2–5s", "右侧手机线框绘制完成，1/2/3 坐标靶点与 X/Y 引线依次弹出"], ["5–13s", "切入本品真实录屏演示自动点击顺序，界面外蓝图参数同步高亮（Interval / Repeat）"], ["13–16s", "橙色 START 按钮流光 + 效率对比读数定格"], ["16–18s", "图纸标题栏与产品图标、CTA 停稳 ≥2s"]],
      motions: ["mo-highlight-box", "mo-tap-ripple", "mo-typewriter", "mo-number-roll"], terms: ["cam-static-lock", "cam-push-in", "rh-beat-sync"],
      avoid: "点击器项目严格只做 16:9 横版；严禁出现游戏画面、社媒点赞、领金币等违规暗示；蓝图线条保持 1px 细白，避免过粗变杂乱；橙色只给 START/CTA。",
      summary: "工程普鲁士蓝图纸 + 细白网格坐标引线 + 唯一橙色启动键，把自动点击的精确感做成硬核工程蓝图。",
      scenes: "点击器 16:9 横版功能演示、多点坐标路径说明、水印相机工程/测绘防伪",
      imgDesc: "Horizontal 16:9 technical CAD blueprint key visual on deep Prussian blue drafting grid paper with ruler ticks and crosshairs. Left side bold uppercase white typography and engineering title block. Right side clean Android punch-hole smartphone blueprint showing numbered tap targets 1, 2, 3 with X/Y coordinate leader lines, interval/repeat settings, and a bright orange START button.",
      source: { name: "Engineering Blueprint / CAD Motion Design 趋势", url: "https://www.behance.net/search/projects/blueprint%20motion%20design" },
      preview: { bg: "#0E4B8A", ink: "#F1F5F9", label: "REV 02 · CAD", title: "SET IT.", sub: "蓝图网格 + X/Y 坐标引线", ctaText: "START", cta: "background:#F97316;color:#fff;border-radius:4px", phone: "border:1.5px solid #F1F5F9;border-radius:14px;background:rgba(8,47,89,.6);color:#38BDF8", font: "mono", deco: "grid", dc: "rgba(241,245,249,.12)" },
      image: "assets/research_261228_07.jpg",
      css: ".bp{background:#0E4B8A;background-image:linear-gradient(rgba(241,245,249,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(241,245,249,.12) 1px,transparent 1px);background-size:24px 24px;color:#F1F5F9}\n.bp-cta{background:#F97316;color:#fff;font-family:'JetBrains Mono',monospace}"
    },
    {
      id: "sty-risograph-duo", name: "孔版双色印刷 · Risograph", en: "Risograph Duotone", category: "印刷版画", tier: "S", date: "2026-12-28",
      products: ["couple", "watermark"],
      palette: [{ hex: "#F4EFE6", role: "再生纸米白" }, { hex: "#FF48B0", role: "孔版荧光粉" }, { hex: "#1D4ED8", role: "孔版钴蓝" }, { hex: "#6B21A8", role: "双色叠印紫" }],
      fonts: "紧凑粗体无衬线主标题，叠加 2–3px 偏移的荧光粉重影（模拟油墨错版套印）；正文钴蓝简洁清晰",
      texture: "再生纸微颗粒底 + 荧光粉与钴蓝双色半调网点（halftone）+ 轻微套印错位（multiply 叠印出紫色）+ 细星芒与手绘双色线条插画",
      phone: "Android 挖孔直屏手机正面居中，屏幕内同样保持米白纸感 + 粉蓝双色心形倒数日与纪念日卡片，背后衬网点大爱心",
      layout: { v: "上双色错版大标题，中手机 + 背后半调网点心形，底部双色插画手势托举", h: "左错版大标题 + 纪念日网点卡，右手机与粉蓝双色贴纸", s: "大网点爱心居中衬托手机，标题跨顶" },
      timeline: [["0–2s", "米白纸面展开，荧光粉与钴蓝两版依次落下套印（轻微错位弹入）"], ["2–5s", "网点大爱心扩散，手机居中弹起"], ["5–13s", "演示真实倒数日与小组件功能，天数滚动定格（520 days）"], ["13–16s", "纪念日提醒卡片叠印弹出"], ["16–18s", "钴蓝底荧光粉边 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-number-roll", "mo-stagger-up", "mo-mask-wipe"], terms: ["lt-film-grain", "cam-slow-drift", "rh-hold"],
      avoid: "严格控制在 2 种油墨主色（粉+蓝，叠印自然产生紫），不要加第 3 种高饱和色；错版偏移 ≤3px，避免影响正文可读性。",
      summary: "再生纸底 + 荧光粉/钴蓝双色孔版套印与半调网点，独立艺术杂志级的浪漫辨识度。",
      scenes: "情侣倒数日纪念日/情人节投放、文艺质感记录类、反同质化信息流首帧",
      imgDesc: "Vertical 9:16 Risograph two-ink print style mobile ad on textured cream recycled paper, fluorescent pink and royal blue halftone dots with subtle 2px misregistration, bold duotone headline above an Android phone showing a 520 days together heart countdown UI.",
      source: { name: "Risograph 双色孔版印刷美学（Stencil.wiki）", url: "https://www.stencil.wiki/" },
      preview: { bg: "#F4EFE6", ink: "#1D4ED8", label: "RISO · TWO INKS", title: "520 Days.", sub: "荧光粉 + 钴蓝双色错版套印", ctaText: "Count", cta: "background:#FF48B0;color:#fff;box-shadow:3px 3px 0 #1D4ED8", phone: "background:#F4EFE6;border:2.5px solid #1D4ED8;border-radius:16px;color:#FF48B0;box-shadow:4px 4px 0 #FF48B0", deco: "dots", dc: "rgba(255,72,176,.22)" },
      image: "assets/research_261228_09.jpg",
      css: ".riso-title{color:#1D4ED8;text-shadow:3px 2px 0 rgba(255,72,176,.75);font-weight:900}\n.riso-halftone{background-image:radial-gradient(#FF48B0 1.5px,transparent 1.7px);background-size:8px 8px;mix-blend-mode:multiply}"
    },
    {
      id: "sty-direct-flash", name: "夜拍直闪 · 35mm 胶片日期印", en: "Direct Flash 35mm", category: "温暖生活", tier: "S", date: "2026-12-28",
      products: ["watermark", "couple"],
      palette: [{ hex: "#0B0B0C", role: "夜拍炭黑底" }, { hex: "#F8FAFC", role: "直闪纯白字" }, { hex: "#FF6B2C", role: "LED 橘红日期印" }, { hex: "#C2410C", role: "胶片漏光琥珀" }],
      fonts: "干净紧凑无衬线白色主标题带轻微外发光；照片右下角固定橘红数码管等宽字体（如 2026 12 28 21:30 与经纬度）",
      texture: "暗黑细颗粒胶片底 + 右上角暖橙胶片漏光（Light Leak）+ 机顶直闪高反差实拍照片 + 两侧微倾白边相片叠放",
      phone: "Android 挖孔直屏正面居中，满屏展示直闪夜拍照片与清晰橘红时间戳/GPS 坐标水印，两侧探出两张白边成片",
      layout: { v: "上白色大标题，中手机满屏实拍 + 两侧微倾白边照片，右上角暖橙漏光", h: "左标题 + 两张白边直闪成片叠放，右大尺寸手机实拍演示", s: "手机居中，左右各探出半张白边夜拍相片，底部时间戳放大" },
      timeline: [["0–2s", "闪光灯白闪 2 帧 + 快门声，夜拍照片定格并亮起橘红日期印"], ["2–5s", "暖橙漏光掠过，主标题淡入，两侧白边成片滑出"], ["5–13s", "演示真实水印相机拍照落印时间与 GPS 坐标（无黑屏启动空帧）"], ["13–16s", "右下角橘红时间戳局部放大特写 1.6s"], ["16–18s", "产品名 + 干净 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-card-stack", "mo-typewriter", "mo-stagger-up"], terms: ["lt-light-leak", "lt-halation", "lt-film-grain", "cam-snap-zoom"],
      avoid: "实拍照片须真实自然无第三方水印；漏光只放边角，不要遮挡手机屏幕与水印读数；时间戳格式需贴合目标地区习惯。",
      summary: "夜拍炭黑颗粒 + 暖橙漏光 + 机顶直闪实拍与橘红 LED 日期印，把时间戳水印做成潮流胶片记忆。",
      scenes: "水印相机旅行/生活/外勤打卡、情侣夜拍回忆、复古胶片风投放",
      imgDesc: "Vertical 9:16 35mm direct-flash disposable camera aesthetic mobile ad on dark grainy black with a warm orange light leak in the top right, bold white headline, an Android phone displaying a direct-flash night trail photo with glowing orange LED timestamp and GPS coordinates, flanked by two tilted white-bordered flash prints.",
      source: { name: "35mm Direct Flash / Lomography 胶片日期印美学", url: "https://www.lomography.com/" },
      preview: { bg: "radial-gradient(50% 60% at 95% 15%,rgba(255,107,44,.42),transparent 65%),#0B0B0C", ink: "#F8FAFC", label: "35MM · FLASH", title: "Dated.", sub: "直闪夜拍 + 橘红 LED 时间戳", ctaText: "Snap", cta: "background:#FF6B2C;color:#0B0B0C", phone: "background:#18181B;border:2px solid #3F3F46;border-radius:14px;color:#FF6B2C", font: "sans", deco: "noise" },
      image: "assets/research_261228_10.jpg",
      css: ".led-date{font-family:'JetBrains Mono',monospace;color:#FF6B2C;text-shadow:0 0 8px rgba(255,107,44,.75);letter-spacing:.08em}\n.leak{background:radial-gradient(60% 60% at 100% 0%,rgba(255,107,44,.45),transparent 65%);mix-blend-mode:screen}"
    },
    {
      id: "sty-liquid-chrome", name: "液态铬银 · Y2K 流体金属", en: "Liquid Chrome Y2K", category: "现代科技", tier: "S", date: "2026-12-28",
      products: ["cleaner", "couple"],
      palette: [{ hex: "#E0DDF7", role: "雾紫银浅底" }, { hex: "#D4DCE8", role: "液态铬银" }, { hex: "#FFFFFF", role: "镜面高光白" }, { hex: "#60A5FA", role: "声波冰蓝" }, { hex: "#0F172A", role: "深屏对比底" }],
      fonts: "顶部膨胀液态铬银 3D 金属大字（SOUND CLEAR）；屏内读数用干净现代无衬线 + 等宽 Hz 数值",
      texture: "浅紫蓝-银白柔光渐变背景 + 高反射液态水银/铬金属飞溅水花 + 镜面星芒高光 + 地面水波扩散涟漪",
      phone: "Android 挖孔银色直屏轻微倾斜 6°（保持屏幕清晰可读），深色屏内展示 165 Hz 声波同心环、金属电源键与排水进度，底部扬声器孔喷出液态银水花",
      layout: { v: "上液态金属 3D 大标题，中手机 + 底部扬声器喷溅流体水花与地面声波涟漪", h: "左液态金属标题 + 声波频率读数，右手机居中喷溅银色水花", s: "手机微倾居中，液态水花环绕并托出底部涟漪" },
      timeline: [["0–2s", "银色液态水珠汇成 3D 标题，低频声波嗡鸣起势"], ["2–5s", "手机切入，按下冰蓝金属电源键（点击涟漪）"], ["5–13s", "165 Hz 声波环脉冲扩散，底部扬声器喷出水花，进度条 0→100% 推进"], ["13–16s", "水花散去恢复清澈高频音效，CLEAR 读数定格"], ["16–18s", "金属质感 CTA 胶囊流光扫过，停稳 ≥2s"]],
      motions: ["mo-breathe-ring", "mo-tap-ripple", "mo-progress-fill", "mo-shimmer-cta"], terms: ["lt-caustics", "cam-dolly-zoom", "rh-beat-sync"],
      avoid: "金属反光只做背景和装饰，屏幕内文字与按钮保持深色高对比可读；不承诺修复进水硬件损坏，不写 100%/最快。",
      summary: "浅紫银柔光 + 液态铬银 3D 大字与扬声器水花飞溅，把声波排水做成极具冲击力的 Y2K 质感大片。",
      scenes: "扬声器清洁声波排水 Hook、高频/低频视觉化、潮流年轻向科技工具",
      imgDesc: "Vertical 9:16 Y2K liquid chrome metallic key visual on soft pastel lavender-silver gradient, inflated 3D liquid chrome headline SOUND CLEAR at top, sleek silver Android phone showing a dark 165 Hz acoustic wave UI and metallic power button, dynamic liquid mercury water splashes ejecting from the bottom speaker onto glowing water ripples.",
      source: { name: "Awwwards Y2K Liquid Chrome 3D 视觉趋势", url: "https://www.awwwards.com/" },
      preview: { bg: "linear-gradient(155deg,#E2E8F0 0%,#DDD6FE 100%)", ink: "#0F172A", label: "Y2K · CHROME", title: "CLEAR.", sub: "液态铬银 + 扬声器水花声波", ctaText: "Eject", cta: "background:linear-gradient(135deg,#0F172A,#334155);color:#fff", phone: "background:#0F172A;border:2px solid #CBD5E1;border-radius:16px;color:#60A5FA;box-shadow:0 16px 32px rgba(96,165,250,.35)" },
      image: "assets/research_261228_12.jpg",
      css: ".chrome-text{background:linear-gradient(180deg,#fff 0%,#94A3B8 48%,#E2E8F0 52%,#64748B 100%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 6px 12px rgba(15,23,42,.2))}"
    },
    /* ---------- 第 3 期定时调研（2026-12-28）新增 ---------- */
    {
      id: "sty-braun-tactile", name: "工业硬件面板 · 博朗实体旋钮", en: "Braun Tactile Hardware", category: "现代科技", tier: "S", date: "2026-12-28",
      products: ["clicker", "prompter"],
      palette: [{ hex: "#E8E6E1", role: "哑光铝灰底" }, { hex: "#1F2022", role: "炭黑铭文" }, { hex: "#FF5A1F", role: "博朗信号橙" }, { hex: "#B8B4AC", role: "硬件刻度线" }, { hex: "#FFFFFF", role: "按键高光" }],
      fonts: "Dieter Rams / Helvetica 极简无衬线粗体左对齐主标题 + 等宽大写激光蚀刻面板铭文（CH 01 / INTERVAL / MODE: AUTO）",
      texture: "哑光暖灰阳极氧化铝面板底 + 四角极细十字螺丝 + 实体按压感机械按键与旋钮阴影 + 精密网格刻度线",
      phone: "Android 居中挖孔直屏无缝嵌入工业面板右侧，点击器标准 16:9 横版展示 1/2 点位与橙色实体 START 键",
      layout: { v: "仅用于提词器等竖版产品：上面板标题与拨杆，下手机居中", h: "点击器标准 16:9 横版：左 45% 极简大字 + 实体橙色旋钮与拨杆，右 55% 真机演示与激光蚀刻参数表", s: "硬件面板居中嵌手机，四周蚀刻参数标签" },
      timeline: [["0–2s", "铝灰面板亮起，实体橙色旋钮咔哒旋至 AUTO 档，主标题左对齐浮现"], ["2–5s", "右侧真机切入，目标点 1/2 与间隔 120ms 参数以硬件铭文形式逐行亮起"], ["5–13s", "按下橙色实体 START 键（按压阴影内陷），演示真实自动点击流程"], ["13–16s", "计数器精准递增停稳 1.6s"], ["16–18s", "博朗橙胶囊 CTA 与产品图标，停稳 ≥2s"]],
      motions: ["mo-tap-ripple", "mo-highlight-box", "mo-number-roll", "mo-stagger-up"], terms: ["cam-static-lock", "lt-soft-shadow", "rh-hold"],
      avoid: "点击器严格只做 16:9 横版；严禁游戏、社媒点赞、领金币暗示；只保留一种信号橙强调色，避免花哨渐变。",
      summary: "博朗 / Teenage Engineering 哑光铝灰工业面板 + 实体橙色旋钮与机械按压质感，极客但不冰冷的工具高级感。",
      scenes: "点击器 16:9 横版功能演示、提词器速度旋钮调节、效率工具品牌片",
      imgDesc: "Horizontal 16:9 Teenage Engineering and Braun tactile industrial hardware key visual on matte warm light grey anodized aluminum faceplate with fine grid lines, corner precision screws, laser-etched monospace labels, a physical orange rotary knob on the left, and a front-facing Android punch-hole phone on the right displaying a clean auto-clicker utility UI with orange START button.",
      source: { name: "Braun (Dieter Rams) × Teenage Engineering 工业 UI 美学", url: "https://teenage.engineering/" },
      preview: { bg: "#E8E6E1", ink: "#1F2022", label: "CH 01 · BRAUN", title: "Tactile.", sub: "哑光铝灰面板 + 博朗橙旋钮", ctaText: "START", cta: "background:#FF5A1F;color:#fff;border-radius:6px", phone: "background:#F5F4F0;border:2px solid #1F2022;border-radius:14px;color:#FF5A1F;box-shadow:0 12px 24px rgba(0,0,0,.12)", font: "mono", deco: "grid", dc: "rgba(31,32,34,.08)" },
      css: ".braun-panel{background:#E8E6E1;color:#1F2022;font-family:'JetBrains Mono',monospace}\n.braun-btn{background:#FF5A1F;color:#fff;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 4px 0 #C23B0E}"
    },
    {
      id: "sty-ticket-stub", name: "复古车票 · 纪念日票根", en: "Vintage Ticket Stub", category: "温暖生活", tier: "S", date: "2026-12-28",
      products: ["couple", "watermark"],
      palette: [{ hex: "#F5EFE2", role: "棉纸奶油底" }, { hex: "#1B4332", role: "铁路墨绿" }, { hex: "#D64045", role: "印章朱红" }, { hex: "#D4C9B4", role: "齿孔折痕" }],
      fonts: "复古印刷无衬线/等宽票号（TICKET NO. 0520）+ 纪念日印章体；行程码采用 FIRST MEET → FOREVER",
      texture: "暖奶油棉纸纤维底 + 上下半圆齿孔虚线撕边 + 朱红油墨日期章 + 底部极简条形码与编号",
      phone: "Android 挖孔直屏居中化作票夹，屏内以登机牌/车票样式呈现恋爱天数（520 DAYS TOGETHER）与下次纪念日倒计时",
      layout: { v: "上票头编号与朱红日期章，中真机票夹，下齿孔撕边与条形码", h: "左右两联车票：左主联大字与行程码，右副联真机与日期印章", s: "车票居中横向展开，真机压在票面中央" },
      timeline: [["0–2.2s", "复古车票滑入，朱红日期章「咚」一声盖下，票根沿虚线微弹（mo-ticket-tear）"], ["2.2–5s", "真机从票夹中升起，展示恋爱天数滚动定格"], ["5–13s", "演示真实倒数日、桌面小组件与纪念日提醒功能"], ["13–16s", "「FIRST MEET → FOREVER」与下次纪念日票联定格 1.6s"], ["16–18s", "墨绿底奶油字 CTA 票根，停稳 ≥2s"]],
      motions: ["mo-ticket-tear", "mo-number-roll", "mo-spring-pop", "mo-stagger-up"], terms: ["lt-film-grain", "cam-slow-drift", "rh-hold"],
      avoid: "纸张纹理保持清淡不脏；条形码与票号作为装饰不要抢占屏幕主体；多语言版需把行程码与票头 100% 本地化。",
      summary: "暖奶油棉纸 + 齿孔撕边 + 墨绿/朱红日期印章，把恋爱倒数日做成一张值得珍藏的专属车票。",
      scenes: "情侣倒数日纪念日/异地恋/周年节点、水印相机旅行打卡回忆",
      imgDesc: "Vertical 9:16 vintage Japanese railway ticket and boarding pass stub key visual on warm cream cotton paper with perforation lines, red ink date stamp, bottom barcode strip, deep forest green and vermilion typography, and a front-facing Android punch-hole phone displaying a 520 DAYS TOGETHER boarding-pass countdown card.",
      source: { name: "日系复古车票 / 登机牌平面设计趋势", url: "https://www.behance.net/search/projects/boarding%20pass%20design" },
      preview: { bg: "#F5EFE2", ink: "#1B4332", label: "NO. 0520 · PASS", title: "520 Days.", sub: "齿孔票根 + 朱红日期印章", ctaText: "Board", cta: "background:#D64045;color:#fff;border-radius:4px", phone: "background:#FAF6ED;border:2px dashed #1B4332;border-radius:12px;color:#D64045", font: "mono", deco: "noise" },
      css: ".ticket{background:#F5EFE2;border:2px dashed #1B4332;border-radius:12px;color:#1B4332}\n.stamp{border:2px solid #D64045;color:#D64045;transform:rotate(-6deg);font-family:monospace}"
    },
    {
      id: "sty-cinema-osd", name: "电影监视器 · 导演取景框", en: "Cinema Monitor OSD", category: "暗场科技", tier: "S", date: "2026-12-28",
      products: ["prompter", "watermark"],
      palette: [{ hex: "#0D0F12", role: "监视器深炭" }, { hex: "#F8FAFC", role: "取景框纯白" }, { hex: "#EF4444", role: "REC 警示红" }, { hex: "#38BDF8", role: "变形宽银幕蓝光" }],
      fonts: "ARRI / Blackmagic 监视器等宽 OSD 字体（SMPTE 时间码 00:01:24:18、24FPS · ISO 800 · 5600K），主标题锐利粗体白字",
      texture: "四角细白取景安全框 + 三分法参考线 + 顶部青蓝色变形宽银幕拉丝光斑（Anamorphic Flare）+ 右侧电平 VU 表",
      phone: "Android 挖孔直屏正面居中，展示提词器高清录制界面：创作者直视镜头 + 顶部清晰滚动台词 + 侧边收音电平",
      layout: { v: "四角 OSD 安全框与时间码包边，上大标题，中真机录制屏，底相机参数栏", h: "宽银幕 2.39:1 监视器框架：左大字与实时收音电平，右大尺寸提词真机", s: "取景框套住真机，顶部 REC 与时间码左右呼应" },
      timeline: [["0–2s", "四角安全框展开，● REC 亮起，时间码开始跳动，拉丝光斑掠过顶部"], ["2–5s", "主标题「ONE TAKE. ZERO STUMBLE.」利落切入，真机推近"], ["5–13s", "演示本品真实提词滚动、语速调节与边看词边录像效果，电平表随人声起伏"], ["13–16s", "「一条过」核心卖点条幅（mo-lower-third）滑出定格 1.6s"], ["16–18s", "信号红点 CTA 与产品图标，停稳 ≥2s"]],
      motions: ["mo-karaoke-fill", "mo-lower-third", "mo-typewriter", "mo-stagger-up"], terms: ["lt-anamorphic-flare", "cam-rack-focus", "rh-hold"],
      avoid: "OSD 参数文字保持小巧精致贴边放置，绝对不要遮挡手机提词界面与人脸；REC 闪烁频率 ≤1Hz。",
      summary: "ARRI / Blackmagic 电影监视器取景框 + SMPTE 时间码 + 变形宽银幕拉丝光斑，给提词器拉满导演级专业质感。",
      scenes: "提词器口播一条过演示、创作者专业录制工具、水印相机专业拍摄",
      imgDesc: "Vertical 9:16 professional cinema camera monitor viewfinder OSD key visual on deep charcoal (#0D0F12) with thin white corner framing brackets, blinking red REC dot, monospace SMPTE timecode, bottom camera metadata, subtle cyan anamorphic lens flare streak at top, and a front-facing Android phone showing a creator teleprompter recording screen.",
      source: { name: "ARRI / Blackmagic 电影监视器 OSD 界面美学", url: "https://www.blackmagicdesign.com/" },
      preview: { bg: "#0D0F12", ink: "#F8FAFC", label: "● REC · 00:01:24", title: "One Take.", sub: "电影取景框 + SMPTE 时间码", ctaText: "Record", cta: "background:#EF4444;color:#fff", phone: "background:#16191F;border:1.5px solid rgba(255,255,255,.35);border-radius:14px;color:#38BDF8", font: "mono", deco: "grid", dc: "rgba(255,255,255,.04)" },
      css: ".osd{background:#0D0F12;color:#F8FAFC;font-family:'JetBrains Mono',monospace}\n.rec{color:#EF4444;animation:blink 1s steps(1) infinite}"
    },
    {
      id: "sty-oscilloscope", name: "声学示波器 · 荧光波形仪", en: "Acoustic Oscilloscope", category: "暗场科技", tier: "S", date: "2026-12-28",
      products: ["cleaner", "prompter"],
      palette: [{ hex: "#06110E", role: "实验室墨绿黑" }, { hex: "#22F3B8", role: "示波荧光青" }, { hex: "#E2FCEF", role: "主字亮白" }, { hex: "#134E3A", role: "校准细网格" }],
      fonts: "精准科技等宽/几何字体，频率数值（165 Hz）突出放大且使用 tabular-nums",
      texture: "墨绿暗场示波器校准网格 + 边缘刻度尺 + 发光荧光青正弦声波曲线（带柔光辉晕）+ 底部扬声器微水珠声波震出",
      phone: "Android 挖孔直屏正面居中，屏内暗色示波器波形与 165 Hz 读数清晰可见，底部扬声器孔向外扩散同心荧光声波弧与细水珠",
      layout: { v: "上频率大标题，背后横向示波曲线贯穿，中真机 + 底部扬声器水珠声波弧", h: "左大尺寸示波器波形与频率参数读数，右真机演示与排水弧线", s: "示波曲线横穿画布，真机居中" },
      timeline: [["0–2s", "示波网格亮起，低沉闷声对应的杂乱低幅波形出现（痛点 Hook）"], ["2–5s", "点击 Clean Speaker，波形瞬间转为整齐高亮的 165 Hz 正弦波（mo-oscilloscope）"], ["5–13s", "演示本品真实声波排水与频率调节，底部扬声器同步弹出清脆微水珠"], ["13–16s", "波形恢复清澈高频，进度 100% 与 CLEAR 定格 1.6s"], ["16–18s", "荧光青 CTA 胶囊流光，停稳 ≥2s"]],
      motions: ["mo-oscilloscope", "mo-progress-fill", "mo-tap-ripple", "mo-number-roll"], terms: ["lt-glow", "cam-push-in", "rh-beat-sync"],
      avoid: "不承诺修复硬件进水损坏、不写 100%/最快；示波曲线发光柔和不刺眼，避免与屏幕按钮文字重叠。",
      summary: "实验室墨绿校准网格 + 荧光青正弦示波波形，用精密仪器感把声波排水原理一眼讲透。",
      scenes: "扬声器清洁声波排水、音量增强频率演示、提词器收音波形可视化",
      imgDesc: "Vertical 9:16 precision acoustic oscilloscope key visual on deep dark emerald-charcoal (#06110E) with phosphor-green calibration grid and a glowing cyan-mint sine soundwave sweeping behind a front-facing Android phone showing a 165 Hz speaker-cleaner UI, with glowing water micro-droplets vibrated out from the bottom speaker.",
      source: { name: "精密示波器 / Web Audio 频谱可视化美学", url: "https://codepen.io/tag/oscilloscope" },
      preview: { bg: "#06110E", ink: "#E2FCEF", label: "165 HZ · SCOPE", title: "Pure Wave.", sub: "荧光青示波网格 + 正弦声波", ctaText: "Clean", cta: "background:#22F3B8;color:#06110E", phone: "background:#091B16;border:1.5px solid #22F3B8;border-radius:14px;color:#22F3B8;box-shadow:0 0 28px rgba(34,243,184,.28)", font: "mono", deco: "grid", dc: "rgba(34,243,184,.08)" },
      css: ".scope{background:#06110E;background-image:linear-gradient(rgba(34,243,184,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(34,243,184,.08) 1px,transparent 1px);background-size:24px 24px}\n.wave{stroke:#22F3B8;filter:drop-shadow(0 0 8px rgba(34,243,184,.8))}"
    },
    /* ---------- 第 4 期定时调研（2026-12-28）新增 ---------- */
    {
      id: "sty-node-flow", name: "节点工作流 · 光束连线画布", en: "Node Flow Canvas", category: "暗场科技", tier: "S", date: "2026-12-28",
      products: ["clicker", "prompter"],
      palette: [{ hex: "#0B0F19", role: "黑曜石画布" }, { hex: "#FF6D5A", role: "珊瑚橙光束" }, { hex: "#38BDF8", role: "电光青节点" }, { hex: "#F8FAFC", role: "主字白" }, { hex: "#161D2F", role: "磨砂节点卡" }],
      fonts: "极简粗体几何无衬线全大写主标题（BUILD YOUR TAP FLOW.），节点卡片内采用清晰 UI 字体 + 参数标签（Trigger / Tap Point 1 / Delay 100ms）",
      texture: "黑曜石点阵无限画布 + 半透明深色玻璃节点卡片 + 发光平滑三次贝塞尔连线（珊瑚橙与电光青双色流动光束）",
      phone: "Android 居中挖孔直屏放在画布右侧，节点连线光束直接注入手机边缘，屏内清晰展示 1/2/3 点击点位与珊瑚橙 START 按钮（点击器仅做 16:9 横版）",
      layout: { v: "仅用于提词器等竖版产品：上节点连线图，下手机居中", h: "点击器标准 16:9 横版：左 55% 主标题 + 3 枚串联玻璃节点与发光贝塞尔连线，右 45% 真机演示点位与 START", s: "节点环绕手机左侧，光束汇入真机" },
      timeline: [["0–2s", "黑曜石点阵画布展开，主标题左对齐浮现，首枚 Trigger 节点亮起"], ["2–5.5s", "发光贝塞尔光束依次穿过 Tap Point 1 与 Delay 100ms 节点（mo-bezier-beam）并注入右侧真机"], ["5.5–13s", "切入本品真实录屏演示多点顺序点击与间隔设定，左侧对应节点同步点亮反馈"], ["13–16s", "效率对比读数与珊瑚橙 START 高亮定格"], ["16–18s", "产品图标与珊瑚橙 CTA 胶囊，停稳 ≥2s"]],
      motions: ["mo-bezier-beam", "mo-tap-ripple", "mo-highlight-box", "mo-stagger-up"], terms: ["lt-glow", "cam-push-in", "rh-beat-sync"],
      avoid: "点击器严格只做 16:9 横版；严禁游戏画面、社媒点赞、领金币暗示；节点控制在 3–4 个，避免连线交叉混乱。",
      summary: "n8n / AI 工作流式黑曜石点阵画布 + 发光贝塞尔连线节点直通真机，直观讲清自动点击的逻辑编排。",
      scenes: "点击器 16:9 横版自动化流程演示、多点位步骤说明、高效工具品牌片",
      imgDesc: "Horizontal 16:9 n8n node-based workflow canvas key visual on deep dark obsidian navy dotted grid with glowing coral-orange and electric cyan cubic Bezier light beams connecting three translucent dark glass nodes (Trigger, Tap Point 1, Delay 100ms) into a front-facing Android punch-hole phone displaying numbered tap targets and a coral-orange START button.",
      source: { name: "n8n / Node Workflow Canvas 动效美学", url: "https://n8n.io/" },
      preview: { bg: "#0B0F19", ink: "#F8FAFC", label: "FLOW · NODES", title: "Tap Flow.", sub: "贝塞尔发光连线 + 玻璃节点", ctaText: "START", cta: "background:#FF6D5A;color:#fff;border-radius:6px", phone: "background:#161D2F;border:1.5px solid #38BDF8;border-radius:14px;color:#FF6D5A;box-shadow:0 0 28px rgba(56,189,248,.28)", deco: "dots", dc: "rgba(248,250,252,.1)" },
      image: "assets/research_261228_13.jpg",
      css: ".canvas{background:#0B0F19;background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:20px 20px}\n.beam{stroke:#FF6D5A;filter:drop-shadow(0 0 6px rgba(255,109,90,.85))}"
    },
    {
      id: "sty-eink-paper", name: "电子墨水屏 · 极简纯纸感", en: "E-Ink Paper Minimal", category: "印刷版画", tier: "S", date: "2026-12-28",
      products: ["screen", "prompter"],
      palette: [{ hex: "#F4F1EA", role: "电子纸暖白" }, { hex: "#1A1A1A", role: "纯墨黑字/线" }, { hex: "#737373", role: "铅灰辅字" }, { hex: "#E5E0D5", role: "浅纸灰格" }],
      fonts: "经典人文衬线大标题（Quiet the noise.）配极简无衬线 UI 标签；数字用等宽细体，全片零彩色干扰",
      texture: "哑光微颗粒电子纸底 + 1px 极细纯黑外框 + 仿电子墨水抖动网点（dithered）进度条 + 零渐变零阴影",
      phone: "哑光黑 Android 居中挖孔直屏，屏幕与背景无缝融为一体的纸感单色专注计时（45:00 Deep Work）与黑白描边开关",
      layout: { v: "细黑外框内上衬线大字 + 电子墨水进度格，下居中哑光黑真机", h: "细黑外框内左 45% 衬线大字与进度格，右 55% 纸感单色真机与开关说明", s: "外框居中，上字下机平衡留白" },
      timeline: [["0–2.5s", "纸面静静展开，1px 细黑外框绘出，衬线标题「Quiet the noise.」缓慢显现"], ["2.5–5.5s", "抖动网点进度条逐格填充，真机温和淡入"], ["5.5–13s", "演示本品真实专注计时与分心应用开关切换（切屏带 1 帧极轻墨水屏刷新反闪）"], ["13–16s", "「Deep Work」专注成果单色卡片停稳 1.6s"], ["16–18s", "纯黑实心胶囊 CTA 与极简图标，停稳 ≥2s"]],
      motions: ["mo-mask-wipe", "mo-progress-fill", "mo-stagger-up"], terms: ["cam-static-lock", "lt-film-grain", "rh-hold"],
      avoid: "全片坚持单色克制（黑白灰+暖纸底），不要混入高饱和亮色按钮；节奏要慢而稳，BGM 选极简白噪音或轻柔钢琴。",
      summary: "reMarkable / Daylight Computer 式单色电子纸美学，剥离一切色彩刺激，用绝对安静传递戒刷屏价值。",
      scenes: "屏幕控制深度专注/戒刷屏/睡前远离手机、提词器极简稿纸模式",
      imgDesc: "Vertical 9:16 monochrome e-ink paper minimal UI key visual inspired by reMarkable and Daylight Computer on matte warm off-white textured paper (#F4F1EA) with thin 1px black border, editorial serif headline 'Quiet the noise.', dithered monochrome progress bar grid, and a front-facing matte-black Android punch-hole phone displaying a monochrome 45:00 Deep Work timer and black-outlined toggles.",
      source: { name: "reMarkable / Daylight Computer 电子纸极简美学", url: "https://daylightcomputer.com/" },
      preview: { bg: "#F4F1EA", ink: "#1A1A1A", label: "E-INK · CALM", title: "Quiet.", sub: "单色电子纸 + 1px 黑框 + 零干扰", ctaText: "Focus", cta: "background:#1A1A1A;color:#F4F1EA", phone: "background:#F4F1EA;border:2px solid #1A1A1A;border-radius:14px;color:#1A1A1A", font: "serif", deco: "noise" },
      image: "assets/research_261228_14.jpg",
      css: ".eink{background:#F4F1EA;color:#1A1A1A;border:1px solid #1A1A1A}\n.eink-pill{border:1.5px solid #1A1A1A;border-radius:999px;background:transparent}"
    },
    {
      id: "sty-industrial-tag", name: "工业检验标牌 · 警示黄模板", en: "Industrial Field Tag", category: "高燃排版", tier: "S", date: "2026-12-28",
      products: ["watermark", "clicker"],
      palette: [{ hex: "#D8DADB", role: "建筑水泥灰" }, { hex: "#FACC15", role: "工业警示黄" }, { hex: "#0F1115", role: "喷漆模板黑" }, { hex: "#FFFFFF", role: "白高光" }],
      fonts: "粗体工业镂空模板体（Stencil）主标题「SITE PROOF. VERIFIED.」+ 等宽检验编号（FIELD LOG // 2026-12-28）与底部条形码",
      texture: "哑光水泥灰纸板底 + 左侧通贯警示黄粗边条 + 四周标尺刻度与十字对位线 + 底部工业条形码序列号",
      phone: "Android 居中挖孔直屏居中，满屏展示清晰白天工地/巡检实拍照片，底部叠放高对比黄底黑字时间戳与经纬度水印",
      layout: { v: "左侧警示黄竖条，上喷漆模板大字，中真机实拍，底条形码序列号", h: "左侧警示黄竖条 + 大字与检验参数单，右大尺寸真机现场打卡演示", s: "左黄条压边，右上大字，下真机" },
      timeline: [["0–2s", "左侧警示黄边条纵向刷出，喷漆模板大字「SITE PROOF. VERIFIED.」盖章落定"], ["2–5s", "真机推入，展示高清白天工地/外勤实拍照片"], ["5–13s", "演示本品真实拍照自动落印不可篡改时间、经纬度与地点水印"], ["13–16s", "底部黄底黑字时间戳条局部放大特写 1.6s"], ["16–18s", "警示黄底黑字 CTA 与条形码落款，停稳 ≥2s"]],
      motions: ["mo-lower-third", "mo-spring-pop", "mo-typewriter", "mo-highlight-box"], terms: ["cam-snap-zoom", "cam-static-lock", "rh-hold"],
      avoid: "工地/外勤照片须白天高清且无第三方水印；只保留黑+灰+警示黄三色，不要混入其他鲜艳色。",
      summary: "建筑水泥灰 + 左侧警示黄边条 + 喷漆模板大字，把水印相机做成硬核可信的工程/外勤实证档案。",
      scenes: "水印相机工程施工/物业巡检/物流配送/外勤考勤打卡",
      imgDesc: "Vertical 9:16 industrial field inspection tag key visual on matte concrete grey with a bold vertical safety-yellow left stripe, black stencil headline 'SITE PROOF. VERIFIED.', monospace 'FIELD LOG', ruler ticks and bottom barcode, and a front-facing Android punch-hole phone displaying a daytime construction inspection photo with yellow-and-black timestamp and GPS watermark.",
      source: { name: "工业安全标牌 / Off-White 模板印刷美学", url: "https://www.behance.net/search/projects/industrial%20typography" },
      preview: { bg: "linear-gradient(90deg,#FACC15 0 8%,#D8DADB 8%)", ink: "#0F1115", label: "FIELD LOG // OK", title: "VERIFIED.", sub: "水泥灰 + 警示黄边条 + 模板大字", ctaText: "Log Now", cta: "background:#FACC15;color:#0F1115;border-radius:4px", phone: "background:#18181B;border:2px solid #0F1115;border-radius:14px;color:#FACC15", font: "display" },
      image: "assets/research_261228_16.jpg",
      css: ".tag-bg{background:linear-gradient(90deg,#FACC15 0 48px,#D8DADB 48px);color:#0F1115}\n.tag-stamp{background:#FACC15;color:#0F1115;font-family:'JetBrains Mono',monospace;font-weight:800}"
    },
    {
      id: "sty-iso-sound", name: "2.5D 等距声学台 · 清澈水波", en: "Isometric Sound Lab", category: "现代科技", tier: "S", date: "2026-12-28",
      products: ["cleaner", "screen"],
      palette: [{ hex: "#EBF5FF", role: "冰蓝浅底" }, { hex: "#FFFFFF", role: "纯白共振台" }, { hex: "#0F172A", role: "深海蓝主字" }, { hex: "#38BDF8", role: "声波清澈蓝" }],
      fonts: "清爽几何粗体深海蓝主标题（CRYSTAL CLEAR SOUND.）+ 顶部青蓝细框眉标（ACOUSTIC LAB · 165 HZ）",
      texture: "冰蓝→纯白清爽渐变 + 细等距几何网格 + 2.5D 白色圆盘共振台 + 透亮高光水珠与半透明水蓝同心涟漪",
      phone: "银色 Android 居中挖孔直屏轻倾悬于 2.5D 声学共振台上方，清晰展示 165 Hz 声波按钮，底部扬声器孔震出晶莹水珠落入同心水波",
      layout: { v: "上眉标与大字，中下银色真机悬停在 2.5D 圆形水波共振台上", h: "左眉标、大字与 165 Hz 波形参数，右 2.5D 声学台与真机排水特写", s: "声学圆盘居中托起真机，标题贴顶" },
      timeline: [["0–2s", "冰蓝等距网格展开，2.5D 白色声学圆盘弹起，眉标与主标题上浮"], ["2–5s", "银色真机落位共振台上方，点击屏幕中央声波按钮（点击涟漪）"], ["5–13s", "165 Hz 声波脉冲启动，扬声器底部震出透亮水珠，在圆盘激起同心水蓝涟漪"], ["13–16s", "水珠散尽、清脆高频测试音收尾，CLEAR 读数定格 1.6s"], ["16–18s", "清爽天蓝 CTA 胶囊流光扫过，停稳 ≥2s"]],
      motions: ["mo-tap-ripple", "mo-breathe-ring", "mo-progress-fill", "mo-shimmer-cta"], terms: ["cam-isometric", "lt-caustic-rim", "lt-soft-shadow"],
      avoid: "不承诺修复进水硬件损坏、不写 100%/最快；手机微倾角度 ≤12° 保证屏幕 UI 清晰可读。",
      summary: "冰蓝白清爽等距实验室 + 2.5D 白色共振圆盘 + 晶莹水珠与同心水波，明亮通透的声波排水视觉。",
      scenes: "扬声器清洁声波排水、大众清爽明亮向科技工具、音量增强",
      imgDesc: "Vertical 9:16 crisp 2.5D isometric acoustic lab key visual on airy pale ice-blue to white gradient with subtle isometric grid, deep-navy headline 'CRYSTAL CLEAR SOUND.' and cyan pill 'ACOUSTIC LAB · 165 HZ', a silver Android punch-hole phone hovering over a circular white-and-cyan isometric resonance platform with glistening water droplets bouncing from the bottom speaker onto concentric cyan ripples.",
      source: { name: "Spline 2.5D Isometric Product Showcase 趋势", url: "https://spline.design/" },
      preview: { bg: "linear-gradient(180deg,#EBF5FF,#FFFFFF)", ink: "#0F172A", label: "ISO · 165 HZ", title: "Crystal.", sub: "2.5D 声学圆盘 + 晶莹水波涟漪", ctaText: "Clean", cta: "background:#0284C7;color:#fff", phone: "background:#fff;border:2px solid #38BDF8;border-radius:16px;color:#0284C7;box-shadow:0 18px 36px rgba(56,189,248,.28)", deco: "grid", dc: "rgba(56,189,248,.12)" },
      image: "assets/research_261228_18.jpg",
      css: ".iso-bg{background:linear-gradient(180deg,#EBF5FF 0%,#FFFFFF 100%);color:#0F172A}\n.iso-disc{border-radius:50%;background:#fff;box-shadow:0 24px 48px rgba(14,165,233,.22),inset 0 0 0 12px #E0F2FE}"
    },
    /* ---------- 第 5 期定时调研（2026-12-29）新增 ---------- */
    {
      id: "sty-chrono-deck", name: "机械仪表盘 · 拉力赛计数器", en: "Chrono Deck", category: "暗场科技", tier: "S", date: "2026-12-29", batch: 5,
      products: ["clicker", "watermark"],
      palette: [{ hex: "#111214", role: "哑光碳黑面板" }, { hex: "#F59E0B", role: "仪表琥珀金" }, { hex: "#F8FAFC", role: "刻度纯白" }, { hex: "#272A30", role: "拉丝金属框" }],
      fonts: "锐利几何粗体全大写主标题（PRECISION AT SPEED.）+ 顶部琥珀金等宽眉标（CHRONO DECK // 100MS）；机械计数器固定等宽数字",
      texture: "哑光碳黑阳极金属面板 + 四角内六角螺丝 + 实体机械滚轮里程计数器（0042）+ 金属拨动开关 ON/OFF + 圆形转速刻度盘",
      phone: "Android 居中挖孔直屏嵌入右侧圆形刻度盘中央，屏内极简暗色自动点击界面（1/2 琥珀靶环 + Interval 100ms + 琥珀金 START 键，点击器仅做 16:9 横版）",
      layout: { v: "仅用于水印相机等竖版产品：上机械计数表头，下真机居中", h: "点击器标准 16:9 横版：左 48% 大字 + 实体滚轮计数器与拨动开关，右 52% 圆形刻度盘托起真机演示", s: "圆形刻度盘居中嵌真机，下方横置机械计数器" },
      timeline: [["0–2s", "金属拨动开关「咔哒」拨至 ON，琥珀指示灯亮起，大字左对齐切入"], ["2–5s", "机械滚轮计数器清零待命，右侧真机点位 1/2 琥珀靶环同步亮起"], ["5–13s", "演示本品真实自动点击录屏，左侧实体机械计数器同步滚动递增（0001→0042）"], ["13–16s", "Interval 100ms 刻度游标与计数成果定格 1.6s"], ["16–18s", "琥珀金 START/CTA 按钮流光，停稳 ≥2s"]],
      motions: ["mo-number-roll", "mo-tap-ripple", "mo-highlight-box", "mo-shimmer-cta"], terms: ["cam-static-lock", "lt-rim", "rh-beat-sync"],
      avoid: "点击器严格只做 16:9 横版；严禁游戏画面、社媒点赞、领金币暗示；只保留碳黑+白+琥珀金三色，保持精密机械质感。",
      summary: "碳黑拉力赛仪表盘 + 实体机械滚轮计数器 + 金属拨动开关，把自动点击的毫秒精准度做成硬核机械美学。",
      scenes: "点击器 16:9 横版计数/间隔精准演示、效率工具极客向品牌片",
      imgDesc: "Horizontal 16:9 motorsport rally chronometer cockpit instrument deck key visual on matte carbon-black dashboard with white/amber calibration dials, left-side bold white headline 'PRECISION AT SPEED.', mechanical flip-wheel counter '0042' and metallic toggle switch, right-side front-facing Android punch-hole phone displaying clean auto-clicker UI with amber START button.",
      source: { name: "Motorsports Chronometer / 精密机械仪表 UI 美学", url: "https://www.behance.net/search/projects/dashboard%20ui%20tactile" },
      preview: { bg: "#111214", ink: "#F8FAFC", label: "CHRONO · 100MS", title: "0042.", sub: "碳黑机械仪表 + 滚轮计数器", ctaText: "START", cta: "background:#F59E0B;color:#111214;border-radius:6px", phone: "background:#181A1F;border:2px solid #F59E0B;border-radius:14px;color:#F59E0B", font: "mono" },
      image: "assets/research_261229_01.jpg",
      css: ".chrono{background:#111214;color:#F8FAFC;font-family:'JetBrains Mono',monospace}\n.chrono-wheel{background:linear-gradient(180deg,#090A0C,#272A30 50%,#090A0C);border:1px solid #3F434C;color:#F59E0B}"
    },
    {
      id: "sty-terracotta-calm", name: "莫兰迪陶土 · 极简建筑拱门", en: "Terracotta Architectural Calm", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 5,
      products: ["screen", "couple"],
      palette: [{ hex: "#D9B99B", role: "暖沙陶土墙" }, { hex: "#F7F3EC", role: "奶油拱门龛" }, { hex: "#2D241E", role: "深焙咖啡字" }, { hex: "#C28E6B", role: "柔和陶红弧" }],
      fonts: "低对比优雅人文无衬线主标题（Reclaim your quiet.）+ 大字距小眉标（MINDFUL SCREEN），字重克制不生硬",
      texture: "哑光石灰陶土墙面肌理 + 奶油色极简地中海建筑拱门壁龛 + 斜向柔光百叶窗影（lt-architectural-shadow）缓慢移动",
      phone: "Android 居中挖孔直屏静置在奶油拱门底座上，屏内暖米白极简专注圆环（30:00 Calm Mode）与沙色小卡片融为一体",
      layout: { v: "上陶土墙面与标题，中下奶油拱门壁龛托起真机，斜向窗影掠过", h: "左 44% 陶土光影墙与舒缓大字，右 56% 建筑拱门托起真机演示", s: "拱门居中偏下，真机居中，斜影贯通" },
      timeline: [["0–2.6s", "斜向暖阳窗影缓缓掠过陶土墙面，主标题「Reclaim your quiet.」柔淡显现"], ["2.6–5.5s", "拱门内真机清晰聚焦，30:00 专注圆环优雅划出"], ["5.5–13s", "演示本品真实专注时段、屏蔽通知与睡前冷静模式录屏"], ["13–16s", "今日远离刷屏安静时长卡片定格 1.6s"], ["16–18s", "深焙咖啡色胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-progress-fill", "mo-stagger-up"], terms: ["lt-architectural-shadow", "cam-slow-drift", "rh-hold"],
      avoid: "禁止高饱和荧光色与急促快切；全片保持柔和自然光影与舒缓 BGM（原声吉他/环境氛围乐）。",
      summary: "暖沙陶土墙 + 奶油建筑拱门 + 斜向午后窗影，Aesop 级生活方式美学把戒刷屏做成高级静心享受。",
      scenes: "屏幕控制戒刷屏/睡眠/正念专注、高品质女性/都市白领向投放",
      imgDesc: "Vertical 9:16 minimalist Mediterranean architectural key visual on sunlit matte terracotta plaster wall with diagonal window-blind shadows, espresso-brown headline 'Reclaim your quiet.', cream arched alcove holding a front-facing Android punch-hole phone displaying a warm minimal '30:00 Calm Mode' screen.",
      source: { name: "Aesop / 极简陶土建筑光影美学", url: "https://www.aesop.com/" },
      preview: { bg: "#D9B99B", ink: "#2D241E", label: "MINDFUL · ARCH", title: "Quiet.", sub: "暖沙陶土 + 奶油拱门 + 午后窗影", ctaText: "Calm", cta: "background:#2D241E;color:#F7F3EC", phone: "background:#F7F3EC;border:2px solid #2D241E;border-radius:18px;color:#C28E6B", deco: "noise" },
      image: "assets/research_261229_02.jpg",
      css: ".arch{background:#F7F3EC;border-radius:999px 999px 12px 12px;box-shadow:inset 0 24px 40px rgba(45,36,30,.12)}"
    },
    {
      id: "sty-contact-sheet", name: "35mm 胶片印相表 · 红蜡笔圈选", en: "35mm Contact Sheet", category: "印刷版画", tier: "S", date: "2026-12-29", batch: 5,
      products: ["couple", "watermark"],
      palette: [{ hex: "#0E0E10", role: "暗房胶片黑" }, { hex: "#F5F5F0", role: "相纸纯白字" }, { hex: "#D9A86C", role: "胶片边码金" }, { hex: "#EF4444", role: "蜡笔圈选红" }],
      fonts: "极简编辑无衬线主标题（Every frame, together.）+ 胶片边缘等宽暗房代码（KODAK 400 · 12A · 13A）",
      texture: "暗房纯黑 35mm 胶片底 + 矩形齿孔与金色边码 + 2×2 实拍情侣连拍格 + 手绘红蜡笔重点圈选那一帧（与打勾批注）",
      phone: "Android 居中挖孔直屏叠放在胶片印相表下半部，满屏展示被选中的情侣合照倒数日（520 Days Together · Anniversary Dec 28）",
      layout: { v: "上暗房大字，中 2×2 胶片条与红蜡笔圈选，下居中真机叠放展示", h: "左 54% 胶片连拍条横向过片（mo-film-advance）+ 红蜡笔圈选，右 46% 真机倒数日演示", s: "胶片条满铺底层，真机居中偏下压住" },
      timeline: [["0–2.4s", "35mm 胶片条横向顿挫过片（mo-film-advance），主标题「Every frame, together.」淡入"], ["2.4–5s", "手绘红蜡笔快速圈出最甜蜜一格并打勾，真机从下方升起放大这一帧"], ["5–13s", "演示本品真实恋爱天数统计、纪念日卡片与相册回忆录屏"], ["13–16s", "「520 Days Together」定格，胶片边码微闪 1.6s"], ["16–18s", "蜡笔红点缀白底 CTA，停稳 ≥2s"]],
      motions: ["mo-film-advance", "mo-number-roll", "mo-stagger-up", "mo-highlight-box"], terms: ["cam-overhead-flatlay", "lt-film-grain", "rh-hold"],
      avoid: "胶片内照片保持自然生活感连拍（同一对情侣穿搭一致）；红蜡笔圈选只给 1 格，不要满屏乱画。",
      summary: "暗房 35mm 接触印相表 + 齿孔边码 + 手绘红蜡笔圈选心头好，极具电影叙事感的情侣回忆美学。",
      scenes: "情侣倒数日周年/恋爱日记、水印相机胶片打卡合集",
      imgDesc: "Vertical 9:16 35mm darkroom film contact sheet key visual on matte black with sprocket holes, amber KODAK 400 edge markings, a 2x2 grid of warm candid couple film frames with a hand-drawn red wax grease-pencil circle on one frame, white editorial headline 'Every frame, together.', and a front-facing Android punch-hole phone displaying '520 Days Together'.",
      source: { name: "35mm Contact Sheet 暗房编辑平面美学", url: "https://contactsheetstudio.com/" },
      preview: { bg: "#0E0E10", ink: "#F5F5F0", label: "KODAK 400 · 12A", title: "Every Frame.", sub: "35mm 齿孔印相表 + 红蜡笔圈选", ctaText: "Keep It", cta: "background:#EF4444;color:#fff", phone: "background:#1C1C20;border:2px solid #D9A86C;border-radius:14px;color:#D9A86C", font: "mono", deco: "noise" },
      image: "assets/research_261229_03.jpg",
      css: ".film-strip{background:#0E0E10;border-block:14px dashed rgba(245,245,240,.22);color:#D9A86C;font-family:monospace}"
    },
    {
      id: "sty-cymatics", name: "克拉尼声波图 · 物理共振几何", en: "Cymatics Resonance", category: "暗场科技", tier: "S", date: "2026-12-29", batch: 5,
      products: ["cleaner", "screen"],
      palette: [{ hex: "#070912", role: "黑曜石共振板" }, { hex: "#F5D08A", role: "香槟金砂粒" }, { hex: "#38BDF8", role: "声波冰蓝" }, { hex: "#FFFFFF", role: "主字纯白" }],
      fonts: "高对比几何粗体全大写白字（SOUND THAT CLEANS.）+ 香槟金等宽频段眉标（CYMATICS // 165 HZ RESONANCE）",
      texture: "黑曜石暗场共振板 + 香槟金与冰蓝细砂在 165 Hz 驻波下形成的对称克拉尼几何曼陀罗 + 手机底部扬声器震出的晶莹微水珠",
      phone: "Android 居中挖孔直屏静置在声波几何中心偏下，深色屏内展示 165 Hz 与同心金色/冰蓝双色声波环，底边水花四溅",
      layout: { v: "上频率眉标与巨字，背后辐射对称克拉尼金蓝几何图，下居中真机与底边水珠", h: "左频率大字与驻波参数，右对称克拉尼声波几何居中托起真机", s: "对称曼陀罗满铺，真机压在中心" },
      timeline: [["0–2.4s", "细砂在共振板上瞬间受激排成对称金蓝克拉尼几何（mo-cymatics-pulse），大字浮现"], ["2.4–5s", "真机切入，165 Hz 声波环同步共振呼吸"], ["5–13s", "演示本品真实声波排水与频率扫频，随频率切换底图几何变密、底边扬声器持续震出水珠"], ["13–16s", "声波收束恢复清澈，CLEAR 与频率读数定格 1.6s"], ["16–18s", "香槟金描边 CTA 胶囊流光，停稳 ≥2s"]],
      motions: ["mo-cymatics-pulse", "mo-number-roll", "mo-tap-ripple", "mo-shimmer-cta"], terms: ["lt-glow", "lt-caustic-rim", "cam-push-in"],
      avoid: "不承诺修复进水硬件损坏、不写 100%/最快；背后几何粒子保持柔和景深，不要抢占手机屏幕清晰度。",
      summary: "黑曜石共振板 + 香槟金/冰蓝克拉尼驻波几何，把看不见的 165 Hz 声波排水变成震撼的物理艺术。",
      scenes: "扬声器清洁高频/低频物理可视化、高级科技感声波 Hook",
      imgDesc: "Vertical 9:16 Cymatics Chladni standing-wave acoustic resonance key visual on deep obsidian indigo-black plate covered in luminous champagne-gold and ice-cyan fine sand forming a symmetrical geometric mandala pattern, white headline 'SOUND THAT CLEANS.' and gold eyebrow 'CYMATICS // 165 HZ RESONANCE', front-facing Android phone displaying dark 165 Hz wave ring UI with illuminated micro water droplets vibrating from the bottom speaker.",
      source: { name: "Cymatics 克拉尼声波物理学视觉艺术", url: "https://en.wikipedia.org/wiki/Cymatics" },
      preview: { bg: "radial-gradient(60% 60% at 50% 55%,rgba(245,208,138,.22),transparent 70%),#070912", ink: "#FFFFFF", label: "CYMATICS · 165HZ", title: "Resonate.", sub: "香槟金/冰蓝克拉尼驻波几何", ctaText: "Eject", cta: "background:#F5D08A;color:#070912", phone: "background:#0B0F1D;border:1.5px solid #F5D08A;border-radius:16px;color:#38BDF8;box-shadow:0 0 30px rgba(56,189,248,.28)", font: "mono" },
      image: "assets/research_261229_06.jpg",
      css: ".cym-ring{border:2px solid #F5D08A;border-radius:50%;box-shadow:0 0 24px rgba(56,189,248,.45)}"
    },
    /* ---------- 第 6 期定时调研（2026-12-29 · 全亮彩专场）新增 ---------- */
    {
      id: "sty-bauhaus-blocks", name: "包豪斯原色撞色 · 模块积木", en: "Bauhaus Color Blocks", category: "高燃排版", tier: "S", date: "2026-12-29", batch: 6,
      products: ["clicker", "screen"],
      palette: [{ hex: "#FAFAFA", role: "暖白画布底" }, { hex: "#1D4ED8", role: "包豪斯钴蓝" }, { hex: "#F43F5E", role: "活力珊瑚红" }, { hex: "#FACC15", role: "明亮柠檬黄" }, { hex: "#0F172A", role: "深墨标题" }],
      fonts: "高对比几何粗体深墨主标题（TAP SMARTER. NOT HARDER.）+ 钴蓝胶囊眉标 + 三色模块化步骤块（1. SET → 2. TAP → 3. DONE）",
      texture: "纯净暖白画布 + 纯平四分之一圆/矩形/条纹包豪斯原色色块，高明度零暗场，信息流截停力极强",
      phone: "Android 居中挖孔直屏叠放在右侧蓝黄几何拱形之上，亮色极简自动点击界面（1/2 靶心虚线路径 + Interval 100ms + 珊瑚红 START 键，点击器仅做 16:9 横版）",
      layout: { v: "仅用于非点击器竖版：上三色步骤积木与大字，下亮色真机居中", h: "点击器标准 16:9 横版：左 48% 钴蓝眉标、双行巨字与三色步骤块，右 52% 原色几何拱形托起亮色真机", s: "四角原色几何图形包边，居中亮色真机" },
      timeline: [["0–2s", "钴蓝/珊瑚红/柠檬黄三道色带斜向扫屏切入（mo-color-wipe），主标题落定"], ["2–5s", "1.SET / 2.TAP / 3.DONE 三枚撞色步骤块弹性弹出，右侧真机浮现"], ["5–13s", "演示本品真实自动点击顺序与 100ms 间隔设定，左侧步骤块同步高亮反馈"], ["13–16s", "珊瑚红 START 按钮流光 + 效率成果定格 1.6s"], ["16–18s", "钴蓝与珊瑚红双色 CTA 停稳 ≥2s"]],
      motions: ["mo-color-wipe", "mo-spring-pop", "mo-tap-ripple", "mo-stagger-up"], terms: ["rh-beat-sync", "cam-static-lock", "rh-hold"],
      avoid: "点击器严格只做 16:9 横版；严禁游戏、社媒点赞、领金币暗示；色块坚持纯平高明度，不加浑浊灰阴影。",
      summary: "暖白画布 + 钴蓝/珊瑚红/柠檬黄包豪斯原色几何积木，彻底告别暗黑模板，清爽高能截停滑动。",
      scenes: "点击器 16:9 横版亮色高效演示、步骤清晰型工具买量首帧",
      imgDesc: "Horizontal 16:9 vibrant modern Bauhaus geometric color-block key visual on crisp warm-white canvas with cobalt blue, coral red, and lemon yellow shapes, bold headline 'TAP SMARTER. NOT HARDER.' and 3 colored step blocks on left, front-facing Android punch-hole phone on right displaying bright light-mode auto-clicker UI with coral-red START button.",
      source: { name: "Modern Bauhaus Geometric UI / 亮色撞色趋势", url: "https://www.behance.net/search/projects/bauhaus%20ui" },
      preview: { bg: "#FAFAFA", ink: "#0F172A", label: "BAUHAUS · 100MS", title: "Tap Smart.", sub: "钴蓝 + 珊瑚红 + 柠檬黄几何块", ctaText: "START", cta: "background:#F43F5E;color:#fff;border-radius:8px", phone: "background:#fff;border:3px solid #1D4ED8;border-radius:16px;color:#F43F5E;box-shadow:8px 8px 0 #FACC15" },
      image: "assets/research_261229_07.jpg",
      css: ".bh-blue{background:#1D4ED8}.bh-red{background:#F43F5E}.bh-yellow{background:#FACC15}"
    },
    {
      id: "sty-sky-serenity", name: "晴空云朵 · 日光棱镜清透", en: "Sky Gradient Serenity", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 6,
      products: ["screen", "couple"],
      palette: [{ hex: "#38BDF8", role: "晴空蔚蓝" }, { hex: "#BAE6FD", role: "柔粉天蓝" }, { hex: "#FFF7ED", role: "晨光暖白" }, { hex: "#FFFFFF", role: "云朵纯白" }],
      fonts: "清透现代圆润无衬线纯白主标题（Clear sky. Clear mind.）配柔和阴影 + 顶部半透明毛玻璃胶囊眉标",
      texture: "明澈晴空蓝→晨光奶油白渐变 + 柔软立体日光白云 + 右上角一道极淡七彩棱镜光晕（lt-sunbeam-prism）",
      phone: "银白 Android 居中挖孔直屏轻盈悬于白云之上，屏内通透浅色专注圆环（25:00 Clear Focus）与纯净白卡",
      layout: { v: "上晴空大字与毛玻璃眉标，中下银白真机漂浮在蓬松云朵之间", h: "左 45% 晴空大字与棱镜光晕，右 55% 云朵托起银白真机演示", s: "白云环抱真机底座，标题置顶" },
      timeline: [["0–2.5s", "晴空蓝天与柔云缓慢漂移，一道彩虹棱镜光斑掠过，白色标题柔和浮现"], ["2.5–5.5s", "银白真机从云端轻盈升起，25:00 天蓝专注圆环平滑填充"], ["5.5–13s", "演示本品真实专注开启、Pause 与屏蔽分心应用录屏"], ["13–16s", "「Clear Focus」专注成果白卡停稳 1.6s"], ["16–18s", "晴空蓝白胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-phone-float", "mo-progress-fill", "mo-stagger-up"], terms: ["lt-sunbeam-prism", "cam-slow-drift", "lt-soft-shadow"],
      avoid: "保持高明度通透空气感，不要把天空压暗；白色文字需加极柔阴影保证在亮空上清晰可读。",
      summary: "晴空蓝天 + 蓬松白云 + 日光棱镜微光，把屏幕控制做出心旷神怡的清透呼吸感。",
      scenes: "屏幕控制早间专注/戒刷屏/学习打卡、清透治愈向投放",
      imgDesc: "Vertical 9:16 bright airy sky-blue daylight serenity key visual with cerulean-to-cream sky gradient, fluffy sunlit clouds, subtle top-right rainbow prism refraction, crisp white headline 'Clear sky. Clear mind.', and a floating white-silver Android punch-hole phone displaying a bright light-mode 25:00 Clear Focus UI.",
      source: { name: "Daylight Sky Gradient / 清透治愈 UI 趋势", url: "https://dribbble.com/tags/sky-gradient" },
      preview: { bg: "linear-gradient(180deg,#38BDF8 0%,#BAE6FD 55%,#FFF7ED 100%)", ink: "#FFFFFF", label: "SCREEN · CALM", title: "Clear Mind.", sub: "晴空蓝 + 白云 + 棱镜微光", ctaText: "Focus", cta: "background:#fff;color:#0284C7", phone: "background:#fff;border-radius:18px;color:#38BDF8;box-shadow:0 18px 36px rgba(2,132,199,.22)" },
      image: "assets/research_261229_08.jpg",
      css: ".sky-bg{background:linear-gradient(180deg,#38BDF8 0%,#BAE6FD 55%,#FFF7ED 100%)}"
    },
    {
      id: "sty-pastel-sorbet", name: "草莓奶油 · 马卡龙甜品风", en: "Pastel Sorbet Cream", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 6,
      products: ["couple", "screen"],
      palette: [{ hex: "#FFE4EC", role: "草莓牛奶粉" }, { hex: "#FFD6C9", role: "蜜桃雪葩橘" }, { hex: "#FFFDF9", role: "香草奶油白" }, { hex: "#BE185D", role: "莓果玫红字" }],
      fonts: "圆润俏皮莓果玫红大字（Sweetest days together.）+ 奶油白圆角眉标，高亲和力少女感",
      texture: "草莓粉→蜜桃橘→香草白柔和马卡龙晕染（lt-soft-pastel-bloom）+ 软萌立体 3D 粉色爱心、马卡龙与星芒贴纸",
      phone: "珍珠白 Android 居中挖孔直屏，屏内心形边框情侣合照 + 莓果红「520 Days Together」+ 蜜桃色纪念日胶囊",
      layout: { v: "上甜美双行大字与立体小物，下珍珠白真机居中展示心形合照倒数日", h: "左 46% 甜美标题与 3D 爱心/马卡龙漂浮，右 54% 真机与小组件实演", s: "立体小爱心环绕珍珠白真机" },
      timeline: [["0–2.4s", "草莓粉与蜜桃色柔雾晕开，小爱心与星芒弹性弹出，莓果红标题登场"], ["2.4–5.5s", "珍珠白真机浮起，心形情侣合照展开，520 Days 数字滚动定格"], ["5.5–13s", "演示本品真实纪念日设置、心形相框主题与桌面小组件录屏"], ["13–16s", "「Next Anniversary · 12 Days」胶囊脉冲停稳 1.6s"], ["16–18s", "莓果粉 CTA 胶囊流光，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-number-roll", "mo-orbit", "mo-shimmer-cta"], terms: ["lt-soft-pastel-bloom", "lt-soft-shadow", "rh-hold"],
      avoid: "粉橘色明度保持轻盈干净，不要加暗灰阴影；文字统一用深莓果红保证高对比可读。",
      summary: "草莓牛奶粉 + 蜜桃橘 + 软萌 3D 爱心马卡龙，甜而不腻的高明度情侣纪念日视觉。",
      scenes: "情侣倒数日情人节/七夕/纪念日、年轻女性高点击买量素材",
      imgDesc: "Vertical 9:16 sweet pastel sorbet and strawberry cream mobile ad key visual blending strawberry-milk pink, peach sorbet, and vanilla cream with glossy 3D pastel hearts and macarons, berry-rose headline 'Sweetest days together.', and a pearl-white Android punch-hole phone displaying a heart-framed couple photo and '520 Days Together'.",
      source: { name: "Pastel Sorbet 3D / 马卡龙治愈视觉趋势", url: "https://dribbble.com/tags/pastel-3d" },
      preview: { bg: "linear-gradient(155deg,#FFE4EC 0%,#FFD6C9 55%,#FFFDF9 100%)", ink: "#BE185D", label: "PASTEL · SORBET", title: "520 Days.", sub: "草莓粉 + 蜜桃橘 + 3D 爱心", ctaText: "Love It", cta: "background:#BE185D;color:#fff", phone: "background:#FFFDF9;border:2px solid #F9A8D4;border-radius:20px;color:#BE185D;box-shadow:0 16px 32px rgba(190,24,93,.15)" },
      image: "assets/research_261229_09.jpg",
      css: ".sorbet{background:linear-gradient(155deg,#FFE4EC 0%,#FFD6C9 55%,#FFFDF9 100%);color:#BE185D}"
    },
    {
      id: "sty-citrus-splash", name: "鲜果汽水泡 · 青柠冰蓝激爽", en: "Citrus Soda Splash", category: "高燃排版", tier: "S", date: "2026-12-29", batch: 6,
      products: ["cleaner", "couple"],
      palette: [{ hex: "#67E8F9", role: "冰透苏打蓝" }, { hex: "#D9F99D", role: "鲜活青柠绿" }, { hex: "#FFFFFF", role: "高光气泡白" }, { hex: "#0F172A", role: "深靛青主字" }],
      fonts: "高冲击粗体深靛青主标题（FIZZ OUT THE WATER!）+ 白底青柠描边胶囊眉标（165 HZ · SPEAKER CLEAN）",
      texture: "冰蓝→纯白→鲜青柠渐变 + 上升透亮汽水气泡（mo-bubble-pop）+ 角落鲜青柠片点缀 + 手机底边激爽水花飞溅",
      phone: "银色 Android 居中挖孔直屏居中，屏内清透冰蓝 165 Hz 声波按钮，底部扬声器孔喷出清澈水花与发光气泡",
      layout: { v: "上胶囊眉标与双行撞击大字，中下真机配底边清澈水花与上升汽水泡", h: "左 46% 激爽大字与汽水气泡，右 54% 真机居中激溅水花演示", s: "气泡四溢环绕真机，底边水花托底" },
      timeline: [["0–2s", "冰蓝青柠汽水气泡喷涌上升（mo-bubble-pop），「FIZZ OUT THE WATER!」弹跳砸入"], ["2–5s", "银色真机切入，按下冰蓝声波按钮（点击涟漪）"], ["5–13s", "演示本品真实声波排水，随 165 Hz 脉冲底边水花与气泡持续震出"], ["13–16s", "清脆高频测试音收尾，CLEAR 亮卡定格 1.6s"], ["16–18s", "深靛青底青柠字 CTA，停稳 ≥2s"]],
      motions: ["mo-bubble-pop", "mo-spring-pop", "mo-tap-ripple", "mo-shimmer-cta"], terms: ["lt-caustic-rim", "rh-beat-sync", "cam-snap-zoom"],
      avoid: "不承诺修复进水硬件损坏、不写 100%/最快；保持高明度通透清爽感，避免颜色发暗变脏。",
      summary: "冰透苏打蓝 + 鲜活青柠绿 + 晶莹汽水气泡飞溅，把声波排水做成夏日冰镇汽水般激爽的亮彩大片。",
      scenes: "扬声器清洁夏日/泳池/海边进水痛点、年轻高点击清爽买量",
      imgDesc: "Vertical 9:16 vibrant citrus-lime and sparkling turquoise soda splash pop mobile ad on aqua-to-white-to-lime bubbly gradient, deep-teal headline 'FIZZ OUT THE WATER!', silver Android punch-hole phone displaying 165 Hz cyan wave UI while crystal water droplets and soda bubbles splash out from the bottom speaker.",
      source: { name: "Vibrant Beverage Pop / 亮彩气泡广告美学", url: "https://www.behance.net/search/projects/beverage%20motion%20design" },
      preview: { bg: "linear-gradient(155deg,#67E8F9 0%,#FFFFFF 50%,#D9F99D 100%)", ink: "#0F172A", label: "165 HZ · FIZZ", title: "Fizz Out!", sub: "苏打冰蓝 + 青柠绿 + 汽水气泡", ctaText: "Clean", cta: "background:#0F172A;color:#D9F99D", phone: "background:linear-gradient(180deg,#A5F3FC,#fff);border:2px solid #06B6D4;border-radius:16px;color:#0F172A" },
      image: "assets/research_261229_12.jpg",
      css: ".fizz{background:linear-gradient(155deg,#67E8F9 0%,#FFFFFF 52%,#D9F99D 100%);color:#0F172A}"
    },
    /* ---------- 第 7 期定时调研（2026-12-29 · 个人热点专场）新增 ---------- */
    {
      id: "sty-wifi-cafe", name: "咖啡馆移动办公 · 暖拿铁信号绿", en: "Café Remote Hotspot", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 7,
      products: ["hotspot", "screen"],
      palette: [{ hex: "#F7F1E5", role: "暖拿铁米白" }, { hex: "#10B981", role: "连接翡翠绿" }, { hex: "#2C221E", role: "咖啡深棕字" }, { hex: "#FFFFFF", role: "洁白设备卡" }],
      fonts: "干净现代无衬线深棕主标题（Work anywhere. Stay online.）+ 翡翠绿圆角胶囊眉标（1-TAP HOTSPOT）",
      texture: "阳光木桌暖拿铁背景 + 背后柔和翡翠绿 Wi-Fi 扇形扩散波（mo-wifi-arcs）+ 极简线条笔记本/平板虚线连线",
      phone: "Android 居中挖孔直屏立于咖啡木桌前，屏内亮白个人热点 UI：醒目翡翠绿大电源开关 ON + Hotspot Active + 3 Devices Connected",
      layout: { v: "上绿胶囊与双行深棕大字，中左右笔记本/平板虚线连向真机，下真机立于木桌", h: "左 46% 标题与笔记本/平板连线动效，右 54% 真机一键开热点实演", s: "翡翠信号扇形波居中扩散，真机居中偏下" },
      timeline: [["0–2.4s", "暖阳咖啡桌背景展开，痛点切入后大字「Work anywhere. Stay online.」浮现"], ["2.4–5.5s", "手指轻点真机翡翠绿大开关（mo-tap-ripple），背后 Wi-Fi 弧逐层点亮（mo-wifi-arcs）"], ["5.5–13s", "演示本品真实一键开热点、连接笔记本与平板多设备列表录屏（mo-device-link）"], ["13–16s", "「3 Devices Connected」状态卡片停稳 1.6s"], ["16–18s", "翡翠绿胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-wifi-arcs", "mo-device-link", "mo-tap-ripple", "mo-stagger-up"], terms: ["lt-signal-ripple", "lt-architectural-shadow", "rh-hold"],
      avoid: "不承诺免费流量或突破运营商限速；保持自然阳光生活感，避免生硬暗底。",
      summary: "暖拿铁阳光木桌 + 翡翠绿 Wi-Fi 扇形信号波 + 笔记本/平板虚线秒连，精准打透移动办公断网救星场景。",
      scenes: "个人热点咖啡馆/远程办公/多设备共享买量",
      imgDesc: "Vertical 9:16 warm sunlit café remote-work Personal Hotspot ad on creamy latte beige with emerald-green radiating Wi-Fi arcs connecting floating laptop and tablet icons to a front-facing Android punch-hole phone displaying a bright emerald ON toggle switch, 'Hotspot Active', and '3 Devices Connected'.",
      source: { name: "Lifestyle Remote Work / 移动办公场景买量美学", url: "https://dribbble.com/tags/wifi-app" },
      preview: { bg: "#F7F1E5", ink: "#2C221E", label: "1-TAP · HOTSPOT", title: "Stay Online.", sub: "暖拿铁 + 翡翠绿信号波 + 多设备", ctaText: "Turn On", cta: "background:#10B981;color:#fff", phone: "background:#fff;border:2px solid #10B981;border-radius:16px;color:#10B981" },
      image: "assets/research_261229_13.jpg",
      css: ".cafe-bg{background:#F7F1E5;color:#2C221E}.wifi-green{color:#10B981}"
    },
    {
      id: "sty-signal-pop", name: "极速脉冲波 · 亮紫电光黄", en: "Electric Violet Signal Pop", category: "高燃排版", tier: "S", date: "2026-12-29", batch: 7,
      products: ["hotspot", "cleaner"],
      palette: [{ hex: "#F8FAFC", role: "纯净亮白底" }, { hex: "#7C3AED", role: "活力电光紫" }, { hex: "#FDE047", role: "高能柠檬黄" }, { hex: "#0F172A", role: "深墨大字" }],
      fonts: "高能粗体深墨全大写主标题（INSTANT WI-FI. ANYWHERE.）+ 亮紫圆角胶囊眉标（FAST HOTSPOT SHARE）",
      texture: "纯净亮白底 + 中心爆发的电光紫与柠檬黄放射状几何光线、半调网点与巨型紫色 Wi-Fi 信号弧",
      phone: "银色 Android 居中挖孔直屏居中，屏内发光紫色大 Wi-Fi 图标、ON · 5GHz Ready 状态与亮紫 Share Network 按钮",
      layout: { v: "上亮紫胶囊与撞击大字，中下放射紫黄脉冲波托起亮色真机", h: "左 46% 巨字与紫色信号脉冲，右 54% 亮色真机实演共享网络", s: "放射紫黄波满铺，真机居中" },
      timeline: [["0–2s", "紫黄放射信号波炸开，主标题「INSTANT WI-FI. ANYWHERE.」弹性砸入"], ["2–5s", "真机弹出，中央亮紫 Wi-Fi 按钮按下触发同心脉冲波"], ["5–13s", "演示本品真实热点开启、5GHz 切换与流量统计界面录屏"], ["13–16s", "「ON · 5GHz Ready」高亮停稳 1.6s"], ["16–18s", "亮紫底白字 CTA 胶囊流光，停稳 ≥2s"]],
      motions: ["mo-wifi-arcs", "mo-spring-pop", "mo-color-wipe", "mo-shimmer-cta"], terms: ["lt-signal-ripple", "rh-beat-sync", "cam-snap-zoom"],
      avoid: "不虚标具体下载速率（如禁止编造 1000Mbps）；放射几何线保持在手机背后，不干扰屏幕文字。",
      summary: "纯净白底 + 电光紫与柠檬黄放射信号波，高能量高截停力的个人热点爆款买量视觉。",
      scenes: "个人热点强截停首帧、年轻用户极速分享网络买量",
      imgDesc: "Vertical 9:16 high-energy bright vibrant pop Personal Hotspot ad on off-white canvas with electric violet and lemon yellow radiating Wi-Fi fan waves, bold headline 'INSTANT WI-FI. ANYWHERE.', silver Android punch-hole phone displaying glowing violet Wi-Fi icon, 'ON · 5GHz Ready', and 'Share Network' button.",
      source: { name: "Vibrant Pop Signal Graphics / 高截停信息流美学", url: "https://www.behance.net/search/projects/wifi%20motion" },
      preview: { bg: "#F8FAFC", ink: "#0F172A", label: "FAST · 5GHZ", title: "Instant Wi-Fi.", sub: "亮白 + 电光紫 + 柠檬黄放射波", ctaText: "Share", cta: "background:#7C3AED;color:#fff", phone: "background:#fff;border:2.5px solid #7C3AED;border-radius:16px;color:#7C3AED;box-shadow:0 16px 32px rgba(124,58,237,.22)" },
      image: "assets/research_261229_14.jpg",
      css: ".sig-purple{background:#7C3AED;color:#fff}.sig-yellow{color:#FDE047}"
    },
    {
      id: "sty-airport-board", name: "机场登机口 · 旅途不断网", en: "Airport Terminal Signage", category: "现代科技", tier: "S", date: "2026-12-29", batch: 7,
      products: ["hotspot", "watermark"],
      palette: [{ hex: "#EEF2F6", role: "航空银白底" }, { hex: "#0284C7", role: "国际航空蓝" }, { hex: "#F59E0B", role: "登机牌警示黄" }, { hex: "#0F172A", role: "航站深墨字" }],
      fonts: "机场导视系统无衬线粗体（SKIP SLOW AIRPORT WI-FI.）+ 黄底黑字登机口眉标（TRAVEL HOTSPOT · GATE A1）",
      texture: "清爽航空银白底 + 顶部国际航空蓝导视横条 + 细刻度网格 + 悬浮状态卡（Laptop Connected / Data Limit: 2 GB）",
      phone: "Android 居中挖孔直屏居中，屏内浅色 Private Hotspot ON 界面与清晰信号强度格，左右悬浮已连接设备与流量限额卡",
      layout: { v: "顶航空蓝导视条，上登机黄眉标与大字，下真机配两张错层状态卡", h: "左 46% 导视大字与痛点对比分屏（cam-split-screen），右 54% 真机与流量限额卡片", s: "导视条置顶，真机居中配左右状态卡" },
      timeline: [["0–2.4s", "痛点对比开场（公共 Wi-Fi 转圈 vs 私人热点秒连），机场导视大字切入"], ["2.4–5.5s", "真机亮屏开启 Private Hotspot ON，左右弹出 Laptop Connected 与 Data Limit: 2 GB 卡片"], ["5.5–13s", "演示本品真实热点开启、流量限额设定与自动关闭计时录屏"], ["13–16s", "「Data Limit」可控流量安全感卖点定格 1.6s"], ["16–18s", "登机黄底深墨字 CTA，停稳 ≥2s"]],
      motions: ["mo-stagger-up", "mo-device-link", "mo-progress-fill", "mo-lower-third"], terms: ["cam-split-screen", "cam-static-lock", "rh-hold"],
      avoid: "机场痛点仅表达公共 Wi-Fi 慢/不稳定，不夸大黑客攻击恐吓；流量限额功能以本品真实具备为准。",
      summary: "航空银白 + 国际航空蓝 + 登机黄导视牌美学，直击差旅/机场公共 Wi-Fi 卡顿痛点。",
      scenes: "个人热点差旅/机场/高铁场景、流量限额与多设备管理卖点",
      imgDesc: "Vertical 9:16 bright airport terminal signage Personal Hotspot ad on aviation silver-white with international blue header bar, yellow tag 'TRAVEL HOTSPOT · GATE A1', bold dark-navy headline 'SKIP SLOW AIRPORT WI-FI.', front-facing Android phone displaying light-mode 'Private Hotspot ON' UI with floating 'Laptop Connected' and 'Data Limit: 2 GB' cards.",
      source: { name: "Airport Wayfinding Signage / 航空导视系统设计", url: "https://www.behance.net/search/projects/airport%20signage%20design" },
      preview: { bg: "#EEF2F6", ink: "#0F172A", label: "GATE A1 · TRAVEL", title: "Skip Slow Wi-Fi.", sub: "航空银白 + 航空蓝 + 登机黄", ctaText: "Connect", cta: "background:#F59E0B;color:#0F172A;border-radius:6px", phone: "background:#fff;border:2px solid #0284C7;border-radius:14px;color:#0284C7", deco: "grid", dc: "rgba(2,132,199,.07)" },
      image: "assets/research_261229_15.jpg",
      css: ".air-bar{background:#0284C7;color:#fff}.air-tag{background:#F59E0B;color:#0F172A;font-weight:800}"
    },
    {
      id: "sty-cyber-radar", name: "全息信号雷达 · 极速夜航", en: "Holographic Signal Radar", category: "暗场科技", tier: "S", date: "2026-12-29", batch: 7,
      products: ["hotspot", "cleaner"],
      palette: [{ hex: "#071324", role: "深海午夜蓝" }, { hex: "#06B6D4", role: "全息雷达青" }, { hex: "#F8FAFC", role: "主字纯白" }, { hex: "#0F2942", role: "遥测网格线" }],
      fonts: "硬核全大写纯白标题（FULL SPEED. EVERY DEVICE.）+ 等宽发光青色眉标（HOTSPOT RADAR // 5GHZ）",
      texture: "深海午夜蓝遥测底 + 同心发光青色雷达扫描环 + 轨道设备光点，科技极速感拉满（本期唯一暗色备选）",
      phone: "Android 居中挖孔直屏正面居中，深色屏内青色圆形信号/速度仪表盘、Active · 5GHz Band 状态与已连接设备列表",
      layout: { v: "上雷达眉标与大字，中下同心全息雷达环托起深色真机", h: "左 46% 雷达大字与设备节点拓扑，右 54% 真机实时连接演示", s: "青色雷达环满铺居中，真机压阵" },
      timeline: [["0–2.4s", "青色雷达扇形扫描一圈点亮 3 枚设备光点，大字「FULL SPEED. EVERY DEVICE.」浮现"], ["2.4–5.5s", "真机推近，屏幕圆形青色仪表环平滑填满"], ["5.5–13s", "演示本品真实热点开关、频段选择与已连接设备管理录屏"], ["13–16s", "稳定连接状态与设备数定格 1.6s"], ["16–18s", "发光青色 CTA 胶囊，停稳 ≥2s"]],
      motions: ["mo-orbit", "mo-progress-fill", "mo-wifi-arcs", "mo-number-roll"], terms: ["lt-glow", "cam-push-in", "rh-hold"],
      avoid: "演示速率读数须符合实际网络环境或采用通用信号强度，严禁编造不实网速承诺。",
      summary: "深海午夜蓝 + 发光青色全息雷达环 + 设备轨道光点，适合个人热点科技感/多设备稳定管理方向。",
      scenes: "个人热点硬核科技向、5GHz 稳定连接与设备监控卖点",
      imgDesc: "Vertical 9:16 holographic signal radar Personal Hotspot ad on deep midnight ocean blue with glowing cyan concentric radar sweep rings, white headline 'FULL SPEED. EVERY DEVICE.', and a front-facing Android phone displaying a dark cyan circular dial and 'Active · 5GHz Band' UI.",
      source: { name: "Telemetry Radar HUD / 科技仪表视觉趋势", url: "https://dribbble.com/tags/radar-ui" },
      preview: { bg: "radial-gradient(60% 60% at 50% 55%,rgba(6,182,212,.22),transparent 70%),#071324", ink: "#F8FAFC", label: "RADAR · 5GHZ", title: "Full Speed.", sub: "深海午夜蓝 + 青色全息雷达环", ctaText: "Launch", cta: "background:#06B6D4;color:#071324", phone: "background:#0B1E36;border:1.5px solid #06B6D4;border-radius:16px;color:#06B6D4;box-shadow:0 0 28px rgba(6,182,212,.3)", font: "mono" },
      image: "assets/research_261229_18.jpg",
      css: ".radar{background:#071324;color:#F8FAFC}.radar-ring{border:1.5px solid rgba(6,182,212,.45);border-radius:50%}"
    },
    /* ---------- 第 8 期定时调研（2026-12-29）新增 ---------- */
    {
      id: "sty-camp-signal", name: "露营房车 · 户外满格信号", en: "Off-Grid Camp Signal", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 8,
      products: ["hotspot", "watermark"],
      palette: [{ hex: "#D8F3DC", role: "森林薄荷天空" }, { hex: "#FFFDF7", role: "暖阳奶油底" }, { hex: "#FF7B54", role: "营地暖阳橘" }, { hex: "#1B4332", role: "深松林绿字" }],
      fonts: "明快饱满深松林绿无衬线主标题（Full signal. Even off-grid.）+ 暖阳橘圆角胶囊眉标（CAMP & ROAD HOTSPOT）",
      texture: "扁平插画风露营场景（松林、远山、暖橘帐篷、房车）+ 拱形双色绿橘 Wi-Fi 信号弧跨越帐篷上方",
      phone: "银色 Android 居中挖孔直屏居中置底，亮色屏内展示 Hotspot ON · Strong Signal、大尺寸暖橘信号键与 2 Devices Connected",
      layout: { v: "上橘胶囊与深绿大字，中露营插画与巨型信号弧，下居中真机", h: "左 46% 露营插画、信号弧与标题，右 54% 真机一键开热点实演", s: "露营场景满铺背景，真机压在草地前景" },
      timeline: [["0–2.4s", "户外露营插画层层展开，暖橘绿 Wi-Fi 信号弧从帐篷顶逐层亮起（mo-wifi-arcs）"], ["2.4–5.5s", "真机升起，点击暖橘信号键开启 Strong Signal"], ["5.5–13s", "演示本品真实个人热点开启、多设备连接与信号状态录屏"], ["13–16s", "「2 Devices Connected」设备列表定格 1.6s"], ["16–18s", "暖阳橘 CTA 胶囊，停稳 ≥2s"]],
      motions: ["mo-wifi-arcs", "mo-device-link", "mo-spring-pop", "mo-stagger-up"], terms: ["lt-signal-ripple", "cam-slow-drift", "rh-hold"],
      avoid: "不承诺在无运营商基站信号区域凭空上网，文案聚焦“户外旅途/露营随时共享稳定热点”。",
      summary: "薄荷森绿 + 暖阳橘露营插画 + 拱形信号弧，高情绪价值切中自驾游/露营不断网场景。",
      scenes: "个人热点户外/露营/自驾游买量、水印相机户外旅行",
      imgDesc: "Vertical 9:16 outdoor camping & road-trip lifestyle flat-vector Personal Hotspot ad on mint-sage to cream sky with pine trees, warm-orange tent, camper van, green-orange Wi-Fi arcs, forest-green headline 'Full signal. Even off-grid.', and a silver Android punch-hole phone showing 'Hotspot ON · Strong Signal' and '2 Devices Connected'.",
      source: { name: "Outdoor Flat Vector Illustration / 露营生活插画趋势", url: "https://dribbble.com/tags/camping-illustration" },
      preview: { bg: "linear-gradient(180deg,#D8F3DC,#FFFDF7)", ink: "#1B4332", label: "CAMP · HOTSPOT", title: "Full Signal.", sub: "薄荷森绿 + 暖橘帐篷 + 信号弧", ctaText: "Turn On", cta: "background:#FF7B54;color:#fff", phone: "background:#fff;border:2px solid #1B4332;border-radius:16px;color:#FF7B54" },
      image: "assets/research_261229_19.jpg",
      css: ".camp-sky{background:linear-gradient(180deg,#D8F3DC 0%,#FFFDF7 100%);color:#1B4332}"
    },
    {
      id: "sty-candy-module", name: "糖果积木块 · 模块化流水线", en: "Candy Modular Blocks", category: "现代科技", tier: "S", date: "2026-12-29", batch: 8,
      products: ["clicker", "screen"],
      palette: [{ hex: "#F9FAFB", role: "纯净乳白底" }, { hex: "#38BDF8", role: "糖果天蓝块" }, { hex: "#FB923C", role: "活力蜜橘块" }, { hex: "#A78BFA", role: "薰衣草紫块" }, { hex: "#0F172A", role: "深墨大字" }],
      fonts: "超大深墨几何粗体左对齐三行标语（SNAP. CLICK. DONE.）+ 天蓝胶囊眉标 + 积木块正面清晰白字步骤",
      texture: "纯净乳白棚拍空间 + 3 枚高光泽 3D 拼插式糖果色乐高积木块（1. Target → 2. 100ms → 3. Repeat），触感 Q 弹明快",
      phone: "Android 居中挖孔直屏位于右侧，纯净白底点阵画布展示 1/2 天蓝与薰衣草紫靶心、Interval 100ms 与蜜橘 START 按钮（点击器仅做 16:9 横版）",
      layout: { v: "仅用于非点击器竖版：上三枚糖果积木拼插，下亮白真机", h: "点击器标准 16:9 横版：左 48% 巨字 + 3 枚拼插糖果积木块，右 52% 亮白真机演示点击靶点与 START", s: "积木块托底，真机居中偏右" },
      timeline: [["0–2.2s", "3 枚糖果积木块从上方弹性落位咔哒拼合（mo-spring-pop），三行大字逐行出现"], ["2.2–5s", "右侧亮白真机浮现，对应 1/2 号彩色靶心按积木顺序点亮"], ["5–13s", "演示本品真实自动点击与 100ms 间隔配置录屏"], ["13–16s", "蜜橘 START 按钮流光 + 流畅执行成果定格 1.6s"], ["16–18s", "糖果三色点缀 CTA 停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-tap-ripple", "mo-stagger-up", "mo-shimmer-cta"], terms: ["lt-soft-shadow", "cam-static-lock", "rh-beat-sync"],
      avoid: "点击器严格只做 16:9 横版；严禁游戏、社媒点赞、领金币暗示；保持棚拍亮白洁净，不压暗底。",
      summary: "纯净乳白棚拍 + 天蓝/蜜橘/薰衣草紫 3D 拼插积木块，把自动点击步骤变得像拼积木一样简单亲切。",
      scenes: "点击器 16:9 横版极简教学与大众买量、多步骤工具可视化",
      imgDesc: "Horizontal 16:9 bright candy-colored tactile modular building-block Auto Clicker ad on pearl-white canvas, bold headline 'SNAP. CLICK. DONE.' and three glossy 3D interlocking blocks (sky blue '1. Target', tangerine '2. 100ms', lavender '3. Repeat') on left, front-facing Android phone on right displaying bright light-mode auto-clicker UI.",
      source: { name: "3D Tactile Modular Blocks / 糖果色立体 UI 趋势", url: "https://dribbble.com/tags/3d-blocks" },
      preview: { bg: "#F9FAFB", ink: "#0F172A", label: "MODULAR · 100MS", title: "Snap & Tap.", sub: "天蓝 + 蜜橘 + 薰衣草紫积木块", ctaText: "START", cta: "background:#FB923C;color:#fff;border-radius:8px", phone: "background:#fff;border:2px solid #38BDF8;border-radius:16px;color:#A78BFA;box-shadow:0 16px 32px rgba(56,189,248,.18)" },
      image: "assets/research_261229_20.jpg",
      css: ".lego-b{background:#38BDF8}.lego-o{background:#FB923C}.lego-p{background:#A78BFA}"
    },
    {
      id: "sty-papercut-hills", name: "剪纸层叠山峦 · 晨雾纸艺", en: "Layered Papercut Hills", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 8,
      products: ["screen", "couple"],
      palette: [{ hex: "#E0F2FE", role: "晨雾浅天蓝" }, { hex: "#A7F3D0", role: "鼠尾草纸绿" }, { hex: "#FEF3C7", role: "暖杏前景纸" }, { hex: "#1E293B", role: "静谧深岩字" }],
      fonts: "舒缓精致深岩蓝无衬线主标题（Unplug. Breathe easy.）+ 鼠尾草绿大字距眉标（SCREEN BALANCE）",
      texture: "手工哑光彩纸层层叠放的 3D 剪纸山峦，每层边缘自带柔和立体纸艺投影（lt-paper-drop），呈现极致松弛景深",
      phone: "哑光白 Android 居中挖孔直屏轻柔嵌在暖杏色前景纸山之间，屏内极简 40:00 Mindful Break 鼠尾草绿圆环",
      layout: { v: "上晨雾蓝天与舒缓大字，中下 4 层剪纸山峦柔和环抱真机", h: "左 45% 剪纸山峦视差与标题，右 55% 纸山前景托起真机演示", s: "剪纸山谷居中嵌真机，留足上方晨雾呼吸空间" },
      timeline: [["0–2.6s", "4 层彩色剪纸山峦错峰视差滑入（mo-paper-parallax），主标题柔淡浮现"], ["2.6–5.5s", "哑光白真机从暖杏纸山后缓缓升起，40:00 专注圆环优雅填充"], ["5.5–13s", "演示本品真实屏幕平衡、定时休息与免打扰设置录屏"], ["13–16s", "今日专注平衡时长卡片停稳 1.6s"], ["16–18s", "鼠尾草绿胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-paper-parallax", "mo-progress-fill", "mo-blur-in", "mo-stagger-up"], terms: ["lt-paper-drop", "cam-parallax", "rh-hold"],
      avoid: "纸张色调保持低饱和柔和过渡，切忌高饱和刺眼色；动效节奏舒缓不跳切。",
      summary: "手工多层彩色剪纸山峦 + 细腻纸艺投影，打造治愈高级、自带空间纵深的亮色屏幕控制美学。",
      scenes: "屏幕控制戒刷屏/正念休息/睡前放松、治愈生活类品牌片",
      imgDesc: "Vertical 9:16 delicate 3D layered matte pastel papercut hills key visual transitioning from pale sky-mist blue through sage-mint hills to warm apricot-cream foreground paper layers with soft directional shadows, headline 'Unplug. Breathe easy.', and a matte-white Android phone displaying '40:00 Mindful Break' sage ring.",
      source: { name: "3D Layered Papercut Art / 手工纸艺视觉趋势", url: "https://www.behance.net/search/projects/paper%20cut%20illustration" },
      preview: { bg: "linear-gradient(180deg,#E0F2FE 0%,#A7F3D0 55%,#FEF3C7 100%)", ink: "#1E293B", label: "SCREEN · PAPER", title: "Breathe.", sub: "多层彩色剪纸山峦 + 纸艺投影", ctaText: "Unplug", cta: "background:#1E293B;color:#FEF3C7", phone: "background:#FFFDF9;border:2px solid #86EFAC;border-radius:18px;color:#1E293B" },
      image: "assets/research_261229_21.jpg",
      css: ".paper-layer{filter:drop-shadow(0 -8px 14px rgba(30,41,59,.12))}"
    },
    {
      id: "sty-podcast-neon", name: "霓虹播客棚 · 紫青双色棚灯", en: "Neon Podcast Studio", category: "暗场科技", tier: "S", date: "2026-12-29", batch: 8,
      products: ["prompter", "cleaner"],
      palette: [{ hex: "#120B1E", role: "深邃播客紫黑" }, { hex: "#EC4899", role: "霓虹品红棚灯" }, { hex: "#06B6D4", role: "电光青声波" }, { hex: "#FFFFFF", role: "台词纯白" }],
      fonts: "高冲击粗体纯白标题（NEVER LOSE YOUR LINE.）+ 发光品红胶囊眉标（PODCAST & REELS）",
      texture: "播客录音棚暗紫底 + 两侧品红/电光青双色柔雾棚灯轮廓光 + 远景吸音棉微纹（本期唯一深色备选）",
      phone: "Android 居中挖孔直屏居中展示戴耳机博主口播录制，顶部清晰白字提词滚动 + 底部青色动态声波条",
      layout: { v: "上品红胶囊与巨字，中下真机播客录制界面配两侧紫青棚灯光晕", h: "左 46% 巨字与动态青色声波，右 54% 真机播客提词实演", s: "双色棚灯氛围满铺，真机居中" },
      timeline: [["0–2.2s", "紫青棚灯亮起，电光青声波随开场语跳动，大字「NEVER LOSE YOUR LINE.」切入"], ["2.2–5.5s", "真机推近，博主戴耳机从容直视镜头跟读顶部清晰白字台词"], ["5.5–13s", "演示本品真实悬浮提词、语速调节与声控滚动录屏"], ["13–16s", "「一条过」口播效率卖点定格 1.6s"], ["16–18s", "品红青渐变描边 CTA，停稳 ≥2s"]],
      motions: ["mo-karaoke-fill", "mo-eq-bars", "mo-lower-third", "mo-shimmer-cta"], terms: ["lt-glow", "lt-rim", "rh-beat-sync"],
      avoid: "霓虹光晕只留在手机外围氛围，屏幕内提词文字保持纯白高对比易读。",
      summary: "深紫黑录音棚 + 品红/电光青双色氛围棚灯 + 动态声波，精准切中短视频/播客创作者人群。",
      scenes: "提词器播客/短视频/口播达人投放、音频工具科技夜场",
      imgDesc: "Vertical 9:16 modern neon-lit podcast studio Teleprompter ad on deep plum-black illuminated by magenta-pink and electric-cyan dual rim studio lights, white headline 'NEVER LOSE YOUR LINE.', front-facing Android phone showing a smiling podcast creator with headphones, crisp white scrolling script lines, and glowing cyan audio bar.",
      source: { name: "Creator Podcast Studio / 霓虹双色棚灯美学", url: "https://dribbble.com/tags/podcast-ui" },
      preview: { bg: "radial-gradient(50% 60% at 15% 40%,rgba(236,72,153,.35),transparent),radial-gradient(50% 60% at 85% 60%,rgba(6,182,212,.35),transparent),#120B1E", ink: "#FFFFFF", label: "PODCAST · REELS", title: "On Script.", sub: "紫青双色棚灯 + 实时声波提词", ctaText: "Record", cta: "background:#EC4899;color:#fff", phone: "background:#1C122E;border:1.5px solid #06B6D4;border-radius:16px;color:#06B6D4" },
      css: ".pod-bg{background:radial-gradient(circle at 20% 35%,rgba(236,72,153,.35),transparent 50%),radial-gradient(circle at 80% 65%,rgba(6,182,212,.35),transparent 50%),#120B1E}"
    },
    /* ---------- 第 9 期定时调研（2026-12-29 · 纯视觉风格专场 6 套）新增 ---------- */
    {
      id: "sty-nordic-quilt", name: "北欧织物拼块 · 暖亚麻几何", en: "Nordic Geometric Quilt", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 9,
      products: ["hotspot", "couple", "screen"],
      palette: [{ hex: "#FAF5EB", role: "奶油亚麻底" }, { hex: "#0E7490", role: "峡湾青" }, { hex: "#EAB308", role: "芥末黄" }, { hex: "#DC2626", role: "砖红点缀" }, { hex: "#134E4A", role: "深松青字" }],
      fonts: "圆润克制深松青无衬线主标题（Share Wi-Fi in style.）+ 芥末黄胶囊眉标（NORDIC HOTSPOT）",
      texture: "暖奶油亚麻底 + 北欧中世纪风格纯平几何拼块（半圆、拱形、圆角方块）错落拼接，温暖高级不俗气",
      phone: "珍珠白 Android 居中挖孔直屏居中叠放，屏内暖白个人热点 UI 配峡湾青 ON 开关与 3 Devices Connected",
      layout: { v: "上芥末黄眉标与深青大字，背后北欧几何拼块环抱，下居中真机", h: "左 46% 北欧几何拼块与标题，右 54% 亮白真机多设备共享演示", s: "几何拼块铺底四边，真机居中" },
      timeline: [["0–2.4s", "奶油亚麻底展开，峡湾青/芥末黄/砖红几何块错峰滑入拼合，标题浮现"], ["2.4–5.5s", "珍珠白真机升起，一键打开峡湾青热点开关（mo-wifi-arcs）"], ["5.5–13s", "演示本品真实个人热点开启与多设备连接管理录屏"], ["13–16s", "「3 Devices Connected」暖白状态卡停稳 1.6s"], ["16–18s", "峡湾青 CTA 胶囊，停稳 ≥2s"]],
      motions: ["mo-stagger-up", "mo-wifi-arcs", "mo-spring-pop", "mo-device-link"], terms: ["cam-static-lock", "lt-soft-shadow", "rh-hold"],
      avoid: "拼块保持哑光柔和色调，避免荧光高饱和破坏北欧温润质感。",
      summary: "奶油亚麻 + 峡湾青/芥末黄/砖红北欧几何拼布，把工具类 App 做出斯堪的纳维亚设计馆审美。",
      scenes: "个人热点品质生活向、情侣/屏幕控制高颜值品牌片",
      imgDesc: "Vertical 9:16 Scandinavian Nordic quilt geometric pattern Personal Hotspot ad on warm cream linen with fjord teal, mustard yellow, and brick coral geometric half-circles and arches, deep-teal headline 'Share Wi-Fi in style.', pearl-white Android punch-hole phone displaying teal ON toggle and '3 Devices Connected'.",
      source: { name: "Scandinavian Mid-Century Geometric Quilt 美学", url: "https://dribbble.com/tags/scandinavian-pattern" },
      preview: { bg: "#FAF5EB", ink: "#134E4A", label: "NORDIC · QUILT", title: "In Style.", sub: "亚麻白 + 峡湾青 + 芥末黄几何拼块", ctaText: "Share", cta: "background:#0E7490;color:#fff", phone: "background:#fff;border:2px solid #0E7490;border-radius:16px;color:#0E7490" },
      image: "assets/research_261229_22.jpg",
      css: ".nordic{background:#FAF5EB;color:#134E4A}"
    },
    {
      id: "sty-court-score", name: "网球场记分板 · 草地荧光黄", en: "Tennis Court Scoreboard", category: "高燃排版", tier: "S", date: "2026-12-29", batch: 9,
      products: ["clicker", "hotspot"],
      palette: [{ hex: "#15803D", role: "温网草地绿" }, { hex: "#FFFFFF", role: "球场白边线" }, { hex: "#D9F99D", role: "网球荧光黄" }, { hex: "#0F172A", role: "记分牌深黑" }],
      fonts: "锐利运动几何粗体纯白大字（SET THE PACE. HIT EVERY BEAT.）+ 等宽网球记分牌读数（INTERVAL 100MS · COUNT 040）",
      texture: "明快阳光草地绿底 + 极简白色球场几何边线 + 荧光网球黄记分牌眉标，清爽利落、节拍感十足",
      phone: "Android 居中挖孔直屏位于右侧，亮白自动点击 UI 配 1/2 靶心、Interval 100ms 与草地绿 START 键（点击器仅做 16:9 横版）",
      layout: { v: "仅用于非点击器竖版：上记分牌读数与大字，下真机居中", h: "点击器标准 16:9 横版：左 48% 荧光黄眉标、巨字与等宽记分牌，右 52% 球场白线托起亮白真机", s: "球场白线居中构图，真机压阵" },
      timeline: [["0–2s", "球场白线利落划出，荧光黄眉标与大字按节拍砸入"], ["2–5s", "左侧等宽记分牌跳动就绪，右侧真机 1/2 靶心依次亮起"], ["5–13s", "演示本品真实自动点击与 100ms 间隔执行，左侧 COUNT 同步跳增（mo-number-roll）"], ["13–16s", "「INTERVAL 100MS · COUNT 040」记分牌定格 1.6s"], ["16–18s", "荧光黄底深墨字 CTA，停稳 ≥2s"]],
      motions: ["mo-number-roll", "mo-tap-ripple", "mo-mask-wipe", "mo-shimmer-cta"], terms: ["rh-beat-sync", "cam-static-lock", "rh-hold"],
      avoid: "点击器严格只做 16:9 横版；严禁任何游戏画面、社媒点赞、领金币暗示，仅用运动计时器与球场几何线条。",
      summary: "温网草地绿 + 球场白线 + 网球荧光黄记分牌，把点击器的精准节拍做出阳光明快的运动极简风。",
      scenes: "点击器 16:9 横版节拍/计数演示、个人热点极速流畅卖点",
      imgDesc: "Horizontal 16:9 Wimbledon grass-court emerald green and lime-yellow scoreboard Auto Clicker key visual with crisp white court boundary lines, headline 'SET THE PACE. HIT EVERY BEAT.', 'INTERVAL 100MS · COUNT 040' readout on left, front-facing Android punch-hole phone on right displaying bright light-mode auto-clicker UI.",
      source: { name: "Tennis Court Minimalism / 运动记分板平面美学", url: "https://www.behance.net/search/projects/tennis%20branding" },
      preview: { bg: "#15803D", ink: "#FFFFFF", label: "COURT · 100MS", title: "Hit Every Beat.", sub: "温网草地绿 + 白边线 + 荧光黄记分", ctaText: "START", cta: "background:#D9F99D;color:#0F172A;border-radius:6px", phone: "background:#fff;border:2px solid #D9F99D;border-radius:14px;color:#15803D", font: "mono" },
      image: "assets/research_261229_23.jpg",
      css: ".court{background:#15803D;color:#fff}.score{background:#D9F99D;color:#0F172A;font-family:'JetBrains Mono',monospace}"
    },
    {
      id: "sty-watercolor-wash", name: "水彩晨露 · 湿画法柔晕", en: "Watercolor Morning Wash", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 9,
      products: ["screen", "couple"],
      palette: [{ hex: "#FFFFFF", role: "冷压水彩纸" }, { hex: "#DDD6FE", role: "淡薰衣草紫" }, { hex: "#CFFAFE", role: "晨露浅青" }, { hex: "#FCE7F3", role: "樱花粉晕" }, { hex: "#312E81", role: "深靛青字" }],
      fonts: "轻盈雅致深靛青人文无衬线主标题（Soften your screen time.）+ 大字距极细眉标（GENTLE FOCUS）",
      texture: "纹理冷压白水彩纸 + 湿画法透明水彩渗色（淡紫、晨露青、樱花粉柔和交融），自带手工艺术呼吸感",
      phone: "珍珠白 Android 居中挖孔直屏轻悬在水彩晕染中央，屏内浅色 30:00 Calm Session 淡紫进度环",
      layout: { v: "上留白水彩晕染与标题，中下珍珠白真机轻盈悬浮", h: "左 46% 水彩晕染标题与情绪句，右 54% 珍珠白真机专注演示", s: "水彩团块居中晕开，真机居中" },
      timeline: [["0–2.6s", "三团透明水彩在纸面缓缓晕开（lt-soft-pastel-bloom），深靛标题柔和浮现"], ["2.6–5.5s", "珍珠白真机温和淡入，30:00 淡紫圆环平滑闭合"], ["5.5–13s", "演示本品真实专注时段与柔和屏控提醒录屏"], ["13–16s", "「Calm Session」完成画面停稳 1.6s"], ["16–18s", "深靛青柔和胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-progress-fill", "mo-phone-float"], terms: ["lt-soft-pastel-bloom", "cam-slow-drift", "rh-hold"],
      avoid: "水彩边保持透明柔淡，不加重暗底；主体文字锁定深靛青确保高对比可读。",
      summary: "冷压白水彩纸 + 淡紫/晨露青/樱花粉湿画法渗色，极致温柔治愈的艺术感亮色视觉。",
      scenes: "屏幕控制温柔防沉迷/睡前护眼、情侣纪念日治愈系",
      imgDesc: "Vertical 9:16 delicate wet-on-wet pastel watercolor wash Screen Control ad on textured cold-press white watercolor paper washed with pale lavender, morning-dew aqua, and blush sakura blooms, dark-indigo headline 'Soften your screen time.', floating pearl-white Android punch-hole phone displaying '30:00 Calm Session'.",
      source: { name: "Wet-on-Wet Watercolor Editorial / 手工水彩平面趋势", url: "https://dribbble.com/tags/watercolor-ui" },
      preview: { bg: "radial-gradient(50% 50% at 25% 30%,#DDD6FE,transparent),radial-gradient(50% 50% at 75% 70%,#CFFAFE,transparent),#FFFFFF", ink: "#312E81", label: "WATERCOLOR · CALM", title: "Soften Time.", sub: "冷压水彩纸 + 淡紫/浅青湿画渗色", ctaText: "Focus", cta: "background:#312E81;color:#fff", phone: "background:#fff;border:1.5px solid #DDD6FE;border-radius:18px;color:#312E81" },
      image: "assets/research_261229_24.jpg",
      css: ".wc-paper{background:radial-gradient(circle at 20% 25%,rgba(221,214,254,.65),transparent 50%),radial-gradient(circle at 80% 75%,rgba(207,250,254,.75),transparent 55%),#fff}"
    },
    {
      id: "sty-french-cherry", name: "法式樱桃波点 · 奶油甜品盒", en: "French Cherry Patisserie", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 9,
      products: ["couple", "watermark"],
      palette: [{ hex: "#FEF9C3", role: "法式奶油黄" }, { hex: "#E11D48", role: "复古樱桃红" }, { hex: "#FFFDF7", role: "蕾丝奶油白" }, { hex: "#BE123C", role: "深玫红主字" }],
      fonts: "浪漫复古衬线大标题（Cherish every day.）+ 奶油白椭圆眉标（OUR STORY）",
      texture: "法式奶油黄波点底 + 四周蕾丝花边框 + 立体光泽红樱桃与小爱心贴纸，甜美精致的巴黎甜品礼盒感",
      phone: "珍珠白 Android 居中挖孔直屏，屏内花边奶油相框装入微笑情侣合照 + 樱桃红 520 Days Together 与纪念日胶囊",
      layout: { v: "蕾丝花边框包边，上樱桃红衬线大字，下珍珠白真机居中", h: "左 46% 奶油波点与大字/樱桃贴纸，右 54% 真机与花边纪念日小组件", s: "波点底满铺，真机居中" },
      timeline: [["0–2.4s", "奶油黄波点与花边框展开，小红樱桃弹跳登场，衬线大字浮现"], ["2.4–5.5s", "珍珠白真机升起，花边情侣合照卡片弹出，天数滚定 520 Days"], ["5.5–13s", "演示本品真实恋爱纪念日、主题皮肤与桌面小组件录屏"], ["13–16s", "「Anniversary · 12 Days」胶囊轻弹停稳 1.6s"], ["16–18s", "樱桃红胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-number-roll", "mo-stagger-up", "mo-shimmer-cta"], terms: ["lt-soft-shadow", "cam-overhead-flatlay", "rh-hold"],
      avoid: "波点保持细小疏朗，避免密集眩晕；文字统一用深樱桃红保证高对比。",
      summary: "法式奶油黄 + 樱桃红波点与蕾丝花边框，浪漫复古、辨识度拉满的巴黎甜品盒情侣风。",
      scenes: "情侣倒数日节日/恋爱打卡、水印相机复古可爱打卡",
      imgDesc: "Vertical 9:16 charming French patisserie cherry-red and butter-cream polka dot Couple Countdown ad on butter-cream yellow with scalloped lace border, glossy cherries and hearts, cherry-red serif headline 'Cherish every day.', pearl-white Android phone displaying a scalloped cream frame couple photo and '520 Days Together'.",
      source: { name: "French Patisserie Packaging / 复古波点礼盒平面设计", url: "https://dribbble.com/tags/patisserie" },
      preview: { bg: "#FEF9C3", ink: "#BE123C", label: "OUR STORY · CHERRY", title: "Cherish.", sub: "奶油黄波点 + 樱桃红 + 花边框", ctaText: "Count", cta: "background:#E11D48;color:#fff", phone: "background:#FFFDF7;border:2px solid #E11D48;border-radius:18px;color:#E11D48", font: "serif", deco: "dots", dc: "rgba(225,29,72,.28)" },
      image: "assets/research_261229_25.jpg",
      css: ".cherry-dots{background-color:#FEF9C3;background-image:radial-gradient(#E11D48 2px,transparent 2.2px);background-size:24px 24px}"
    },
    {
      id: "sty-botanical-archive", name: "植物标本图鉴 · 博物学档案", en: "Botanical Fieldbook Archive", category: "印刷版画", tier: "S", date: "2026-12-29", batch: 9,
      products: ["watermark", "screen"],
      palette: [{ hex: "#FBF8F1", role: "古籍博物白" }, { hex: "#365314", role: "森林橄榄绿" }, { hex: "#D6CFC0", role: "压花纸纹" }, { hex: "#1A2E05", role: "深苔墨字" }],
      fonts: "典雅博物学衬线大标题（Field notes, dated.）+ 等宽图版编号（PLATE NO. 042 / SPECIMEN LOG // GPS）",
      texture: "暖白古籍档案纸 + 极细双层橄榄绿边框 + 四角手绘植物标本线稿（蕨叶/银杏），极具博物馆典藏公信力",
      phone: "银色 Android 居中挖孔直屏居中，满屏清晰展示阳光森林小径实拍 + 底部精致橄榄绿双框时间/坐标铭牌",
      layout: { v: "双层橄榄绿细框包边，上衬线大字与标本线稿，下真机实拍居中", h: "左 46% 博物学图版大字、编号与线稿，右 54% 真机户外实拍水印演示", s: "双细框居中，上字下机" },
      timeline: [["0–2.4s", "双层橄榄绿细框绘出，手绘植物线稿显现，衬线大字「Field notes, dated.」落定"], ["2.4–5.5s", "真机浮现，展示高清白天自然/户外实拍照片与底部标本铭牌水印"], ["5.5–13s", "演示本品真实拍照落印日期、经纬度与地点水印录屏"], ["13–16s", "底部橄榄绿时间坐标铭牌局部放大停稳 1.6s"], ["16–18s", "森林橄榄绿 CTA 胶囊，停稳 ≥2s"]],
      motions: ["mo-mask-wipe", "mo-stagger-up", "mo-highlight-box"], terms: ["lt-film-grain", "cam-push-in", "rh-hold"],
      avoid: "植物线稿保持极淡细线留白，绝对不压手机画面；实拍照片选自然光清晰风景或外勤场景。",
      summary: "博物学暖白档案纸 + 森林橄榄绿双细框 + 手绘植物标本线稿，把水印相机做出自然博物馆图鉴质感。",
      scenes: "水印相机户外徒步/自然记录/田野调查/旅行打卡",
      imgDesc: "Vertical 9:16 vintage botanical fieldbook archive Timestamp Camera ad on archival cream paper with forest-olive double rules, 'PLATE NO. 042', delicate pressed-leaf illustrations, serif headline 'Field notes, dated.', silver Android phone showing a sunlit forest trail photo with olive-and-cream timestamp & GPS stamp.",
      source: { name: "Botanical Specimen Plate / 博物学图鉴排版美学", url: "https://www.behance.net/search/projects/botanical%20editorial" },
      preview: { bg: "#FBF8F1", ink: "#1A2E05", label: "PLATE NO. 042", title: "Field Notes.", sub: "博物白纸 + 橄榄绿双框 + 标本线稿", ctaText: "Stamp", cta: "background:#365314;color:#FBF8F1", phone: "background:#fff;border:1.5px solid #365314;border-radius:14px;color:#365314", font: "serif", deco: "noise" },
      image: "assets/research_261229_26.jpg",
      css: ".botan-frame{background:#FBF8F1;border:2px solid #365314;outline:1px solid #365314;outline-offset:-8px;color:#1A2E05}"
    },
    {
      id: "sty-vinyl-sleeve", name: "黑胶唱片封套 · 复古 Hi-Fi", en: "Retro Vinyl Record Sleeve", category: "印刷版画", tier: "S", date: "2026-12-29", batch: 9,
      products: ["prompter", "cleaner"],
      palette: [{ hex: "#EA580C", role: "落日橘封套" }, { hex: "#181414", role: "黑胶深墨" }, { hex: "#FFFFFF", role: "瑞士大字白" }, { hex: "#FB923C", role: "电平暖橘" }],
      fonts: "瑞士风格超粗纯白专辑大字（CRYSTAL VOICE. PURE SOUND.）+ 等宽唱片边标（HI-FI // SIDE A）",
      texture: "经典落日橘与深墨拼色 12 寸唱片封套 + 顶部探出半边的光泽黑胶唱片纹路 + 复古细刻度线（本期唯一深色系）",
      phone: "Android 居中挖孔直屏居中压在封套上，深色屏内呈现清晰白字口播提词与底部暖橘音频频谱表",
      layout: { v: "上探出半张黑胶唱片，中瑞士大字封套，下居中真机展示台词与声波", h: "左 46% 唱片封套与大字，右 54% 黑胶探出背景托起真机音频/提词演示", s: "方形唱片封套天然契合 1:1，黑胶自顶部探出" },
      timeline: [["0–2.4s", "光泽黑胶唱片从落日橘封套顶部优雅滑出旋转，专辑大字砸入"], ["2.4–5.5s", "真机落位封套前方，底部暖橘音频电平表随人声起跳"], ["5.5–13s", "演示本品真实提词滚动录制或扬声器清澈声波还原录屏"], ["13–16s", "清晰音质/顺畅口播核心句定格 1.6s"], ["16–18s", "落日橘底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-eq-bars", "mo-karaoke-fill", "mo-mask-wipe", "mo-stagger-up"], terms: ["lt-film-grain", "rh-beat-sync", "rh-hold"],
      avoid: "唱片封套线条保持干净瑞士网格感，避免过度做旧变脏；提词屏内文字保证高对比纯白可读。",
      summary: "落日橘×深墨瑞士风格唱片封套 + 探出半边的光泽黑胶，极具辨识度的音频/口播文化大片感。",
      scenes: "提词器播客/口播录制、扬声器清洁 Hi-Fi 音质还原",
      imgDesc: "Vertical 9:16 retro Swiss hi-fi vinyl record sleeve key visual in sunset-tangerine and espresso-black with a glossy 12-inch vinyl record sliding halfway out the top, bold white headline 'CRYSTAL VOICE. PURE SOUND.', 'HI-FI // SIDE A', and a front-facing Android punch-hole phone displaying dark teleprompter lines and tangerine audio meter.",
      source: { name: "Swiss Jazz / Blue Note 唱片封套设计美学", url: "https://www.behance.net/search/projects/vinyl%20sleeve%20design" },
      preview: { bg: "linear-gradient(135deg,#EA580C 0 50%,#181414 50%)", ink: "#FFFFFF", label: "HI-FI · SIDE A", title: "Pure Sound.", sub: "落日橘封套 + 光泽黑胶唱片", ctaText: "Play", cta: "background:#EA580C;color:#fff;border-radius:4px", phone: "background:#181414;border:2px solid #EA580C;border-radius:14px;color:#FB923C", font: "display" },
      image: "assets/research_261229_27.jpg",
      css: ".vinyl-sleeve{background:#181414;border-top:6px solid #EA580C;color:#fff}"
    },
    /* ---------- 第 10 期定时调研（2026-12-29 · 纯视觉风格专场 6 套）新增 ---------- */
    {
      id: "sty-terrazzo", name: "意式水磨石 · 彩石家居风", en: "Italian Terrazzo Studio", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 10,
      products: ["hotspot", "screen", "couple"],
      palette: [{ hex: "#F8F6F2", role: "象牙水磨石底" }, { hex: "#2563EB", role: "钴蓝彩石" }, { hex: "#EA580C", role: "赤陶彩石" }, { hex: "#84CC16", role: "开心果绿" }, { hex: "#1E293B", role: "深炭主字" }],
      fonts: "俐落现代深炭无衬线主标题（Connect with craft.）+ 钴蓝胶囊眉标（PERSONAL HOTSPOT）",
      texture: "暖象牙水磨石台面底 + 散落几何彩石碎块（钴蓝、赤陶、开心果绿、鹅黄）+ 自然柔和桌面投影",
      phone: "银色 Android 居中挖孔直屏居中置放，亮白屏内展示个人热点 ON 开关、Wi-Fi 弧与 3 Devices Online 列表",
      layout: { v: "上钴蓝胶囊与双行大字，水磨石彩石环绕，下居中银色真机", h: "左 46% 标题与水磨石彩石特写，右 54% 真机多设备在线演示", s: "水磨石满铺，真机居中" },
      timeline: [["0–2.4s", "象牙水磨石台面展开，彩石碎块轻盈视差落位，主标题浮现"], ["2.4–5.5s", "银色真机浮现，打开钴蓝 ON 开关，Wi-Fi 弧逐层点亮（mo-wifi-arcs）"], ["5.5–13s", "演示本品真实热点开启与多设备在线列表录屏"], ["13–16s", "「3 Devices Online」清晰列表停稳 1.6s"], ["16–18s", "钴蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-wifi-arcs", "mo-stagger-up", "mo-device-link"], terms: ["cam-overhead-flatlay", "lt-soft-shadow", "rh-hold"],
      avoid: "彩石碎块保持疏朗留白，避免过密喧宾夺主；界面内保持纯白干净高对比。",
      summary: "暖象牙水磨石 + 钴蓝/赤陶/开心果绿几何彩石，兼具建筑质感与生活松弛感的高级亮色风。",
      scenes: "个人热点家居/咖啡馆共享、屏幕控制品质生活向",
      imgDesc: "Vertical 9:16 modern Italian terrazzo speckled stone Personal Hotspot ad on warm ivory terrazzo with cobalt blue, terracotta, pistachio green, and yellow chips, charcoal headline 'Connect with craft.', silver Android punch-hole phone displaying cobalt-blue ON toggle and '3 Devices Online'.",
      source: { name: "Italian Terrazzo Architecture / 现代水磨石平面美学", url: "https://dribbble.com/tags/terrazzo" },
      preview: { bg: "#F8F6F2", ink: "#1E293B", label: "TERRAZZO · STUDIO", title: "With Craft.", sub: "象牙水磨石 + 钴蓝/赤陶彩石", ctaText: "Connect", cta: "background:#2563EB;color:#fff", phone: "background:#fff;border:2px solid #2563EB;border-radius:16px;color:#2563EB", deco: "dots", dc: "rgba(37,99,235,.2)" },
      image: "assets/research_261229_28.jpg",
      css: ".terrazzo{background:#F8F6F2;color:#1E293B}"
    },
    {
      id: "sty-transit-map", name: "国际地铁线路图 · 站点路径", en: "Metro Transit Diagram", category: "现代科技", tier: "S", date: "2026-12-29", batch: 10,
      products: ["clicker", "hotspot"],
      palette: [{ hex: "#FFFFFF", role: "纯白地图底" }, { hex: "#0284C7", role: "地铁主线蓝" }, { hex: "#F97316", role: "换乘线路橙" }, { hex: "#10B981", role: "快线翡翠绿" }, { hex: "#0F172A", role: "深墨标题" }],
      fonts: "瑞士交通导视粗体全大写（MAP YOUR TAPS. RUN NON-STOP.）+ 翡翠绿胶囊 + 等宽图例（100MS · LOOP）",
      texture: "纯白画布 + 严格 45°/90° 交汇的蓝/橙/绿地铁粗线路 + 白芯黑边圆形站点编号（01 / 02 / 03），天生契合多点顺序路径",
      phone: "Android 居中挖孔直屏位于右侧，屏内以地铁站点连线方式直观呈现 1→2 点击路径、Interval 100ms 与橙色 START（点击器仅做 16:9 横版）",
      layout: { v: "仅用于非点击器竖版：上地铁线路图与大字，下真机", h: "点击器标准 16:9 横版：左 48% 路线大字与三色图例，右 52% 交汇地铁线穿引亮白真机实演", s: "三色地铁线路穿屏交汇，真机压阵" },
      timeline: [["0–2.2s", "蓝/橙/绿三条地铁线沿 45° 轨道高速绘制，01/02/03 站点依次弹出"], ["2.2–5s", "主标题与图例落定，右侧真机亮出 1→2 蓝色箭头路径"], ["5–13s", "演示本品真实多点顺序点击与循环间隔设定录屏"], ["13–16s", "「100MS · LOOP」图例与橙色 START 停稳 1.6s"], ["16–18s", "橙色圆角 CTA，停稳 ≥2s"]],
      motions: ["mo-bezier-beam", "mo-tap-ripple", "mo-highlight-box", "mo-stagger-up"], terms: ["cam-static-lock", "rh-beat-sync", "rh-hold"],
      avoid: "点击器严格只做 16:9 横版；严禁任何游戏画面、社媒点赞、领金币暗示；线条严格遵守 45°/90° 折角保持交通图秩序感。",
      summary: "纯白底 + 蓝/橙/绿 45° 国际地铁换乘线路与站点节点，把自动点击的多点路径讲得一眼秒懂。",
      scenes: "点击器 16:9 横版多点路径顺序演示、个人热点多设备路由",
      imgDesc: "Horizontal 16:9 Swiss metro transit subway map Auto Clicker ad on pure white canvas with 45-degree blue, orange, and emerald route lines and circular '01'/'02'/'03' station nodes, headline 'MAP YOUR TAPS. RUN NON-STOP.', front-facing Android phone on right displaying numbered tap route '1'->'2', 'Interval 100ms', and orange START button.",
      source: { name: "Tokyo / London Metro Transit Diagram 导视设计", url: "https://www.behance.net/search/projects/transit%20map%20design" },
      preview: { bg: "#FFFFFF", ink: "#0F172A", label: "ROUTE · 100MS", title: "Map Taps.", sub: "纯白底 + 蓝橙绿地铁站点线路", ctaText: "START", cta: "background:#F97316;color:#fff;border-radius:999px", phone: "background:#fff;border:2px solid #0284C7;border-radius:16px;color:#0284C7" },
      image: "assets/research_261229_29.jpg",
      css: ".metro-line{stroke-width:10;stroke-linecap:round;stroke-linejoin:round;fill:none}"
    },
    {
      id: "sty-acrylic-layers", name: "透光亚克力拼片 · 彩色折射", en: "Translucent Acrylic Sheets", category: "现代科技", tier: "S", date: "2026-12-29", batch: 10,
      products: ["screen", "couple", "hotspot"],
      palette: [{ hex: "#FFFFFF", role: "纯白日光台面" }, { hex: "#38BDF8", role: "晴蓝亚克力" }, { hex: "#FB7185", role: "珊瑚粉亚克力" }, { hex: "#FDE047", role: "柠檬黄亚克力" }, { hex: "#0F172A", role: "深墨标题" }],
      fonts: "干净锐利深墨无衬线主标题（Filter out the clutter.）+ 半透明晴蓝胶囊眉标（SCREEN CLARITY）",
      texture: "阳光棚拍纯白台面 + 叠放的晴蓝/珊瑚粉/柠檬黄半透明有机玻璃片，在白桌上投出清澈彩色折射光影",
      phone: "珍珠白 Android 居中挖孔直屏轻倚在彩色亚克力片之间，屏内极简 35:00 Focus Clear 蓝色圆环",
      layout: { v: "上晴蓝眉标与简洁标题，中下三片彩色亚克力交错烘托珍珠白真机", h: "左 46% 标题与透光亚克力折射特写，右 54% 真机专注界面实演", s: "彩色亚克力斜插构图，真机居中" },
      timeline: [["0–2.4s", "阳光穿过蓝/粉/黄三片半透明亚克力投出彩色光影，标题利落浮现"], ["2.4–5.5s", "珍珠白真机在亚克力层间清晰聚焦，35:00 圆环平滑绘出"], ["5.5–13s", "演示本品真实专注过滤、屏蔽分心通知与定时解锁录屏"], ["13–16s", "「Focus Clear」安静专注状态停稳 1.6s"], ["16–18s", "晴蓝半透明质感 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-progress-fill", "mo-phone-float"], terms: ["lt-sunbeam-prism", "lt-refraction", "cam-parallax"],
      avoid: "彩色亚克力须保持通透高明度，不要变浑浊；真机屏内保持纯净白底确保高可读性。",
      summary: "纯白棚拍 + 蓝/粉/黄半透明亚克力有机玻璃与彩色桌面折射影，极具当代美术馆级通透轻盈感。",
      scenes: "屏幕控制过滤干扰/极简专注、高颜值现代科技品牌片",
      imgDesc: "Vertical 9:16 sunlit studio translucent colored acrylic plexiglass sheets Screen Control ad on pure white surface with overlapping sky-blue, coral-pink, and lemon-yellow acrylic layers casting colorful caustics, charcoal headline 'Filter out the clutter.', pearl-white Android phone displaying '35:00 Focus Clear'.",
      source: { name: "Translucent Acrylic Studio Photography / 透光折射美学", url: "https://dribbble.com/tags/acrylic" },
      preview: { bg: "#FFFFFF", ink: "#0F172A", label: "ACRYLIC · CLEAR", title: "Filter Out.", sub: "晴蓝/粉/黄透光亚克力彩色折射", ctaText: "Focus", cta: "background:#38BDF8;color:#fff", phone: "background:#fff;border:2px solid #38BDF8;border-radius:16px;color:#0F172A;box-shadow:10px 10px 0 rgba(251,113,133,.28)" },
      image: "assets/research_261229_30.jpg",
      css: ".acrylic{background:rgba(56,189,248,.28);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.7)}"
    },
    {
      id: "sty-alpine-patch", name: "阿尔卑斯刺绣徽章 · 探险帆布", en: "Alpine Embroidered Patch", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 10,
      products: ["watermark", "hotspot"],
      palette: [{ hex: "#F5F2EB", role: "粗织探险帆布" }, { hex: "#15803D", role: "松林刺绣绿" }, { hex: "#DC2626", role: "罗盘信号红" }, { hex: "#14532D", role: "深松标题绿" }],
      fonts: "硬朗窄体松绿大写标题（MARK EVERY SUMMIT.）+ 等宽探险日志眉标（ALPINE LOG // GPS）",
      texture: "暖米白粗织帆布底 + 顶部两枚立体刺绣锁边布贴（雪山徽章 + 红色指南针），实体手工触感拉满",
      phone: "银色 Android 居中挖孔直屏居中置放，满屏呈现高清阳光雪山徒步实拍 + 左下角时间、海拔与经纬度水印",
      layout: { v: "顶左右两枚刺绣布贴，上大字与眉标，下居中真机户外实拍", h: "左 46% 帆布刺绣徽章与大字，右 54% 真机户外打卡与水印放大演示", s: "徽章贴左上/右上角，真机居中" },
      timeline: [["0–2.4s", "粗织帆布底展开，雪山与罗盘两枚刺绣徽章先后弹性贴上，标题浮现"], ["2.4–5.5s", "银色真机登场，满屏展示晴朗雪山实拍与清晰海拔/GPS 水印"], ["5.5–13s", "演示本品真实拍照落印时间、海拔、经纬度与地图水印录屏"], ["13–16s", "左下角「2,180M · 46.54°N」水印放大特写停稳 1.6s"], ["16–18s", "松林绿底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-stagger-up", "mo-highlight-box"], terms: ["cam-overhead-flatlay", "cam-push-in", "rh-hold"],
      avoid: "帆布纹保持浅淡自然不脏；实拍照片选清晰白天户外/外勤场景，避免暗淡灰蒙。",
      summary: "暖米白探险帆布 + 立体刺绣雪山/罗盘布贴，把水印相机户外海拔与坐标打卡做出精致露营杂志感。",
      scenes: "水印相机户外徒步/登山/旅行/工程外勤打卡、个人热点户外旅途",
      imgDesc: "Vertical 9:16 vintage Swiss Alpine embroidered woven patch Timestamp Camera ad on warm off-white expedition canvas with stitched forest-green mountain and signal-red compass patches at top, pine-green headline 'MARK EVERY SUMMIT.', silver Android phone showing sunlit Alpine trail photo with timestamp and elevation GPS watermark.",
      source: { name: "Outdoor Embroidered Patch / 复古登山布贴美学", url: "https://dribbble.com/tags/embroidered-patch" },
      preview: { bg: "#F5F2EB", ink: "#14532D", label: "ALPINE · GPS", title: "Summit.", sub: "探险帆布 + 刺绣雪山/罗盘布贴", ctaText: "Stamp", cta: "background:#15803D;color:#fff", phone: "background:#fff;border:2px solid #15803D;border-radius:14px;color:#DC2626", deco: "noise" },
      image: "assets/research_261229_32.jpg",
      css: ".patch{border:3px dashed #15803D;border-radius:14px;box-shadow:0 6px 16px rgba(20,83,45,.18)}"
    },
    {
      id: "sty-azulejo-tile", name: "葡萄牙彩绘花砖 · 蓝白釉面", en: "Portuguese Azulejo Tile", category: "印刷版画", tier: "S", date: "2026-12-29", batch: 10,
      products: ["couple", "watermark"],
      palette: [{ hex: "#FFFFFF", role: "光泽白釉面" }, { hex: "#1D4ED8", role: "地中海钴蓝" }, { hex: "#FACC15", role: "阳光柠檬黄" }, { hex: "#1E3A8A", role: "深青花主字" }],
      fonts: "优雅地中海衬线深蓝主标题（Timeless days together.）+ 柠檬黄胶囊眉标（COUPLE COUNTDOWN）",
      texture: "纯净光泽白釉底 + 四周对称手绘蓝白几何花卉花砖边框 + 柠檬黄釉彩点缀，浪漫清爽又极富异域识别度",
      phone: "珍珠白 Android 居中挖孔直屏居中，屏内阳光情侣合照配钴蓝 520 Days Together 与纪念日提醒",
      layout: { v: "四周蓝白手绘花砖包边，上柠檬黄眉标与衬线大字，下真机居中", h: "左 46% 花砖纹样与衬线标题，右 54% 真机纪念日与小组件实演", s: "对称蓝白花砖边框天然契合 1:1 方版，真机居中" },
      timeline: [["0–2.4s", "蓝白釉面花砖边框从四角依次拼合，衬线大字柔和浮现"], ["2.4–5.5s", "珍珠白真机升起，阳光情侣合照与 520 Days 数字滚动定格"], ["5.5–13s", "演示本品真实纪念日设置、浪漫主题与桌面小组件录屏"], ["13–16s", "「Anniversary · 12 Days」柠檬黄点缀卡停稳 1.6s"], ["16–18s", "钴蓝底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-mask-wipe", "mo-number-roll", "mo-stagger-up"], terms: ["cam-frame-in-frame", "lt-soft-shadow", "rh-hold"],
      avoid: "花砖图案仅做外围边框留白，中央核心区保持纯白清爽，确保照片与文字清晰。",
      summary: "纯净白釉 + 地中海钴蓝手绘几何花砖边框 + 柠檬黄点缀，自带欧洲浪漫度假辨识度的亮色情侣风。",
      scenes: "情侣倒数日欧洲/拉美/全球浪漫买量、水印相机度假旅行",
      imgDesc: "Vertical 9:16 sunlit Portuguese Azulejo hand-painted ceramic tile Couple Countdown ad on glossy white framed with cobalt-blue geometric floral tile borders and lemon-yellow accents, cobalt-blue serif headline 'Timeless days together.', pearl-white Android phone displaying couple photo and '520 Days Together'.",
      source: { name: "Portuguese Azulejo Ceramic Pattern / 地中海花砖美学", url: "https://dribbble.com/tags/azulejo" },
      preview: { bg: "#FFFFFF", ink: "#1E3A8A", label: "AZULEJO · TILE", title: "Timeless.", sub: "白釉底 + 钴蓝手绘花砖 + 柠檬黄", ctaText: "Count", cta: "background:#1D4ED8;color:#fff", phone: "background:#fff;border:3px double #1D4ED8;border-radius:16px;color:#1D4ED8", font: "serif", deco: "grid", dc: "rgba(29,78,216,.1)" },
      css: ".azulejo{background:#fff;border:12px double #1D4ED8;color:#1E3A8A}"
    },
    {
      id: "sty-laser-wave", name: "激光等高声浪 · 青红线框", en: "Laser Soundwave Wireframe", category: "暗场科技", tier: "S", date: "2026-12-29", batch: 10,
      products: ["cleaner", "prompter"],
      palette: [{ hex: "#090814", role: "黑曜靛暗场" }, { hex: "#22D3EE", role: "激光电光青" }, { hex: "#F43F5E", role: "激光霓虹红" }, { hex: "#FFFFFF", role: "主字纯白" }],
      fonts: "锐利几何粗体纯白全大写（LASER-PURE AUDIO.）+ 发光电光青等宽眉标（165 HZ // WAVE EJECT）",
      texture: "黑曜靛深空底 + 锐利 3D 发光青红双色激光等高线声浪波纹（本期唯一深色系），极客科技冲击力强",
      phone: "Android 居中挖孔直屏居中，深色屏内青红激光频率波形与 165 Hz 电源键，底边扬声器震出晶莹微水珠",
      layout: { v: "上发光眉标与巨字，背后青红激光等高声浪贯穿，下居中真机与水珠", h: "左 46% 巨字与激光等高波形，右 54% 真机声波排水特写", s: "激光声浪横贯中央，真机压阵" },
      timeline: [["0–2.2s", "青红双色 3D 激光等高线随低频嗡鸣起伏，主标题「LASER-PURE AUDIO.」切入"], ["2.2–5s", "真机推近，按下发光青色电源键触发 165 Hz 扫频"], ["5–13s", "演示本品真实声波排水与频率模式，激光线波幅同步脉动、底边水珠震出"], ["13–16s", "高频清澈音收尾，CLEAR 读数定格 1.6s"], ["16–18s", "青红霓虹描边 CTA，停稳 ≥2s"]],
      motions: ["mo-oscilloscope", "mo-tap-ripple", "mo-number-roll", "mo-shimmer-cta"], terms: ["lt-glow", "cam-dolly-zoom", "rh-beat-sync"],
      avoid: "不承诺修复进水硬件损坏、不写 100%/最快；激光线保持细锐不糊成一片。",
      summary: "黑曜靛暗场 + 青红双色 3D 激光等高线声浪，极具赛博科技张力的声波清洁/音频视觉。",
      scenes: "扬声器清洁科技极客向、提词器音频可视化",
      imgDesc: "Vertical 9:16 neon laser topographic soundwave wireframe Speaker Cleaner ad on deep midnight obsidian indigo with razor-sharp glowing 3D cyan and magenta laser contour waves, white headline 'LASER-PURE AUDIO.', front-facing Android phone showing dark 165 Hz laser wave UI and illuminated water droplets ejecting from bottom speaker.",
      source: { name: "3D Laser Wireframe Wave / 声波线框动效美学", url: "https://codepen.io/tag/waveform" },
      preview: { bg: "#090814", ink: "#FFFFFF", label: "165 HZ · LASER", title: "Laser Pure.", sub: "黑曜靛 + 青红 3D 激光等高声浪", ctaText: "Eject", cta: "background:#22D3EE;color:#090814", phone: "background:#111024;border:1.5px solid #22D3EE;border-radius:16px;color:#F43F5E;box-shadow:0 0 24px rgba(34,211,238,.3)", font: "mono", deco: "grid", dc: "rgba(34,211,238,.08)" },
      css: ".laser-bg{background:#090814;color:#fff}.laser-cyan{color:#22D3EE;text-shadow:0 0 12px rgba(34,211,238,.7)}"
    },
    /* ---------- 第 11 期定时调研（2026-12-29 · 小红书工具类 App 爆款视觉 20 套专场）新增 ---------- */
    {
      id: "sty-xhs-cream-desk", name: "小红书奶油桌面 · 极简燕麦暖白", en: "XHS Cream Desk Minimal", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 11,
      products: ["hotspot", "screen", "prompter"],
      palette: [{ hex: "#FAF7F2", role: "奶油暖白底" }, { hex: "#E6DDD0", role: "燕麦米卡片" }, { hex: "#3D342C", role: "焦糖深棕字" }, { hex: "#D97706", role: "暖琥珀强调" }],
      fonts: "圆润温柔深棕标题（告别焦躁、质感拉满），副标题极细字重，大量留白",
      texture: "小红书高赞 ins 奶油风桌面肌理 + 柔和燕麦圆角卡片 + 极淡暖阳桌影",
      phone: "珍珠白/米金正面真机置于奶油桌面中央，屏内低饱和暖白界面，高亲和力",
      layout: { v: "上留白大字与暖琥珀胶囊，中下奶油桌面上真机与 2 张圆角燕麦卡", h: "左 46% 温柔大字与卖点白卡，右 54% 奶油桌面真机演示", s: "燕麦圆角卡托底，真机居中" },
      timeline: [["0–2.4s", "奶油暖白画布柔和展开，焦糖棕标题错峰上浮"], ["2.4–5.5s", "真机轻盈升起，燕麦色卖点卡片依次弹出"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "核心结果数据白卡停稳 1.6s"], ["16–18s", "焦糖棕/暖琥珀胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-stagger-up", "mo-blur-in", "mo-phone-float"], terms: ["lt-architectural-shadow", "lt-soft-shadow", "rh-hold"],
      avoid: "拒绝高饱和刺眼色；全片保持低饱和奶油暖调，文字用深焦糖棕保证清晰可读。",
      summary: "小红书爆款 ins 奶油燕麦风：柔和暖白 + 燕麦圆角卡 + 焦糖棕字，极度耐看的高颜值工具质感。",
      scenes: "个人热点品质办公、屏幕控制自律日常、提词器生活博主",
      imgDesc: "Vertical 9:16 Xiaohongshu popular cream-beige minimalist desk aesthetic mobile ad for a Personal Hotspot utility app on warm cream oat-milk background (#FAF7F2) with soft oat cards (#E6DDD0), caramel-brown headline 'Stay connected, calmly.', and a sleek pearl-white Android punch-hole phone displaying a warm minimal ON hotspot UI.",
      source: { name: "小红书爆款奶油风效率桌面视觉趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FAF7F2", ink: "#3D342C", label: "XHS · CREAM DESK", title: "Cream Calm.", sub: "燕麦奶油白 + 焦糖棕圆角卡", ctaText: "Try Now", cta: "background:#D97706;color:#fff", phone: "background:#fff;border:2px solid #E6DDD0;border-radius:18px;color:#3D342C;box-shadow:0 14px 28px rgba(61,52,44,.1)", deco: "noise" },
      image: "assets/research_261229_34.jpg",
      css: ".xhs-cream{background:#FAF7F2;color:#3D342C}.xhs-oat{background:#E6DDD0;border-radius:20px}"
    },
    {
      id: "sty-xhs-apple-note", name: "小红书备忘录清单 · 苹果黄线笔记", en: "XHS Checklist Memo", category: "印刷版画", tier: "S", date: "2026-12-29", batch: 11,
      products: ["clicker", "prompter", "screen"],
      palette: [{ hex: "#FFFEFA", role: "备忘录纸白" }, { hex: "#F59E0B", role: "备忘录金黄" }, { hex: "#1F2937", role: "清单墨黑字" }, { hex: "#E5E7EB", role: "虚线分隔线" }],
      fonts: "极简系统粗黑主标题 + 金黄高亮圆点勾选清单（☑ Step 1 / ☑ Step 2 / ☑ Step 3），原生真实感拉满",
      texture: "仿系统备忘录纸纹底 + 顶部金黄导航字 + 虚线分隔的勾选清单列表，在信息流里像真实干货笔记",
      phone: "正面真机与清单列表并列，演示步骤时对应清单项依次打上金黄对勾",
      layout: { v: "上备忘录大标题与 3 条勾选清单，下居中真机", h: "左 46% 备忘录标题与逐条打勾清单，右 54% 真机演示（适配点击器 16:9）", s: "清单靠左，真机靠右紧凑呼应" },
      timeline: [["0–2.2s", "备忘录纸面展开，顶部金黄日期与痛点清单标题打出（mo-typewriter）"], ["2.2–5.5s", "真机切入，第 1 条清单打上金黄对勾"], ["5.5–13s", "演示本品真实功能步骤，每完成一步对应清单亮勾"], ["13–16s", "全部 3 项完成勾选定格 1.6s"], ["16–18s", "备忘录金黄底黑字 CTA，停稳 ≥2s"]],
      motions: ["mo-typewriter", "mo-stagger-up", "mo-tap-ripple"], terms: ["cam-static-lock", "rh-hold"],
      avoid: "投 Android 时严禁出现苹果图标或 iOS 状态栏；仅借鉴清晰备忘录清单排版视觉。",
      summary: "小红书高收藏率备忘录清单风：暖白笔记纸 + 金黄勾选清单 + 虚线排版，原生干货信任感极强。",
      scenes: "点击器步骤清单、提词器大纲、屏幕控制自律打卡",
      imgDesc: "Horizontal 16:9 clean memo checklist utility app ad on warm note paper (#FFFEFA) with golden-amber checkboxes, dashed dividers, bold charcoal headline '3 STEPS TO AUTO TAP.', and a front-facing Android punch-hole phone on the right.",
      source: { name: "小红书爆款备忘录排版干货趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FFFEFA", ink: "#1F2937", label: "MEMO · CHECKLIST", title: "☑ All Set.", sub: "备忘录纸白 + 金黄勾选清单", ctaText: "Start", cta: "background:#F59E0B;color:#1F2937", phone: "background:#fff;border:1.5px solid #F59E0B;border-radius:14px;color:#F59E0B", deco: "scan", dc: "rgba(0,0,0,.04)" },
      css: ".memo{background:#FFFEFA;color:#1F2937;border-top:4px solid #F59E0B}"
    },
    {
      id: "sty-xhs-grid-diary", name: "小红书方格手账本 · 荧光笔标注", en: "XHS Grid Notebook Highlighter", category: "印刷版画", tier: "A", date: "2026-12-29", batch: 11,
      products: ["screen", "prompter", "clicker"],
      palette: [{ hex: "#FFFFFF", role: "5mm方格白纸" }, { hex: "#A7F3D0", role: "薄荷荧光笔" }, { hex: "#FDE047", role: "柠檬荧光笔" }, { hex: "#111827", role: "手写墨黑" }],
      fonts: "干净黑体主标题 + 关键词背后刷出薄荷绿/柠檬黄荧光笔底色（mo-marker-highlight）",
      texture: "5mm 浅灰细方格笔记本底纹 + 荧光笔半透明涂抹高亮条 + 极简手绘下划线与星号",
      phone: "正面真机置于方格纸中央，旁边用荧光笔高亮点出 2 个核心功能词",
      layout: { v: "满铺 5mm 方格纸，上荧光笔高亮标题，下居中真机", h: "左 46% 方格纸荧光笔重点笔记，右 54% 真机演示", s: "方格纸底，真机居中配荧光词条" },
      timeline: [["0–2.4s", "方格纸展开，主标题文字浮现后刷出薄荷/柠檬双色荧光笔高亮"], ["2.4–5.5s", "真机落位，关键按钮旁弹出荧光标注词"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "核心卖点荧光划线定格 1.6s"], ["16–18s", "墨黑底柠檬黄字 CTA，停稳 ≥2s"]],
      motions: ["mo-marker-highlight", "mo-stagger-up", "mo-highlight-box"], terms: ["cam-overhead-flatlay", "rh-hold"],
      avoid: "荧光笔高亮每屏最多 2 处，不要全段涂满导致眼花。",
      summary: "小红书学霸/效率党最爱 5mm 方格手账本 + 薄荷/柠檬双色荧光笔划重点，直观抓眼又清爽。",
      scenes: "屏幕控制学习专注、提词器划重点、点击器教程",
      imgDesc: "Vertical 9:16 5mm grid notebook paper utility ad with mint-green and lemon-yellow highlighter marker strokes behind bold black keywords, front-facing Android punch-hole phone.",
      source: { name: "小红书方格手账本干货笔记美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FFFFFF", ink: "#111827", label: "5MM · GRID NOTE", title: "Highlight.", sub: "5mm 方格纸 + 薄荷/柠檬荧光笔", ctaText: "Focus", cta: "background:#A7F3D0;color:#111827", phone: "background:#fff;border:2px solid #111827;border-radius:14px;color:#111827;box-shadow:5px 5px 0 #FDE047", deco: "grid", dc: "rgba(17,24,39,.07)" },
      css: ".grid5{background:#fff;background-image:linear-gradient(rgba(17,24,39,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(17,24,39,.06) 1px,transparent 1px);background-size:20px 20px}"
    },
    {
      id: "sty-xhs-glass-widget", name: "小红书神仙桌面 · 半透小组件墙", en: "XHS Glass Widget Wall", category: "现代科技", tier: "S", date: "2026-12-29", batch: 11,
      products: ["hotspot", "couple", "screen"],
      palette: [{ hex: "#F1F5F9", role: "柔雾浅灰底" }, { hex: "#FFFFFF", role: "磨砂白组件" }, { hex: "#6366F1", role: "电光靛紫点缀" }, { hex: "#0F172A", role: "深墨标题" }],
      fonts: "干净现代无衬线标题 + 小组件内大号数字/图标层级分明",
      texture: "柔雾渐变浅底 + 2×2 / 4×2 圆角磨砂白小组件卡片有序排布，复刻小红书爆火“神仙手机桌面美化”",
      phone: "真机居中展示同色系桌面小组件，周围延伸出 3 枚放大半透明悬浮组件卡",
      layout: { v: "上标题，中下真机配四周错层半透小组件卡", h: "左 48% 2×2 放大组件墙，右 52% 真机桌面实演", s: "组件墙围绕真机铺展" },
      timeline: [["0–2.4s", "柔雾浅底展开，标题浮现，3 枚磨砂小组件弹性弹出"], ["2.4–5.5s", "真机升起，展示桌面一键开启/查看效果"], ["5.5–13s", "演示本品真实小组件添加与快捷功能操作录屏"], ["13–16s", "多组件联动展示定格 1.6s"], ["16–18s", "靛紫胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-stagger-up", "mo-phone-float"], terms: ["cam-parallax", "lt-refraction", "lt-soft-shadow"],
      avoid: "小组件文字必须 100% 本地化；仅展示本品真实支持的小组件或快捷开关。",
      summary: "小红书高赞“神仙桌面美化”视觉：柔雾浅灰 + 磨砂白圆角组件墙 + 靛紫点缀，一眼种草。",
      scenes: "个人热点桌面快捷开关、情侣倒数日小组件、屏幕控制专注组件",
      imgDesc: "Vertical 9:16 Xiaohongshu aesthetic widget wall on soft misty grey-blue with translucent frosted-white 2x2 rounded widget cards and indigo accents around a front-facing Android punch-hole phone.",
      source: { name: "小红书高颜值桌面小组件美化趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(155deg,#EEF2FF,#F1F5F9)", ink: "#0F172A", label: "WIDGET · WALL", title: "Clean Home.", sub: "柔雾底 + 磨砂白小组件墙", ctaText: "Add Now", cta: "background:#6366F1;color:#fff", phone: "background:rgba(255,255,255,.85);border:1.5px solid #fff;border-radius:18px;color:#6366F1;box-shadow:0 16px 32px rgba(99,102,241,.16)" },
      css: ".wcard{background:rgba(255,255,255,.78);backdrop-filter:blur(16px);border-radius:24px;border:1px solid #fff}"
    },
    {
      id: "sty-xhs-notion-card", name: "小红书白板卡片 · 灰白高阶极简", en: "XHS Minimal Whiteboard Cards", category: "现代科技", tier: "A", date: "2026-12-29", batch: 11,
      products: ["clicker", "hotspot", "prompter"],
      palette: [{ hex: "#F7F7F5", role: "白板柔灰底" }, { hex: "#FFFFFF", role: "纯净白卡" }, { hex: "#2F3437", role: "石墨主字" }, { hex: "#2563EB", role: "理性蓝标签" }],
      fonts: "高阶效率感无衬线标题 + 浅灰底胶囊属性标签（Tag / Status / Speed），逻辑清晰",
      texture: "Notion 式微暖灰白底 + 1px 极细浅灰描边纯白卡片 + 克制蓝色状态徽章，职场高知效率风",
      phone: "正面真机嵌入白板卡片右侧，左侧清晰列出 3 条结构化功能卖点卡",
      layout: { v: "上标题与蓝色属性标签，中下真机配 2 条细边卖点白卡", h: "左 46% 3 条结构化白卡列表，右 54% 真机演示（极适点击器 16:9）", s: "白卡与真机左右对称排布" },
      timeline: [["0–2.2s", "白板灰底展开，蓝色属性胶囊与石墨主标题滑入"], ["2.2–5s", "3 张细边白卡依次错峰浮现，真机切入"], ["5–13s", "演示本品真实功能流程，左侧白卡逐项高亮"], ["13–16s", "清晰结果总结卡定格 1.6s"], ["16–18s", "理性蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-stagger-up", "mo-highlight-box", "mo-tap-ripple"], terms: ["cam-static-lock", "lt-soft-shadow", "rh-hold"],
      avoid: "严禁堆砌密密麻麻小字；每张白卡不超过 6–8 个词，留足呼吸白边。",
      summary: "小红书高知职场爆款白板卡片风：暖灰底 + 1px 细边纯白卡 + 理性蓝标签，专业且零花哨。",
      scenes: "点击器效率流程、个人热点职场办公、提词器大纲整理",
      imgDesc: "Horizontal 16:9 clean Notion-style minimalist whiteboard card layout on warm off-white (#F7F7F5) with 1px bordered pure white cards, rational blue status pills, and a front-facing Android phone.",
      source: { name: "小红书 Notion/白板效率卡片美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F7F7F5", ink: "#2F3437", label: "BOARD · PRO", title: "Organized.", sub: "暖灰白板 + 1px 纯白卡片 + 蓝标", ctaText: "Start", cta: "background:#2563EB;color:#fff;border-radius:8px", phone: "background:#fff;border:1px solid #E5E7EB;border-radius:14px;color:#2563EB;box-shadow:0 8px 20px rgba(0,0,0,.05)" },
      css: ".ncard{background:#fff;border:1px solid #E5E7EB;border-radius:14px;color:#2F3437}"
    },
    {
      id: "sty-xhs-torn-paper", name: "小红书撕纸拼贴 · 红黑痛点大字", en: "XHS Torn Paper Pain Hook", category: "高燃排版", tier: "S", date: "2026-12-29", batch: 11,
      products: ["hotspot", "clicker", "cleaner"],
      palette: [{ hex: "#F5F3EE", role: "撕边纸白" }, { hex: "#EF4444", role: "痛点警示红" }, { hex: "#111111", role: "超粗黑字" }, { hex: "#FEF08A", role: "便签黄点缀" }],
      fonts: "超粗黑体大字报标题（痛点关键词反白压在红块上），手绘红圈与弯曲箭头直指按钮",
      texture: "不规则手撕纸边图层叠放 + 透明胶带贴角 + 手绘红色马克笔圆圈与箭头，强原生买量截停力",
      phone: "正面真机贴在撕纸层之上，红色手绘箭头直接指向核心开启按钮",
      layout: { v: "上撕纸红黑大字痛点，下真机配手绘红圈箭头标注", h: "左 46% 撕纸痛点大字报，右 54% 真机操作配红箭头标注", s: "撕纸斜切画布，真机居中" },
      timeline: [["0–1.8s", "撕纸条伴纸张撕裂音效划开，红黑痛点大字砸入"], ["1.8–4.8s", "真机弹出，手绘红箭头迅速指向核心开关"], ["4.8–13s", "演示本品真实一键解决痛点操作录屏"], ["13–16s", "撕纸揭晓清爽结果定格 1.6s"], ["16–18s", "警示红底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-mask-wipe", "mo-tap-ripple"], terms: ["rh-hook-3s", "cam-snap-zoom", "rh-beat-sync"],
      avoid: "撕纸边保持干净矢量感不显脏乱；手绘红箭头精准对齐真实截图按钮像素位置。",
      summary: "小红书高点击率撕纸拼贴风：不规则撕边白纸 + 红黑痛点大字 + 手绘红箭头，0.5 秒截停滑动。",
      scenes: "个人热点断网痛点、点击器重复劳累痛点、扬声器进水发闷痛点",
      imgDesc: "Vertical 9:16 Xiaohongshu torn-paper collage pain-point ad on off-white ripped paper layers with bold black-and-red typography, hand-drawn red arrow pointing to a front-facing Android phone.",
      source: { name: "小红书爆款撕纸拼贴大字报趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F5F3EE", ink: "#111111", label: "PAIN · HOOK", title: "FIX IT!", sub: "手撕纸边 + 红黑大字 + 红箭头", ctaText: "Try Free", cta: "background:#EF4444;color:#fff;border-radius:6px", phone: "background:#fff;border:2.5px solid #111;border-radius:14px;color:#EF4444;box-shadow:6px 6px 0 rgba(0,0,0,.15)", font: "display" },
      css: ".torn{background:#F5F3EE;color:#111}.pain-tag{background:#EF4444;color:#fff;padding:4px 12px;font-weight:900}"
    },
    {
      id: "sty-xhs-sticky-note", name: "小红书便利贴墙 · 三色便签提醒", en: "XHS Pastel Sticky Notes", category: "温暖生活", tier: "A", date: "2026-12-29", batch: 11,
      products: ["screen", "couple", "prompter"],
      palette: [{ hex: "#FFFBEB", role: "暖米底墙" }, { hex: "#FEF08A", role: "明黄便签" }, { hex: "#FBCFE8", role: "樱粉便签" }, { hex: "#BAE6FD", role: "天蓝便签" }, { hex: "#1F2937", role: "墨黑笔迹" }],
      fonts: "亲切粗体标题 + 便签上简短手写感卖点短句（每张便签 ≤5 个词）",
      texture: "暖米白桌面/白墙 + 微倾 ±4° 的黄/粉/蓝三色立体便利贴（底角轻翘带柔影）",
      phone: "正面真机居中，四周贴满 3 张彩色核心卖点便签，亲切有温度",
      layout: { v: "上标题，中下真机四周错落贴黄/粉/蓝三色便利贴", h: "左 46% 3 张彩色便签错落排列，右 54% 真机演示", s: "真机居中，四角贴彩色便签" },
      timeline: [["0–2.2s", "黄/粉/蓝三张便签依次「啪」地贴上屏幕（mo-spring-pop）"], ["2.2–5.2s", "真机浮现，对应便签痛点切入演示"], ["5.2–13s", "演示本品真实功能操作录屏"], ["13–16s", "便签翻面亮出完成对勾定格 1.6s"], ["16–18s", "墨黑胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-card-stack", "mo-stagger-up"], terms: ["cam-overhead-flatlay", "lt-soft-shadow", "rh-hold"],
      avoid: "便签倾斜角度控制在 ±5° 内保持易读；不要遮挡手机屏幕核心区域。",
      summary: "小红书超火三色便利贴墙：黄/粉/蓝立体微翘便签 + 暖米底，亲切直白又不失设计感。",
      scenes: "屏幕控制习惯养成、情侣倒数日提醒、提词器要点速记",
      imgDesc: "Vertical 9:16 cheerful pastel sticky-notes wall on warm cream with slightly tilted yellow, pink, and sky-blue curled paper notes around a front-facing Android punch-hole phone.",
      source: { name: "小红书便利贴干货排版视觉趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FFFBEB", ink: "#1F2937", label: "STICKY · NOTES", title: "3 Tips.", sub: "黄/粉/蓝三色立体便签墙", ctaText: "Get It", cta: "background:#1F2937;color:#FEF08A", phone: "background:#fff;border:2px solid #1F2937;border-radius:16px;color:#1F2937;box-shadow:6px 8px 0 #FBCFE8" },
      css: ".note-y{background:#FEF08A;box-shadow:0 8px 18px rgba(0,0,0,.1);transform:rotate(-3deg)}"
    },
    {
      id: "sty-xhs-bold-yellow", name: "小红书干货封面 · 黑黄对比大字报", en: "XHS Bold Yellow Headline", category: "高燃排版", tier: "S", date: "2026-12-29", batch: 11,
      products: ["clicker", "hotspot", "cleaner"],
      palette: [{ hex: "#FACC15", role: "干货亮黄底" }, { hex: "#111827", role: "黑底反白块" }, { hex: "#FFFFFF", role: "纯白文字/卡" }, { hex: "#EF4444", role: "红标强调" }],
      fonts: "占画面 1/3 的巨型超粗黑体标题，核心词放进黑底黄字反白矩形条里，0.5 秒抓眼",
      texture: "高明度纯亮黄干货底 + 黑底反白大字块 + 干净纯白圆角手机底托，零多余废话",
      phone: "正面真机置于下半部或右侧纯白大卡片上，黑白黄强对比极易看清 UI",
      layout: { v: "上 35% 亮黄黑块巨字干货标题，下 65% 纯白卡片托起真机", h: "左 46% 亮黄底黑块巨字，右 54% 纯白卡片托起真机（极适点击器 16:9）", s: "上黑块大字，下真机居中" },
      timeline: [["0–1.8s", "亮黄底上黑块大字报双行砸入，关键词反白高亮"], ["1.8–4.8s", "真机推入，核心开关加粗红框锁定"], ["4.8–13s", "演示本品真实核心功能快节奏录屏"], ["13–16s", "3 个核心干货卖点黑块轮播定格"], ["16–18s", "黑底亮黄字 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-kinetic-swap", "mo-highlight-box"], terms: ["rh-hook-3s", "rh-beat-sync", "cam-snap-zoom"],
      avoid: "和新粗野主义区分：这里不用粗黑描边硬投影，而是小红书干货封面的“纯色大字报 + 干净白卡”风格。",
      summary: "小红书点击率最高干货大字报公式：亮黄底 + 黑块反白巨字 + 纯白真机托卡，强力截停。",
      scenes: "点击器高效干货、个人热点实用技巧、扬声器清洁救急指南",
      imgDesc: "Horizontal 16:9 Xiaohongshu high-CTR bold yellow knowledge poster with black-highlighted white headline blocks and a clean white card holding a front-facing Android punch-hole phone.",
      source: { name: "小红书干货大字报高点击封面公式", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FACC15", ink: "#111827", label: "HOT · GUIDE", title: "MUST HAVE.", sub: "亮黄干货底 + 黑块反白巨字", ctaText: "Download", cta: "background:#111827;color:#FACC15;border-radius:6px", phone: "background:#fff;border-radius:16px;color:#111827;box-shadow:0 16px 32px rgba(0,0,0,.15)", font: "display" },
      css: ".xhs-y{background:#FACC15;color:#111827}.xhs-blk{background:#111827;color:#FACC15;padding:4px 12px}"
    },
    {
      id: "sty-xhs-red-stamp", name: "小红书红蓝印章 · 质检测评清单", en: "XHS Red-Blue Stamp Report", category: "印刷版画", tier: "A", date: "2026-12-29", batch: 11,
      products: ["watermark", "hotspot", "clicker"],
      palette: [{ hex: "#F9F7F2", role: "测评纸白" }, { hex: "#DC2626", role: "合格印章红" }, { hex: "#1D4ED8", role: "钢笔测评蓝" }, { hex: "#111827", role: "正文墨黑" }],
      fonts: "报刊测评感粗体主标题 + 钢笔蓝勾选评语 + 倾斜红框印章（PASS / 实测推荐）",
      texture: "暖白测评表格纸 + 细蓝表格线 + 右上角斜盖复古红油墨印章，模拟小红书高转化“实测报告”",
      phone: "正面真机居中，右侧配 3 行红蓝打勾实测指标条",
      layout: { v: "上测评表头与红印章，下真机配底部实测指标栏", h: "左 46% 红蓝实测指标表与红印章，右 54% 真机演示", s: "表格框居中，红印章压右上角" },
      timeline: [["0–2.2s", "测评表格纸展开，3 项核心痛点指标列出"], ["2.2–5.2s", "真机切入实测，指标依次打出蓝勾"], ["5.2–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "复古红印章「咚」一声盖下 PASS 定格 1.6s"], ["16–18s", "钢笔蓝底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-stagger-up", "mo-mask-wipe"], terms: ["cam-static-lock", "lt-film-grain", "rh-hold"],
      avoid: "印章文字保持客观（如“实测顺畅/已验证”），严禁使用“全网第一/100%”等违禁词。",
      summary: "小红书高信任度测评报告风：暖白表格纸 + 钢笔蓝勾选 + 复古红印章盖章，说服力拉满。",
      scenes: "水印相机防伪测评、个人热点实测稳定、点击器好用实测",
      imgDesc: "Vertical 9:16 editorial test-report utility app ad on warm off-white form paper with fountain-pen blue checkmarks, red rubber stamp 'VERIFIED', and a front-facing Android phone.",
      source: { name: "小红书真实测评报告视觉模板", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F9F7F2", ink: "#1D4ED8", label: "TEST · REPORT", title: "Passed.", sub: "测评表格纸 + 钢笔蓝 + 红印章", ctaText: "Try It", cta: "background:#DC2626;color:#fff;border-radius:4px", phone: "background:#fff;border:1.5px solid #1D4ED8;border-radius:14px;color:#DC2626", font: "mono", deco: "grid", dc: "rgba(29,78,216,.07)" },
      css: ".stamp-r{border:3px solid #DC2626;color:#DC2626;transform:rotate(-8deg);padding:4px 10px;font-weight:900}"
    },
    {
      id: "sty-xhs-split-vs", name: "小红书红绿对比 · 避坑 VS 真香分屏", en: "XHS Red vs Green Split", category: "高燃排版", tier: "S", date: "2026-12-29", batch: 11,
      products: ["hotspot", "cleaner", "screen"],
      palette: [{ hex: "#FEE2E2", role: "避坑浅红区" }, { hex: "#DCFCE7", role: "真香浅绿区" }, { hex: "#DC2626", role: "痛点红叉" }, { hex: "#16A34A", role: "爽点绿勾" }, { hex: "#0F172A", role: "深墨标题" }],
      fonts: "直白强对比大字（❌ 卡顿断网 vs ✅ 秒连稳跑），左右/上下分屏 1 秒看懂反差",
      texture: "柔浅红（避坑/使用前）与柔浅绿（真香/使用后）双色硬切分屏 + 中央醒目 VS 徽章，小红书最经典高转化买量结构",
      phone: "前 3 秒左右/上下分屏对比，第 3.2 秒浅绿区横扫全屏切入正面真机完整演示",
      layout: { v: "上浅红 ❌ 痛点区 / 下浅绿 ✅ 解决区，随后绿区展开全屏真机", h: "左 50% 浅红 ❌ 痛点 / 右 50% 浅绿 ✅ 真机解决", s: "左右 50/50 红绿强对比，中央 VS 圆标" },
      timeline: [["0–3.0s", "红绿分屏强对比（cam-split-screen）：左/上 ❌ 转圈发闷 vs 右/下 ✅ 秒连清澈"], ["3.0–5.2s", "浅绿区横扫铺满画布，正面真机推近"], ["5.2–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "3 条绿色 ✅ 爽点总结停稳 1.6s"], ["16–18s", "翡翠绿底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-mask-wipe", "mo-spring-pop", "mo-stagger-up"], terms: ["cam-split-screen", "rh-hook-3s", "rh-beat-sync"],
      avoid: "红绿底色保持低饱和柔浅色（#FEE2E2 / #DCFCE7），切忌大红大绿高饱和撞色辣眼睛。",
      summary: "小红书买量常青树「避坑 vs 真香」红绿分屏：柔红 ❌ 痛点直撞柔绿 ✅ 解决，3 秒立住转化。",
      scenes: "个人热点卡顿对比、扬声器清洁闷声对比、屏幕控制专注对比",
      imgDesc: "Vertical 9:16 Xiaohongshu split-screen Before-vs-After Personal Hotspot mobile ad: top half soft pastel red (#FEE2E2) with red X 'Slow Public Wi-Fi', bottom half soft mint green (#DCFCE7) with green checkmark 'Instant Hotspot' and a bright front-facing Android punch-hole phone.",
      source: { name: "小红书爆款红绿对比/避坑分屏结构", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(90deg,#FEE2E2 0 50%,#DCFCE7 50%)", ink: "#0F172A", label: "BEFORE · AFTER", title: "✕ vs ✓", sub: "柔红避坑 vs 柔绿真香强对比", ctaText: "Switch", cta: "background:#16A34A;color:#fff", phone: "background:#fff;border:2px solid #16A34A;border-radius:16px;color:#16A34A" },
      image: "assets/research_261229_35.jpg",
      css: ".vs-bad{background:#FEE2E2;color:#DC2626}.vs-good{background:#DCFCE7;color:#16A34A}"
    },
    {
      id: "sty-xhs-matcha-milk", name: "小红书开心果奶绿 · 清爽低饱和", en: "XHS Pistachio Milk Green", category: "温暖生活", tier: "S", date: "2026-12-29", batch: 11,
      products: ["screen", "hotspot", "cleaner"],
      palette: [{ hex: "#ECFCCB", role: "开心果奶绿" }, { hex: "#FFFDF7", role: "奶白卡片" }, { hex: "#365314", role: "深橄榄主字" }, { hex: "#84CC16", role: "鲜活亮绿键" }],
      fonts: "圆润清透深橄榄主标题，搭配圆角奶白卡片与鲜活亮绿行动按钮，清爽不腻",
      texture: "2026 小红书爆火“开心果奶绿”底色 + 奶白大圆角悬浮卡 + 极轻自然柔光",
      phone: "银白正面真机嵌在开心果奶绿画布中央，视觉护眼、男女通吃",
      layout: { v: "上深橄榄圆润标题，中下奶绿底托起银白真机与奶白状态卡", h: "左 46% 标题与 2 张奶白卖点卡，右 54% 真机演示", s: "奶绿底居中托起真机" },
      timeline: [["0–2.4s", "开心果奶绿画布展开，深橄榄标题轻盈上浮"], ["2.4–5.5s", "真机与奶白状态卡错峰弹出"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "鲜绿勾选完成状态定格 1.6s"], ["16–18s", "深橄榄底奶白字 CTA，停稳 ≥2s"]],
      motions: ["mo-stagger-up", "mo-spring-pop", "mo-progress-fill"], terms: ["lt-soft-pastel-bloom", "lt-soft-shadow", "rh-hold"],
      avoid: "避免加入暗黑重阴影；文字保持深橄榄绿保证高对比可读。",
      summary: "小红书流行色“开心果奶绿” + 奶白圆角卡 + 深橄榄字，护眼清爽、极易出片的新鲜亮色风。",
      scenes: "屏幕控制护眼专注、个人热点清爽共享、扬声器清洁清新感",
      imgDesc: "Vertical 9:16 Xiaohongshu trendy pistachio milk-green (#ECFCCB) utility app ad with creamy white rounded cards, deep olive typography, bright lime button, and a silver Android punch-hole phone.",
      source: { name: "小红书开心果奶绿流行配色趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#ECFCCB", ink: "#365314", label: "PISTACHIO · FRESH", title: "Fresh Flow.", sub: "开心果奶绿 + 奶白圆角卡", ctaText: "Start", cta: "background:#365314;color:#ECFCCB", phone: "background:#FFFDF7;border:2px solid #84CC16;border-radius:18px;color:#365314" },
      css: ".pistachio{background:#ECFCCB;color:#365314}"
    },
    {
      id: "sty-xhs-peach-soda", name: "小红书蜜桃乌龙 · 暖橘粉渐变", en: "XHS Peach Oolong Gradient", category: "温暖生活", tier: "A", date: "2026-12-29", batch: 11,
      products: ["couple", "hotspot", "prompter"],
      palette: [{ hex: "#FFF1F2", role: "蜜桃浅粉底" }, { hex: "#FED7AA", role: "乌龙暖橘晕" }, { hex: "#F43F5E", role: "莓红强调" }, { hex: "#431407", role: "暖棕主字" }],
      fonts: "温暖现代无衬线暖棕主标题 + 莓红高亮关键词，元气柔和",
      texture: "蜜桃浅粉→乌龙暖橘柔和渐层 + 轻盈半透白气泡卡片，元气少女/生活博主最爱",
      phone: "珍珠白正面真机居中，四周漂浮 2 枚圆润白底暖橘标卡片",
      layout: { v: "上暖棕元气大字，中下蜜桃乌龙渐层托起真机", h: "左 46% 元气标题与白卡，右 54% 真机演示", s: "暖粉橘柔光居中托起真机" },
      timeline: [["0–2.4s", "蜜桃乌龙渐层晕开，暖棕标题弹性浮现"], ["2.4–5.5s", "珍珠白真机升起，白气泡卡片错峰弹出"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "核心结果白卡停稳 1.6s"], ["16–18s", "莓红胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-spring-pop", "mo-phone-float"], terms: ["lt-soft-pastel-bloom", "lt-golden-hour", "rh-hold"],
      avoid: "粉橘渐变保持高明度通透，不要发灰变脏。",
      summary: "小红书爆火“蜜桃乌龙”粉橘渐层 + 奶白气泡卡，元气温暖、极受年轻用户喜爱。",
      scenes: "情侣倒数日、个人热点生活分享、提词器美妆/生活口播",
      imgDesc: "Vertical 9:16 Xiaohongshu peach-oolong soft pink-to-warm-orange gradient mobile ad with crisp white bubble cards, warm brown headline, and a pearl-white Android punch-hole phone.",
      source: { name: "小红书蜜桃乌龙渐变视觉美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(160deg,#FFF1F2 0%,#FED7AA 100%)", ink: "#431407", label: "PEACH · OOLONG", title: "Warm Glow.", sub: "蜜桃粉 + 乌龙暖橘柔和渐层", ctaText: "Try Now", cta: "background:#F43F5E;color:#fff", phone: "background:#fff;border:2px solid #FB923C;border-radius:18px;color:#F43F5E" },
      css: ".peach-bg{background:linear-gradient(160deg,#FFF1F2 0%,#FED7AA 100%);color:#431407}"
    },
    {
      id: "sty-xhs-klein-white", name: "小红书克莱因蓝 · 极简纯白撞色", en: "XHS Klein Blue & White", category: "现代科技", tier: "S", date: "2026-12-29", batch: 11,
      products: ["hotspot", "cleaner", "watermark"],
      palette: [{ hex: "#FFFFFF", role: "极简纯白底" }, { hex: "#002FA7", role: "国际克莱因蓝" }, { hex: "#38BDF8", role: "冰蓝点缀" }, { hex: "#0F172A", role: "深蓝墨字" }],
      fonts: "超大国际克莱因蓝粗体主标题 + 极简小号英文眉标，大面积纯白留白制造高级冲击力",
      texture: "纯净极简白底 + 高饱和纯粹克莱因蓝几何块/大字，小红书极简效率控与潮流数码最爱",
      phone: "银色正面真机置于纯白画布中央，背后压一块干净的克莱因蓝几何色块形成强烈摩登反差",
      layout: { v: "上克莱因蓝超大标题，中下克莱因蓝几何色块托起银色真机", h: "左 46% 纯白留白配克莱因蓝巨字，右 54% 克莱因蓝画框托起真机", s: "纯白底 + 居中克莱因蓝块与真机" },
      timeline: [["0–2.2s", "纯白画布上克莱因蓝几何色块滑出，同色系大字利落显现"], ["2.2–5.2s", "银色真机弹出，形成极高辨识度的蓝白摩登视觉"], ["5.2–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "克莱因蓝反白核心卖点卡定格 1.6s"], ["16–18s", "克莱因蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-mask-wipe", "mo-stagger-up", "mo-shimmer-cta"], terms: ["cam-frame-in-frame", "cam-static-lock", "rh-hold"],
      avoid: "全片严格锁定纯白 + 克莱因蓝为主，不要加红/黄等杂色稀释克莱因蓝的高级感。",
      summary: "小红书极简数码爆款“克莱因蓝 × 纯白”：高饱和国际蓝撞大面积纯白留白，摩登理性、一眼记住。",
      scenes: "个人热点极速科技、扬声器清洁清澈感、水印相机极简现代",
      imgDesc: "Vertical 9:16 Xiaohongshu viral International Klein Blue (#002FA7) and pure minimalist white (#FFFFFF) Personal Hotspot ad: huge crisp Klein-blue headline 'PURE SPEED. ZERO NOISE.', bold Klein-blue geometric backing block behind a sleek silver Android punch-hole phone displaying a clean blue-and-white hotspot UI.",
      source: { name: "小红书克莱因蓝极简效率美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FFFFFF", ink: "#002FA7", label: "KLEIN · BLUE", title: "Pure Speed.", sub: "国际克莱因蓝 × 极简纯白撞色", ctaText: "Connect", cta: "background:#002FA7;color:#fff", phone: "background:#fff;border:2.5px solid #002FA7;border-radius:16px;color:#002FA7;box-shadow:10px 10px 0 #002FA7" },
      image: "assets/research_261229_36.jpg",
      css: ".klein{background:#002FA7;color:#fff}.klein-ink{color:#002FA7}"
    },
    {
      id: "sty-xhs-lilac-mist", name: "小红书香芋奶紫 · 温柔磨砂系", en: "XHS Lilac Mist Soft", category: "温暖生活", tier: "A", date: "2026-12-29", batch: 11,
      products: ["screen", "couple", "prompter"],
      palette: [{ hex: "#F5F3FF", role: "香芋奶紫底" }, { hex: "#C4B5FD", role: "柔雾薰衣草" }, { hex: "#4C1D95", role: "深葡紫主字" }, { hex: "#FFFFFF", role: "柔白磨砂卡" }],
      fonts: "优雅现代深葡紫标题，搭配柔和薰衣草胶囊标签与纯白卡片，温柔显高级",
      texture: "香芋奶紫柔雾底 + 半透明磨砂白圆角卡 + 轻柔星点光斑，小红书高颜值女性向工具首选",
      phone: "珍珠白正面真机居中，屏内柔和紫白界面，静谧舒适",
      layout: { v: "上深葡紫温柔大字，中下香芋柔雾托起珍珠白真机", h: "左 46% 温柔大字与磨砂白卡，右 54% 真机演示", s: "香芋柔雾光斑居中托起真机" },
      timeline: [["0–2.4s", "香芋奶紫柔雾展开，深葡紫标题失焦渐清（mo-blur-in）"], ["2.4–5.5s", "珍珠白真机与磨砂白卡柔和上浮"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "核心卖点柔白卡停稳 1.6s"], ["16–18s", "深葡紫胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-phone-float", "mo-stagger-up"], terms: ["lt-soft-pastel-bloom", "lt-refraction", "rh-hold"],
      avoid: "紫色保持低饱和奶紫，不要调成暗紫或荧光紫。",
      summary: "小红书高颜值“香芋奶紫” + 柔雾磨砂白卡 + 深葡紫字，温柔治愈且极具精致感。",
      scenes: "屏幕控制晚间助眠/专注、情侣倒数日、提词器温柔口播",
      imgDesc: "Vertical 9:16 Xiaohongshu soft lilac-milk purple (#F5F3FF) frosted-glass utility app ad with deep-grape typography, translucent white cards, and a pearl-white Android punch-hole phone.",
      source: { name: "小红书香芋奶紫温柔系 UI 趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(160deg,#F5F3FF,#EDE9FE)", ink: "#4C1D95", label: "LILAC · MIST", title: "Soft Focus.", sub: "香芋奶紫 + 柔雾磨砂白卡", ctaText: "Relax", cta: "background:#4C1D95;color:#fff", phone: "background:#fff;border:2px solid #C4B5FD;border-radius:18px;color:#4C1D95" },
      css: ".lilac{background:linear-gradient(160deg,#F5F3FF,#EDE9FE);color:#4C1D95}"
    },
    {
      id: "sty-xhs-y2k-sticker", name: "小红书千禧银贴纸 · 甜酷蓝银", en: "XHS Y2K Silver Sticker", category: "高燃排版", tier: "A", date: "2026-12-29", batch: 11,
      products: ["cleaner", "couple", "hotspot"],
      palette: [{ hex: "#E0F2FE", role: "千禧冰蓝底" }, { hex: "#E2E8F0", role: "液态银贴纸" }, { hex: "#2563EB", role: "像素亮蓝" }, { hex: "#EC4899", role: "甜酷粉星" }],
      fonts: "千禧复古粗体像素蓝标题 + 金属银光泽椭圆贴纸与甜酷粉四角星装饰",
      texture: "高明度千禧冰蓝底 + 细网格 + 液态银色贴纸/粉星装饰，年轻 Z 世代甜酷风",
      phone: "银色正面真机居中，四周点缀液态银星芒与像素蓝胶囊贴纸",
      layout: { v: "上像素蓝大字与银色星贴纸，下居中银色真机", h: "左 46% 甜酷蓝银大字与贴纸，右 54% 真机演示", s: "冰蓝网格满铺，真机居中" },
      timeline: [["0–2s", "冰蓝网格与液态银星芒弹出，像素蓝标题弹入"], ["2–5s", "银色真机登场，粉色星贴纸环绕微动"], ["5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "甜酷卖点银贴纸定格 1.6s"], ["16–18s", "像素蓝银边 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-orbit", "mo-shimmer-cta"], terms: ["rh-beat-sync", "lt-caustic-rim", "rh-hold"],
      avoid: "装饰贴纸保持在手机外围留白区，不要贴在屏幕 UI 上影响可读性。",
      summary: "小红书 Z 世代爆款“甜酷蓝银 Y2K”：冰蓝细格 + 液态银星贴纸 + 甜酷粉点缀，年轻潮流。",
      scenes: "扬声器清洁年轻向、情侣倒数日甜酷风、个人热点校园场景",
      imgDesc: "Vertical 9:16 Xiaohongshu Y2K sweet-cool ice-blue and liquid-silver sticker mobile ad with pixel-blue headline, metallic silver stars, pink accents, and a silver Android punch-hole phone.",
      source: { name: "小红书千禧 Y2K 甜酷蓝银平面趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#E0F2FE", ink: "#2563EB", label: "Y2K · SILVER", title: "So Cool.", sub: "千禧冰蓝 + 液态银星 + 甜酷粉", ctaText: "Go!", cta: "background:#EC4899;color:#fff", phone: "background:#fff;border:2.5px solid #2563EB;border-radius:16px;color:#2563EB", deco: "grid", dc: "rgba(37,99,235,.08)" },
      css: ".y2k-ice{background:#E0F2FE;color:#2563EB}"
    },
    {
      id: "sty-xhs-chinese-zen", name: "小红书新中式留白 · 宣纸黛青", en: "XHS New Chinese Zen", category: "印刷版画", tier: "S", date: "2026-12-29", batch: 11,
      products: ["watermark", "screen", "couple"],
      palette: [{ hex: "#F4F1EA", role: "宣纸米白底" }, { hex: "#1E3A5F", role: "远山黛青" }, { hex: "#B91C1C", role: "朱砂印泥红" }, { hex: "#64748B", role: "水墨淡灰" }],
      fonts: "典雅宋体主标题 + 竖排小字副标 + 一枚精致朱砂红方形小印章，东方高级留白",
      texture: "细腻宣纸纤维底 + 极淡远山水墨晕染 + 朱砂红小方章，小红书国风静心与东方审美顶流",
      phone: "素雅正面真机静置在宣纸画卷中央，旁边竖排 1 行精简东方气质卖点",
      layout: { v: "上大量宣纸留白与宋体大字+朱砂印，下居中真机", h: "左 46% 宣纸竖排副标、宋体大字与朱砂章，右 54% 真机实演", s: "大留白构图，真机居中偏下" },
      timeline: [["0–2.6s", "淡墨远山在宣纸缓缓晕开，宋体大字浮现，朱砂小印轻落"], ["2.6–5.5s", "真机温和淡入画面中央"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "东方留白金句与朱砂章定格 1.6s"], ["16–18s", "黛青底宣纸字 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-mask-wipe", "mo-stagger-up"], terms: ["lt-film-grain", "cam-slow-drift", "rh-hold"],
      avoid: "切忌堆砌大红灯笼/繁复传统花纹；坚持“极简现代新中式”，留白 ≥50%；非中文投放可将竖排改为优雅衬线横排。",
      summary: "小红书高赞新中式极简美学：宣纸米白 + 远山黛青 + 朱砂小印，沉稳静心的东方高级感。",
      scenes: "水印相机古建/旅行/摄影、屏幕控制静心自律、情侣纪念日",
      imgDesc: "Vertical 9:16 Xiaohongshu New Chinese minimalist zen utility app ad on textured xuan-paper off-white (#F4F1EA) with faint misty ink mountains, indigo-slate serif typography, a tiny vermilion seal stamp, and a sleek Android phone.",
      source: { name: "小红书新中式极简效率桌面美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F4F1EA", ink: "#1E3A5F", label: "ZEN · 黛青", title: "静心留白.", sub: "宣纸米白 + 远山黛青 + 朱砂印", ctaText: "开启", cta: "background:#B91C1C;color:#F4F1EA;border-radius:4px", phone: "background:#fff;border:1.5px solid #1E3A5F;border-radius:14px;color:#1E3A5F", font: "serif", deco: "noise" },
      css: ".xuan{background:#F4F1EA;color:#1E3A5F}.seal{background:#B91C1C;color:#F4F1EA;padding:2px 6px;border-radius:3px}"
    },
    {
      id: "sty-xhs-dark-desk", name: "小红书极客桌搭 · 暗灰屏幕挂灯", en: "XHS Dark Desk Lightbar", category: "暗场科技", tier: "A", date: "2026-12-29", batch: 11,
      products: ["clicker", "prompter", "hotspot"],
      palette: [{ hex: "#141518", role: "哑光桌搭灰" }, { hex: "#F59E0B", role: "屏幕挂灯暖黄" }, { hex: "#F8FAFC", role: "纯白标题" }, { hex: "#27272A", role: "深灰卡片" }],
      fonts: "克制现代纯白无衬线主标题 + 暖琥珀微光标签，数码桌搭博主质感",
      texture: "哑光暗灰桌搭质感 + 顶部一道柔和暖黄屏幕挂灯光束倾泻而下，暗色但不冰冷",
      phone: "正面真机置于暖黄顶光下方，屏幕清晰明亮、边缘带柔和暖光轮廓",
      layout: { v: "顶暖黄挂灯光束，上纯白大字，中下真机配深灰微边参数卡", h: "左 46% 暖光大字与效率参数卡，右 54% 真机演示（适点击器 16:9）", s: "暖光聚于中心真机" },
      timeline: [["0–2.4s", "顶部暖黄屏幕挂灯光束亮起，纯白主标题浮现"], ["2.4–5.5s", "真机推近，深灰微边参数卡错峰展开"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "高效数据读数定格 1.6s"], ["16–18s", "暖琥珀胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-stagger-up", "mo-highlight-box"], terms: ["lt-spotlight", "lt-rim", "rh-hold"],
      avoid: "暖黄光束保持柔和克制，不要把整屏染黄；适合夜间极客/数码博主受众。",
      summary: "小红书数码博主爆款“极客桌搭”风：哑光暗灰 + 暖黄屏幕挂灯顶光，暗场也有温度。",
      scenes: "点击器夜间效率、提词器桌面口播、个人热点办公桌搭",
      imgDesc: "Horizontal 16:9 Xiaohongshu tech desk-setup aesthetic on matte charcoal-grey illuminated from above by a warm amber monitor lightbar glow, crisp white headline, front-facing Android phone.",
      source: { name: "小红书数码极客桌搭摄影美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "radial-gradient(60% 45% at 50% 0%,rgba(245,158,11,.28),transparent 70%),#141518", ink: "#F8FAFC", label: "DESK · LIGHTBAR", title: "Desk Pro.", sub: "哑光暗灰 + 暖黄屏幕挂灯光", ctaText: "Launch", cta: "background:#F59E0B;color:#141518", phone: "background:#1F2024;border:1.5px solid rgba(245,158,11,.4);border-radius:14px;color:#F59E0B" },
      css: ".desk-bar{background:radial-gradient(60% 40% at 50% 0%,rgba(245,158,11,.28),transparent 70%),#141518}"
    },
    {
      id: "sty-xhs-glass-dark", name: "小红书黑透磨砂 · 蓝紫微光卡", en: "XHS Dark Frosted Violet", category: "暗场科技", tier: "A", date: "2026-12-29", batch: 11,
      products: ["hotspot", "screen", "cleaner"],
      palette: [{ hex: "#0B0D14", role: "深空暗底" }, { hex: "#818CF8", role: "微光蓝紫" }, { hex: "#F8FAFC", role: "主字纯白" }, { hex: "#1E2235", role: "黑透磨砂卡" }],
      fonts: "极简纯白标题 + 极细 1px 半透明白边黑透磨砂卡片，小红书“高级暗黑桌面”经典视觉",
      texture: "深空暗底 + 柔和蓝紫微光光晕 + 黑透毛玻璃卡片（backdrop-filter: blur(20px)）",
      phone: "正面真机居中，背后一团柔和蓝紫光晕，两侧浮现 2 枚黑透磨砂特性卡",
      layout: { v: "上纯白极简大字，中下真机与黑透磨砂特性卡", h: "左 46% 大字与 2 枚黑透磨砂卡，右 54% 真机演示", s: "蓝紫微光居中托起真机" },
      timeline: [["0–2.4s", "蓝紫微光亮起，纯白大字失焦渐清"], ["2.4–5.5s", "真机与黑透磨砂卡片错峰浮现"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "蓝紫微光核心指标定格 1.6s"], ["16–18s", "蓝紫描边玻璃 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-stagger-up", "mo-shimmer-cta"], terms: ["lt-glow", "lt-refraction", "rh-hold"],
      avoid: "玻璃描边保持 1px 低透明度，避免粗边框显得廉价。",
      summary: "小红书高赞“黑透磨砂”科技风：深空黑 + 蓝紫微光 + 1px 黑透毛玻璃卡，精致不张扬。",
      scenes: "个人热点暗色模式、屏幕控制夜间专注、扬声器清洁",
      imgDesc: "Vertical 9:16 sleek dark frosted-glass utility app ad on deep space black with subtle indigo-violet aura and 1px outlined translucent dark glass cards around a front-facing Android phone.",
      source: { name: "小红书黑透磨砂暗黑桌面美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "radial-gradient(50% 50% at 65% 40%,rgba(129,140,248,.32),transparent 70%),#0B0D14", ink: "#F8FAFC", label: "DARK · GLASS", title: "Sleek Dark.", sub: "深空黑 + 蓝紫微光 + 黑透玻璃", ctaText: "Start", cta: "background:#818CF8;color:#0B0D14", phone: "background:rgba(30,34,53,.75);border:1px solid rgba(255,255,255,.18);border-radius:16px;color:#818CF8" },
      css: ".dglass{background:rgba(30,34,53,.7);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(20px)}"
    },
    {
      id: "sty-xhs-film-ccd", name: "小红书 CCD 复古相机 · 青蓝液晶屏", en: "XHS Retro CCD LCD", category: "暗场科技", tier: "S", date: "2026-12-29", batch: 11,
      products: ["watermark", "couple", "prompter"],
      palette: [{ hex: "#0F171A", role: "CCD取景暗底" }, { hex: "#67E8F9", role: "液晶青蓝OSD" }, { hex: "#FDE047", role: "复古黄日期印" }, { hex: "#F8FAFC", role: "取景纯白" }],
      fonts: "像素等宽 CCD 液晶屏字体（ISO 400 / FLASH ON / 2026.12.29），复古数码味十足",
      texture: "小红书爆火千禧 CCD 相机液晶取景框 + 轻微扫描线与冷青蓝滤镜感 + 复古黄日期戳",
      phone: "正面真机化作 CCD 复古取景屏，满屏展示氛围感冷青调实拍与清晰复古黄时间戳水印",
      layout: { v: "CCD 取景框四角图标包边，上大字，中下真机实拍", h: "左 46% CCD 复古参数与大字，右 54% 真机拍照时间戳实演", s: "取景框居中锁住真机" },
      timeline: [["0–2.2s", "CCD 开机滴声 + 液晶青蓝取景框展开，主标题打出"], ["2.2–5.2s", "真机拍照闪光 2 帧，复古黄时间戳清晰落印"], ["5.2–13s", "演示本品真实拍照与时间戳/滤镜/GPS 水印切换录屏"], ["13–16s", "复古黄日期印特写定格 1.6s"], ["16–18s", "液晶青蓝 CTA，停稳 ≥2s"]],
      motions: ["mo-typewriter", "mo-highlight-box", "mo-stagger-up"], terms: ["lt-film-grain", "lt-halation", "cam-snap-zoom"],
      avoid: "CCD 扫描线极淡即可，确保实拍照片与时间戳绝对清晰。",
      summary: "小红书顶流“千禧 CCD 相机”视觉：液晶青蓝取景框 + 复古黄日期印，年轻用户天然种草。",
      scenes: "水印相机复古打卡、情侣 CCD 合照倒数日、提词器复古 Vlog",
      imgDesc: "Vertical 9:16 Xiaohongshu viral Y2K retro CCD digital camera LCD viewfinder aesthetic for a Timestamp Camera app on dark teal-charcoal with cyan LCD OSD icons, retro yellow date stamp, and a front-facing Android phone.",
      source: { name: "小红书千禧 CCD 复古相机流行趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#0F171A", ink: "#F8FAFC", label: "CCD · ISO 400", title: "Retro CCD.", sub: "液晶青蓝取景框 + 复古黄日期", ctaText: "Snap", cta: "background:#FDE047;color:#0F172A;border-radius:4px", phone: "background:#162228;border:2px solid #67E8F9;border-radius:12px;color:#FDE047", font: "mono", deco: "scan", dc: "rgba(103,232,249,.07)" },
      css: ".ccd{background:#0F171A;color:#67E8F9;font-family:'JetBrains Mono',monospace}"
    },
    {
      id: "sty-xhs-carbon-lime", name: "小红书机能风 · 炭黑荧光绿标", en: "XHS Techwear Carbon Lime", category: "暗场科技", tier: "A", date: "2026-12-29", batch: 11,
      products: ["clicker", "cleaner", "hotspot"],
      palette: [{ hex: "#111315", role: "机能炭黑底" }, { hex: "#A3E635", role: "机能荧光绿" }, { hex: "#E5E7EB", role: "工业浅灰字" }, { hex: "#272A2E", role: "斜纹机能卡" }],
      fonts: "硬核全大写窄体无衬线 + 荧光绿机能小标签（SPEC-01 / ACTIVE），男性数码买量利器",
      texture: "机能炭黑斜纹/微格底 + 荧光绿切角标签与工业条码装饰，酷炫干练",
      phone: "正面真机居中，荧光绿切角进度条与状态徽章点亮画面",
      layout: { v: "上荧光绿机能标与大字，下居中真机", h: "左 46% 机能规格标与大字，右 54% 真机演示（适点击器 16:9）", s: "斜纹炭黑底居中嵌真机" },
      timeline: [["0–2s", "荧光绿机能标签滑入，硬核标题切入"], ["2–5s", "真机推近，荧光绿核心开关点亮"], ["5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "荧光绿完成进度定格 1.6s"], ["16–18s", "荧光绿切角 CTA，停稳 ≥2s"]],
      motions: ["mo-mask-wipe", "mo-progress-fill", "mo-tap-ripple"], terms: ["lt-glow", "rh-beat-sync", "cam-snap-zoom"],
      avoid: "荧光绿仅做关键按钮与状态标签（占比 <15%），避免满屏荧光刺眼。",
      summary: "小红书硬核机能风：炭黑斜纹底 + 荧光绿切角标签，精准打中数码/效率男性用户。",
      scenes: "点击器硬核自动化、扬声器清洁强力排水、个人热点极速稳连",
      imgDesc: "Horizontal 16:9 Xiaohongshu techwear carbon-black and neon-lime utility app ad with chamfered spec tags, bold industrial typography, and a front-facing Android punch-hole phone.",
      source: { name: "小红书硬核机能数码视觉风格", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#111315", ink: "#E5E7EB", label: "SPEC-01 · TECH", title: "ACTIVE.", sub: "机能炭黑 + 荧光绿切角标", ctaText: "START", cta: "background:#A3E635;color:#111315;border-radius:4px", phone: "background:#1C1F22;border:1.5px solid #A3E635;border-radius:12px;color:#A3E635", font: "mono", deco: "grid", dc: "rgba(163,230,53,.06)" },
      css: ".techwear{background:#111315;color:#E5E7EB}.lime-tag{background:#A3E635;color:#111315;font-weight:800}"
    },
    /* ---------- 第 12 期定时调研（2026-12-30）新增 ---------- */
    {
      id: "sty-shinkansen-flow", name: "新干线流线 · 极速银蓝", en: "Shinkansen Aero Speed", category: "现代科技", tier: "S", date: "2026-12-30", batch: 12,
      products: ["hotspot", "clicker"],
      palette: [{ hex: "#FFFFFF", role: "陶瓷纯白底" }, { hex: "#0369A1", role: "新干线深蓝" }, { hex: "#BAE6FD", role: "空气流线蓝" }, { hex: "#0F172A", role: "锐利深墨" }],
      fonts: "微斜体速度感新干线蓝无衬线主标题（BULLET-TRAIN WI-FI.）+ 蓝边白底胶囊眉标（HIGH-SPEED HOTSPOT）",
      texture: "纯净陶瓷白底 + 横向空气动力学银蓝速度流线（mo-speed-lines），传递高铁级极速移动不断网印象",
      phone: "银色 Android 居中挖孔直屏居中，纯净白屏展示新干线蓝 Wi-Fi 扇形弧、ON · 5G High-Speed 与低延迟读数",
      layout: { v: "上流线蓝斜体大字，中下高速银蓝流线横穿真机背后", h: "左 46% 斜体速度大字与流线眉标，右 54% 高速流线托起真机演示", s: "横向速度流线贯通，真机居中" },
      timeline: [["0–2s", "银蓝高速流线横扫画布（mo-speed-lines），斜体主标题切入"], ["2–5s", "银色真机推近，蓝白 Wi-Fi 信号弧逐层亮起（mo-wifi-arcs）"], ["5–13s", "演示本品真实移动中一键开启个人热点与多设备连接录屏"], ["13–16s", "「Zero Lag On The Move」速度状态停稳 1.6s"], ["16–18s", "新干线蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-speed-lines", "mo-wifi-arcs", "mo-stagger-up"], terms: ["cam-whip-zoom", "lt-signal-ripple", "rh-beat-sync"],
      avoid: "演示速率/延迟数据须符合实际或用通用高速表述，严禁虚假承诺突破运营商限速。",
      summary: "纯陶瓷白 + 新干线蓝空气动力学流线，把个人热点的移动高速感做成极简日系工业大片。",
      scenes: "个人热点高铁/通勤/差旅极速共享、效率工具极速卖点",
      imgDesc: "Vertical 9:16 sleek Japanese Shinkansen bullet-train aerodynamic Personal Hotspot ad on pure ceramic white swept by Shinkansen cobalt-sky blue horizontal speed lines, bold italic headline 'BULLET-TRAIN WI-FI.', silver Android punch-hole phone displaying blue Wi-Fi arcs and 'ON · 5G High-Speed'.",
      source: { name: "Japanese Shinkansen Industrial Aero / 极速流线美学", url: "https://dribbble.com/tags/speed-lines" },
      preview: { bg: "#FFFFFF", ink: "#0369A1", label: "AERO · 5G", title: "Bullet Wi-Fi.", sub: "陶瓷纯白 + 新干线蓝空气流线", ctaText: "Connect", cta: "background:#0369A1;color:#fff", phone: "background:#fff;border:2px solid #0369A1;border-radius:16px;color:#0369A1" },
      image: "assets/research_261230_01.jpg",
      css: ".aero{background:#fff;color:#0369A1}"
    },
    {
      id: "sty-metronome-beat", name: "瑞士节拍器 · 奶油机械律动", en: "Swiss Precision Metronome", category: "印刷版画", tier: "S", date: "2026-12-30", batch: 12,
      products: ["clicker", "prompter"],
      palette: [{ hex: "#FDFBF7", role: "象牙奶油底" }, { hex: "#DC2626", role: "机械朱红针" }, { hex: "#1F2937", role: "精密深炭字" }, { hex: "#D1D5DB", role: "半圆刻度弧" }],
      fonts: "瑞士钟表级精准粗体主标题（STEADY AS A METRONOME.）+ 等宽节拍读数（TEMPO: 100MS · STEADY）",
      texture: "暖象牙奶油纸底 + 半圆形精密节拍刻度线 + 朱红色机械摆针精准定格（mo-metronome-swing），优雅且精准",
      phone: "Android 居中挖孔直屏位于右侧，亮白自动点击 UI 配 1/2 靶心、Interval 100ms 与朱红 START 键（点击器仅做 16:9 横版）",
      layout: { v: "仅用于提词器等竖版产品：上节拍摆针刻度，下真机居中", h: "点击器标准 16:9 横版：左 48% 瑞士大字、半圆刻度与朱红机械摆针，右 52% 亮白真机演示", s: "半圆刻度与摆针居中，真机靠右" },
      timeline: [["0–2.2s", "朱红机械摆针伴清脆「嗒-嗒」声开始精准摆动（mo-metronome-swing），标题浮现"], ["2.2–5s", "左侧显示 TEMPO: 100MS，右侧真机 1/2 靶心随摆针节奏点亮"], ["5–13s", "演示本品真实定时点击与精准间隔设定录屏"], ["13–16s", "「STEADY」精准节拍与朱红 START 定格 1.6s"], ["16–18s", "朱红底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-metronome-swing", "mo-tap-ripple", "mo-number-roll"], terms: ["rh-beat-sync", "cam-static-lock", "rh-hold"],
      avoid: "点击器严格只做 16:9 横版；严禁任何游戏画面、社媒点赞、领金币暗示。",
      summary: "象牙奶油底 + 半圆精密刻度 + 朱红机械节拍器摆针，把自动点击的毫秒稳态做成瑞士钟表美学。",
      scenes: "点击器 16:9 横版精准节拍演示、提词器匀速语速调节",
      imgDesc: "Horizontal 16:9 Swiss precision mechanical metronome Auto Clicker ad on warm ivory cream with semi-circular tempo scale ticks, crimson pendulum needle, bold headline 'STEADY AS A METRONOME.', and front-facing Android phone on right showing light-mode auto-clicker UI.",
      source: { name: "Swiss Horology & Metronome Graphic Design", url: "https://www.behance.net/search/projects/swiss%20watch%20design" },
      preview: { bg: "#FDFBF7", ink: "#1F2937", label: "TEMPO · 100MS", title: "Steady Beat.", sub: "象牙奶油 + 半圆刻度 + 朱红摆针", ctaText: "START", cta: "background:#DC2626;color:#fff;border-radius:6px", phone: "background:#fff;border:2px solid #1F2937;border-radius:14px;color:#DC2626", font: "mono" },
      image: "assets/research_261230_02.jpg",
      css: ".metro-bg{background:#FDFBF7;color:#1F2937}"
    },
    {
      id: "sty-sunroom-green", name: "阳光玻璃花房 · 绿植透光", en: "Sunlit Botanical Sunroom", category: "温暖生活", tier: "S", date: "2026-12-30", batch: 12,
      products: ["screen", "couple"],
      palette: [{ hex: "#F8FAF5", role: "晨光玻璃白" }, { hex: "#22C55E", role: "嫩叶植萃绿" }, { hex: "#14532D", role: "深森标题绿" }, { hex: "#DCFCE7", role: "柔雾叶光绿" }],
      fonts: "舒缓自然深森绿无衬线主标题（Grow your focus.）+ 嫩绿胶囊眉标（SUNROOM CALM）",
      texture: "明亮阳光玻璃花房白底 + 极细黑框玻璃窗格 + 龟背竹/琴叶榕自然晨光透射叶影，极度护眼治愈",
      phone: "珍珠白 Android 居中挖孔直屏沐浴在晨光中，屏内清透 30:00 Deep Focus 植物绿圆环",
      layout: { v: "上叶绿眉标与标题，玻璃花房绿植框景，下居中珍珠白真机", h: "左 46% 阳光叶影与标题，右 54% 真机专注模式实演", s: "绿植叶影轻拂四周，真机居中" },
      timeline: [["0–2.6s", "晨光穿过玻璃花房与绿叶洒下柔影（lt-dappled），深森标题温和显现"], ["2.6–5.5s", "珍珠白真机聚焦，30:00 嫩绿专注圆环平滑闭合"], ["5.5–13s", "演示本品真实专注时段与远离刷屏设置录屏"], ["13–16s", "「Deep Focus」安静成长成果定格 1.6s"], ["16–18s", "深森绿胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-progress-fill", "mo-stagger-up"], terms: ["lt-dappled", "lt-architectural-shadow", "rh-hold"],
      avoid: "保持明亮通透日光感，避免绿叶过暗发沉。",
      summary: "晨光玻璃花房 + 细框窗格 + 龟背竹嫩绿叶影，自然松弛、极其护眼的亮色专注视觉。",
      scenes: "屏幕控制早间专注/戒刷屏/学习成长、治愈生活类",
      imgDesc: "Vertical 9:16 bright sunlit glass conservatory botanical sunroom Screen Control ad on greenhouse white with thin charcoal glass panes, fresh monstera green foliage and morning sunlight shadows, dark-forest headline 'Grow your focus.', pearl-white Android phone displaying '30:00 Deep Focus' green ring.",
      source: { name: "Botanical Sunroom Editorial / 自然日光视觉趋势", url: "https://dribbble.com/tags/botanical-ui" },
      preview: { bg: "#F8FAF5", ink: "#14532D", label: "SUNROOM · CALM", title: "Grow Focus.", sub: "玻璃花房白 + 嫩绿叶影 + 晨光", ctaText: "Focus", cta: "background:#22C55E;color:#fff", phone: "background:#fff;border:2px solid #86EFAC;border-radius:18px;color:#14532D" },
      image: "assets/research_261230_03.jpg",
      css: ".sunroom{background:#F8FAF5;color:#14532D}"
    },
    {
      id: "sty-prism-beam", name: "暗室光学棱镜 · 虹彩光谱", en: "Optical Glass Prism Beam", category: "暗场科技", tier: "S", date: "2026-12-30", batch: 12,
      products: ["cleaner", "prompter"],
      palette: [{ hex: "#0A0A0F", role: "丝绒暗室黑" }, { hex: "#FFFFFF", role: "入射纯白光" }, { hex: "#38BDF8", role: "光谱电光蓝" }, { hex: "#F43F5E", role: "光谱霓虹红" }, { hex: "#FACC15", role: "光谱明黄" }],
      fonts: "高对比几何纯白全大写标题（SPLIT THE NOISE. KEEP CLARITY.）+ 银白等宽眉标（OPTICAL ACOUSTICS // 165 HZ）",
      texture: "丝绒暗黑实验室底 + 一道纯白光束射入透明玻璃三棱镜，折射出锐利绚丽的彩虹光谱扇面（本期唯一深色系）",
      phone: "Android 居中挖孔直屏居中叠在光谱之上，深色屏内 165 Hz 虹彩声波环亮起，底边扬声器震出透亮水珠",
      layout: { v: "上等宽眉标与巨字，中三棱镜白光色散彩虹扇面，下居中真机与底边水珠", h: "左 46% 三棱镜入射白光与巨字，右 54% 折射彩虹扇面托起真机演示", s: "棱镜色散光束斜穿居中真机" },
      timeline: [["0–2.4s", "一道纯白光束射中三棱镜瞬间色散出彩虹光谱（lt-prism-spectrum），大字浮现"], ["2.4–5.5s", "真机推近，屏内 165 Hz 虹彩声波环共振亮起"], ["5.5–13s", "演示本品真实声波排水与多频段清音模式，底边水珠同步震出"], ["13–16s", "清澈音质收尾，165 Hz 虹彩环定格 1.6s"], ["16–18s", "虹彩细边纯白 CTA，停稳 ≥2s"]],
      motions: ["mo-cymatics-pulse", "mo-tap-ripple", "mo-shimmer-cta"], terms: ["lt-prism-spectrum", "lt-caustic-rim", "cam-whip-zoom"],
      avoid: "不承诺修复进水硬件损坏、不写 100%/最快；彩虹光谱保持锐利干净不糊成泥色。",
      summary: "丝绒黑暗室 + 透明玻璃三棱镜色散出锐利彩虹光谱，兼具物理高级感与震撼色彩张力。",
      scenes: "扬声器清洁声波频率分解、高端音频/提词器科技大片",
      imgDesc: "Vertical 9:16 obsidian-black optical glass prism rainbow spectrum Speaker Cleaner ad where a sharp white beam refracts through a glass prism into a crisp rainbow fan behind a front-facing Android phone displaying a glowing '165 Hz' rainbow acoustic ring and water droplets ejecting from the bottom speaker.",
      source: { name: "Optical Prism Dispersion / 经典光学物理平面美学", url: "https://www.behance.net/search/projects/prism%20light%20design" },
      preview: { bg: "linear-gradient(125deg,#0A0A0F 42%,rgba(244,63,94,.45) 58%,rgba(250,204,21,.4) 68%,rgba(56,189,248,.45) 78%,#0A0A0F 92%)", ink: "#FFFFFF", label: "PRISM · 165HZ", title: "Pure Clarity.", sub: "丝绒黑 + 三棱镜折射彩虹光谱", ctaText: "Clean", cta: "background:#fff;color:#0A0A0F", phone: "background:#0F1018;border:1.5px solid rgba(255,255,255,.4);border-radius:16px;color:#38BDF8" },
      image: "assets/research_261230_06.jpg",
      css: ".prism-bg{background:#0A0A0F;color:#fff}"
    },
    /* ---------- 第 13 期定时调研（2026-12-30 · 小红书工具类 App 视觉风格 20 套第二弹）新增 ---------- */
    {
      id: "sty-xhs-calendar-grid", name: "小红书月历打卡墙 · 绿勾自律表", en: "XHS Habit Calendar Grid", category: "印刷版画", tier: "S", date: "2026-12-30", batch: 13,
      products: ["screen", "couple", "clicker"],
      palette: [{ hex: "#FFFFFF", role: "纯白月历底" }, { hex: "#22C55E", role: "自律打卡绿" }, { hex: "#0F172A", role: "粗体日期黑" }, { hex: "#EF4444", role: "今日红圈" }],
      fonts: "超大无衬线月份标题 + 规整 7 列月历数字格，满屏绿色打卡对勾与今日红圈一眼抓住自律人群",
      texture: "纯净白月历网格底 + 满格绿色完成徽章 + 顶部撕页月历孔装饰，小红书打卡/自律笔记顶流视觉",
      phone: "正面真机置于月历打卡墙中央，屏幕内同步展示连续专注天数与绿色进度条",
      layout: { v: "上月份大字与连续打卡天数，中下 7 列月历绿勾背景托起真机", h: "左 46% 绿色打卡月历墙与大字，右 54% 真机实演", s: "月历格满铺，真机居中" },
      timeline: [["0–2.4s", "月历格逐天亮起绿色对勾，今日日期画上红圈，大字浮现"], ["2.4–5.5s", "真机升起，展示当日专注/纪念日状态"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "「21 Days Streak」自律成果定格 1.6s"], ["16–18s", "打卡绿胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-stagger-up", "mo-spring-pop", "mo-number-roll"], terms: ["cam-overhead-flatlay", "rh-hold"],
      avoid: "日期格保持干净留白，不要写满小字导致密密麻麻。",
      summary: "小红书自律党最爱月历打卡墙：纯白月历 + 满格绿勾 + 今日红圈，成就感一眼拉满。",
      scenes: "屏幕控制戒刷屏打卡、情侣倒数日记录、点击器每日高效",
      imgDesc: "Vertical 9:16 Xiaohongshu viral habit-tracker calendar wall Screen Control ad on pure white calendar grid filled with crisp emerald-green checkmarks and a red circle on today's date, bold charcoal headline 'Build a streak you love.', front-facing Android punch-hole phone displaying a clean green focus timer.",
      source: { name: "小红书自律月历打卡视觉趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FFFFFF", ink: "#0F172A", label: "STREAK · 21 DAYS", title: "Checked ✓", sub: "纯白月历墙 + 满格自律绿勾", ctaText: "Start", cta: "background:#22C55E;color:#fff", phone: "background:#fff;border:2px solid #22C55E;border-radius:16px;color:#22C55E", deco: "grid", dc: "rgba(15,23,42,.08)" },
      css: ".cal-bg{background:#fff;color:#0F172A}.cal-ok{background:#22C55E;color:#fff;border-radius:8px}"
    },
    {
      id: "sty-xhs-ipad-study", name: "小红书无纸化学习 · 分屏笔记风", en: "XHS Paperless Study Split", category: "现代科技", tier: "A", date: "2026-12-30", batch: 13,
      products: ["prompter", "screen", "clicker"],
      palette: [{ hex: "#F8FAFC", role: "护眼浅灰白" }, { hex: "#E0E7FF", role: "思维导图蓝紫" }, { hex: "#3B82F6", role: "重点标注蓝" }, { hex: "#1E293B", role: "正文深岩" }],
      fonts: "清爽学习笔记无衬线标题 + 蓝紫重点框与手写序号（01 / 02 / 03）",
      texture: "仿无纸化平板分屏画布（左大纲重点框 + 右真机演示），小红书考研/职场学习党超高收藏视觉",
      phone: "正面真机置于右侧分屏区，左侧用蓝紫圆角笔记框同步提炼 3 个核心步骤",
      layout: { v: "上蓝紫大纲框与标题，下居中真机", h: "左 48% 蓝紫重点笔记分屏，右 52% 真机操作实演（极适点击器 16:9）", s: "左右分屏平衡构图" },
      timeline: [["0–2.4s", "分屏笔记画布展开，蓝紫重点框与标题滑入"], ["2.4–5.5s", "真机切入，右侧操作与左侧序号高亮联动"], ["5.5–13s", "演示本品真实核心功能录屏"], ["13–16s", "完整学习/效率总结卡定格 1.6s"], ["16–18s", "重点蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-stagger-up", "mo-marker-highlight", "mo-highlight-box"], terms: ["cam-static-lock", "rh-hold"],
      avoid: "笔记框内文字保持简短关键词，避免大段密字。",
      summary: "小红书无纸化学习爆款分屏：护眼浅灰白 + 蓝紫大纲框 + 重点蓝标，高知学习氛围拉满。",
      scenes: "提词器课程录制、屏幕控制考研学习专注、点击器办公效率",
      imgDesc: "Horizontal 16:9 Xiaohongshu paperless study split-screen layout on soft eye-care grey-white with periwinkle callout boxes, blue highlight tags, and a front-facing Android phone.",
      source: { name: "小红书无纸化学习分屏笔记美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F8FAFC", ink: "#1E293B", label: "STUDY · NOTES", title: "Smart Flow.", sub: "护眼浅灰 + 蓝紫分屏笔记框", ctaText: "Learn", cta: "background:#3B82F6;color:#fff", phone: "background:#fff;border:2px solid #3B82F6;border-radius:14px;color:#3B82F6;box-shadow:0 10px 24px rgba(59,130,246,.12)" },
      css: ".study-box{background:#E0E7FF;color:#1E293B;border-left:4px solid #3B82F6;border-radius:10px}"
    },
    {
      id: "sty-xhs-receipt-list", name: "小红书热敏小票风 · 锯齿清单", en: "XHS Thermal Receipt List", category: "印刷版画", tier: "S", date: "2026-12-30", batch: 13,
      products: ["clicker", "watermark", "couple"],
      palette: [{ hex: "#F9F8F4", role: "热敏纸米白" }, { hex: "#18181B", role: "点阵打印黑" }, { hex: "#E5E7EB", role: "桌面浅灰底" }, { hex: "#EF4444", role: "盖章红点缀" }],
      fonts: "等宽热敏打印机字体（ITEM 01 / INTERVAL 100MS / TOTAL: SAVED），黑白极简配虚线分割与条形码",
      texture: "上下锯齿撕边热敏小票纸条 + 等宽逐行打印感 + 底部条形码，小红书文艺极简爆款创意",
      phone: "正面真机与修长热敏小票并列，小票上逐行打印出本品参数/步骤/打卡记录",
      layout: { v: "上锯齿热敏小票头与标题，下真机压在小票清单上", h: "左 46% 锯齿热敏小票清单逐行打印，右 54% 真机实演（极适点击器 16:9）", s: "小票斜放托底，真机居中" },
      timeline: [["0–2.4s", "热敏小票从顶部咔哒打印滑出（mo-mask-wipe），标题与参数逐行显现"], ["2.4–5.5s", "真机切入，对应小票每条项目同步演示"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "小票底部 TOTAL 成果与条形码定格 1.6s"], ["16–18s", "墨黑底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-typewriter", "mo-mask-wipe", "mo-stagger-up"], terms: ["cam-overhead-flatlay", "lt-film-grain", "rh-hold"],
      avoid: "小票文字保持大号清晰可读，不要真的做成看不清的小字密排。",
      summary: "小红书文艺效率爆款“热敏小票”：锯齿纸边 + 等宽点阵清单 + 条形码，创意辨识度极高。",
      scenes: "点击器 16:9 参数清单、水印相机打卡小票、情侣恋爱账单",
      imgDesc: "Horizontal 16:9 Xiaohongshu viral thermal paper receipt aesthetic mobile ad for an Auto Clicker utility app on soft light-grey desk: left side crisp serrated-edge off-white thermal receipt printing bold monospace steps ('01 TARGET ... OK', '02 INTERVAL ... 100MS', '03 LOOP ... AUTO') with a barcode; right side a front-facing Android punch-hole phone displaying a clean light-mode auto-clicker UI.",
      source: { name: "小红书文艺热敏小票平面创意趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#E5E7EB", ink: "#18181B", label: "RECEIPT #01", title: "100MS · OK", sub: "锯齿热敏小票 + 等宽打印清单", ctaText: "START", cta: "background:#18181B;color:#F9F8F4;border-radius:4px", phone: "background:#F9F8F4;border:2px dashed #18181B;border-radius:10px;color:#18181B", font: "mono" },
      css: ".receipt{background:#F9F8F4;color:#18181B;font-family:'JetBrains Mono',monospace;border-block:3px dashed #18181B}"
    },
    {
      id: "sty-xhs-folder-tabs", name: "小红书牛皮文件夹 · 彩色索引耳标", en: "XHS Manila Folder Tabs", category: "印刷版画", tier: "A", date: "2026-12-30", batch: 13,
      products: ["clicker", "hotspot", "prompter"],
      palette: [{ hex: "#F5EFE6", role: "牛皮档案底" }, { hex: "#F59E0B", role: "索引琥珀标" }, { hex: "#10B981", role: "索引翡翠标" }, { hex: "#3B82F6", role: "索引天蓝标" }, { hex: "#1F2937", role: "档案墨字" }],
      fonts: "秩序感无衬线标题 + 顶部阶梯排列的彩色档案夹索引标签（Tab 1 / Tab 2 / Tab 3）",
      texture: "暖牛皮纸档案袋质感 + 3 枚错落彩色圆角索引耳标，切换功能时如翻阅实体文件夹般清晰",
      phone: "正面真机置于最前层牛皮档案卡中，顶部彩色耳标随演示功能切换高亮",
      layout: { v: "顶三色索引耳标，上大字，中下档案卡托起真机", h: "左 46% 三色索引耳标与步骤说明，右 54% 真机演示", s: "档案袋居中，顶部露三色耳标" },
      timeline: [["0–2.2s", "三色档案耳标依次弹出，档案大字浮现"], ["2.2–5.2s", "真机从档案卡内滑出，第 1 枚耳标高亮"], ["5.2–13s", "随演示切换第 2/3 枚耳标高亮，展示真实功能录屏"], ["13–16s", "完整档案总结卡停稳 1.6s"], ["16–18s", "墨黑胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-card-stack", "mo-stagger-up", "mo-spring-pop"], terms: ["lt-paper-drop", "cam-static-lock", "rh-hold"],
      avoid: "耳标文字简短清晰（1–2 个词），避免挤压溢出。",
      summary: "小红书秩序感“牛皮文件夹”：暖牛皮纸 + 顶部三色索引耳标，多卖点切换条理分明。",
      scenes: "点击器多模式切换、个人热点多场景、提词器脚本分类",
      imgDesc: "Vertical 9:16 tactile manila file folder aesthetic with colorful amber, emerald, and blue stepped index tabs on top and a front-facing Android phone.",
      source: { name: "小红书档案袋/文件夹排版美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F5EFE6", ink: "#1F2937", label: "TAB 01 · 02 · 03", title: "All Filed.", sub: "牛皮档案纸 + 三色索引耳标", ctaText: "Open", cta: "background:#F59E0B;color:#1F2937", phone: "background:#fff;border:2px solid #1F2937;border-radius:14px;color:#10B981;box-shadow:0 -8px 0 #3B82F6" },
      css: ".folder{background:#F5EFE6;border-radius:18px;box-shadow:0 -10px 0 #F59E0B}"
    },
    {
      id: "sty-xhs-chat-bubble", name: "小红书聊天对话体 · 痛点问答气泡", en: "XHS Chat Q&A Bubbles", category: "高燃排版", tier: "S", date: "2026-12-30", batch: 13,
      products: ["hotspot", "cleaner", "screen"],
      palette: [{ hex: "#F2F4F7", role: "聊天浅灰底" }, { hex: "#FFFFFF", role: "提问白气泡" }, { hex: "#22C55E", role: "神回复绿气泡" }, { hex: "#111827", role: "对话深黑字" }],
      fonts: "自然聊天口语短句（左白气泡问痛点 → 右绿气泡甩出神级解法），0 广告感的原生种草",
      texture: "极简聊天界面浅灰底 + 圆角带小尖角白/绿双色对话气泡 + 柔和浮影",
      phone: "上方一问一答两个气泡瞬间勾起好奇，下方紧接正面真机直接亮出解决方案",
      layout: { v: "上左白右绿问答气泡，下居中真机直接演示", h: "左 46% 3 条连续问答对话气泡，右 54% 真机演示", s: "气泡置顶，真机居中偏下" },
      timeline: [["0–2.4s", "「叮咚」弹出左侧白色痛点气泡 → 0.8s 后弹出右侧绿色解法气泡（mo-spring-pop）"], ["2.4–5.5s", "真机从下方滑入直接亮出界面"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "绿色气泡弹出「太丝滑了！」口碑句定格 1.6s"], ["16–18s", "聊天绿胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-stagger-up", "mo-tap-ripple"], terms: ["rh-hook-3s", "rh-hold"],
      avoid: "严禁照搬微信/WhatsApp 商标或完整仿冒聊天软件界面，仅采用通用极简对话气泡视觉；气泡文案 100% 本地化。",
      summary: "小红书原生种草神器“问答气泡体”：左白气泡吐痛点 + 右绿气泡给解法，毫无硬广感。",
      scenes: "个人热点救急问答、扬声器进水求助、屏幕控制戒刷屏种草",
      imgDesc: "Vertical 9:16 clean chat Q&A bubble mobile ad on light grey with a white left question bubble and green right answer bubble above a front-facing Android punch-hole phone.",
      source: { name: "小红书原生对话气泡种草结构", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F2F4F7", ink: "#111827", label: "Q & A · TIP", title: "Solved!", sub: "左白痛点气泡 + 右绿解法气泡", ctaText: "Try Now", cta: "background:#22C55E;color:#fff", phone: "background:#fff;border:2px solid #22C55E;border-radius:18px;color:#22C55E" },
      css: ".bub-q{background:#fff;border-radius:18px 18px 18px 4px}.bub-a{background:#22C55E;color:#fff;border-radius:18px 18px 4px 18px}"
    },
    {
      id: "sty-xhs-butter-blue", name: "小红书黄油蓝莓 · 奶黄撞雾蓝", en: "XHS Butter Yellow & Blueberry", category: "温暖生活", tier: "S", date: "2026-12-30", batch: 13,
      products: ["hotspot", "screen", "couple"],
      palette: [{ hex: "#FEF9C3", role: "融化黄油黄" }, { hex: "#3B82F6", role: "雾感蓝莓蓝" }, { hex: "#FFFFFF", role: "洁白圆角卡" }, { hex: "#1E3A8A", role: "深海蓝主字" }],
      fonts: "饱满圆润深海蓝主标题 + 蓝莓蓝圆角胶囊，奶黄与雾蓝碰撞出极度清爽高级的韩系/小红书氛围",
      texture: "2026 小红书顶流显白配色“黄油黄 × 蓝莓蓝”：奶黄哑光底 + 纯白柔和圆角卡 + 雾蓝信号/按钮点缀",
      phone: "珍珠白正面真机居中，屏内蓝白清透 UI 与外围融化黄油底形成极佳色彩呼吸感",
      layout: { v: "上雾蓝胶囊与深海蓝大字，中下黄油黄底托起珍珠白真机与纯白状态卡", h: "左 46% 奶黄底深蓝大字与白卡，右 54% 真机演示", s: "黄油黄满铺，蓝白真机居中" },
      timeline: [["0–2.4s", "融化黄油黄画布展开，深海蓝大字与蓝莓胶囊轻弹浮现"], ["2.4–5.5s", "珍珠白真机升起，雾蓝信号弧/进度环亮起"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "纯白蓝字成果卡停稳 1.6s"], ["16–18s", "蓝莓蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-wifi-arcs", "mo-stagger-up"], terms: ["lt-soft-pastel-bloom", "lt-soft-shadow", "rh-hold"],
      avoid: "黄油黄保持柔和低饱和奶黄（#FEF9C3），避免变成刺眼荧光黄。",
      summary: "2026 小红书现象级配色“黄油黄 × 蓝莓蓝”：柔奶黄底撞雾感蓝莓蓝，清爽时髦、男女通吃。",
      scenes: "个人热点高颜值买量、屏幕控制轻快专注、情侣日常",
      imgDesc: "Vertical 9:16 Xiaohongshu viral 2026 Butter-Yellow (#FEF9C3) and Blueberry-Blue (#3B82F6) Personal Hotspot mobile ad: soft matte butter-yellow canvas, crisp blueberry-blue pill 'INSTANT HOTSPOT', deep-blue headline 'Smooth Wi-Fi, anywhere.', floating pure-white rounded cards, and a pearl-white Android punch-hole phone displaying a clean blue-and-white active hotspot UI.",
      source: { name: "小红书 2026 黄油黄×蓝莓蓝流行配色", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FEF9C3", ink: "#1E3A8A", label: "BUTTER · BLUE", title: "Smooth Wi-Fi.", sub: "融化黄油黄 × 雾感蓝莓蓝", ctaText: "Connect", cta: "background:#3B82F6;color:#fff", phone: "background:#fff;border:2px solid #3B82F6;border-radius:18px;color:#3B82F6;box-shadow:0 16px 32px rgba(59,130,246,.15)" },
      css: ".butter{background:#FEF9C3;color:#1E3A8A}.blueberry{background:#3B82F6;color:#fff}"
    },
    {
      id: "sty-xhs-sea-salt", name: "小红书海盐芝士 · 浅蓝奶白渐变", en: "XHS Sea Salt Cheese", category: "温暖生活", tier: "A", date: "2026-12-30", batch: 13,
      products: ["cleaner", "hotspot", "screen"],
      palette: [{ hex: "#E0F2FE", role: "海盐浅蓝" }, { hex: "#FFFDF7", role: "芝士奶白" }, { hex: "#0284C7", role: "海蓝主字" }, { hex: "#38BDF8", role: "清澈冰蓝" }],
      fonts: "清透圆润海蓝主标题，搭配芝士奶白圆角卡与轻盈冰蓝徽章",
      texture: "海盐浅蓝与芝士奶白温柔对角渐变，空气感十足，看久不腻",
      phone: "银白正面真机居中，清爽蓝白界面与背景浑然一体",
      layout: { v: "上海蓝标题，中下海盐芝士渐层托起真机", h: "左 46% 标题与奶白卡，右 54% 真机实演", s: "海盐奶白居中托起真机" },
      timeline: [["0–2.4s", "海盐蓝白渐层轻柔铺开，海蓝标题失焦渐清"], ["2.4–5.5s", "银白真机浮现，芝士奶白状态卡弹出"], ["5.5–13s", "演示本品真实核心功能录屏"], ["13–16s", "清澈成果卡停稳 1.6s"], ["16–18s", "海蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-phone-float", "mo-stagger-up"], terms: ["lt-soft-pastel-bloom", "cam-slow-drift", "rh-hold"],
      avoid: "保持轻盈高明度，不要加入深黑重边框。",
      summary: "小红书爆款“海盐芝士”配色：海盐浅蓝 + 芝士奶白渐层，清澈通透、清爽感拉满。",
      scenes: "扬声器清洁清澈水感、个人热点清爽连接、屏幕控制",
      imgDesc: "Vertical 9:16 Xiaohongshu sea-salt ice-blue to cheese-cream gradient mobile ad with crisp ocean-blue typography and a silver Android punch-hole phone.",
      source: { name: "小红书海盐芝士清新配色美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(155deg,#E0F2FE,#FFFDF7)", ink: "#0284C7", label: "SEA SALT · CHEESE", title: "Pure & Light.", sub: "海盐浅蓝 + 芝士奶白渐层", ctaText: "Try Now", cta: "background:#0284C7;color:#fff", phone: "background:#fff;border:2px solid #38BDF8;border-radius:18px;color:#0284C7" },
      css: ".seasalt{background:linear-gradient(155deg,#E0F2FE 0%,#FFFDF7 100%);color:#0284C7}"
    },
    {
      id: "sty-xhs-apricot-tea", name: "小红书杏仁奶茶 · 柔咖极简杂志", en: "XHS Almond Milk Tea", category: "温暖生活", tier: "A", date: "2026-12-30", batch: 13,
      products: ["prompter", "screen", "couple"],
      palette: [{ hex: "#F5EDE4", role: "杏仁奶底" }, { hex: "#B48A64", role: "烤杏仁棕" }, { hex: "#292524", role: "意式深咖字" }, { hex: "#FFFFFF", role: "柔白留白" }],
      fonts: "法式/杂志优雅衬线深咖主标题 + 极细烤杏仁棕分隔线，知性松弛",
      texture: "柔雾杏仁奶茶底 + 精致细线杂志分栏，适合高客单价/知性都市白领受众",
      phone: "米白/深灰正面真机置于杂志分栏下方，气质高级克制",
      layout: { v: "上细线杂志栏头与衬线大字，下居中真机", h: "左 46% 杂志衬线大字与细线说明，右 54% 真机演示", s: "杂志框居中，上字下机" },
      timeline: [["0–2.4s", "杏仁奶底细线展开，衬线大字温和淡入"], ["2.4–5.5s", "真机浮现，关键卖点以杂志批注形式出现"], ["5.5–13s", "演示本品真实核心功能录屏"], ["13–16s", "知性金句定格 1.6s"], ["16–18s", "深咖底奶白字 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-mask-wipe", "mo-stagger-up"], terms: ["lt-architectural-shadow", "cam-slow-drift", "rh-hold"],
      avoid: "避免高饱和色破坏奶茶低饱和知性感。",
      summary: "小红书知性博主最爱“杏仁奶茶”风：柔和杏仁奶底 + 烤杏仁棕细线 + 杂志衬线，高级耐看。",
      scenes: "提词器知性口播、屏幕控制都市自律、情侣精致记录",
      imgDesc: "Vertical 9:16 refined almond milk-tea editorial magazine utility ad on warm beige with roasted-almond thin rules, serif espresso typography, and a clean Android phone.",
      source: { name: "小红书杏仁奶茶知性杂志美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F5EDE4", ink: "#292524", label: "ALMOND · TEA", title: "Effortless.", sub: "杏仁奶底 + 烤杏仁棕细线杂志", ctaText: "Begin", cta: "background:#292524;color:#F5EDE4", phone: "background:#FFFDF9;border:1.5px solid #B48A64;border-radius:16px;color:#B48A64", font: "serif" },
      css: ".almond{background:#F5EDE4;color:#292524;border-color:#B48A64}"
    },
    {
      id: "sty-xhs-berry-yogurt", name: "小红书蓝莓酸奶 · 紫粉双拼柔光", en: "XHS Berry Yogurt Glow", category: "温暖生活", tier: "A", date: "2026-12-30", batch: 13,
      products: ["couple", "prompter", "hotspot"],
      palette: [{ hex: "#F3E8FF", role: "蓝莓浅紫" }, { hex: "#FCE7F3", role: "酸奶浅粉" }, { hex: "#7E22CE", role: "浆果深紫" }, { hex: "#FFFFFF", role: "纯白浮卡" }],
      fonts: "饱满现代浆果紫标题，搭配柔粉蓝莓渐变光斑与纯白气泡卡",
      texture: "蓝莓浅紫与酸奶浅粉双拼柔雾光晕，自带甜美滤镜",
      phone: "珍珠白正面真机居中，屏内紫粉清爽主题，年轻女性点击率高",
      layout: { v: "上浆果紫大字，中下紫粉柔光托起真机", h: "左 46% 标题与纯白气泡卡，右 54% 真机演示", s: "紫粉柔光居中环绕真机" },
      timeline: [["0–2.4s", "蓝莓紫与酸奶粉柔光融合，标题轻弹上浮"], ["2.4–5.5s", "珍珠白真机升起，白卡错峰弹出"], ["5.5–13s", "演示本品真实核心功能录屏"], ["13–16s", "浆果紫亮点卡片定格 1.6s"], ["16–18s", "浆果紫胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-phone-float", "mo-stagger-up"], terms: ["lt-soft-pastel-bloom", "lt-soft-shadow", "rh-hold"],
      avoid: "紫粉保持高明度酸奶质感，不要变暗沉。",
      summary: "小红书高颜值“蓝莓酸奶”：浅紫+浅粉柔光双拼 + 浆果紫强调，甜美轻盈。",
      scenes: "情侣倒数日、提词器女性创作者、个人热点年轻向",
      imgDesc: "Vertical 9:16 Xiaohongshu berry-yogurt soft lavender-pink dual glow mobile ad with deep-berry headline, pure white cards, and a pearl-white Android phone.",
      source: { name: "小红书蓝莓酸奶紫粉配色趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(135deg,#F3E8FF,#FCE7F3)", ink: "#7E22CE", label: "BERRY · YOGURT", title: "Sweet Sync.", sub: "蓝莓浅紫 + 酸奶浅粉双拼柔光", ctaText: "Try It", cta: "background:#7E22CE;color:#fff", phone: "background:#fff;border:2px solid #D8B4FE;border-radius:18px;color:#7E22CE" },
      css: ".berry{background:linear-gradient(135deg,#F3E8FF 0%,#FCE7F3 100%);color:#7E22CE}"
    },
    {
      id: "sty-xhs-mint-lemon", name: "小红书青柠薄荷冰 · 夏日透心凉", en: "XHS Mint Lemon Ice", category: "高燃排版", tier: "A", date: "2026-12-30", batch: 13,
      products: ["cleaner", "hotspot", "screen"],
      palette: [{ hex: "#ECFDF5", role: "薄荷冰底" }, { hex: "#FEF08A", role: "鲜柠黄标" }, { hex: "#059669", role: "翠绿主字" }, { hex: "#FFFFFF", role: "冰块纯白" }],
      fonts: "清脆翠绿粗体大字 + 鲜柠黄圆角高亮条，视觉降温感极强",
      texture: "透心凉薄荷冰浅绿底 + 鲜柠黄胶囊标签 + 晶莹气泡点缀，清凉解腻",
      phone: "银白正面真机居中，翠绿与鲜柠黄双色高明度 UI 极其醒目",
      layout: { v: "上鲜柠黄胶囊与翠绿大字，下真机配透亮气泡", h: "左 46% 翠绿大字与柠檬标签，右 54% 真机演示", s: "薄荷冰底居中托起真机" },
      timeline: [["0–2.2s", "薄荷冰底与气泡上升（mo-bubble-pop），鲜柠胶囊与翠绿大字弹入"], ["2.2–5.2s", "银白真机切入演示核心开关"], ["5.2–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "清爽完成结果定格 1.6s"], ["16–18s", "翠绿底白字 CTA，停稳 ≥2s"]],
      motions: ["mo-bubble-pop", "mo-spring-pop", "mo-tap-ripple"], terms: ["lt-caustic-rim", "rh-beat-sync", "rh-hold"],
      avoid: "柠檬黄只作胶囊与局部高亮，正文一律用深翠绿保对比。",
      summary: "小红书夏日清爽爆款“青柠薄荷冰”：薄荷冰绿 + 鲜柠黄胶囊，通透解腻、一眼提神。",
      scenes: "扬声器清洁清凉排水、个人热点流畅无阻、屏幕控制清醒专注",
      imgDesc: "Vertical 9:16 refreshing mint-lemon ice utility app ad on pale mint-ice green with lemon-yellow pills, emerald typography, and a silver Android phone.",
      source: { name: "小红书青柠薄荷夏日视觉趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#ECFDF5", ink: "#059669", label: "MINT · LEMON", title: "Cool Clear.", sub: "薄荷冰绿 + 鲜柠黄高亮胶囊", ctaText: "Clean", cta: "background:#059669;color:#fff", phone: "background:#fff;border:2px solid #059669;border-radius:16px;color:#059669;box-shadow:6px 6px 0 #FEF08A" },
      css: ".mintice{background:#ECFDF5;color:#059669}.lemon-p{background:#FEF08A;color:#065F46}"
    },
    {
      id: "sty-xhs-terracotta-sun", name: "小红书日落橘棕 · 美拉德质感风", en: "XHS Maillard Sunset Brown", category: "温暖生活", tier: "A", date: "2026-12-30", batch: 13,
      products: ["watermark", "couple", "prompter"],
      palette: [{ hex: "#FFF7ED", role: "暖阳米白" }, { hex: "#C2410C", role: "日落焦糖橘" }, { hex: "#7C2D12", role: "美拉德深咖" }, { hex: "#FED7AA", role: "暖橙柔光" }],
      fonts: "浓郁质感美拉德深咖大字 + 日落焦糖橘强调词，秋冬/复古高级感",
      texture: "暖米底配落日焦糖橘柔和斜光（lt-golden-hour）+ 皮革/纸张微颗粒，小红书美拉德风代表",
      phone: "正面真机置于暖阳斜光中，搭配温暖日落色调实拍或界面",
      layout: { v: "上美拉德深咖标题，中下焦糖暖光托起真机", h: "左 46% 日落暖光标题，右 54% 真机演示", s: "暖阳斜光贯穿居中真机" },
      timeline: [["0–2.4s", "日落暖光缓缓洒满画布，深咖大字浮现"], ["2.4–5.5s", "真机切入，焦糖橘胶囊标注核心卖点"], ["5.5–13s", "演示本品真实核心功能录屏"], ["13–16s", "温暖质感成果定格 1.6s"], ["16–18s", "焦糖橘胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-stagger-up", "mo-card-stack"], terms: ["lt-golden-hour", "lt-film-grain", "rh-hold"],
      avoid: "美拉德棕保持温暖明亮，不要压成昏暗泥土色。",
      summary: "小红书顶流“美拉德日落橘棕”：暖米底 + 焦糖橘斜光 + 深咖大字，浓郁高级有温度。",
      scenes: "水印相机秋冬/旅拍打卡、情侣日落回忆、提词器温暖口播",
      imgDesc: "Vertical 9:16 Xiaohongshu Maillard sunset caramel-orange and warm espresso editorial ad on sunlit cream with golden-hour glow and a clean Android phone.",
      source: { name: "小红书美拉德风色彩趋势", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(155deg,#FFF7ED,#FED7AA)", ink: "#7C2D12", label: "MAILLARD · SUN", title: "Golden.", sub: "暖米 + 焦糖橘 + 美拉德深咖", ctaText: "Start", cta: "background:#C2410C;color:#fff", phone: "background:#FFFDF9;border:2px solid #C2410C;border-radius:16px;color:#C2410C" },
      css: ".maillard{background:linear-gradient(155deg,#FFF7ED,#FED7AA);color:#7C2D12}"
    },
    {
      id: "sty-xhs-magnifying", name: "小红书放大镜细节 · 2× 局部特写", en: "XHS Magnifier Detail Zoom", category: "现代科技", tier: "S", date: "2026-12-30", batch: 13,
      products: ["watermark", "clicker", "hotspot"],
      palette: [{ hex: "#F8FAFC", role: "洁净白灰底" }, { hex: "#2563EB", role: "放大镜环蓝" }, { hex: "#0F172A", role: "锐利深墨字" }, { hex: "#FFFFFF", role: "高光镜面" }],
      fonts: "直截了当的功能细节标题 + 2× 圆形蓝边放大镜直接把手机里最关键的按钮/时间戳放大给用户看",
      texture: "纯净浅灰白底 + 带玻璃反光与柔阴影的 2× 圆形放大镜浮层，小红书教程/工具卖点最直观手法",
      phone: "正面真机清晰展示全貌，圆形蓝边放大镜精准对准核心开关或底部 GPS 水印做 2× 放大特写",
      layout: { v: "上标题，中下真机 + 浮于一侧的 2× 圆形放大镜特写", h: "左 46% 标题与 2× 放大镜特写圆窗，右 54% 真机全貌演示", s: "放大镜叠在真机关键部位上方" },
      timeline: [["0–2.2s", "真机全貌与标题出现，蓝边放大镜滑入锁定核心功能区"], ["2.2–5.2s", "放大镜内清晰呈现 2× 细节（如 GPS 坐标/100ms 开关）"], ["5.2–13s", "演示本品真实核心功能操作录屏，放大镜跟随关键动作"], ["13–16s", "放大镜特写结果定格 1.6s"], ["16–18s", "蓝边科技胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-highlight-box", "mo-tap-ripple", "mo-stagger-up"], terms: ["cam-whip-zoom", "lt-soft-shadow", "rh-hold"],
      avoid: "放大镜圆窗必须按真实 UI 截图像素坐标精准对齐，严禁偏移点歪。",
      summary: "小红书工具教程最实用“2× 放大镜特写”：洁净白底 + 蓝边高光放大镜直接把核心细节放大看清。",
      scenes: "水印相机时间戳细节、点击器精准参数、个人热点开关细节",
      imgDesc: "Vertical 9:16 crisp utility app ad on clean light grey featuring a glossy 2x circular blue-rimmed magnifying loupe zooming sharply onto the key button of a front-facing Android phone.",
      source: { name: "小红书工具教程放大镜细节构图", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F8FAFC", ink: "#0F172A", label: "2× · DETAIL", title: "See Clearly.", sub: "洁净白底 + 2× 蓝边放大镜特写", ctaText: "Zoom In", cta: "background:#2563EB;color:#fff", phone: "background:#fff;border:2px solid #2563EB;border-radius:16px;color:#2563EB;box-shadow:0 0 0 6px rgba(37,99,235,.12)" },
      css: ".loupe{border-radius:50%;border:5px solid #2563EB;box-shadow:0 18px 40px rgba(37,99,235,.25)}"
    },
    {
      id: "sty-xhs-magazine-cover", name: "小红书时尚杂志封面 · 大字刊头", en: "XHS Fashion Magazine Cover", category: "印刷版画", tier: "A", date: "2026-12-30", batch: 13,
      products: ["couple", "watermark", "prompter"],
      palette: [{ hex: "#FFFFFF", role: "杂志纯白边" }, { hex: "#111827", role: "经典刊头黑" }, { hex: "#E11D48", role: "封面点睛红" }, { hex: "#F3F4F6", role: "内页浅灰" }],
      fonts: "顶部通贯全屏的超大衬线杂志刊头 + 左右小栏封面导语（ISSUE 2026 / TOP PICK）",
      texture: "经典 Vogue/Kinfolk 式小红书杂志封面留白排版，把日常工具 App 拍出大片高级感",
      phone: "真机居中如封面人物般压住刊头下沿，左右两侧排布精简导语卖点",
      layout: { v: "顶通贯衬线刊头，真机居中压刊头，左右小栏导语", h: "杂志跨页：左刊头与导语目录，右真机大片", s: "杂志白边包框，刊头置顶真机居中" },
      timeline: [["0–2.4s", "纯白杂志框与通贯衬线刊头利落显现"], ["2.4–5.5s", "真机优雅升起压住刊头下沿，左右导语错峰淡入"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "杂志封面定格 1.6s"], ["16–18s", "墨黑红点 CTA，停稳 ≥2s"]],
      motions: ["mo-mask-wipe", "mo-stagger-up", "mo-blur-in"], terms: ["cam-frame-in-frame", "rh-hold"],
      avoid: "左右导语保持简短 2–3 条，避免字多像传单。",
      summary: "小红书质感大片“时尚杂志封面”：通贯衬线刊头 + 真机压字 + 精致导语，高级感拉满。",
      scenes: "情侣倒数日大片、水印相机摄影大片、提词器时尚博主",
      imgDesc: "Vertical 9:16 high-fashion magazine cover layout on white with a giant serif masthead across the top, crisp editorial callouts on the sides, and a sleek Android phone centered.",
      source: { name: "小红书杂志封面感排版美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FFFFFF", ink: "#111827", label: "ISSUE · 2026", title: "VOGUE UI.", sub: "通贯衬线刊头 + 杂志封面导语", ctaText: "Read", cta: "background:#E11D48;color:#fff;border-radius:0", phone: "background:#F3F4F6;border:1.5px solid #111827;border-radius:14px;color:#111827", font: "serif" },
      css: ".masthead{font-family:Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:#111827}"
    },
    {
      id: "sty-xhs-comic-burst", name: "小红书漫画气泡 · 夸张痛点吐槽", en: "XHS Pop Comic Speech Burst", category: "高燃排版", tier: "A", date: "2026-12-30", batch: 13,
      products: ["cleaner", "hotspot", "clicker"],
      palette: [{ hex: "#FFFFFF", role: "漫画白纸" }, { hex: "#FF5C8A", role: "爆炸气泡粉" }, { hex: "#FACC15", role: "漫画音效黄" }, { hex: "#111827", role: "粗黑漫画线" }],
      fonts: "高能粗体漫画感标题装进尖角爆炸对话气泡，配半调网点与集中线，趣味反差极强",
      texture: "纯净漫画白纸 + 彩色爆炸气泡（粉/黄）+ 粗黑手绘漫画框，比黑白漫画更亮眼吸睛",
      phone: "正面真机装进粗黑漫画分格中，顶部爆炸气泡直接吐槽用户痛点",
      layout: { v: "上彩色爆炸气泡痛点吐槽，下漫画分格真机演示", h: "左 46% 漫画分格痛点爆炸气泡，右 54% 真机解法分格", s: "两格漫画分屏，真机居中" },
      timeline: [["0–1.8s", "爆炸气泡伴漫画音效弹入（mo-spring-pop），集中线一闪"], ["1.8–4.8s", "切入真机解法漫画格，核心按钮高亮"], ["4.8–13s", "演示本品真实核心功能快节奏录屏"], ["13–16s", "「搞定！」漫画气泡弹出定格 1.6s"], ["16–18s", "亮粉黑边 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-glitch", "mo-tap-ripple"], terms: ["rh-hook-3s", "rh-beat-sync", "cam-snap-zoom"],
      avoid: "漫画网点与线条留在真机外围，保证屏幕界面本身清晰无遮挡。",
      summary: "小红书高互动“彩色漫画气泡”：粉黄爆炸气泡 + 粗黑分格，趣味吐槽痛点、强力截停。",
      scenes: "扬声器进水吐槽、个人热点断网吐槽、点击器手酸吐槽",
      imgDesc: "Vertical 9:16 bright pop comic-book style utility ad on white with pink and yellow speech burst bubbles, bold black comic panel outlines, and a front-facing Android phone.",
      source: { name: "小红书趣味彩色漫画分格创意", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FFFFFF", ink: "#111827", label: "POP · COMIC", title: "BAM! FIXED", sub: "粉黄爆炸气泡 + 粗黑漫画分格", ctaText: "Fix Now", cta: "background:#FF5C8A;color:#fff;border:2px solid #111827", phone: "background:#FEF9C3;border:3px solid #111827;border-radius:12px;color:#111827;box-shadow:5px 5px 0 #111827", font: "display", deco: "dots", dc: "rgba(17,24,39,.12)" },
      css: ".comic-box{border:3px solid #111827;box-shadow:5px 5px 0 #111827;background:#fff}"
    },
    {
      id: "sty-xhs-polaroid-line", name: "小红书麻绳拍立得 · 照片挂绳墙", en: "XHS Polaroid String Wall", category: "温暖生活", tier: "A", date: "2026-12-30", batch: 13,
      products: ["couple", "watermark"],
      palette: [{ hex: "#FAF5EE", role: "暖白墙面" }, { hex: "#FFFFFF", role: "拍立得白框" }, { hex: "#A16207", role: "麻绳原木夹" }, { hex: "#E11D48", role: "手写红心" }],
      fonts: "温柔手写/圆润标题 + 拍立得底部白边手写日期与地点批注",
      texture: "暖白墙面横拉一条柔和曲线麻绳，原木小夹子夹起 3 张微倾拍立得实拍，小红书生活记录经典构图",
      phone: "正面真机居中置于挂绳下方，与上方挂起的拍立得照片形成连贯回忆故事",
      layout: { v: "顶麻绳挂 3 张拍立得，中温柔标题，下居中真机", h: "左 46% 麻绳挂拍立得与标题，右 54% 真机演示", s: "麻绳跨顶，真机居中" },
      timeline: [["0–2.4s", "麻绳与 3 张拍立得照片轻晃入场，温柔标题淡入"], ["2.4–5.5s", "真机升起展示对应照片与纪念日/水印"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "拍立得手写日期特写定格 1.6s"], ["16–18s", "暖棕/红心胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-card-stack", "mo-stagger-up", "mo-blur-in"], terms: ["lt-soft-shadow", "cam-slow-drift", "rh-hold"],
      avoid: "照片须高清自然无第三方水印；挂绳高度控制在顶部 25% 不遮真机。",
      summary: "小红书温馨生活“麻绳拍立得墙”：暖白墙 + 麻绳木夹挂照片，故事感与温度感满分。",
      scenes: "情侣倒数日恋爱相册、水印相机旅行打卡墙",
      imgDesc: "Vertical 9:16 warm cozy polaroid string wall on off-white with wooden clothespins hanging three slightly tilted instant photos along a twine string above a front-facing Android phone.",
      source: { name: "小红书温馨拍立得挂绳墙构图", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#FAF5EE", ink: "#451A03", label: "MEMORIES · WALL", title: "Hang On.", sub: "暖白墙 + 麻绳木夹拍立得照片", ctaText: "Save", cta: "background:#E11D48;color:#fff", phone: "background:#fff;border:6px solid #fff;border-radius:8px;color:#A16207;box-shadow:0 12px 24px rgba(69,26,3,.14)" },
      css: ".pwall{background:#FAF5EE;color:#451A03}"
    },
    {
      id: "sty-xhs-progress-rank", name: "小红书进度条对比 · 效率拉满条", en: "XHS Efficiency Progress Bars", category: "现代科技", tier: "S", date: "2026-12-30", batch: 13,
      products: ["clicker", "hotspot", "cleaner"],
      palette: [{ hex: "#F8FAFC", role: "清爽灰白底" }, { hex: "#10B981", role: "满格效率绿" }, { hex: "#CBD5E1", role: "低效灰条" }, { hex: "#0F172A", role: "数据深墨字" }],
      fonts: "直观量化数据大字 + 两条/三条圆角进度条动态拉满对比（传统方式 25% vs 使用后 95%）",
      texture: "极简白底卡片 + 动态填充的大圆角彩色横向进度条，小红书工具类直观讲“提效”的最强图表",
      phone: "正面真机与动态进度条并列，操作功能时绿色进度条瞬间拉满",
      layout: { v: "上动态进度条对比卡，下居中真机", h: "左 46% 大字与 3 条动态效率进度条，右 54% 真机演示（极适点击器 16:9）", s: "进度条置顶，真机居中" },
      timeline: [["0–2.4s", "灰色低效条停在 25%，绿色效率条一路拉满到 95%（mo-progress-fill）"], ["2.4–5.5s", "真机推近切入核心开关"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "绿色满格效率条定格 1.6s"], ["16–18s", "效率绿胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-progress-fill", "mo-number-roll", "mo-stagger-up"], terms: ["cam-static-lock", "rh-beat-sync", "rh-hold"],
      avoid: "进度条为视觉示意，避免虚标未证实的“100%/提速10倍”等绝对化承诺。",
      summary: "小红书效率工具神技“进度条对比”：灰绿横向大进度条瞬间拉满，视觉化讲清提效爽点。",
      scenes: "点击器效率提升、个人热点流畅对比、扬声器清洁进度",
      imgDesc: "Horizontal 16:9 clean utility efficiency comparison ad on light grey-white with bold animated grey-vs-emerald horizontal progress bars on the left and a front-facing Android phone on the right.",
      source: { name: "小红书工具类数据进度条可视化", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#F8FAFC", ink: "#0F172A", label: "SPEED · BAR", title: "Level Up.", sub: "清爽白底 + 灰绿动态效率进度条", ctaText: "Boost", cta: "background:#10B981;color:#fff", phone: "background:#fff;border:2px solid #10B981;border-radius:16px;color:#10B981" },
      css: ".pbar{height:16px;background:#CBD5E1;border-radius:999px;overflow:hidden}.pbar i{display:block;height:100%;background:#10B981}"
    },
    {
      id: "sty-xhs-obsidian-gold", name: "小红书黑金高级感 · 哑光香槟细线", en: "XHS Obsidian Champagne Gold", category: "高端发布", tier: "A", date: "2026-12-30", batch: 13,
      products: ["screen", "prompter", "watermark"],
      palette: [{ hex: "#0C0C0E", role: "哑光黑曜底" }, { hex: "#D4AF37", role: "香槟细金线" }, { hex: "#F8FAFC", role: "象牙纯白字" }, { hex: "#1C1C21", role: "深曜石卡" }],
      fonts: "克制优雅衬线象牙白主标题 + 1px 香槟金细描边与微弱金光扫边，高净值 Pro 质感",
      texture: "哑光黑曜石底 + 极细 1px 香槟金框线（不土豪、偏轻奢），适合旗舰功能与 VIP 卖点",
      phone: "深色正面真机置于香槟金细线画框中央，低调奢华",
      layout: { v: "1px 香槟金外框，上衬线大字，中下深色真机", h: "左 46% 衬线大字与香槟金细线，右 54% 真机演示", s: "金线框居中包住真机" },
      timeline: [["0–2.4s", "1px 香槟金细线描边亮起，衬线白字失焦渐清"], ["2.4–5.5s", "真机从暗场推近，边缘泛香槟轮廓光"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "优雅核心卖点金句定格 1.6s"], ["16–18s", "香槟金胶囊 CTA 流光，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-shimmer-cta", "mo-highlight-box"], terms: ["lt-rim", "lt-spotlight", "rh-hold"],
      avoid: "金色只做 1px 细线与小点缀，切忌大面积土豪金渐变。",
      summary: "小红书轻奢“黑金细线”：哑光黑曜底 + 1px 香槟金框 + 衬线白字，高端克制不油腻。",
      scenes: "屏幕控制 Pro 转化、提词器专业版、水印相机高端定制",
      imgDesc: "Vertical 9:16 refined matte obsidian-black and thin 1px champagne-gold line utility ad with ivory serif typography and a sleek dark Android phone.",
      source: { name: "小红书轻奢黑金平面排版美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "#0C0C0E", ink: "#F8FAFC", label: "PRO · EDITION", title: "Refined.", sub: "哑光黑曜 + 1px 香槟金细线", ctaText: "Unlock", cta: "background:#D4AF37;color:#0C0C0E", phone: "background:#1C1C21;border:1px solid #D4AF37;border-radius:16px;color:#D4AF37", font: "serif" },
      css: ".ob-gold{background:#0C0C0E;border:1px solid #D4AF37;color:#F8FAFC}"
    },
    {
      id: "sty-xhs-midnight-blue", name: "小红书蓝调时刻 · 深夜静谧专注", en: "XHS Blue Hour Midnight", category: "暗场科技", tier: "A", date: "2026-12-30", batch: 13,
      products: ["screen", "hotspot", "couple"],
      palette: [{ hex: "#0B132B", role: "蓝调夜空底" }, { hex: "#60A5FA", role: "月光柔蓝" }, { hex: "#E2E8F0", role: "微光月白字" }, { hex: "#1C2541", role: "深夜柔蓝卡" }],
      fonts: "轻柔月白无衬线标题 + 柔和月光蓝倒计时/状态圈，小红书“深夜自律/蓝调时刻”高情绪氛围",
      texture: "蓝调时刻深海夜空渐层 + 极细微星光点与月光蓝柔晕，安静深邃",
      phone: "深色正面真机沐浴在月光蓝柔晕中，屏内助眠/深夜专注界面静谧护眼",
      layout: { v: "上月白温柔大字，中下蓝调夜空柔晕托起真机", h: "左 46% 蓝调夜空大字与柔蓝卡，右 54% 真机演示", s: "月光柔晕居中托起真机" },
      timeline: [["0–2.6s", "蓝调夜空与微光星点浮现，月白大字柔和显现"], ["2.6–5.5s", "真机推近，月光蓝进度环缓缓亮起"], ["5.5–13s", "演示本品真实睡前锁屏/夜间模式功能录屏"], ["13–16s", "「Good Night, Less Scroll」定格 1.6s"], ["16–18s", "月光蓝胶囊 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-progress-fill", "mo-phone-float"], terms: ["lt-glow", "cam-slow-drift", "rh-hold"],
      avoid: "保持深蓝调宁静氛围，避免刺眼霓虹色打断睡前情绪。",
      summary: "小红书高共鸣“蓝调时刻”：深海夜空 + 月光柔蓝光晕，精准击中深夜戒刷屏与睡前专注人群。",
      scenes: "屏幕控制睡前戒刷屏、个人热点夜间办公、情侣晚安倒数",
      imgDesc: "Vertical 9:16 serene Blue Hour midnight-blue utility ad with soft moonlight-blue glow, tiny subtle stars, pale-white headline, and a dark-mode Android phone.",
      source: { name: "小红书蓝调时刻深夜自律美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "radial-gradient(60% 50% at 50% 35%,rgba(96,165,250,.22),transparent 70%),#0B132B", ink: "#E2E8F0", label: "BLUE · HOUR", title: "Rest Easy.", sub: "蓝调夜空 + 月光柔蓝光晕", ctaText: "Sleep Mode", cta: "background:#60A5FA;color:#0B132B", phone: "background:#1C2541;border:1.5px solid #60A5FA;border-radius:16px;color:#60A5FA" },
      css: ".bluehour{background:radial-gradient(circle at 50% 35%,rgba(96,165,250,.22),transparent 65%),#0B132B;color:#E2E8F0}"
    },
    {
      id: "sty-xhs-neon-grid", name: "小红书赛博透视格 · 霓虹青紫", en: "XHS Cyber Perspective Grid", category: "暗场科技", tier: "A", date: "2026-12-30", batch: 13,
      products: ["cleaner", "hotspot", "clicker"],
      palette: [{ hex: "#090A15", role: "赛博深空底" }, { hex: "#22D3EE", role: "透视霓虹青" }, { hex: "#C084FC", role: "地平线电紫" }, { hex: "#FFFFFF", role: "高亮纯白" }],
      fonts: "锋利科技感全大写纯白标题 + 青紫双色霓虹外发光地平线透视网格",
      texture: "深空暗底 + 下半部 3D 透视发光青紫网格地板，速度感与极客酷感拉满",
      phone: "深色正面真机悬于透视网格地平线之上，屏幕散发青紫科技光",
      layout: { v: "上锋利大字，下 3D 青紫透视网格托起悬浮真机", h: "左 46% 科技大字，右 54% 透视网格上真机实演", s: "透视网格铺底，真机居中悬浮" },
      timeline: [["0–2.2s", "青紫透视网格向前高速推进，主标题闪耀浮现"], ["2.2–5.2s", "真机悬浮推近，青色核心按钮亮起"], ["5.2–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "青紫霓虹成果读数定格 1.6s"], ["16–18s", "电光青底深空字 CTA，停稳 ≥2s"]],
      motions: ["mo-phone-float", "mo-shimmer-cta", "mo-tap-ripple"], terms: ["lt-glow", "cam-dolly-zoom", "rh-beat-sync"],
      avoid: "透视网格线条保持细淡，避免过亮抢占手机界面。",
      summary: "小红书潮流数码“赛博透视网格”：深空底 + 青紫发光地平线网格，极客酷感十足。",
      scenes: "扬声器清洁声波科技、个人热点极速稳连、点击器科技向",
      imgDesc: "Vertical 9:16 cyber perspective grid utility ad on deep space dark with glowing cyan and electric-purple horizon wireframe floor and a hovering dark Android phone.",
      source: { name: "小红书赛博透视网格科技美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(180deg,#090A15 55%,rgba(192,132,252,.22) 100%)", ink: "#FFFFFF", label: "CYBER · GRID", title: "Hyper Fast.", sub: "深空底 + 青紫 3D 透视网格", ctaText: "Launch", cta: "background:#22D3EE;color:#090A15", phone: "background:#111326;border:1.5px solid #C084FC;border-radius:16px;color:#22D3EE", deco: "grid", dc: "rgba(34,211,238,.12)" },
      css: ".cgrid{background:#090A15;color:#fff}"
    },
    {
      id: "sty-xhs-cinema-sub", name: "小红书电影感黑边 · 宽银幕黄字幕", en: "XHS Cinema Letterbox Subtitle", category: "高端发布", tier: "S", date: "2026-12-30", batch: 13,
      products: ["prompter", "couple", "watermark"],
      palette: [{ hex: "#101012", role: "电影宽银幕黑边" }, { hex: "#FDE047", role: "经典电影黄字幕" }, { hex: "#F8FAFC", role: "英文字幕白" }, { hex: "#334155", role: "胶片暗青灰" }],
      fonts: "底部经典中英双语电影字幕（上行醒目电影黄 + 下行细白英文），极具小红书氛围感 Vlog 辨识度",
      texture: "上下 2.39:1 宽银幕电影黑边 + 细腻 35mm 胶片颗粒 + 底部经典电影黄字幕条",
      phone: "真机画面嵌于宽银幕中心，底部压经典黄字电影旁白，秒变电影预告片质感",
      layout: { v: "上下电影黑边压画，中实拍/真机，底经典电影黄字幕", h: "2.39:1 宽银幕电影构图，真机与实拍画面并置，底压黄字幕", s: "上下宽黑边压出电影比例，底压黄字幕" },
      timeline: [["0–2.4s", "上下电影黑边优雅收拢，第一句电影黄字幕伴人声浮现"], ["2.4–5.5s", "真机画面切入，自然展开产品故事"], ["5.5–13s", "演示本品真实核心功能操作录屏，字幕随口播同步切换"], ["13–16s", "电影金句黄字幕定格 1.6s"], ["16–18s", "黑边处亮出干净产品名与 CTA，停稳 ≥2s"]],
      motions: ["mo-blur-in", "mo-stagger-up", "mo-karaoke-fill"], terms: ["lt-film-grain", "lt-anamorphic-flare", "cam-slow-drift"],
      avoid: "电影黄字幕保持清晰可读字号，严禁与平台底部 UI 重叠（留足底部安全区）。",
      summary: "小红书氛围感顶流“电影黑边黄字幕”：2.39:1 宽银幕黑边 + 经典电影黄双语字幕，故事感拉满。",
      scenes: "提词器 Vlog 故事感、情侣倒数日电影回忆、水印相机旅拍电影感",
      imgDesc: "Vertical 9:16 Xiaohongshu cinematic letterbox Vlog aesthetic with top and bottom cinema black bars, subtle 35mm film grain, classic yellow cinema subtitle at bottom, and a sleek Android phone.",
      source: { name: "小红书电影感黑边黄字幕 Vlog 美学", url: "https://www.xiaohongshu.com/" },
      preview: { bg: "linear-gradient(180deg,#101012 0 14%,#273242 14% 86%,#101012 86%)", ink: "#FDE047", label: "2.39:1 · CINEMA", title: "Every Scene.", sub: "宽银幕电影黑边 + 经典电影黄字幕", ctaText: "Action", cta: "background:#FDE047;color:#101012;border-radius:4px", phone: "background:#181B20;border:1.5px solid rgba(255,255,255,.35);border-radius:14px;color:#FDE047", deco: "noise" },
      css: ".letterbox{background:#101012;color:#FDE047}"
    },
    /* ---------- 第 14 期定时调研（2026-12-30 · 跨界破圈视觉风格 6 套）新增 ---------- */
    {
      id: "sty-retro-mac9", name: "复古千禧桌面 · Classic OS 9 像素窗", en: "Classic OS 9 Retro Desktop", category: "印刷版画", tier: "S", date: "2026-12-30", batch: 14,
      products: ["clicker", "prompter", "hotspot"],
      palette: [{ hex: "#C0C4CC", role: "经典系统灰底" }, { hex: "#FFFFFF", role: "窗口纯白内页" }, { hex: "#1D4ED8", role: "选中宝蓝条" }, { hex: "#111111", role: "1px纯黑硬边" }],
      fonts: "像素等宽 / Chicago 粗体标题（CLICK LIKE IT'S 1999.）+ 经典横条纹窗口标题栏（AUTO_TAP.EXE）",
      texture: "90 年代像素抖动灰桌面 + 层叠 3D 斜面凸起灰窗 + 横纹标题栏 + 1px 纯黑硬投影 + 经典像素箭头光标",
      phone: "Android 居中挖孔直屏放在经典系统窗口右侧，形成复古桌面与现代真机的强烈跨时代反差（点击器仅做 16:9 横版）",
      layout: { v: "层叠 2–3 个复古像素窗口，下居中真机", h: "点击器标准 16:9 横版：左 48% 复古 OS 窗口与 3D 凸起参数按钮，右 52% 现代真机实演", s: "复古系统窗口套住真机" },
      timeline: [["0–2.2s", "复古开机提示音 + 3 个像素窗口层叠弹出，像素箭头点击运行"], ["2.2–5s", "窗口内参数按钮 3D 按压下陷，右侧现代真机切入"], ["5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "复古系统弹窗「DONE ✓」定格 1.6s"], ["16–18s", "3D 凸起宝蓝 CTA 按钮，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-typewriter", "mo-tap-ripple"], terms: ["cam-static-lock", "rh-beat-sync", "rh-hold"],
      avoid: "点击器严格只做 16:9 横版；严禁使用苹果/微软商标 Logo，仅借鉴通用 90 年代像素窗口视觉语言。",
      summary: "90 年代复古像素窗口 + 3D 凸起灰按钮 + 像素光标，辨识度爆表的跨时代极客幽默风。",
      scenes: "点击器 16:9 复古极客风、提词器创意口播、个人热点复古科技",
      imgDesc: "Horizontal 16:9 nostalgic 1990s Classic OS 9 retro desktop window UI Auto Clicker ad on dithered light-grey desktop with stacked beveled grey windows, pinstripe title bars, pixel arrow cursor, bold pixel-grotesk headline 'CLICK LIKE IT'S 1999.', and a modern Android punch-hole phone on the right.",
      source: { name: "1990s Classic OS / Vaporwave Retro Desktop UI", url: "https://dribbble.com/tags/retro-os" },
      preview: { bg: "#C0C4CC", ink: "#111111", label: "AUTO_TAP.EXE", title: "OS 99.", sub: "90s 像素窗口 + 3D 凸起按钮", ctaText: "OK", cta: "background:#1D4ED8;color:#fff;border:2px outset #fff;border-radius:0", phone: "background:#fff;border:2px solid #111;border-radius:4px;color:#1D4ED8;box-shadow:5px 5px 0 #111", font: "mono", deco: "dots", dc: "rgba(17,17,17,.14)" },
      css: ".os9-win{background:#E5E7EB;border:2px solid #111;box-shadow:inset 2px 2px 0 #fff,inset -2px -2px 0 #9CA3AF,5px 5px 0 #111}"
    },
    {
      id: "sty-memphis-80s", name: "80 年代孟菲斯 · 锯齿波浪撞色", en: "1980s Memphis Milano Pop", category: "高燃排版", tier: "S", date: "2026-12-30", batch: 14,
      products: ["hotspot", "couple", "cleaner"],
      palette: [{ hex: "#FFFDF7", role: "纯亮米白底" }, { hex: "#2563EB", role: "电光孟菲斯蓝" }, { hex: "#EC4899", role: "复古亮品红" }, { hex: "#FACC15", role: "芥末亮黄" }, { hex: "#111111", role: "斑马纹纯黑" }],
      fonts: "高张力几何粗黑标题装进黄黑错位孟菲斯横幅（WIFI THAT POPS.），配亮粉胶囊眉标",
      texture: "意大利孟菲斯学派标志性元素：锯齿波浪线、彩色三角/半圆、黑白斜条斑马纹几何块，活泼大胆",
      phone: "正面真机压在缤纷几何波浪之上，极高视觉活力与信息流截停力",
      layout: { v: "上黄黑错位标题横幅，四周孟菲斯锯齿波浪与斑马纹几何，下居中真机", h: "左 46% 孟菲斯大字横幅与彩色锯齿图形，右 54% 真机演示", s: "孟菲斯几何图形满铺四边，真机居中" },
      timeline: [["0–2s", "锯齿波浪线与彩色三角错峰弹入（mo-spring-pop），黄黑大字横幅砸入"], ["2–5s", "真机推近，黑白斑马纹几何块在背后微动视差"], ["5–13s", "演示本品真实核心功能快节奏录屏"], ["13–16s", "孟菲斯彩色卖点徽章连切定格 1.6s"], ["16–18s", "亮粉黑边错位投影 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-color-wipe", "mo-marquee"], terms: ["rh-beat-sync", "cam-whip-pan", "rh-hold"],
      avoid: "孟菲斯几何元素保留在真机外围留白区，屏幕内保持干净可读，避免视觉过载。",
      summary: "80 年代意大利孟菲斯学派：锯齿波浪 + 斑马纹几何 + 电蓝/亮粉/明黄撞色，大胆潮酷一眼出挑。",
      scenes: "个人热点高能买量、情侣倒数日复古潮玩、扬声器清洁活力首帧",
      imgDesc: "Vertical 9:16 iconic 1980s Memphis Milano geometric pop art Personal Hotspot ad on off-white bursting with electric-blue zigzag squiggles, hot-pink triangles, mustard circles, black-and-white stripe blocks, bold headline 'WIFI THAT POPS.', and a front-facing Android phone.",
      source: { name: "Memphis Milano 1980s Design Movement", url: "https://www.behance.net/search/projects/memphis%20design" },
      preview: { bg: "#FFFDF7", ink: "#111111", label: "MEMPHIS · 80S", title: "POPS!", sub: "锯齿波浪 + 斑马纹 + 蓝粉黄撞色", ctaText: "Share", cta: "background:#EC4899;color:#fff;box-shadow:4px 4px 0 #111;border-radius:4px", phone: "background:#fff;border:3px solid #111;border-radius:14px;color:#2563EB;box-shadow:7px 7px 0 #FACC15", font: "display", deco: "dots", dc: "rgba(37,99,235,.22)" },
      css: ".memphis-stripe{background:repeating-linear-gradient(45deg,#111 0 6px,#fff 6px 12px)}"
    },
    {
      id: "sty-holo-foil", name: "全息镭射银卡 · 幻彩金属反光", en: "Holographic Iridescent Foil", category: "现代科技", tier: "S", date: "2026-12-30", batch: 14,
      products: ["cleaner", "hotspot", "couple"],
      palette: [{ hex: "#E2E8F0", role: "镜面银箔底" }, { hex: "#A855F7", role: "镭射幻彩紫" }, { hex: "#38BDF8", role: "镭射冰青光" }, { hex: "#F472B6", role: "镭射玫瑰金" }, { hex: "#0F172A", role: "铬黑锐字" }],
      fonts: "锋利铬黑现代无衬线标题（HOLO-PURE SOUND.）+ 金属银框等宽编号（FOIL EDITION）",
      texture: "高反光镜面银箔材质，随角度扫过细腻的青/紫/粉/金全息彩虹镭射光带，潮牌银袋/限量球星卡质感",
      phone: "银色正面真机置于流动镭射银箔上，高光质感拉满",
      layout: { v: "全息镭射银箔满铺，上铬黑锐字，下居中银色真机", h: "左 46% 镭射光带与铬黑大字，右 54% 真机特写演示", s: "镭射斜光扫过全屏，真机居中" },
      timeline: [["0–2.4s", "一道幻彩全息镭射光带斜扫过银箔画布，铬黑标题浮现"], ["2.4–5.5s", "银色真机落位，金属边缘泛出幻彩高光"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "限量镭射徽章与结果定格 1.6s"], ["16–18s", "铬黑底流光扫边 CTA（mo-shimmer-cta），停稳 ≥2s"]],
      motions: ["mo-shimmer-cta", "mo-phone-float", "mo-blur-in"], terms: ["lt-sunbeam-prism", "lt-caustic-rim", "cam-orbit"],
      avoid: "镭射反光保持高级丝绸金属质感，避免低质彩虹渐变发土；文字用深铬黑保对比。",
      summary: "潮牌全息镭射银卡：镜面银箔 + 流动青紫粉幻彩反光带，极具未来潮流与收藏卡片高级感。",
      scenes: "扬声器清洁潮流声波、个人热点旗舰科技、情侣限量纪念卡",
      imgDesc: "Vertical 9:16 dazzling holographic iridescent silver foil packaging Speaker Cleaner ad on mirror-silver foil catching rainbow cyan, violet, and rose-gold prism ribbons, sharp black-chrome headline 'HOLO-PURE SOUND.', silver Android punch-hole phone with gleaming water droplets.",
      source: { name: "Holographic Foil Packaging / 潮牌镭射印刷趋势", url: "https://dribbble.com/tags/holographic" },
      preview: { bg: "linear-gradient(125deg,#E2E8F0 0%,#C4B5FD 28%,#A5F3FC 52%,#FBCFE8 76%,#E2E8F0 100%)", ink: "#0F172A", label: "FOIL · EDITION", title: "Holo Pure.", sub: "镜面银箔 + 幻彩全息镭射反光", ctaText: "Clean", cta: "background:#0F172A;color:#fff", phone: "background:#0F172A;border:2px solid #fff;border-radius:16px;color:#A5F3FC;box-shadow:0 16px 36px rgba(168,85,247,.28)" },
      css: ".holo{background:linear-gradient(125deg,#E2E8F0,#C4B5FD,#A5F3FC,#FBCFE8,#E2E8F0);background-size:200% 200%}"
    },
    {
      id: "sty-showa-retro", name: "昭和复古海报 · 日式电车广告", en: "Japanese Showa Retro Poster", category: "印刷版画", tier: "S", date: "2026-12-30", batch: 14,
      products: ["couple", "watermark", "hotspot"],
      palette: [{ hex: "#F6EFE0", role: "昭和旧纸米" }, { hex: "#C83E37", role: "昭和砖红" }, { hex: "#1B3A5C", role: "昭和群青蓝" }, { hex: "#E9B44C", role: "复古姜黄" }],
      fonts: "厚重复古日系招牌粗体字（砖红与群青蓝双色压印）+ 椭圆复古标章与双线角框",
      texture: "1970–80 年代日本昭和汽水/电车招贴画风：轻微泛黄纸纹 + 太阳放射光束 + 复古粗体徽章框",
      phone: "正面真机置于复古招贴画框中央，像一张穿越而来的趣味昭和海报",
      layout: { v: "复古双线外框 + 顶部放射射线大字招牌，下居中真机", h: "左 46% 昭和招牌大字与复古标章，右 54% 真机演示", s: "放射射线铺底，真机居中" },
      timeline: [["0–2.4s", "复古纸纹与放射射线展开，砖红招牌大字逐字弹入"], ["2.4–5.5s", "真机升起，姜黄色复古标章盖下核心卖点"], ["5.5–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "昭和复古标章成果定格 1.6s"], ["16–18s", "砖红底米白字 CTA，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-mask-wipe", "mo-stagger-up"], terms: ["lt-film-grain", "cam-frame-in-frame", "rh-hold"],
      avoid: "日系复古色保持醇厚砖红与群青，不要用现代荧光色；海外多语种同样可用复古粗体拉丁字完美落地。",
      summary: "1980s 日本昭和招贴海报：旧纸米底 + 砖红/群青双色招牌大字 + 放射射线，复古吸睛零撞款。",
      scenes: "情侣倒数日复古浪漫、水印相机胶片打卡、个人热点日韩/全球创意买量",
      imgDesc: "Vertical 9:16 1980s Japanese Showa retro transit poster Couple Countdown ad on aged cream paper with muted brick-red and deep indigo bold retro display typography, subtle sunburst rays, vintage oval badge, and a front-facing Android phone.",
      source: { name: "1980s Japanese Showa Graphic Poster Archive", url: "https://www.behance.net/search/projects/japanese%20retro%20poster" },
      preview: { bg: "#F6EFE0", ink: "#1B3A5C", label: "SHOWA · 1984", title: "RETRO DAY.", sub: "昭和旧纸 + 砖红群青招牌大字", ctaText: "Start", cta: "background:#C83E37;color:#F6EFE0;border-radius:4px", phone: "background:#FFFDF7;border:3px solid #1B3A5C;border-radius:12px;color:#C83E37;box-shadow:5px 5px 0 #E9B44C", font: "display", deco: "noise" },
      image: "assets/research_261230_10.jpg",
      css: ".showa{background:#F6EFE0;border:4px double #1B3A5C;color:#C83E37}"
    },
    {
      id: "sty-thermal-ir", name: "红外热成像仪 · 能量热力光谱", en: "FLIR Thermal Infrared Map", category: "暗场科技", tier: "S", date: "2026-12-30", batch: 14,
      products: ["cleaner", "hotspot", "watermark"],
      palette: [{ hex: "#0D0829", role: "冷区深靛紫" }, { hex: "#B91C68", role: "中温品红" }, { hex: "#F97316", role: "高温炽橘" }, { hex: "#FEF08A", role: "核心炽白黄" }],
      fonts: "科学热像仪等宽 OSD 字体（MAX 165HZ / SIGNAL 99% / IR-CAM）+ 右侧竖向伪彩色温标尺",
      texture: "FLIR 红外热成像仪伪彩热力梯度（深紫→品红→炽橘→亮黄）+ 中心十字测温准星，极客视觉冲击力炸裂",
      phone: "正面真机居中化作热力能量源，信号/声波最强处泛出炽橘亮黄热力晕",
      layout: { v: "上等宽热像读数与大字，中热力伪彩晕托起真机，右侧竖向色温标尺", h: "左 46% 热像大字与能量热力分布，右 54% 真机实演配竖向色标", s: "热力同心晕居中扩散，右侧色标" },
      timeline: [["0–2.2s", "红外热像十字准星扫过锁定中心，热力光谱由冷紫升温至炽黄"], ["2.2–5.2s", "真机推近，信号/声波能量核心爆出高温亮橘光环"], ["5.2–13s", "演示本品真实核心功能操作录屏，右侧色温标尺同步攀升"], ["13–16s", "峰值能量读数定格 1.6s"], ["16–18s", "炽橘底黑字 CTA，停稳 ≥2s"]],
      motions: ["mo-number-roll", "mo-orbit", "mo-highlight-box"], terms: ["lt-glow", "cam-snap-zoom", "rh-beat-sync"],
      avoid: "热力伪彩保持平滑过渡不显脏；屏幕内 UI 文字保持高对比白/黑清晰可读。",
      summary: "科学红外热成像仪（FLIR）：深紫→品红→炽橘→亮黄热力伪彩 + 十字准星与色温标尺，硬核视觉钩子。",
      scenes: "扬声器清洁声波能量可视化、个人热点强信号热力图、水印相机科技打卡",
      imgDesc: "Vertical 9:16 scientific FLIR thermal infrared heat-map camera aesthetic for a Personal Hotspot / Speaker Cleaner app: glowing false-color thermal spectrum from deep indigo-purple through magenta and fiery orange to hot yellow, white crosshair reticle and vertical temperature/signal color scale bar on right, bold white monospace headline, front-facing Android phone.",
      source: { name: "FLIR Thermal Gradient Graphic Design Trend", url: "https://dribbble.com/tags/thermal" },
      preview: { bg: "radial-gradient(55% 55% at 50% 55%,#FEF08A 0%,#F97316 28%,#B91C68 58%,#0D0829 100%)", ink: "#FFFFFF", label: "IR-SCAN // MAX", title: "FULL HEAT.", sub: "红外伪彩热力谱 + 测温准星色标", ctaText: "Boost", cta: "background:#FEF08A;color:#0D0829;border-radius:4px", phone: "background:#0D0829;border:1.5px solid #FEF08A;border-radius:14px;color:#F97316", font: "mono" },
      image: "assets/research_261230_11.jpg",
      css: ".thermal{background:radial-gradient(circle,#FEF08A,#F97316 30%,#B91C68 60%,#0D0829 100%)}"
    },
    {
      id: "sty-pixel-16bit", name: "16-Bit 像素掌机 · 治愈像素风", en: "16-Bit Cozy Pixel Art", category: "高燃排版", tier: "S", date: "2026-12-30", batch: 14,
      products: ["screen", "couple", "hotspot"],
      palette: [{ hex: "#7DD3FC", role: "像素晴空蓝" }, { hex: "#86EFAC", role: "像素草原绿" }, { hex: "#FEF08A", role: "像素金币黄" }, { hex: "#1E1B4B", role: "像素描边靛" }],
      fonts: "清晰 16-Bit 像素字体 + 像素风血条/专注能量条、像素白云与像素爱心图标，复古治愈又抓眼",
      texture: "精致 16-Bit 独立像素插画风（星露谷/复古电子宠物质感）：锐利像素锯齿描边、像素对话框与蓝天草地",
      phone: "正面真机装进像素边框中，顶部漂浮像素白云与专注能量条，年轻受众天然停滑",
      layout: { v: "上像素晴空与像素大字，下居中真机配像素对话框与能量条", h: "左 46% 像素风景、像素大字与能量条，右 54% 真机实演", s: "像素边框包边，真机居中" },
      timeline: [["0–2.2s", "8-bit 清脆叮咚声 + 像素云朵飘入，像素能量条一格格涨满"], ["2.2–5.2s", "真机弹出，底部像素对话框逐字打出痛点与解法（mo-typewriter）"], ["5.2–13s", "演示本品真实核心功能操作录屏"], ["13–16s", "像素「LEVEL UP / FOCUS DONE」提示框定格 1.6s"], ["16–18s", "像素凸起黄按钮 CTA，停稳 ≥2s"]],
      motions: ["mo-typewriter", "mo-spring-pop", "mo-progress-fill"], terms: ["rh-beat-sync", "cam-static-lock", "rh-hold"],
      avoid: "注意：点击器项目严禁使用像素游戏化暗示，本风格优先用于屏幕控制、情侣倒数日、个人热点等合规产品！",
      summary: "精致 16-Bit 像素艺术：晴空蓝 + 草原绿 + 像素云朵/能量条/对话框，复古治愈且极具信息流辨识度。",
      scenes: "屏幕控制专注养成、情侣倒数日像素纪念、个人热点年轻趣味买量（避开点击器）",
      imgDesc: "Vertical 9:16 charming 16-bit cozy pixel-art UI mobile app ad for a Screen Control app on bright pixel sky-blue and meadow-green backdrop with crisp pixel clouds, pixel hourglass icon, retro pixel dialog box headline 'LEVEL UP YOUR FOCUS.', and a front-facing Android punch-hole phone displaying a clean focus timer.",
      source: { name: "16-Bit Indie Pixel Art UI / 复古像素插画美学", url: "https://dribbble.com/tags/pixel-art-ui" },
      preview: { bg: "linear-gradient(180deg,#7DD3FC 0 65%,#86EFAC 65%)", ink: "#1E1B4B", label: "16-BIT · PIXEL", title: "FOCUS UP!", sub: "晴空草原像素画 + 像素能量条", ctaText: "START", cta: "background:#FEF08A;color:#1E1B4B;border:2px solid #1E1B4B;border-radius:0;box-shadow:3px 3px 0 #1E1B4B", phone: "background:#fff;border:3px solid #1E1B4B;border-radius:6px;color:#1E1B4B;box-shadow:5px 5px 0 #1E1B4B", font: "mono" },
      image: "assets/research_261230_12.jpg",
      css: ".pixel-box{border:3px solid #1E1B4B;box-shadow:4px 4px 0 #1E1B4B;image-rendering:pixelated}"
    },
    {
      id: "sty-dopamine-bento-ui", name: "柔彩多巴胺 Bento · 错落三屏", en: "Dopamine Pastel Bento UI", category: "现代科技", tier: "S", date: "2026-12-31", batch: 15,
      products: ["screen", "couple", "hotspot", "cleaner", "prompter"],
      palette: [{ hex: "#9BA7B8", role: "灰蓝紫柔光海报底" }, { hex: "#F7F8FA", role: "浅灰白大圆角屏底" }, { hex: "#F4C2D7", role: "柔粉多巴胺色卡" }, { hex: "#144D53", role: "深青绿视觉锚点卡" }, { hex: "#D6C6F7", role: "薰衣草紫胶囊标签" }],
      fonts: "粗黑现代无衬线中文主标 + Inter/SF Pro 干净英文与大号清晰数字指标，轻重层级拉满",
      texture: "柔和氛围渐变底 + 大圆角（22px）Bento 网格卡片 + 迷你柱状图/情绪贴纸 + 1 块深青绿锚点卡压稳重心",
      phone: "三台无边框大圆角手机呈「左高—中低—右高」波浪式错落排布，呼吸感与现代感极强",
      layout: { v: "上居中粗黑标题与极细科技眉标，下波浪错落三屏或推近主屏 Bento 卡片", h: "左 42% 标题与多巴胺胶囊标签组，右 58% 三屏错落真机阵型", s: "居中错落双屏/三屏 + 顶部精炼主标" },
      timeline: [["0–2.2s", "柔和灰蓝紫渐变铺底，三台无边框手机呈波浪错落上浮入场（mo-stagger-up）"], ["2.2–5s", "镜头推近主真机，柔粉/薰衣草/薄荷绿 Bento 色块依次弹起，深青绿主卡高亮聚焦"], ["5–13s", "演示本品真实核心功能操作录屏，穿插迷你柱状状态条增长动效"], ["13–15.5s", "拉回三屏错落阵型，胶囊标签轻盈浮动停稳"], ["15.5–18s", "纯净粗体主标与深青绿胶囊 CTA 定版 ≥2s"]],
      motions: ["mo-stagger-up", "mo-spring-pop", "mo-progress-fill"], terms: ["lt-soft-pastel-bloom", "cam-zoom-in", "rh-hold"],
      avoid: "不要把所有卡片都做成高饱和荧光色，必须保留大面积浅灰白留白与 1 块深青绿/纯黑锚点卡稳住画面",
      summary: "粉彩多巴胺 Bento 色块 + 1 块深青绿重点锚点卡 + 左高中低右高三屏波浪错落排布，年轻通透又有现代秩序感。",
      scenes: "屏幕控制、情侣倒数日、个人热点、扬声器清洁与效率工具类 App 现代化升级片",
      imgDesc: "Vertical 9:16 modern dopamine pastel Bento mobile UI ad on soft blue-lavender gradient background with three frameless smartphones arranged in high-low-high staggered wave, pastel pink and lavender cards anchored by one deep teal hero card.",
      source: { name: "小红书 · 白水柒《移动端页面灵感积累 | 多巴胺配色》", url: "https://www.xiaohongshu.com/discovery/item/69e59c09000000001b021256?source=webshare&xhsshare=pc_web&xsec_token=ABYjwRqWR8Pl34GlaNwlaPXJUkmgBpJg7PLQuyjJG1W4E=&xsec_source=pc_share" },
      preview: { bg: "linear-gradient(180deg,#9BA7B8,#CFD5DF)", ink: "#FFFFFF", label: "DOPAMINE · BENTO", title: "FRESH FLOW.", sub: "柔彩多巴胺卡片 + 深青绿锚点", ctaText: "Try Now", cta: "background:#144D53;color:#fff;border-radius:999px", phone: "background:#F7F8FA;border-radius:18px;color:#144D53;box-shadow:0 12px 24px rgba(15,23,42,.15)" },
      image: "assets/research_261231_05.jpg",
      css: ".dopa-card{border-radius:22px;background:#F4C2D7}.dopa-anchor{background:#144D53;color:#fff}"
    },
    {
      id: "sty-hazy-glow-aura", name: "朦胧光感 · 柔焦弥散光", en: "Hazy Diffused Glow Aura", category: "温暖生活", tier: "S", date: "2026-12-31", batch: 15,
      products: ["screen", "couple", "prompter", "watermark"],
      palette: [{ hex: "#F5F6F8", role: "空气感浅灰白底" }, { hex: "#C4B5FD", role: "薰衣草紫弥散光晕" }, { hex: "#FBCFE8", role: "樱花粉柔焦光斑" }, { hex: "#93C5FD", role: "柔雾天蓝过渡光" }, { hex: "#1E293B", role: "深藏青清晰正文" }],
      fonts: "轻盈人文无衬线体 + 优雅古典衬线体做情绪主标（如 How are you feeling today?），极细数字与胶囊小标",
      texture: "高度羽化的多层径向弥散光斑（Diffused Glow）+ 轻磨砂半透明悬浮条 + 柔焦景深摄影拼贴，彻底去掉生硬实线分割",
      phone: "纯净浅白真机配中心放射状光球/花瓣光晕与半圆进度弧线，情绪治愈且极其高级",
      layout: { v: "上深藏青大标题配极浅灰衬底大字，中下真机内置柔焦弥散光晕与悬浮毛玻璃胶囊", h: "左 44% 柔和渐变光斑与衬线主标，右 56% 双机柔焦界面对比", s: "居中柔和光晕真机 + 极简空气留白" },
      timeline: [["0–2.4s", "纯白画布上薰衣草紫与樱花粉弥散光晕缓缓呼吸浮现，衬线主标轻盈淡入"], ["2.4–5.2s", "真机与柔焦磨砂悬浮卡片滑入，中心放射光球随节奏微脉动"], ["5.2–13s", "切入本品真实功能录屏（专注计时/纪念日卡片/流畅提词）"], ["13–15.8s", "柔焦光斑轻扫定格核心结果卡片，保持 1.6s 呼吸停顿"], ["15.8–18s", "极简纯白/藏青胶囊 CTA 收口，停稳 ≥2s"]],
      motions: ["mo-breathe-ring", "mo-stagger-up", "mo-number-roll"], terms: ["lt-soft-pastel-bloom", "lt-sunbeam-prism", "rh-hold"],
      avoid: "模糊光晕切忌盖住核心操作文字，正文与按钮必须保持深藏青/炭黑高对比度，确保小屏一眼可读",
      summary: "空气感浅灰白底 + 薰衣草紫/樱花粉/柔雾蓝多层羽化弥散光晕 + 轻毛玻璃悬浮条，治愈梦幻且极富呼吸感。",
      scenes: "屏幕控制冥想专注、情侣倒数日浪漫氛围、提词器轻盈创作、水印相机治愈系日记",
      imgDesc: "Vertical 9:16 hazy diffused glow aura mobile UI ad on airy off-white canvas with soft feathered lavender (#C4B5FD), sakura pink (#FBCFE8), and misty periwinkle radial light blooms, frosted glass floating pills, elegant serif headline, and clean smartphone mockup.",
      source: { name: "小红书 · 时柒《UI灵感分享-朦胧光感》", url: "https://www.xiaohongshu.com/discovery/item/6b1ad8ef000000001201d86b?source=webshare&xhsshare=pc_web&xsec_token=ABnBeb5sysdQv-Yei_yzrQu89XG5WuoKuT176je9sTNXI=&xsec_source=pc_share" },
      preview: { bg: "radial-gradient(60% 60% at 75% 30%,rgba(196,181,253,.65),transparent 65%),radial-gradient(55% 55% at 25% 75%,rgba(251,207,232,.7),transparent 65%),#F8FAFC", ink: "#1E293B", label: "HAZY · AURA", title: "Soft Focus.", sub: "薰衣草紫×樱花粉柔焦弥散光", ctaText: "Relax", cta: "background:#1E293B;color:#fff;border-radius:999px", phone: "background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.9);border-radius:18px;color:#6D28D9;backdrop-filter:blur(10px)", font: "serif" },
      image: "assets/research_261231_01.jpg",
      css: ".hazy-aura{background:radial-gradient(circle at 75% 30%,rgba(196,181,253,.55),transparent 60%),radial-gradient(circle at 25% 75%,rgba(251,207,232,.55),transparent 60%),#F8FAFC}"
    },
    {
      id: "sty-soft-sky-gradient", name: "柔和天光渐变 · 轻盈数据卡", en: "Soft Daylight Aura Gradient", category: "现代科技", tier: "S", date: "2026-12-31", batch: 15,
      products: ["screen", "hotspot", "cleaner", "couple", "watermark"],
      palette: [{ hex: "#F7F8FA", role: "纯净奶白下半画布" }, { hex: "#74B9FF", role: "天光晴蓝顶部渐变" }, { hex: "#F5C26B", role: "暖琥珀金日光渐变" }, { hex: "#D9A7F7", role: "紫粉蜜桃晨光渐变" }, { hex: "#1F2937", role: "深炭黑高对比主按钮" }],
      fonts: "现代几何无衬线体（SF Pro / Inter），顶部超大号加粗核心数据数字（如 13,143 / 1644）+ 底部极细清爽明细标签",
      texture: "标志性「顶部天光色向底部纯白自然消融」线性/径向渐变 + 极轻弥散投影白卡 + 局部磨砂玻璃浮层，过渡丝滑无色带",
      phone: "上下分段式真机界面：上半区铺柔和天光渐变承载核心指标大数字，下半区纯白圆角卡片展示清晰操作列表，配纯黑胶囊 CTA 压稳重心",
      layout: { v: "上渐变紫蓝标题 + 下单机/双机上下分段式天光渐变界面，超大核心数字居中吸睛", h: "左 45% 天光渐变主标题与核心指标大数字，右 55% 真机清晰明细演示", s: "顶部天光渐消至纯白，真机居中" },
      timeline: [["0–2s", "顶部天光渐变（晴蓝/暖琥珀/紫粉）自上而下柔光铺开，核心大数字滚动定格（mo-number-roll）"], ["2–5s", "下半部分纯白圆角明细卡片轻盈上浮，底部深炭黑胶囊主按钮弹出"], ["5–13s", "演示本品真实核心功能操作录屏，配多色柔和进度条平滑填充"], ["13–15.8s", "数据前后对比卡清晰呈现（如网速提升/专注时长/清洁完成），停稳 1.6s"], ["15.8–18s", "纯净奶白底 + 天光晕染 + 深炭黑胶囊 CTA 定版 ≥2s"]],
      motions: ["mo-number-roll", "mo-stagger-up", "mo-progress-fill"], terms: ["lt-sunbeam-prism", "lt-soft-pastel-bloom", "rh-hold"],
      avoid: "切忌整屏糊满高饱和渐变导致文字看不清，下半区务必消融回纯净奶白，且主 CTA 用深炭黑压住重心",
      summary: "顶部天光色（晴蓝/暖琥珀/紫粉）向底部纯白自然消融 + 超大号核心数字 + 深炭黑胶囊按钮，轻盈通透且极适合数据类工具 App。",
      scenes: "个人热点测速/流量统计、屏幕控制专注洞察、扬声器清洁进度、健康效率类现代工具广告",
      imgDesc: "Vertical 9:16 soft daylight gradient mobile UI ad featuring sky-blue (#74B9FF) and warm amber (#F5C26B) smooth top-to-white vanishing gradient, oversized crisp bold metric numbers, clean white rounded lower detail cards, and solid charcoal-black pill CTA button.",
      source: { name: "小红书 · 时柒《UI灵感分享-柔和渐变》", url: "https://www.xiaohongshu.com/discovery/item/6aba8a2d000000001500ea95?source=webshare&xhsshare=pc_web&xsec_token=ABDlA0VrlN1f7MYOZYcIBHvnFsXI3WKWmJENS95hSD8gU=&xsec_source=pc_share" },
      preview: { bg: "linear-gradient(180deg,#74B9FF 0%,#D8ECFF 42%,#F8FAFC 85%)", ink: "#1F2937", label: "SOFT · GRADIENT", title: "13,143", sub: "顶部天光渐消至纯白 + 轻盈数据卡", ctaText: "Start Now", cta: "background:#1F2937;color:#fff;border-radius:999px", phone: "background:linear-gradient(180deg,#F5C26B 0%,#FFFDF9 55%);border-radius:18px;color:#1F2937;box-shadow:0 12px 24px rgba(15,23,42,.1)" },
      image: "assets/research_261231_02.jpg",
      css: ".sky-fade{background:linear-gradient(180deg,#74B9FF 0%,#EBF5FF 48%,#FFFFFF 100%)}"
    },
    {
      id: "sty-overseas-boarding", name: "海外电子凭证 · 高秩序票根卡", en: "Overseas E-Ticket & Pass Card", category: "现代科技", tier: "S", date: "2026-12-31", batch: 15,
      products: ["hotspot", "watermark", "clicker", "screen"],
      palette: [{ hex: "#0F1E36", role: "深海军蓝/暗黑凭证外底" }, { hex: "#FFFFFF", role: "高反差纯白拟物票根卡" }, { hex: "#3B82F6", role: "电光蓝/航线指示色" }, { hex: "#4ADE80", role: "荧光薄荷绿状态高亮" }, { hex: "#64748B", role: "秩序感浅灰字段标签" }],
      fonts: "高几何感无衬线字体（Inter / Plus Jakarta Sans），核心代码/参数（如 CDG → JFK / 5G · 2.4GHz）超大加粗，辅助字段极小浅灰，对齐严苛",
      texture: "标志性拟物票根结构：左右内凹半圆缺口（Ticket Notch）+ 水平虚线撕裂线 + 高对比条形码/二维码 + 世界地图点阵暗纹或同心圆雷达",
      phone: "深蓝或纯黑高对比背景衬托纯白票根凭证卡，强信息层级两段式网格（小标签在上 + 大加粗数据在下），专业感拉满",
      layout: { v: "上深底配荧光薄荷绿高亮主标，下居中高反差纯白内凹缺口电子凭证/真机卡片", h: "左 46% 暗底强对比标题与点阵航线参数，右 54% 电子凭证/真机实演（极适合点击器 16:9 与个人热点）", s: "深海军蓝居中票根卡 + 底部条形码/二维码核验区" },
      timeline: [["0–2.2s", "深海军蓝点阵地图背景展开，白+荧光薄荷绿主标切入，电子票根卡片带内凹缺口滑入"], ["2.2–5.2s", "卡片上半区关键参数逐格点亮（状态/速度/坐标/时间），虚线撕裂线光束扫过"], ["5.2–13s", "切入本品真实功能录屏（个人热点一键扫码连接 / 水印相机坐标凭证 / 点击器参数面板）"], ["13–15.8s", "二维码/核验条形码居中微放大定格，荧光绿 Verified 胶囊亮起"], ["15.8–18s", "电光蓝/荧光绿高对比 CTA 按钮稳停 ≥2s"]],
      motions: ["mo-ticket-tear", "mo-number-roll", "mo-stagger-up"], terms: ["cam-static-lock", "lt-signal-ripple", "rh-beat-sync"],
      avoid: "切忌字段堆砌无层级，必须严格遵循「极小弱灰标签在上 + 超大粗黑数据在下」的两段式票据秩序",
      summary: "深海军蓝/暗黑高对比外底 + 纯白内凹半圆缺口拟物票根 + 虚线/条形码/点阵地图，极度契合扫码热点、GPS 水印与海外高专业感工具 App。",
      scenes: "个人热点扫码共享凭证、水印相机时间戳防伪凭证、点击器 16:9 高秩序参数面板、海外高转化科技感广告",
      imgDesc: "Vertical 9:16 overseas digital boarding-pass and e-ticket UI ad on deep navy dark canvas (#0F1E36) with subtle dotted world map, crisp white notched ticket card with dashed divider, bold structured typography, barcode/QR code section, and vibrant mint-green (#4ADE80) status pill.",
      source: { name: "小红书 · 温佳.wynja《海外票据信息凭证页面设计分享》", url: "https://www.xiaohongshu.com/discovery/item/6a042f52000000003501f652?source=webshare&xhsshare=pc_web&xsec_token=AB-Xwjm0IIZjmtLO6xI7R82J4tLFmdvhhKB-AUmLEgnJA=&xsec_source=pc_share" },
      preview: { bg: "linear-gradient(180deg,#0B1424,#162947)", ink: "#FFFFFF", label: "E-PASS // VERIFIED", title: "INSTANT PASS.", sub: "深蓝高对比 + 内凹缺口拟物票根", ctaText: "Connect", cta: "background:#4ADE80;color:#0B1424;border-radius:10px", phone: "background:#FFFFFF;border-radius:14px;color:#0F1E36;box-shadow:0 14px 28px rgba(0,0,0,.45)", deco: "dots", dc: "rgba(148,163,184,.18)" },
      image: "assets/research_261231_03.jpg",
      css: ".ticket-card{background:#fff;border-radius:18px;position:relative}.ticket-sep{border-top:2px dashed #CBD5E1;margin:14px 0}"
    },
    {
      id: "sty-mojito-jelly-bento", name: "微醺冰蓝玫粉 · 3D 果冻 Bento", en: "Mojito Ice-Blue & Jelly Pink Bento", category: "高燃排版", tier: "S", date: "2026-12-31", batch: 15,
      products: ["couple", "hotspot", "cleaner", "prompter"],
      palette: [{ hex: "#F7F8FA", role: "纯白/冷灰白画布底" }, { hex: "#A8E1FF", role: "冰感天蓝 Bento 色块" }, { hex: "#FF66C4", role: "荧光玫粉霓虹撞色" }, { hex: "#111111", role: "纯黑压阵粗标与金属瓶盖" }, { hex: "#FFFFFF", role: "通透亚克力磨砂高光" }],
      fonts: "字重敦实的紧凑粗黑中文字体（配星号 *、阶梯错落旋转字母）+ 现代几何英文 + 局部手写连笔描边体与 × 点阵装饰",
      texture: "大圆角 Bento 网格拼块 + 3D 通透果冻/玻璃亚克力元素 + 磨砂悬浮时间片 + 写实拉丝金属瓶盖/热敏小票混搭，潮流感与商业完成度极高",
      phone: "前景一台微倾（-12° ~ -18°）iPhone/Android 真机斜压在规整的冰蓝/荧光粉 Bento 网格上，打破呆板并拉出强烈立体景深",
      layout: { v: "满屏冰蓝+荧光玫粉+浅灰大圆角 Bento 色块，前景斜角真机压轴突出核心功能", h: "左 48% 冰蓝/玫粉潮玩 Bento 拼块与粗黑阶梯标题，右 52% 微倾真机与 3D 透明贴片", s: "Bento 四宫格色块铺底 + 居中微倾真机破框" },
      timeline: [["0–2s", "冰感天蓝、荧光玫粉、浅冷灰 Bento 圆角色块按节拍依次弹出拼合"], ["2–4.8s", "前景微倾真机破框滑入，带磨砂透明 3D 玻璃贴片与错落旋转大字跳动"], ["4.8–13s", "镜头拉正聚焦真机，流畅展示本品真实核心功能录屏，穿插热敏小票/潮玩小徽章反馈"], ["13–15.8s", "荧光玫粉渐变宽幅横幅滑出定格核心卖点（带星号 * 潮流标点）"], ["15.8–18s", "纯黑胶囊 CTA + 冰蓝玫粉撞色 Bento 定版，停稳 ≥2s"]],
      motions: ["mo-spring-pop", "mo-stagger-up", "mo-color-wipe"], terms: ["cam-dolly-zoom", "lt-paper-drop", "rh-beat-sync"],
      avoid: "切忌把纯白/浅冷灰留白区块填满，冰蓝与荧光玫粉必须靠冷灰白留白和纯黑粗字压阵才显得通透高级",
      summary: "冰感天蓝 × 荧光玫粉冷暖撞色 + 大圆角 Bento 网格 + 3D 通透果冻玻璃态 + 前景倾斜真机破框，年轻潮流且极具视觉冲击力。",
      scenes: "情侣倒数日潮流恋爱片、个人热点年轻时尚买量、扬声器清洁炫酷声波果冻风、提词器 Z 世代创作者片",
      imgDesc: "Vertical 9:16 trendy Gen-Z Bento grid mobile app ad with icy sky-blue (#A8E1FF), glowing neon jelly magenta-pink (#FF66C4), and crisp cool-white (#F7F8FA) rounded modules, translucent 3D frosted glass badges, bold black playful typography with asterisks, and a tilted modern smartphone overlapping the foreground.",
      source: { name: "小红书 · 温酒大人《来一杯微醺mojito🤍🩵》", url: "https://www.xiaohongshu.com/discovery/item/694bcdef000000001e0167db?source=webshare&xhsshare=pc_web&xsec_token=AB8xiOseMzKvpXuzJkwCYaldN00N-SvH6Hb2XCu2DUwCU=&xsec_source=pc_share" },
      preview: { bg: "linear-gradient(135deg,#A8E1FF 0 42%,#F7F8FA 42% 68%,#FF66C4 68%)", ink: "#111111", label: "9:30 PM · JELLY", title: "ICE POP*", sub: "冰蓝×荧光玫粉 3D 果冻 Bento", ctaText: "Try Now*", cta: "background:#111111;color:#fff;border-radius:999px", phone: "background:rgba(255,255,255,.88);border:2px solid #111;border-radius:18px;color:#111;transform:rotate(-8deg)" },
      image: "assets/research_261231_04.jpg",
      css: ".jelly-pink{background:linear-gradient(135deg,#FF85D0,#FF55B8);border-radius:22px}.ice-blue{background:#A8E1FF;border-radius:22px}"
    },
    /* ---------- 第 16 期定时调研（2027-01-02）新增 ---------- */
    {
      id: "sty-duolingo-block", name: "立体厚边按压块 · 欢快工具风", en: "Tactile 3D Chunky Pill", category: "现代科技", tier: "S", date: "2027-01-02", batch: 16,
      products: ["clicker", "prompter"],
      palette: [{ hex: "#FFFFFF", role: "纯白点阵底" }, { hex: "#58CC02", role: "活力叶绿主按钮" }, { hex: "#1CB0F6", role: "晴空蓝功能块" }, { hex: "#FFC800", role: "琥珀黄参数块" }, { hex: "#3C3C3C", role: "深炭圆润字" }],
      fonts: "高圆润粗体几何无衬线（Nunito / DIN Rounded 800 风格），标题 68–84px；参数块数字清晰易读",
      texture: "纯净白底 + 淡灰圆点微网格 + 厚底 3D 实体按压胶囊（底部 5px 同色系深色实心唇边模拟机械键按压厚度），无模糊脏阴影，明快友好",
      phone: "Android 居中挖孔直屏正面居中，屏内三排厚边立体配置块（Interval: 200ms / Repeat: 10x / 点位 1-2-3）与宽幅立体绿色 START 键",
      layout: { v: "（点击器实际投放仅做 16:9，本样图为 9:16 竖版风格概念参考）上晴空蓝眉标与圆润大字，中手机被琥珀黄/晴空蓝参数块呼应", h: "左 46% 标题与三枚可按压厚边参数块（200ms / 10x / Loop），右 54% Android 正面真机功能演示", s: "手机居中，四角点缀圆润立体色块" },
      timeline: [["0–1.8s", "纯白点阵底展开，琥珀黄与晴空蓝厚边参数块依次弹跳落地（mo-spring-pop）"], ["1.8–4.8s", "Android 真机升起，点击绿色立体 START 键瞬间下压归零回弹（mo-squishy-press）"], ["4.8–12.8s", "演示本品真实自动点击流程：添加点位 1/2/3、调节间隔 200ms、设置重复次数 10x"], ["12.8–15.8s", "三项配置厚边胶囊齐刷刷弹出确认态，停稳 1.6s"], ["15.8–18s", "绿色厚边 CTA 按压高亮 + 产品图标，停稳 ≥2s"]],
      motions: ["mo-squishy-press", "mo-spring-pop", "mo-stagger-up", "mo-tap-ripple"], terms: ["rh-beat-sync", "cam-static-lock", "rh-hold"],
      avoid: "点击器实际投放严格仅做 16:9 横版（本样图为 9:16 竖版视觉概念参考）；严禁出现任何猫头鹰/品牌吉祥物、游戏画面、金币/爱心/社媒点赞暗示；只保留纯粹自动化工具参数。",
      summary: "纯白点阵底 + 绿蓝黄厚底 3D 实体按压胶囊，把效率工具做成零门槛、超解压的欢快按压体验。",
      scenes: "点击器 16:9 横版零门槛教程、提词器大按钮易用卖点、亲和力强的大众工具片",
      imgDesc: "Vertical 9:16 bright white dot-grid mobile utility app poster inspired by tactile chunky 3D push-button UI: leaf green (#58CC02), sky blue (#1CB0F6), and amber yellow (#FFC800) rounded blocks with thick solid darker bottom lips, bold rounded headline 'Tap. Repeat.', centered flat-screen Android punch-hole phone showing Interval 200ms, Repeat 10x, numbered markers 1/2/3, and a raised green START button.",
      source: { name: "Duolingo Design Blog（触感 3D 厚边按钮规范）", url: "https://design.duolingo.com/" },
      preview: { bg: "#FFFFFF", ink: "#3C3C3C", label: "AUTO · CLICKER", title: "Tap. Repeat.", sub: "纯白点阵 + 厚底 3D 立体按压块", ctaText: "START", cta: "background:#58CC02;color:#fff;border-radius:12px;box-shadow:0 4px 0 #46A302", phone: "background:#fff;border:2px solid #E5E5E5;border-bottom:6px solid #CBD5E1;border-radius:18px;color:#1CB0F6", deco: "dots", dc: "rgba(60,60,60,.08)" },
      image: "assets/research_270102_01.jpg",
      css: ".duo-btn{background:#58CC02;color:#fff;border-radius:16px;font-weight:800;box-shadow:0 5px 0 #46A302;transition:transform .1s,box-shadow .1s}\n.duo-btn.pressed{transform:translateY(5px);box-shadow:0 0 0 #46A302}"
    },
    {
      id: "sty-things-porcelain", name: "白瓷极简 · 留白进度环", en: "Porcelain Minimal Focus", category: "现代科技", tier: "S", date: "2027-01-02", batch: 16,
      products: ["screen", "prompter"],
      palette: [{ hex: "#F7F8FA", role: "瓷白画布底" }, { hex: "#FFFFFF", role: "纯净卡片" }, { hex: "#1D7AFC", role: "蔚蓝进度主色" }, { hex: "#60A5FA", role: "雾蓝渐变尾色" }, { hex: "#1F2937", role: "石板墨字" }],
      fonts: "极净系统无衬线（SF Pro / Inter 600–700），数字使用等宽 tabular-nums 防跳动；大面积留白凸显克制感",
      texture: "柔雾瓷白背景配左上角极淡自然日光漫射；圆角白卡配大柔阴影（lt-soft-shadow），蓝色平滑渐变圆环带轻微外光晕，零多余装饰",
      phone: "银白纤细边框 Android 居中挖孔直屏，正面轻落于瓷白画布上，屏内居中超大蔚蓝进度环（45:00 Focus Session）+ 两枚极简开关行 + Start Focus 蓝胶囊",
      layout: { v: "上 30% 大留白配小号蓝眉标与石板墨标题，中下居中银白真机，右上角轻浮一枚「2h Saved」迷你蓝饼图卡", h: "左 46% 大面积瓷白呼吸留白 + 标题 + 2h Saved 数据卡，右 54% 正面真机专注倒计时", s: "手机居中偏下，右上角轻叠蓝饼图小卡" },
      timeline: [["0–2.4s", "瓷白画布微光浮现，Calm Focus. 轻柔淡入（mo-blur-in）"], ["2.4–5.6s", "银白真机平滑托起，蓝色圆环从 0% 柔顺填充至 45:00（mo-progress-fill）"], ["5.6–13s", "演示本品真实专注计时与屏蔽干扰应用开关流程，进度环实时缓动"], ["13–15.8s", "右上角「2h Saved」白瓷数据卡微浮定格 1.6s"], ["15.8–18s", "蔚蓝胶囊 Start Focus CTA + 图标，停稳 ≥2.2s"]],
      motions: ["mo-progress-fill", "mo-blur-in", "mo-phone-float", "mo-number-roll"], terms: ["lt-soft-shadow", "cam-slow-drift", "rh-hold"],
      avoid: "切忌堆叠超过 2 个悬浮小卡或高饱和杂色；保持 40% 以上纯净瓷白留白；节奏舒缓不躁动。",
      summary: "Apple 设计奖标杆式瓷白极简：呼吸留白 + 蔚蓝渐变进度环 + 渐进式信息披露，让人一眼安静专注。",
      scenes: "屏幕控制（戒刷屏/专注计时/睡眠）、提词器纯净阅读感、高端工具品牌片",
      imgDesc: "Vertical 9:16 serene bright porcelain minimal productivity ad (#F7F8FA) with refined slate typography 'Calm Focus.', centered silver flat-screen Android punch-hole phone showing a glowing blue circular progress ring '45:00 Focus Session' and 'Start Focus' pill button, plus one delicate floating white card reading '2h Saved'.",
      source: { name: "Cultured Code · Things 3 极简交互美学", url: "https://culturedcode.com/things/" },
      preview: { bg: "#F7F8FA", ink: "#1F2937", label: "SCREEN · CONTROL", title: "Calm Focus.", sub: "瓷白大留白 + 蔚蓝渐变进度环", ctaText: "Start Focus", cta: "background:#1D7AFC;color:#fff;border-radius:999px", phone: "background:#fff;border:1.5px solid #E2E8F0;border-radius:20px;color:#1D7AFC;box-shadow:0 18px 36px rgba(29,122,252,.14)" },
      image: "assets/research_270102_02.jpg",
      css: ".porcelain-card{background:#fff;border-radius:20px;box-shadow:0 24px 48px -16px rgba(31,41,55,.12),0 0 0 1px rgba(226,232,240,.8)}\n.focus-ring{background:conic-gradient(#1D7AFC 0 72%,#E5E7EB 72%);-webkit-mask:radial-gradient(farthest-side,transparent 78%,#000 79%)}"
    },
    {
      id: "sty-cyanotype-print", name: "氰版蓝晒 · 普鲁士日光印迹", en: "Cyanotype Sunprint", category: "印刷版画", tier: "S", date: "2027-01-02", batch: 16,
      products: ["watermark", "couple"],
      palette: [{ hex: "#F5F2EB", role: "日光棉纸米白" }, { hex: "#1E4E79", role: "普鲁士蓝晒主色" }, { hex: "#5B8DB8", role: "浅雾蓝显影" }, { hex: "#12304D", role: "深蓝墨字" }, { hex: "#FFFFFF", role: "曝光白水印" }],
      fonts: "优雅衬线编辑大标题（Playfair / 思源宋体 500–600）搭配干净大写无衬线眉标与等宽时间戳坐标",
      texture: "日光棉浆水彩纸细腻纹理，四角错落半透明普鲁士蓝蕨类/尤加利叶日光晒印剪影 + 一枚极简几何圆章，画面明亮通透宛如画廊档案",
      phone: "银灰边框 Android 居中挖孔直屏，屏内满屏展示晴朗白天建筑庭院实拍，左下角利落落印白色等宽时间与经纬度水印（2027-01-02 09:30 / 35.68° N, 139.65° E）",
      layout: { v: "上棉纸留白标题，左与右上边缘蓝晒蕨叶围合，中下居中银灰真机实拍，右侧轻盖细圆章", h: "左 45% 棉纸蓝晒叶影与衬线标题、时间戳参数，右 55% 真机阳光户外水印实拍", s: "蓝晒叶影环抱四角，真机居中" },
      timeline: [["0–2.4s", "日光棉纸画布上普鲁士蓝蕨叶由浅至深渐影显现（lt-cyanotype-expose），标题浮现"], ["2.4–5.4s", "银灰真机落定，右侧几何蓝章轻盖；阳光实拍伴快门微闪"], ["5.4–12.8s", "演示本品真实拍照自动落印时间、地点与经纬度水印流程"], ["12.8–15.8s", "局部推近 1.8× 核验时间戳与坐标清晰度，停稳 1.6s"], ["15.8–18s", "普鲁士蓝矩形/胶囊 CTA 定版，停稳 ≥2.2s"]],
      motions: ["mo-mask-wipe", "mo-blur-in", "mo-stagger-up", "mo-number-roll"], terms: ["lt-cyanotype-expose", "lt-film-grain", "rh-hold"],
      avoid: "主底色必须保持阳光米白棉纸，蓝晒叶影仅作边缘框架，绝不压成昏暗暗蓝；严禁遮挡照片核心区域与底部水印读数。",
      summary: "阳光棉纸底 + 普鲁士蓝蕨类日光晒印 + 清晰白色等宽坐标水印，把纪实工具拍出画廊手工档案质感。",
      scenes: "水印相机旅行/建筑/植物外拍纪实、情侣纪念日诗意档案、差异化文艺投放",
      imgDesc: "Vertical 9:16 sunlit cyanotype sunprint editorial poster on warm off-white cotton watercolor paper (#F5F2EB) framed by delicate Prussian-blue (#1E4E79) botanical fern silhouettes, refined serif headline 'Stamped in Light.', silver Android punch-hole phone displaying a sunlit stone courtyard photo with crisp white watermark '2027-01-02 09:30 / 35.68° N, 139.65° E'.",
      source: { name: "AlternativePhotography · 氰版蓝晒日光工艺", url: "https://www.alternativephotography.com/" },
      preview: { bg: "#F5F2EB", ink: "#12304D", label: "TIMESTAMP · SUNPRINT", title: "Stamped in Light.", sub: "日光棉纸 + 普鲁士蓝晒叶影档案", ctaText: "Capture", cta: "background:#1E4E79;color:#fff;border-radius:4px", phone: "background:#fff;border:1.5px solid #1E4E79;border-radius:14px;color:#1E4E79;box-shadow:0 14px 28px rgba(18,48,77,.16)", font: "serif", deco: "noise" },
      image: "assets/research_270102_04.jpg",
      css: ".cyano-paper{background:#F5F2EB;color:#12304D}.cyano-leaf{filter:drop-shadow(0 6px 14px rgba(30,78,121,.16));opacity:.78;mix-blend-mode:multiply}"
    },
    {
      id: "sty-ceramic-glaze", name: "窑变瓷釉 · 高光流体青白", en: "Ceramic Glaze Gloss", category: "温暖生活", tier: "S", date: "2027-01-02", batch: 16,
      products: ["cleaner", "screen"],
      palette: [{ hex: "#F8F5F0", role: "素胎暖白底" }, { hex: "#1D6FA5", role: "晴空钴青釉" }, { hex: "#8AD1D6", role: "湖水冰青釉" }, { hex: "#C86D51", role: "陶土细釉边" }, { hex: "#1F2D3A", role: "釉下深蓝墨字" }],
      fonts: "干净现代无衬线粗体（Inter / Plus Jakarta 700–800），读数 165 Hz 等宽清晰居中",
      texture: "哑光素胎暖白陶瓷面衔接高光泽钴青—冰青流动窑变釉浪（边缘镶一丝真实陶土色釉边），搭配极度晶莹的棚拍水珠高光折射",
      phone: "瓷白边框 Android 居中挖孔直屏，屏内亮白声波界面居中一枚光泽钴蓝环形声波圈（165 Hz）与简洁 Clean 胶囊按钮，机底水珠顺势弹落",
      layout: { v: "上暖白留白眉标与 Pure Sound. 大字，右与左下由钴青冰釉浪环抱托起居中瓷白真机，机底晶莹水珠弹落", h: "左 46% 素胎暖白标题与频率参数条，右 54% 瓷白真机叠加釉面流体浪与弹落水珠", s: "青釉波浪斜切画布，瓷白真机居中" },
      timeline: [["0–2.2s", "素胎暖白底上钴青与冰青高光釉浪柔滑漫开，Pure Sound. 浮现"], ["2.2–5.4s", "瓷白真机浮入，屏内 165 Hz 光泽声波环呼吸脉冲"], ["5.4–12.6s", "演示本品真实声波频率调节与排水清洁动画，机底水珠同步晶莹弹落"], ["12.6–15.6s", "清澈洁净完成态定格 1.6s"], ["15.6–18s", "钴青釉面胶囊 Clean CTA + 图标，停稳 ≥2.2s"]],
      motions: ["mo-bubble-pop", "mo-breathe-ring", "mo-number-roll", "mo-blur-in"], terms: ["lt-caustic-rim", "lt-soft-shadow", "rh-hold"],
      avoid: "严禁承诺修复进水硬件损坏、严禁出现 100%/最快/彻底修好等违规承诺；釉浪反光保持清透纯净，不要混入暗沉泥色调。",
      summary: "素胎暖白 + 钴青冰釉高光流体浪 + 陶土釉边，用 2027 触感陶瓷美学重新定义清爽排水体验。",
      scenes: "扬声器清洁（声波排水/音量焕新）、屏幕控制清凉净心、高审美差异化投放",
      imgDesc: "Vertical 9:16 tactile Ceramic Glaze studio poster on unglazed warm ivory porcelain (#F8F5F0) curving into glossy cobalt-blue (#1D6FA5) and icy aqua (#8AD1D6) liquid pottery glaze waves with a subtle terracotta rim (#C86D51), headline 'Pure Sound.', porcelain-white Android punch-hole phone displaying a glossy acoustic ripple ring '165 Hz' and 'Clean' button, sparkling water droplets bouncing off the bottom edge.",
      source: { name: "It's Nice That · 2026–2027 触感陶瓷釉面趋势", url: "https://www.itsnicethat.com/" },
      preview: { bg: "linear-gradient(135deg,#F8F5F0 0 48%,#8AD1D6 48% 72%,#1D6FA5 72%)", ink: "#1F2D3A", label: "SPEAKER · CLEANER", title: "Pure Sound.", sub: "素胎暖白 + 钴青冰釉流体浪", ctaText: "Clean", cta: "background:#1D6FA5;color:#fff;border-radius:999px", phone: "background:#fff;border:2px solid #8AD1D6;border-radius:20px;color:#1D6FA5;box-shadow:0 18px 34px rgba(29,111,165,.2)" },
      image: "assets/research_270102_06.jpg",
      css: ".glaze-wave{background:linear-gradient(135deg,#8AD1D6,#1D6FA5);border-left:3px solid #C86D51;box-shadow:inset 4px 6px 14px rgba(255,255,255,.55)}"
    },
    /* ---------- 第 17 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "sty-playdate-crank",
      "name": "明黄掌机 · 机械手摇计数器",
      "en": "Playdate Crank Minimal",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 17,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#FFC400",
          "role": "哑光柠檬黄外壳底"
        },
        {
          "hex": "#FFFFFF",
          "role": "1-Bit 纯白屏幕底"
        },
        {
          "hex": "#141414",
          "role": "墨黑粗线与正文"
        },
        {
          "hex": "#FF521B",
          "role": "安全橘红靶心点缀"
        },
        {
          "hex": "#FFE066",
          "role": "浅黄点阵刻度衬底"
        }
      ],
      "fonts": "几何粗体无衬线（Space Grotesk / Inter 800–900）标题配等宽数字读数（JetBrains Mono 700，120 ms 清晰稳固）",
      "texture": "致敬 Playdate × Teenage Engineering 哑光柠檬黄注塑质感 + 四角细黑定位准星刻度 + 1-bit 纯黑白高对比锐利点阵界面与实体硬偏移投影",
      "phone": "哑光黑 Android 居中挖孔直屏（硬黑偏移投影），屏内纯白高对比 1-bit 界面含同心靶心、橘红落点、120 ms 等宽间隔读数、分格进度条与墨黑 Start 胶囊；右侧探出黄黑几何手摇曲柄符号（点击器实际投放须改为 16:9 横版构图）",
      "layout": {
        "v": "（仅视觉概念样图）上黄底眉标与 TAP. SET. 粗黑标题，居中直屏真机配右侧手摇柄与虚线脉冲轨",
        "h": "（点击器实际投放唯一标准 16:9）左 44% 柠檬黄区大字卖点 + 120 ms 读数牌，右 56% 横向或微斜真机实演连击与摇把脉冲",
        "s": "黄底黑准星全框，居中真机与手摇柄符号左右对称平衡"
      },
      "timeline": [
        [
          "0–2.2s",
          "柠檬黄画布亮起，四角准星落位，TAP. SET. 配合机械咔哒声砸入"
        ],
        [
          "2.2–5.2s",
          "1-Bit 真机切入，右侧手摇柄旋转触发 120 ms 读数与橘红靶心脉冲"
        ],
        [
          "5.2–12.4s",
          "按本品真实自动点击功能演示区间设定、多点位连点与启停节奏"
        ],
        [
          "12.4–15.4s",
          "分格进度条填满，定格清晰完成态 ≥1.6s"
        ],
        [
          "15.4–18s",
          "墨黑胶囊 Start CTA + 产品图标停稳 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-crank-counter",
        "mo-tap-ripple",
        "mo-squishy-press",
        "mo-spring-pop"
      ],
      "terms": [
        "cam-static-lock",
        "rh-beat-sync",
        "rh-hold"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版（本 9:16 样图仅作视觉风格参考）；严禁暗示游戏外挂/刷量/抢购必胜；严禁出现免费/最快/100%等违规词。",
      "summary": "哑光柠檬黄 + 1-bit 黑白准星与安全橘红靶心 + 侧边机械手摇柄隐喻，把自动点击器做出潮玩工业设计的清爽解压感。",
      "scenes": "点击器（16:9 横版主投）、提词器节拍控制、年轻极客与高截停效率工具投放",
      "imgDesc": "Vertical 9:16 Playdate-inspired bright industrial yellow (#FFC400) poster featuring headline 'TAP. SET.', matte-black Android punch-hole phone displaying 1-bit crisp white UI with concentric crosshair, safety-orange dot (#FF521B), '120 ms' tabular readout, segmented bar, and black 'Start' pill, framed by a yellow-and-black rotary crank icon and dotted pulse trail.",
      "source": {
        "name": "Playdate · Panic × Teenage Engineering",
        "url": "https://play.date/"
      },
      "preview": {
        "bg": "linear-gradient(160deg,#FFC400 0%,#FFD43B 100%)",
        "ink": "#141414",
        "label": "AUTO CLICKER",
        "title": "TAP. SET.",
        "sub": "柠檬黄外壳 + 1-Bit 准星摇柄",
        "ctaText": "Start",
        "cta": "background:#141414;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:2.5px solid #141414;border-radius:20px;color:#141414;box-shadow:6px 6px 0 #141414"
      },
      "image": "assets/research_270102_07.jpg",
      "css": ".playdate-card{background:#FFFFFF;border:2.5px solid #141414;border-radius:18px;box-shadow:6px 6px 0 #141414}.playdate-dot{background:#FF521B;border-radius:999px}"
    },
    {
      "id": "sty-marimekko-bloom",
      "name": "芬兰几何印花 · 炽红粉撞色日历",
      "en": "Nordic Bold Floral Print",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 17,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FAF6EE",
          "role": "暖白亚麻纸画布"
        },
        {
          "hex": "#E02A3D",
          "role": "炽烈罂粟红花瓣"
        },
        {
          "hex": "#F26CA7",
          "role": "活力桃粉花瓣撞色"
        },
        {
          "hex": "#1E4D3B",
          "role": "森林墨绿叶梗眉标"
        },
        {
          "hex": "#FCD34D",
          "role": "日光黄圆芯点缀"
        },
        {
          "hex": "#16181A",
          "role": "炭黑主标题与大数字"
        }
      ],
      "fonts": "饱满几何无衬线（Futura / Plus Jakarta 700–800），核心纪念日天数 365 超大居中，配简洁轻量衬字说明",
      "texture": "致敬芬兰 Marimekko 巨幅丝网印花美学：纯扁平高饱和色块大胆破框，零渐变、零油腻立体阴影，依靠红/粉/墨绿/黄的纯粹平面构成制造美术馆级喜悦张力",
      "phone": "哑光黑 Android 居中挖孔直屏，屏内暖白画布居中极简几何双人剪影头像、365 超大号天数与 Days Together 字样，底部罂粟红胶囊 Memories 按钮",
      "layout": {
        "v": "上暖白留白与 Every Day. 标题，中居中直屏真机，下半幅两侧由超大扁平红粉罂粟花朵环抱破框",
        "h": "左 46% 暖白标题区 + 巨幅印花角标与纪念日文案，右 54% 真机与红粉撞色花簇对称构图",
        "s": "四边几何花瓣轻轻探入画框，居中真机显示 365 天纪念日"
      },
      "timeline": [
        [
          "0–2.4s",
          "暖白画布展开，红粉扁平几何花瓣从边缘轻弹入框，Every Day. 显现"
        ],
        [
          "2.4–5.4s",
          "真机正面稳稳落位，数字由 358 滚动定格至 365"
        ],
        [
          "5.4–12.4s",
          "演示本品真实纪念日新增、桌面小组件与回忆相册浏览功能"
        ],
        [
          "12.4–15.4s",
          "温暖里程碑卡片定格 ≥1.6s"
        ],
        [
          "15.4–18s",
          "罂粟红 Memories 胶囊 CTA + 图标停稳 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-number-roll",
        "mo-spring-pop",
        "mo-stagger-up",
        "mo-paper-parallax"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "严禁给印花花瓣加脏灰渐变或 3D 金属反光，必须保持纯粹扁平丝网色块；避免花瓣遮挡真机屏幕与标题。",
      "summary": "暖白纸感 + 巨幅扁平罂粟红/桃粉/墨绿芬兰撞色印花，把情侣纪念日做成充满生命力的北欧设计展海报。",
      "scenes": "情侣倒数日（纪念日/周年庆/日常甜度）、水印相机假日打卡、春季/节日主题亮彩投放",
      "imgDesc": "Vertical 9:16 Marimekko-inspired Scandinavian flat geometric poppy print poster on warm cream (#FAF6EE) with oversized bold flat crimson (#E02A3D), bubblegum pink (#F26CA7), forest green (#1E4D3B), and sunny yellow (#FCD34D) floral shapes, headline 'Every Day.', matte-black Android punch-hole phone showing minimalist couple countdown UI '365 Days Together' and crimson 'Memories' pill button.",
      "source": {
        "name": "Marimekko · Maija Isola Unikko",
        "url": "https://www.marimekko.com/"
      },
      "preview": {
        "bg": "radial-gradient(circle at 12% 85%,#E02A3D 0 22%,transparent 22.5%),radial-gradient(circle at 90% 78%,#F26CA7 0 20%,transparent 20.5%),#FAF6EE",
        "ink": "#16181A",
        "label": "COUPLE DAYS",
        "title": "Every Day.",
        "sub": "北欧扁平几何罂粟红粉撞色",
        "ctaText": "Memories",
        "cta": "background:#E02A3D;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FAF6EE;border:2px solid #16181A;border-radius:20px;color:#16181A;box-shadow:0 16px 32px rgba(224,42,61,.16)"
      },
      "image": "assets/research_270102_09.jpg",
      "css": ".marimekko-canvas{background:#FAF6EE}.marimekko-petal{background:#E02A3D;border-radius:50% 50% 50% 10%}.marimekko-btn{background:#E02A3D;color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-field-notes",
      "name": "Field Notes · 户外档案坐标册",
      "en": "Field Notes Expedition",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 17,
      "products": [
        "watermark",
        "screen"
      ],
      "palette": [
        {
          "hex": "#C9A679",
          "role": "原木牛皮纸封面底"
        },
        {
          "hex": "#F5F0E3",
          "role": "暖象牙方格档案页"
        },
        {
          "hex": "#E85D2A",
          "role": "远征安全橘徽标条"
        },
        {
          "hex": "#1B1B1B",
          "role": "工业炭黑排版文字"
        },
        {
          "hex": "#6E6557",
          "role": "格纹线条与钉书针灰"
        }
      ],
      "fonts": "美式工业紧缩无衬线（Barlow Condensed / Futura 800）大标题，搭配等宽坐标与日期印记（2027-01-02 14:30 / 37.77°N 122.41°W）",
      "texture": "真实牛皮纸纤维纹理 + 左侧三枚金属鞍式订书钉 + 暖象牙 5mm 方格活页纸 + 柔和铅印/凸版油墨微颗粒，右下点缀迷你指南针规格卡片",
      "phone": "哑光黑 Android 居中挖孔直屏，屏内晴日山间步道实拍取景框，左下角暖白圆角水印条（左带安全橘竖边）清晰显示日期时间与经纬度坐标",
      "layout": {
        "v": "牛皮纸外底配左侧订书钉，内嵌暖象牙格纹纸卡；顶安全橘标 FIELD LOG 与 REAL PROOF. 大字，中真机实景水印取景，右下浮指南针小卡",
        "h": "左 42% 牛皮纸规格标题卡与坐标字段清单，右 58% 方格档案纸承托实拍真机与水印放大演示",
        "s": "方格纸页居于牛皮纸正中，真机居中，右上或左下点缀橙标与指南针印记"
      },
      "timeline": [
        [
          "0–2.4s",
          "牛皮纸册页展开，安全橘 FIELD LOG 标签与 REAL PROOF. 稳重落位"
        ],
        [
          "2.4–5.4s",
          "真机落上格纹档案页，取景框对焦晴朗山径实景"
        ],
        [
          "5.4–12.4s",
          "演示本品真实拍摄定格、时间地点坐标水印切换与相册归档"
        ],
        [
          "12.4–15.4s",
          "清晰呈现时间戳与经纬度细节特写 ≥1.6s"
        ],
        [
          "15.4–18s",
          "远征安全橘胶囊 CTA + 图标停稳 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-mask-wipe",
        "mo-yellow-frame",
        "mo-typewriter",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-film-grain",
        "rh-hold"
      ],
      "avoid": "水印内容必须清晰真实可读，勿堆砌伪造官方检验印章或不可核实防伪承诺；保持日光纸感，勿加赛博发光边框。",
      "summary": "原木牛皮纸 + 金属订书钉 + 暖象牙方格档案页与远征安全橘徽标，把水印相机做成经得起收藏的户外纪实手册。",
      "scenes": "水印相机（户外徒步/工程外勤/旅行坐标记录）、屏幕控制纸感纪律打卡、高信任度工具投放",
      "imgDesc": "Vertical 9:16 Field Notes inspired American outdoor utility memo-book poster on warm textured kraft paper (#C9A679) with saddle staples on the left edge, cream grid page (#F5F0E3), safety-orange badge (#E85D2A) 'FIELD LOG', condensed black headline 'REAL PROOF.', rugged matte-black Android punch-hole phone displaying a sunlit mountain trail camera viewfinder with clean date and GPS watermark '2027-01-02 14:30 / 37.77°N 122.41°W', tiny compass card at lower right.",
      "source": {
        "name": "Field Notes · Draplin Design Co.",
        "url": "https://fieldnotesbrand.com/"
      },
      "preview": {
        "bg": "linear-gradient(90deg,#C9A679 0 12%,#F5F0E3 12% 88%,#C9A679 88%)",
        "ink": "#1B1B1B",
        "label": "FIELD LOG",
        "title": "REAL PROOF.",
        "sub": "牛皮纸档案册 + 坐标方格水印",
        "ctaText": "Capture",
        "cta": "background:#E85D2A;color:#FFFFFF;border-radius:6px",
        "phone": "background:#2C3E50;border:2px solid #1B1B1B;border-radius:16px;color:#F5F0E3;box-shadow:0 14px 28px rgba(27,27,27,.18)"
      },
      "image": "assets/research_270102_10.jpg",
      "css": ".field-page{background:#F5F0E3;background-image:linear-gradient(rgba(110,101,87,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(110,101,87,.18) 1px,transparent 1px);background-size:18px 18px}.field-badge{background:#E85D2A;color:#1B1B1B;font-weight:800}"
    },
    {
      "id": "sty-dyson-aero",
      "name": "流体动力学 · 声波气流可视化",
      "en": "Aero Fluid Lab",
      "category": "暗场科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 17,
      "products": [
        "cleaner",
        "hotspot"
      ],
      "palette": [
        {
          "hex": "#161922",
          "role": "哑光深钛灰工程底"
        },
        {
          "hex": "#CBD5E1",
          "role": "拉丝钛铝银边框光"
        },
        {
          "hex": "#5AC2C9",
          "role": "Pantone 2027 水青流体光"
        },
        {
          "hex": "#D91E73",
          "role": "戴森工程洋红强调色"
        },
        {
          "hex": "#FFFFFF",
          "role": "精密刻度与主标题白"
        }
      ],
      "fonts": "精密几何无衬线（Inter / Plus Jakarta 700–800），屏幕中央 165 Hz 读数配细表盘刻度线与银色等宽眉标",
      "texture": "深钛灰工程实验底 + 极细背景流体等高网格 + 拉丝金属边框轮廓光；核心视觉为半透明 Aqua Splash 水青与工程洋红气流丝带携晶莹水滴从扬声器开孔向外弧形涌出（本期唯一暗色方向）",
      "phone": "拉丝钛银金属边 Android 居中挖孔直屏（微倾约 3° 露出底部扬声器网孔与 USB-C 口），屏内深钛灰声波刻度表盘、165 Hz 居中读数与工程洋红 Start 胶囊",
      "layout": {
        "v": "上银色眉标与 Clear Flow. 白色主标题，居中微倾钛金属真机，底部涌出对称水青×洋红气流与飞散水珠",
        "h": "左 44% 深钛灰大字卖点与频率指示条，右 56% 钛金属真机叠加横向流体气旋与水珠轨迹",
        "s": "真机居中偏上，底部气流丝带呈优美八字形铺开平衡画布"
      },
      "timeline": [
        [
          "0–2.4s",
          "微距贴近底部扬声器网孔水珠震颤，平滑拉远揭示真机全貌（cam-macro-to-wide）"
        ],
        [
          "2.4–5.4s",
          "165 Hz 精密刻度盘点亮，同心水青声波弧呼吸扩散"
        ],
        [
          "5.4–12.6s",
          "演示本品真实声波频率排水模式切换，水青与洋红气流带携水珠连续流出"
        ],
        [
          "12.6–15.6s",
          "扬声器网孔洁净清爽特写定格 ≥1.6s"
        ],
        [
          "15.6–18s",
          "工程洋红 Start 胶囊 CTA + 图标停稳 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-airflow-stream",
        "mo-bubble-pop",
        "mo-progress-fill",
        "mo-blur-in"
      ],
      "terms": [
        "cam-macro-to-wide",
        "lt-fluid-splash",
        "lt-rim",
        "rh-hold"
      ],
      "avoid": "严禁承诺修复进水硬件损伤或出现 100%/最快/彻底修好等违规承诺；保持科学纪录片级克制光感，不要做成廉价赛博紫粉霓虹。",
      "summary": "深钛灰工程底 + Pantone 2027 水青×戴森洋红半透明气流丝带，让看不见的声波排水物理能量一眼可视（本期唯一暗色）。",
      "scenes": "新排水/扬声器清洁（核心科技差异化主投）、个人热点高速气流隐喻、高端数码硬件感投放",
      "imgDesc": "Vertical 9:16 Dyson-inspired precision airflow visualization poster on deep matte titanium-slate (#161922) with brushed silver rim light (#CBD5E1), translucent aerodynamic fluid ribbons and fine water droplets in Pantone 2027 Aqua Splash (#5AC2C9) and engineering magenta (#D91E73) sweeping out of the bottom speaker grille of a sleek titanium Android punch-hole phone displaying a minimalist '165 Hz' dial and magenta 'Start' pill button, headline 'Clear Flow.'.",
      "source": {
        "name": "Dyson Engineering · Airflow Visualization",
        "url": "https://www.dyson.com/"
      },
      "preview": {
        "bg": "radial-gradient(circle at 50% 88%,rgba(90,194,201,.32),transparent 46%),radial-gradient(circle at 65% 92%,rgba(217,30,115,.22),transparent 40%),#161922",
        "ink": "#FFFFFF",
        "label": "SPEAKER CLEANER",
        "title": "Clear Flow.",
        "sub": "深钛灰 + 水青×洋红气流可视化",
        "ctaText": "Start",
        "cta": "background:#D91E73;color:#FFFFFF;border-radius:999px",
        "phone": "background:#1C202B;border:2px solid #CBD5E1;border-radius:20px;color:#5AC2C9;box-shadow:0 20px 44px rgba(0,0,0,.45)"
      },
      "image": "assets/research_270102_12.jpg",
      "css": ".aero-bg{background:#161922}.aero-ribbon{stroke:url(#aeroGrad);fill:none;filter:drop-shadow(0 0 10px rgba(90,194,201,.45))}.aero-cta{background:#D91E73;color:#fff;border-radius:999px}"
    },
    /* ---------- 第 18 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "sty-olivetti-pop",
      "name": "意式波普红 · 复古便携按键",
      "en": "Olivetti Pop Red",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 18,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#F5F0E6",
          "role": "奶油画布白"
        },
        {
          "hex": "#D7261E",
          "role": "罂粟亮红主圆"
        },
        {
          "hex": "#1A1A1A",
          "role": "键帽与大字墨黑"
        },
        {
          "hex": "#E6C229",
          "role": "复古琥珀细条"
        },
        {
          "hex": "#FFFFFF",
          "role": "纯白屏内高光"
        }
      ],
      "fonts": "瑞士现代主义超粗几何无衬线（Helvetica Neue / Inter 800–900），标题紧字距「Tap Pure.」，参数与点位编号使用等宽数字（tabular-nums）",
      "texture": "奶油哑光印刷纸底（极微细颗粒）+ 巨幅平涂罂粟红几何正圆 + 雕塑感高光红/黑复古打字机键帽与一抹琥珀黄细条，致敬 1969 年意式波普工业美学",
      "phone": "哑光黑边框 Android 居中挖孔直屏（样图微倾营造波普张力，投放时建议保持 ≤8° 清晰可读），屏内极简纯白点位 1/2/3 与虚线路径、120 ms 读数及红方圆角 START 按键",
      "layout": {
        "v": "上瑞士黑粗标题与罂粟红大圆，中手机压住圆边，右侧错落悬浮红黑打字机键帽（注：本竖版仅作风格参考，点击器实际投放严格仅做 16:9 横版）",
        "h": "左 44% 奶油纸底大字卖点 + 红黑实体键帽按压演示区，右 56% 罂粟红几何圆托起 Android 真机与 1/2/3 点位路径",
        "s": "罂粟红正圆居中偏左上，真机居中微倾，琥珀细条点缀右下平衡画布"
      },
      "timeline": [
        [
          "0–2s",
          "奶油画布上巨型罂粟红正圆利落切入，「Tap Pure.」瑞士粗体压边显现"
        ],
        [
          "2–5s",
          "Android 真机落位，右侧红/黑打字机键帽错峰轻压回弹（mo-squishy-press）"
        ],
        [
          "5–12.5s",
          "真实功能演示：逐个添加点位 1/2/3 并调节 120 ms 间隔参数，点击涟漪清晰同步（mo-tap-ripple）"
        ],
        [
          "12.5–15.5s",
          "参数配置与自动连击演示结果定格 ≥1.6s"
        ],
        [
          "15.5–18s",
          "罂粟红 START 方圆角胶囊 CTA + 图标稳停 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-squishy-press",
        "mo-tap-ripple",
        "mo-spring-pop",
        "mo-shimmer-cta"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "cam-push-in",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "点击器实际投放严禁出竖版，仅做 16:9 横版；严禁任何游戏/挂机/领金币/社媒刷赞暗示；禁止堆砌多色，保持奶油白+罂粟红+墨黑经典三色比例。",
      "summary": "奶油纸底 + 罂粟亮红几何圆 + 复古打字机键帽，把效率点击工具做成意大利波普工业设计海报。",
      "scenes": "点击器（16:9 差异化波普主力）、提词器复古机械感主题",
      "imgDesc": "Vertical 9:16 mobile app advertising key visual inspired by 1969 iconic Italian pop-art industrial design (Olivetti Valentine aesthetic). Bright warm cream canvas background (#F5F0E6) with subtle fine matte print grain and large clean geometric glossy poppy-red (#D7261E) circular badge accents. Bold Swiss modernist black headline 'Tap Pure.' and eyebrow 'AUTO CLICKER'. Centered front-facing matte-black flat-screen Android punch-hole phone with minimal white UI showing numbered circular tap points '1', '2', '3', interval readout '120 ms', and glossy poppy-red square-pill button 'START'. Floating red and black sculpted typewriter keycaps and tiny amber-yellow strip (#E6C229). Crisp legible English text only, no watermark, no store badges.",
      "source": {
        "name": "Olivetti Valentine 工业设计海报",
        "url": "https://www.olivetti.com/"
      },
      "preview": {
        "bg": "radial-gradient(circle at 26% 58%,#D7261E 0 38%,transparent 39%),#F5F0E6",
        "ink": "#1A1A1A",
        "label": "AUTO CLICKER",
        "title": "Tap Pure.",
        "sub": "奶油画布 + 罂粟红圆 + 复古键帽",
        "ctaText": "START",
        "cta": "background:#D7261E;color:#FFFFFF;border-radius:8px;box-shadow:0 4px 0 #9e1a14",
        "phone": "background:#FFFFFF;border:2.5px solid #1A1A1A;border-radius:16px;color:#D7261E;box-shadow:0 16px 32px rgba(26,26,26,.18)",
        "font": "display",
        "deco": "noise"
      },
      "image": "assets/research_270102_13.jpg",
      "css": ".olivetti-bg{background:#F5F0E6}.olivetti-disc{background:#D7261E;border-radius:50%}.olivetti-cta{background:#D7261E;color:#fff;border-radius:10px;box-shadow:0 5px 0 #9e1a14}"
    },
    {
      "id": "sty-gouache-floral",
      "name": "水粉手绘花卉 · 复古信笺日历",
      "en": "Gouache Floral Stationery",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 18,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FCF9F2",
          "role": "象牙棉纸底"
        },
        {
          "hex": "#E27379",
          "role": "珊瑚玫红花瓣"
        },
        {
          "hex": "#2E5947",
          "role": "森林墨绿叶脉"
        },
        {
          "hex": "#E8B84B",
          "role": "芥末金箔细线"
        },
        {
          "hex": "#1E2E4A",
          "role": "经典靛蓝衬线字"
        }
      ],
      "fonts": "古典优雅衬线体（Playfair Display / 思源宋体 600–700）用于主标题「Every Day.」与天数「365 Days」，辅以大字距极细大写眉标与珊瑚粉胶囊小字",
      "texture": "质感象牙棉纸底 + 四角手绘哑光水粉玫瑰花簇/墨绿枝叶/芥末金浆果 + 双重烫金细边框，宛如精品文具礼盒中的纪念日贺卡",
      "phone": "香槟银金属边 Android 居中挖孔直屏，屏内象牙白信笺圆角倒数日卡片、烫金细横线、「365 Days / Anniversary」、极简心形线框与珊瑚粉 Save Date 胶囊",
      "layout": {
        "v": "上下四角水粉花卉与双金框合围，顶部靛蓝衬线标题，居中香槟银直屏展示纪念日信笺卡",
        "h": "左 46% 象牙棉纸与花卉框内放置主标题、日期文案与 Save Date 按钮，右 54% 香槟银真机叠加细腻花叶边角",
        "s": "花卉四角对称框景，中心直屏微抬悬浮留足呼吸棉纸留白"
      },
      "timeline": [
        [
          "0–2.4s",
          "象牙棉纸与金箔细框渐显，四角水粉花叶轻柔展开（mo-blur-in）"
        ],
        [
          "2.4–5.4s",
          "香槟银直屏轻浮居中，屏内信笺倒数卡清晰贴合"
        ],
        [
          "5.4–12.6s",
          "演示本品真实纪念日创建、天数滚动（mo-number-roll）与桌面小组件样式"
        ],
        [
          "12.6–15.6s",
          "「365 Days Anniversary」卡片柔光定格 ≥1.6s"
        ],
        [
          "15.6–18s",
          "珊瑚玫红 Save Date 胶囊按钮 + 图标稳停 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-blur-in",
        "mo-stagger-up",
        "mo-number-roll",
        "mo-progress-fill"
      ],
      "terms": [
        "lt-dappled",
        "lt-soft-pastel-bloom",
        "cam-slow-drift",
        "rh-hold"
      ],
      "avoid": "花卉元素只做四周边缘装饰，严禁遮挡屏幕文字与手机按钮；避免混入高饱和荧光色破坏水粉棉纸温润气质；非拉丁语种需匹配当地高雅衬线字体。",
      "summary": "象牙棉纸 + 手绘水粉玫瑰与金箔细线框，把情侣纪念日做出精品复古文具礼盒的浪漫仪式感。",
      "scenes": "情侣倒数日周年/情人节主投、水印相机旅行纪念明信片模式",
      "imgDesc": "Vertical 9:16 mobile app advertising key visual inspired by Rifle Paper Co. hand-painted gouache floral stationery editorial design. Bright textured ivory cotton-paper background (#FCF9F2) framed gracefully along top and bottom corners with coral-rose petals (#E27379), deep forest-green leaves (#2E5947), mustard-gold berries (#E8B84B), and fine gold-foil hairline borders. Classic navy-blue (#1E2E4A) serif headline 'Every Day.' and eyebrow 'COUPLE COUNTDOWN'. Centered champagne-silver flat-screen Android punch-hole phone displaying ivory countdown card '365 Days', 'Anniversary', minimalist heart outline, and coral-rose pill button 'Save Date'. Crisp legible English text only, no watermark, no store badges.",
      "source": {
        "name": "Rifle Paper Co. 水粉花卉文具视觉",
        "url": "https://riflepaperco.com/"
      },
      "preview": {
        "bg": "radial-gradient(circle at 10% 10%,rgba(226,115,121,.22),transparent 36%),radial-gradient(circle at 90% 90%,rgba(46,89,71,.2),transparent 38%),#FCF9F2",
        "ink": "#1E2E4A",
        "label": "COUPLE COUNTDOWN",
        "title": "Every Day.",
        "sub": "象牙棉纸 + 水粉花卉 + 烫金细框",
        "ctaText": "Save Date",
        "cta": "background:#E27379;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FCF9F2;border:1.5px solid #E8B84B;border-radius:16px;color:#1E2E4A;box-shadow:0 12px 26px rgba(30,46,74,.14)",
        "font": "serif",
        "deco": "noise"
      },
      "image": "assets/research_270102_15.jpg",
      "css": ".floral-paper{background:#FCF9F2;border:1.5px solid #E8B84B}.floral-serif{font-family:'Playfair Display',Georgia,serif;color:#1E2E4A}.floral-cta{background:#E27379;color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-vox-collage",
      "name": "解释性杂志拼贴 · 荧光黄高亮口播",
      "en": "Editorial Explainer Collage",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 18,
      "products": [
        "prompter",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#EFECE4",
          "role": "新闻纸浅米底"
        },
        {
          "hex": "#FFE135",
          "role": "交通黄马克高亮"
        },
        {
          "hex": "#141414",
          "role": "粗黑报刊主字"
        },
        {
          "hex": "#E63946",
          "role": "手绘红圈与录制键"
        },
        {
          "hex": "#94A3B8",
          "role": "档案半调灰网点"
        }
      ],
      "fonts": "紧凑粗体无衬线报刊字（Balto / Oswald / Inter ExtraBold 800–900），主标题「Read Smooth.」中关键词被交通黄马克笔整条划过，屏内台词高对比清晰易读",
      "texture": "暖米色新闻纸肌理 + 角落半调网点与细方格档案线 + 2.5D 多层撕边叠放纸片 + 手绘红铅笔圆圈与指引箭头，叠加标志性 12fps 阶梯定格动感",
      "phone": "哑光黑边框 Android 居中挖孔直屏，屏内奶油色提词稿纸界面（SCRIPT / 00:14 • Scroll: 45 wpm），当前朗读句叠交通黄荧光笔高亮块，底部极简红色圆形录制键与语速/字号图标",
      "layout": {
        "v": "上新闻纸大字配交通黄高亮条，中叠放撕边纸片托起直屏，两侧点缀红笔圈注与手绘箭头",
        "h": "左 46% 新闻纸标题与红笔批注卡片，右 54% 撕边纸堆上摆放直屏实演逐行高亮滚动",
        "s": "斜叠纸片奠定 2.5D 纵深，直屏居中，荧光黄高亮条横向破框引导视线"
      },
      "timeline": [
        [
          "0–2.2s",
          "撕边纸片以 12fps 定格阶梯感依次拍入（rh-posterize-12fps），荧光黄扫过「Smooth.」"
        ],
        [
          "2.2–5s",
          "Android 直屏落位，手绘红笔圆圈与箭头依次描出指向台词区"
        ],
        [
          "5–12.6s",
          "真实功能演示：脚本按 45 wpm 匀速上滚，当前句触发黄荧光笔高亮（mo-step-snap / mo-marker-highlight）"
        ],
        [
          "12.6–15.6s",
          "口播结束，语速/字号调节特写定格 ≥1.6s"
        ],
        [
          "15.6–18s",
          "红色圆形录制键与 CTA 定版停稳 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-step-snap",
        "mo-marker-highlight",
        "mo-karaoke-fill",
        "mo-yellow-frame"
      ],
      "terms": [
        "rh-posterize-12fps",
        "cam-snap-zoom",
        "lt-paper-drop",
        "rh-beat-sync"
      ],
      "avoid": "荧光黄高亮只覆盖关键词或当前朗读行，避免满屏涂黄；手绘红笔箭头保持克制（每帧 ≤2 个）；非拉丁长语种须自动微调行距与高亮条高度。",
      "summary": "新闻纸撕边拼贴 + 交通黄马克笔高亮 + 12fps 定格韵律，复刻现象级解释性口播视频的视觉说服力。",
      "scenes": "提词器（创作者口播核心主力）、水印相机纪实报告解读",
      "imgDesc": "Vertical 9:16 mobile app advertising key visual inspired by Vox-style editorial explainer motion graphics and modern paper-collage journalism. Bright warm newsprint cream paper background (#EFECE4) with subtle halftone dots, torn paper card shadows, and hand-drawn red ink circle/arrows (#E63946). Bold condensed black sans-serif headline 'Read Smooth.' with 'Smooth.' highlighted in bright traffic yellow (#FFE135), eyebrow 'TELEPROMPTER'. Centered matte-black flat-screen Android punch-hole phone showing cream script UI 'Start your story with clarity.' highlighted in traffic yellow, red circular record button at bottom. Crisp legible English text only, no watermark, no store badges.",
      "source": {
        "name": "Vox 解释性视频动态新闻语法",
        "url": "https://www.vox.com/"
      },
      "preview": {
        "bg": "#EFECE4",
        "ink": "#141414",
        "label": "TELEPROMPTER",
        "title": "Read Smooth.",
        "sub": "新闻纸拼贴 + 交通黄高亮 + 12fps",
        "ctaText": "Record",
        "cta": "background:#FFE135;color:#141414;border:2px solid #141414;border-radius:4px",
        "phone": "background:#FAF8F2;border:2px solid #141414;border-radius:14px;color:#141414;box-shadow:6px 6px 0 rgba(20,20,20,.14)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(148,163,184,.28)"
      },
      "image": "assets/research_270102_17.jpg",
      "css": ".vox-bg{background:#EFECE4}.vox-hl{background:#FFE135;padding:0 6px;box-decoration-break:clone}.vox-red{color:#E63946}"
    },
    {
      "id": "sty-sonos-moire",
      "name": "声波摩尔纹 · 加州晴空波场",
      "en": "Sonic Moiré Daylight",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 18,
      "products": [
        "cleaner",
        "hotspot"
      ],
      "palette": [
        {
          "hex": "#EAF4FB",
          "role": "加州晴空浅蓝底"
        },
        {
          "hex": "#0A5EB0",
          "role": "深海声波主线"
        },
        {
          "hex": "#38BDF8",
          "role": "水波冰蓝干涉晕"
        },
        {
          "hex": "#FF7F50",
          "role": "日落珊瑚按钮强调"
        },
        {
          "hex": "#111827",
          "role": "极简深岩标题字"
        }
      ],
      "fonts": "极简现代几何无衬线（Inter / Plus Jakarta Sans 600–800），主标题「Pure Sound.」利落通透，屏内「165 Hz」醒目居中无冗余装饰",
      "texture": "明亮加州晴空渐变底 + 高精度同心圆光学摩尔纹声波干涉场（深海蓝叠加冰蓝折射），底部扬声器网孔溢出晶莹水珠，将不可见的声波振动彻底视觉化",
      "phone": "银白纤细金属框 Android 居中挖孔直屏（顶部可见极简安卓状态栏图标），屏内纯白声波摩尔纹圆环、「165 Hz」读数与日落珊瑚色 Clean 胶囊按钮",
      "layout": {
        "v": "上晴空大留白与深岩标题，居中银框直屏位于同心声波摩尔纹核心，底部飞散晶莹水珠",
        "h": "左 44% 晴空底大字卖点与珊瑚色按钮，右 56% 同心声波摩尔纹全幅辐射包裹真机",
        "s": "摩尔纹圆环对称撑满方幅，真机居中凸显清透清爽水滴动势"
      },
      "timeline": [
        [
          "0–2.4s",
          "晴空背景中两组同心蓝色线环交错平缓展开，呈现流动光学摩尔纹（mo-moire-ripple）"
        ],
        [
          "2.4–5.4s",
          "银白直屏稳稳浮入，165 Hz 读数与屏内波纹同频共振"
        ],
        [
          "5.4–12.6s",
          "演示本品真实声波排水模式启动，摩尔纹脉冲加速并带出底部清透水珠向外弹出"
        ],
        [
          "12.6–15.6s",
          "清爽洁净状态定格 ≥1.6s"
        ],
        [
          "15.6–18s",
          "日落珊瑚 Clean 胶囊 CTA + 图标停稳 ≥2.2s"
        ]
      ],
      "motions": [
        "mo-moire-ripple",
        "mo-airflow-stream",
        "mo-bubble-pop",
        "mo-progress-fill"
      ],
      "terms": [
        "lt-moire-interference",
        "lt-fluid-splash",
        "cam-macro-to-wide",
        "rh-hold"
      ],
      "avoid": "摩尔纹线距不可过密（建议 ≥4px），防止视频 H.264 压缩产生彩色闪烁杂讯；严禁承诺 100% 排水或修复物理硬件损坏。",
      "summary": "加州晴空蓝 + 光学摩尔纹声波干涉线 + 日落珊瑚按钮，明亮清新地把声波排水能量一眼看清。",
      "scenes": "新排水/扬声器清洁（明亮差异化王牌）、个人热点信号场演示",
      "imgDesc": "Vertical 9:16 Speaker Cleaner mobile app advertising key visual inspired by Sonos iconic acoustic moire soundwave identity and sunlit California sky-blue minimalism. Bright airy sunlit sky-blue background (#EAF4FB) filled with concentric graphic optical moire wave lines in deep ocean blue (#0A5EB0) and bright cyan (#38BDF8). Bold clean dark-slate headline 'Pure Sound.' and eyebrow 'SPEAKER CLEANER'. Centered sleek silver-white bezel flat-screen Android punch-hole phone displaying '165 Hz', concentric blue soundwave graphic, and sunset-coral pill button 'Clean'. Crystal-clear water droplets ejecting from the bottom speaker edge. Crisp legible English text only, no watermark, no store badges.",
      "source": {
        "name": "Sonos 品牌声波摩尔纹视觉系统",
        "url": "https://www.sonos.com/"
      },
      "preview": {
        "bg": "repeating-radial-gradient(circle at 50% 60%,rgba(10,94,176,.22) 0 1.5px,transparent 1.5px 7px),#EAF4FB",
        "ink": "#111827",
        "label": "SPEAKER CLEANER",
        "title": "Pure Sound.",
        "sub": "晴空蓝 + 光学声波摩尔纹",
        "ctaText": "Clean",
        "cta": "background:#FF7F50;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #CBD5E1;border-radius:18px;color:#0A5EB0;box-shadow:0 16px 36px rgba(10,94,176,.16)"
      },
      "image": "assets/research_270102_18.jpg",
      "css": ".sonic-bg{background:#EAF4FB}.sonic-moire{background:repeating-radial-gradient(circle,rgba(10,94,176,.45) 0 1.5px,transparent 1.5px 7px)}.sonic-cta{background:#FF7F50;color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-vestaboard-flap",
      "name": "机械翻牌板 · 彩块计数墙",
      "en": "Mechanical Split-Flap Board",
      "category": "暗场科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 19,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#18181B",
          "role": "哑光炭黑底板"
        },
        {
          "hex": "#27272A",
          "role": "翻牌凹槽深灰"
        },
        {
          "hex": "#F8FAFC",
          "role": "奶白高对比字符"
        },
        {
          "hex": "#EF4444",
          "role": "信号红彩片"
        },
        {
          "hex": "#FACC15",
          "role": "柠檬黄强调与按钮"
        },
        {
          "hex": "#2563EB",
          "role": "钴蓝彩片"
        }
      ],
      "fonts": "等宽工业无衬线 JetBrains Mono / Roboto Mono（字符与计数，tabular-nums）+ 粗体无衬线 Inter Bold（功能标签）",
      "fontsEn": "bold monospace split-flap display letters, clean geometric sans-serif UI labels",
      "texture": "每格中间带 2px 物理分割阴影线与微弱塑料哑光颗粒，侧边带金属转轴高光，红黄蓝纯色翻片组成顶部节奏色带",
      "phone": "哑光黑直屏居中挖孔 Android 手机（或按投放系统严格对应），无大倾角，屏内显示极简暗底 01/02/03 圆形点击点位与柠檬黄 START 胶囊按钮",
      "layout": {
        "v": "9:16 视觉风格参考构图（点击器实际投放仅做 16:9 横版）：上 30% 红黄蓝翻片彩带 + TAP × 24 翻牌字符，下 70% 居中直屏演示",
        "h": "16:9 点击器主力投放构图：左 52% 全屏拟物翻牌计数字幕墙（实时翻牌跳数与红黄蓝节拍色块），右 48% 直屏点击演示 + 黄胶囊 CTA",
        "s": "1:1 构图：顶部一行红黄蓝彩块与翻牌读数，下方居中紧凑手机样机展示三点循环流程"
      },
      "timeline": [
        [
          "0–2s",
          "黑底翻牌槽快速咔哒级联翻出痛点数字与红黄蓝彩带（mo-split-flap），建立物理机械节奏钩子"
        ],
        [
          "2–5s",
          "哑光直屏手机居中滑入，屏内 01/02/03 点击目标环逐个点亮并触发涟漪（mo-tap-ripple）"
        ],
        [
          "5–10s",
          "顶部翻牌实时随每次点击递增计数（00→24），切换间隔毫秒值，突出定时重复操作效率"
        ],
        [
          "10–14s",
          "切换至多点循环与停止条件界面，手机微幅推镜保持正面清晰可读"
        ],
        [
          "14–16s",
          "柠檬黄 START 胶囊按钮扫过流光并定格 2 秒，收束核心功能名称与下载引导（无违规承诺）"
        ]
      ],
      "motions": [
        "mo-split-flap",
        "mo-tap-ripple",
        "mo-number-roll",
        "mo-shimmer-cta"
      ],
      "terms": [
        "cam-static-lock",
        "lt-rim",
        "rh-beat-sync",
        "rh-hold"
      ],
      "avoid": "点击器严禁任何游戏挂机/社媒刷赞/抢票/领金币等暗示；实际投放严格仅做 16:9 横版（9:16 样图仅供视觉风格参考）；严禁在暗底上滥用霓虹发光破坏哑光硬件质感。",
      "summary": "哑光炭黑机械翻牌墙 + 红黄蓝三色彩片色带 + 柠檬黄启动键，把点击器的稳定节拍做成让人上瘾的物理机械律动（本期唯一暗色方向）。",
      "scenes": "点击器 16:9 节奏计数演示、效率工具定时任务、提词器演播室倒计时",
      "imgDesc": "Matte charcoal-black Vestaboard mechanical split-flap tile wall with horizontal center split lines, a playful primary-color stripe of red, yellow, and blue tiles above crisp white monospace 'TAP × 24' tiles, framing a sleek matte-black flat-screen Android punch-hole phone displaying circular 01/02/03 tap target rings and a bold yellow START pill button.",
      "source": {
        "name": "Vestaboard",
        "url": "https://www.vestaboard.com/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#18181B,#0F0F12)",
        "ink": "#F8FAFC",
        "label": "SPLIT-FLAP",
        "title": "TAP × 24",
        "sub": "机械翻牌节奏",
        "ctaText": "START",
        "cta": "background:#FACC15;color:#18181B;border-radius:999px;font-weight:800",
        "phone": "background:#18181B;border:2px solid #3F3F46;border-radius:16px;color:#F8FAFC;box-shadow:0 16px 36px rgba(0,0,0,.55)",
        "font": "mono",
        "deco": "grid",
        "dc": "rgba(255,255,255,.08)"
      },
      "image": "assets/research_270102_19.jpg",
      "css": ".vb-wall{background:#18181B;background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:28px 36px}.vb-tile{background:#27272A;border-radius:4px;position:relative;color:#F8FAFC;font-family:'JetBrains Mono',monospace;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 2px 6px rgba(0,0,0,.5)}.vb-tile::after{content:'';position:absolute;left:0;right:0;top:50%;height:2px;background:#09090B}"
    },
    {
      "id": "sty-pantone-swatch",
      "name": "潘通色卡扇 · 恋爱色号纪念卡",
      "en": "Pantone Swatch Deck",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 19,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FAF9F5",
          "role": "棉白卡纸底"
        },
        {
          "hex": "#FF6F61",
          "role": "活珊瑚主纪念色"
        },
        {
          "hex": "#FFD166",
          "role": "日光柠檬色卡"
        },
        {
          "hex": "#5AC2C9",
          "role": "Pantone 2027 水青色卡"
        },
        {
          "hex": "#F9B4C2",
          "role": "柔和樱花粉色卡"
        },
        {
          "hex": "#1B1B1B",
          "role": "瑞士黑无衬线文字"
        }
      ],
      "fonts": "Helvetica Neue / Inter Bold（色号代码与纪念天数）+ Noto Sans SC Medium（本地化中文标签）",
      "fontsEn": "clean Swiss sans-serif swatch codes, crisp geometric bold numerals",
      "texture": "300g 棉质卡纸微颗粒，每枚色卡底部保留标志性纯白信息栏与清晰柔和的纸层叠落投影，底部金属铆钉锚点",
      "phone": "银白直屏居中挖孔 Android 手机（或按系统严格对应），平铺居中叠压于展开的色卡扇上方，屏内展示活珊瑚×奶油双拼 365 DAYS 纪念卡",
      "layout": {
        "v": "9:16 竖版：4 枚色卡自底部金属铆钉扇形展开，中心叠压直屏手机展示倒数日天数与进度条",
        "h": "16:9 横版：左 55% 横向错落扇开 4 张恋爱色号卡并逐张切换主题，右 45% 居中直屏手机 + 简洁卖点标题与 CTA",
        "s": "1:1 方版：色卡扇对称铺开作为饱满背景框，中心直屏突出核心天数与双人里程碑"
      },
      "timeline": [
        [
          "0–2.2s",
          "4 张叠合的色卡自底部铆钉清脆弹性展开成扇形（mo-swatch-fan），逐张显露色号 DAY 365 / LOVE 01"
        ],
        [
          "2.2–5s",
          "银白直屏稳稳落位在色卡扇中央，屏内 365 DAYS 数字滚至目标天数并弹出小心形"
        ],
        [
          "5–9s",
          "点按切换色卡主题（珊瑚→柠檬→水青），手机界面同步换肤，直观演示个性化纪念日小组件"
        ],
        [
          "9–13s",
          "展开双人里程碑时间轴（初遇/旅行/周年），使用柔和桌面微倾俯滑运镜（cam-desk-slide）"
        ],
        [
          "13–16s",
          "画面收束为活珊瑚色卡主卡与简洁 CTA，定格 2 秒"
        ]
      ],
      "motions": [
        "mo-swatch-fan",
        "mo-number-roll",
        "mo-spring-pop",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-desk-slide",
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "避免把色卡做成暗沉荧光霓虹；色号白边栏文字须保持高对比深黑清晰可读；严禁使用“永久免费/100%不丢失”等绝对化表述。",
      "summary": "棉白画布上自铆钉扇形展开的珊瑚/柠檬/水青/淡粉潘通色卡，把情侣倒数日做成美术馆文创店般鲜明亮眼的色彩收藏册。",
      "scenes": "情侣倒数日主题换肤、纪念日桌面小组件、水印相机色彩滤镜合集",
      "imgDesc": "Bright sunlit studio flatlay on warm cotton-white paper featuring four tactile Pantone-style rectangular color swatch cards (coral red, lemon yellow, aqua teal, blush pink) fanned out from a metallic bottom rivet with crisp white bottom label bands reading DAY 365, LOVE 01, PURE 02, WARM 03, beneath a sleek silver flat-screen Android punch-hole phone displaying a clean 365 DAYS couple anniversary card.",
      "source": {
        "name": "Pantone Graphics",
        "url": "https://www.pantone.com/products/graphics"
      },
      "preview": {
        "bg": "linear-gradient(135deg,#FAF9F5 0%,#FFF1EE 50%,#E8F8F9 100%)",
        "ink": "#1B1B1B",
        "label": "SWATCH · 365",
        "title": "365 DAYS",
        "sub": "色卡扇纪念册",
        "ctaText": "Pick Color",
        "cta": "background:#FF6F61;color:#FFFFFF;border-radius:10px",
        "phone": "background:#FFFFFF;border:2px solid #D6D3D1;border-radius:18px;color:#1B1B1B;box-shadow:0 18px 34px rgba(27,27,27,.12)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(255,111,97,.16)"
      },
      "image": "assets/research_270102_21.jpg",
      "css": ".ps-bg{background:#FAF9F5}.ps-card{background:#FFFFFF;border-radius:6px;padding:6px 6px 26px;box-shadow:0 14px 28px rgba(27,27,27,.12);transform-origin:bottom center}.ps-chip{height:100%;border-radius:4px}.ps-code{font-family:Inter,sans-serif;font-size:11px;font-weight:700;letter-spacing:.04em;color:#1B1B1B}"
    },
    {
      "id": "sty-monocle-brief",
      "name": "全球周刊 · 权威社论提词卡",
      "en": "Global Editorial Brief",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 19,
      "products": [
        "prompter",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#F7F6F2",
          "role": "报刊米白纸底"
        },
        {
          "hex": "#F5C400",
          "role": "经典刊物芥末黄条带"
        },
        {
          "hex": "#1A1A1A",
          "role": "铅印墨黑主字"
        },
        {
          "hex": "#B91C1C",
          "role": "专栏朱红 LIVE 圆点"
        },
        {
          "hex": "#D8D4C8",
          "role": "1px 精密栏线网格"
        }
      ],
      "fonts": "权威过渡衬线 Georgia / Plantin / 思源宋体（主标题与提词正文）+ Helvetica Neue 大写微字（栏目标签）",
      "fontsEn": "authoritative transitional serif headlines, clean uppercase grotesque micro labels",
      "texture": "0px 锐利直角报纸模块 + 1px 纵横铅印细栏线分割 + 哑光新闻纸微纤维质感，绝无圆角泡泡与廉价阴影",
      "phone": "哑光黑直屏居中挖孔 Android 手机（或按系统严格对应），平放在米白报刊格栅中央，屏内显示奶油底大号衬线口播稿并配柔和明黄逐词高亮",
      "layout": {
        "v": "9:16 竖版：顶部芥末黄通栏刊头条 + 左衬线大标题/右 LIVE 朱红徽标与栏目索引，下方居中直屏展示提词正文",
        "h": "16:9 横版：左 50% 严格两栏社论标题与匀速语速读数卡，右 50% 直屏提词滚动预览，中间 1px 垂直细线分隔",
        "s": "1:1 方版：顶部黄条刊头 + 左侧简洁标题 + 右下直屏口播稿高亮预览"
      },
      "timeline": [
        [
          "0–2s",
          "顶部芥末黄刊头条带快速遮罩擦入（mo-mask-wipe），1px 网格线依次画出，朱红 LIVE 圆点微闪"
        ],
        [
          "2–5s",
          "衬线主标题 Speak Clear. 稳重上浮入场，哑光黑直屏手机落位格栅中央"
        ],
        [
          "5–11s",
          "屏内大号衬线文案平稳滚动，芥末黄柔和荧光条随口播节奏逐词扫过当前句（mo-marker-highlight）"
        ],
        [
          "11–14s",
          "切换语速与字体大小调节微图标，对比清晰易读的眼动追踪视线路径"
        ],
        [
          "14–16s",
          "底栏以杂志期刊收尾条框定格 CTA，停留 2 秒"
        ]
      ],
      "motions": [
        "mo-mask-wipe",
        "mo-marker-highlight",
        "mo-lower-third",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-static-lock",
        "lt-soft-shadow",
        "rh-hold",
        "rh-hook-3s"
      ],
      "avoid": "严格坚持 0px 直角刊物模块（手机本身圆角除外），不要混入糖果渐变或波浪贴纸；衬线正文行距保持 1.45 以上确保口播清晰。",
      "summary": "报刊米白 + 1px 铅印细格 + 经典芥末黄通栏条带与衬线口播稿，把提词器拍出全球高端商业周刊的知性权威感。",
      "scenes": "提词器知识口播/商业演讲/新闻播报、水印相机纪实专题封面",
      "imgDesc": "Crisp Monocle-inspired editorial magazine print grid poster on warm newsprint off-white paper (#F7F6F2) with sharp 1px hairline grid dividers (#D8D4C8), zero-radius corners, a signature mustard-yellow top banner (#F5C400) reading 'ISSUE 19 · BRIEFING', serif headline 'Speak Clear.', tiny crimson dot 'LIVE', and a centered matte-black flat-screen Android punch-hole phone displaying a cream teleprompter script with soft mustard-yellow highlighted words.",
      "source": {
        "name": "Monocle",
        "url": "https://monocle.com/"
      },
      "preview": {
        "bg": "#F7F6F2",
        "ink": "#1A1A1A",
        "label": "ISSUE 19 · BRIEF",
        "title": "Speak Clear.",
        "sub": "社论提词刊物",
        "ctaText": "Read Script",
        "cta": "background:#F5C400;color:#1A1A1A;border-radius:0px;font-weight:700",
        "phone": "background:#FAF8F3;border:2px solid #1A1A1A;border-radius:14px;color:#1A1A1A;box-shadow:0 14px 28px rgba(26,26,26,.14)",
        "font": "serif",
        "deco": "grid",
        "dc": "rgba(26,26,26,.10)"
      },
      "image": "assets/research_270102_23.jpg",
      "css": ".mb-page{background:#F7F6F2;border:1px solid #D8D4C8}.mb-bar{background:#F5C400;color:#1A1A1A;font-family:'Helvetica Neue',sans-serif;font-weight:700;letter-spacing:.12em}.mb-head{font-family:Georgia,serif;color:#1A1A1A;line-height:1.05}.mb-hl{background:linear-gradient(transparent 14%,#FBE274 14%,#FBE274 88%,transparent 88%)}"
    },
    {
      "id": "sty-bo-acoustic",
      "name": "北欧声学雕塑 · 银铝橡木涟漪",
      "en": "Scandinavian Acoustic Sculpture",
      "category": "高端发布",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 19,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#F3F0EA",
          "role": "晨光亚麻美术馆墙面"
        },
        {
          "hex": "#D4D8DD",
          "role": "拉丝阳极氧化银铝盘"
        },
        {
          "hex": "#C29B6B",
          "role": "丹麦温润竖纹橡木底座"
        },
        {
          "hex": "#3B9BB8",
          "role": "清澈声波水蓝"
        },
        {
          "hex": "#262A30",
          "role": "克制石墨灰标题"
        }
      ],
      "fonts": "几何人文无衬线 Inter Light / Regular（大字宽距标题 CLEAR SOUND）+ tabular 等宽数字（165 Hz 读数）",
      "fontsEn": "refined airy light geometric sans-serif headline, wide letter-spacing, crisp minimal tabular numerals",
      "texture": "真实晨光漫射墙面斜影 + 同心圆拉丝银铝金属反光高光（lt-brushed-metal）+ 竖纹实木橡木基座 + 底部微距透明水珠",
      "phone": "银色直屏居中挖孔 Android 手机（或按系统严格对应），直立微倚于橡木底座，屏内显示米白底极简 165 Hz 蓝色同心波纹环与简洁播放控件",
      "layout": {
        "v": "9:16 竖版：顶部克制宽距标题，中部大型拉丝银铝声学圆盘与水蓝涟漪，银白手机立于橡木圆台，底部点缀细微水滴",
        "h": "16:9 横版：左 46% 银铝声学盘与手机立台构成美术馆静物主体，右 54% 大面积暖亚麻留白排版频率说明与播放 CTA",
        "s": "1:1 方版：以银铝圆盘为视觉圆心居中构图，标题置于顶沿留白，水滴与底座压住底沿"
      },
      "timeline": [
        [
          "0–2.4s",
          "微距特写手机底部细小水珠与柔和晨光斜影（cam-macro-to-wide），隐喻进水闷音痛点"
        ],
        [
          "2.4–5.6s",
          "镜头优雅拉远揭示完整银铝声学盘与竖纹橡木底座，金属高光随光线轻扫（lt-brushed-metal）"
        ],
        [
          "5.6–11s",
          "屏内 165 Hz 声波键启动，清澈水蓝同心声环向银铝圆盘外围平缓扩散，水珠轻颤滑离"
        ],
        [
          "11–14s",
          "频率曲线切换至清亮音质测试段，画面通透安静无刺眼频闪"
        ],
        [
          "14–16s",
          "收束于暖亚麻画布极简标题与温和 CTA，定格 2 秒"
        ]
      ],
      "motions": [
        "mo-breathe-ring",
        "mo-progress-fill",
        "mo-blur-in",
        "mo-tap-ripple"
      ],
      "terms": [
        "lt-brushed-metal",
        "cam-macro-to-wide",
        "lt-architectural-shadow",
        "rh-hold"
      ],
      "avoid": "严禁做出“100%排水/瞬间修好硬件”等绝对承诺，仅可视化低频声波辅助振动概念；避免廉价蓝紫赛博光效破坏北欧实木与银铝的奢华静谧感。",
      "summary": "晨光亚麻墙 + 拉丝同心圆银铝声学盘 + 丹麦竖纹橡木底座与水蓝涟漪，把扬声器声波排水拍出 Bang & Olufsen 级美术馆奢华感。",
      "scenes": "扬声器清洁高端声学大片、屏幕控制静心声景、高单价订阅品牌形象片",
      "imgDesc": "Bright Scandinavian luxury industrial design studio photograph inspired by Bang & Olufsen acoustics: warm sunlit linen wall (#F3F0EA) with soft window shadows, a large circular brushed anodized silver aluminum disc with concentric acoustic grooves and translucent aqua-blue wave rings (#3B9BB8), a slatted Danish oak pedestal (#C29B6B) holding a sleek silver flat-screen Android punch-hole phone displaying a clean '165 Hz' aqua pulse ring UI, tiny glistening water droplets near the bottom bezel, minimal graphite sans-serif headline 'CLEAR SOUND'.",
      "source": {
        "name": "Bang & Olufsen",
        "url": "https://www.bang-olufsen.com/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#F3F0EA,#E5E0D6)",
        "ink": "#262A30",
        "label": "ACOUSTIC · 165Hz",
        "title": "CLEAR SOUND",
        "sub": "北欧银铝橡木",
        "ctaText": "Play Tone",
        "cta": "background:#3B9BB8;color:#FFFFFF;border-radius:999px",
        "phone": "background:#F7F5F0;border:2px solid #CBD5E1;border-radius:18px;color:#3B9BB8;box-shadow:0 18px 40px rgba(38,42,48,.16)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(59,155,184,.16)"
      },
      "image": "assets/research_270102_24.jpg",
      "css": ".bo-wall{background:#F3F0EA}.bo-disc{border-radius:50%;background:repeating-radial-gradient(circle,#D4D8DD 0 2px,#C6CBD2 2px 4px);box-shadow:0 20px 50px rgba(38,42,48,.15)}.bo-oak{background:repeating-linear-gradient(90deg,#C29B6B 0 6px,#AE8759 6px 8px)}"
    },
    {
      "id": "sty-worklouder-pad",
      "name": "模块化彩块 · 创作者按键台",
      "en": "Modular Creator Pad",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 20,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#F6F7F9",
          "role": "瓷白底"
        },
        {
          "hex": "#FFFFFF",
          "role": "纯白机身"
        },
        {
          "hex": "#FF6B2C",
          "role": "电光橙强调"
        },
        {
          "hex": "#FFD43B",
          "role": "阳光黄键帽"
        },
        {
          "hex": "#3B82F6",
          "role": "钴蓝键帽"
        },
        {
          "hex": "#16181D",
          "role": "炭黑墨字"
        }
      ],
      "fonts": "几何无衬线粗体 Inter Bold 72–96px（紧凑字距 -0.02em），键帽参数与毫秒读数统一使用 JetBrains Mono 等宽 tabular-nums",
      "texture": "亮白瓷感桌面 + 日光柔和斜影；低矮方正机械键帽（纯色哑光注塑、微圆角与底部薄投影）配半透明白框旋钮模块；UI 卡片极简细灰边，告别暗黑电竞风",
      "phone": "Android 居中挖孔直屏纯白银框手机，正面清晰展示点位圆标 1/2/3、Interval: 100 ms、Repeat: 12 与电光橙 START 圆角键；下方与侧边散落蓝/黄/橙/白模块键帽",
      "layout": {
        "v": "（点击器概念样图为 9:16 参考，实投仅用 16:9）上眉标与巨字，中直屏手机，左下角透光小键盘与彩块键帽呼应",
        "h": "左 46% 大标题 + 三枚联动彩色参数键帽（间隔/次数/开始），右 54% 手机正面清晰演示 1-2-3 顺序点位与执行态",
        "s": "居中直屏手机，左黄蓝键帽与右橙色旋钮呈对角平衡"
      },
      "timeline": [
        [
          "0–2s",
          "白瓷桌面日光斜影展开，蓝/黄/橙三枚键帽按节拍弹性落位（mo-spring-pop）"
        ],
        [
          "2–5s",
          "直屏手机滑入，按压蓝/黄/橙实体键帽依次同步点亮屏内 1/2/3 触控点位"
        ],
        [
          "5–12s",
          "旋钮微转联动调整 Interval 100 ms 与 Repeat 12 参数，真实演示开始运行"
        ],
        [
          "12–16s",
          "高亮呈现核心卖点胶囊标签（多点序列 / 自由间隔 / 一键启停）"
        ],
        [
          "16–18s",
          "电光橙 START 按键轻压回弹收束 + 图标与产品名，停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-spring-pop",
        "mo-tap-ripple",
        "mo-stagger-up",
        "mo-number-roll"
      ],
      "terms": [
        "cam-desk-slide",
        "lt-architectural-shadow",
        "lt-soft-shadow",
        "rh-beat-sync"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版；严禁任何游戏、点赞、刷量、领金币等暗示；只演示真实自动化参数配置；不要做成暗黑 RGB 键盘。",
      "summary": "借鉴 Work Louder 模块化彩块创作者键盘：亮白瓷底 + 蓝黄橙哑光键帽 + 半透旋钮机身，把自动化点击器做出精致桌面潮玩生产力质感。",
      "scenes": "点击器 16:9 横版功能演示、提词器快捷键遥控、年轻效率工具投放",
      "imgDesc": "Bright crisp studio desk flat-lay poster inspired by Work Louder x Figma modular creator keypads on light ceramic off-white (#F6F7F9) with soft daylight shadows. Chunky matte cobalt blue (#3B82F6), sunny yellow (#FFD43B), electric orange (#FF6B2C), and white low-profile keycaps with a mini translucent rotary-dial keypad frame. Centered matte white-silver flat punch-hole Android smartphone displaying an Auto Clicker utility UI with numbered dots 1-2-3, 'Interval: 100 ms', 'Repeat: 12', and orange 'START' button. Bold charcoal headline 'TAP. BUILD.' with orange eyebrow pill 'MODULAR AUTO'.",
      "source": {
        "name": "Work Louder",
        "url": "https://worklouder.cc/"
      },
      "preview": {
        "bg": "linear-gradient(160deg,#FFFFFF 0%,#F0F2F5 100%)",
        "ink": "#16181D",
        "label": "MODULAR · PAD",
        "title": "TAP. BUILD.",
        "sub": "蓝黄橙键帽 + 半透旋钮台",
        "ctaText": "START",
        "cta": "background:#FF6B2C;color:#FFFFFF;border-radius:10px",
        "phone": "background:#FFFFFF;border:2px solid #D1D5DB;border-radius:16px;color:#3B82F6;box-shadow:0 16px 34px rgba(22,24,29,.12)",
        "font": "display",
        "deco": "grid",
        "dc": "rgba(22,24,29,.04)"
      },
      "image": "assets/research_270102_25.jpg",
      "css": ".wl-board{background:#F6F7F9}.wl-key{border-radius:10px;box-shadow:0 5px 0 rgba(22,24,29,.14),0 12px 20px rgba(22,24,29,.08)}.wl-orange{background:#FF6B2C}.wl-yellow{background:#FFD43B}.wl-blue{background:#3B82F6}"
    },
    {
      "id": "sty-polaroid-spectrum",
      "name": "宝丽来虹带 · 即时显影纪念相纸",
      "en": "Polaroid Spectrum Frame",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 20,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FAF7F2",
          "role": "暖奶白亚麻底"
        },
        {
          "hex": "#E4002B",
          "role": "宝丽来红"
        },
        {
          "hex": "#FF6900",
          "role": "落日橙"
        },
        {
          "hex": "#FFD100",
          "role": "暖阳黄"
        },
        {
          "hex": "#00A651",
          "role": "青翠绿"
        },
        {
          "hex": "#0071BC",
          "role": "晴空蓝"
        },
        {
          "hex": "#141414",
          "role": "碳黑瑞士字"
        }
      ],
      "fonts": "瑞士现代无衬线粗体（FF Real / Inter Bold，字距 -0.02em），标题黑字高对比干净利落；天数读数粗体居中，日期印用细体大写",
      "texture": "细腻暖白亚麻棉纸纹理 + 贯穿画面的经典 70 年代五色彩虹竖带 + 柔焦自然窗影；右下斜放一张带厚白边的海边情侣牵手拍立得相纸",
      "phone": "奶白磨砂 Android 居中挖孔直屏手机压在五色虹带中央，屏内显示拍立得画框卡片「365 DAYS / TOGETHER / JAN 02」与 Day 1→Day 365 暖光进度轴",
      "layout": {
        "v": "五色虹带纵贯全屏，上方碳黑大字标题，中部直屏手机，右下斜叠实体显影相片",
        "h": "左五色虹带横穿 + 大字倒数日与 2 张显影拍立得，右直屏手机居中清晰展示组件",
        "s": "居中虹带 + 手机与相片卡微错位叠放"
      },
      "timeline": [
        [
          "0–2s",
          "五色虹带由上至下顺滑刷出，窗影柔和显现，标题「365 Days.」清晰落位"
        ],
        [
          "2–5s",
          "直屏手机浮现，相片卡自屏幕槽口轻吐显影（mo-polaroid-eject + lt-instant-develop）"
        ],
        [
          "5–12s",
          "底部时间轴从 Day 1 滑动至 Day 365，关键纪念日照片同步切换显影"
        ],
        [
          "12–16s",
          "右下海边拍立得微旋展开，展示桌面小组件与纪念日提醒卖点"
        ],
        [
          "16–18s",
          "品牌图标与温暖红色/碳黑 CTA 停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-polaroid-eject",
        "mo-number-roll",
        "mo-blur-in",
        "mo-stagger-up"
      ],
      "terms": [
        "lt-instant-develop",
        "lt-architectural-shadow",
        "cam-desk-slide",
        "rh-hold"
      ],
      "avoid": "五色虹带保持纯净饱和与均等比例，不要混杂渐变污浊底色；文字只用碳黑保证可读性；情侣合照保持自然阳光剪影，避免过度甜腻贴纸堆砌。",
      "summary": "致敬 Polaroid 经典五色虹带与即时显影白边相纸，把情侣倒数日的每一天拍成值得装框珍藏的复古日光纪念册。",
      "scenes": "情侣倒数日周年庆投放、小组件桌面展示、水印相机复古旅行相册",
      "imgDesc": "Bright joyful retro-modern editorial poster inspired by Polaroid Now+ rainbow stripe campaigns on warm cream linen paper (#FAF7F2) with a vertical 5-color spectrum ribbon (#E4002B, #FF6900, #FFD100, #00A651, #0071BC) and sunlit window shadows. Centered matte cream-white flat punch-hole Android smartphone showing Couple Countdown UI '365 DAYS / TOGETHER / JAN 02', with a slightly tilted white-bordered instant seaside couple Polaroid card beside the bottom right. Bold Swiss black headline '365 Days.' and eyebrow 'MEMORY COUNTDOWN'.",
      "source": {
        "name": "Polaroid",
        "url": "https://www.polaroid.com/"
      },
      "preview": {
        "bg": "linear-gradient(90deg,#FAF7F2 0 38%,#E4002B 38% 42.8%,#FF6900 42.8% 47.6%,#FFD100 47.6% 52.4%,#00A651 52.4% 57.2%,#0071BC 57.2% 62%,#FAF7F2 62%)",
        "ink": "#141414",
        "label": "MEMORY · 365",
        "title": "365 Days.",
        "sub": "五色虹带 + 即时显影相纸",
        "ctaText": "Save Day",
        "cta": "background:#141414;color:#FFFFFF;border-radius:6px",
        "phone": "background:#FAF7F2;border:2px solid #D6D3CD;border-radius:14px;color:#E4002B;box-shadow:0 18px 36px rgba(20,20,20,.16)",
        "font": "display",
        "deco": "noise",
        "dc": "rgba(20,20,20,.03)"
      },
      "image": "assets/research_270102_27.jpg",
      "css": ".pol-stripe{background:linear-gradient(90deg,#E4002B 0 20%,#FF6900 20% 40%,#FFD100 40% 60%,#00A651 60% 80%,#0071BC 80%)}.pol-frame{background:#FFFFFF;padding:12px 12px 44px;box-shadow:0 14px 32px rgba(20,20,20,.14)}"
    },
    {
      "id": "sty-craft-editorial",
      "name": "Craft 文档卡片 · 杂志级口播手卡",
      "en": "Craft Editorial Cards",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 20,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FBFBF9",
          "role": "暖纸白画布"
        },
        {
          "hex": "#FFFFFF",
          "role": "卡片纯白"
        },
        {
          "hex": "#E7E5E0",
          "role": "海盐细灰边"
        },
        {
          "hex": "#1A1A18",
          "role": "墨石墨主字"
        },
        {
          "hex": "#5B5FEF",
          "role": "靛紫页眉签"
        },
        {
          "hex": "#0EA5A4",
          "role": "晨露青高亮"
        }
      ],
      "fonts": "主标题用优雅人文衬线（Georgia / Playfair / 思源宋体 Medium，58–76px），眉标与提词正文用高易读无衬线（Inter Regular/Medium，120 WPM 标识等宽）",
      "texture": "出版级纸感微边框卡片错层堆叠（1px solid #E7E5E0 + 柔雾底影），用克制的靛紫书签块与淡晨露青当前行高亮条指引视线，极度克制耐看",
      "phone": "拉丝银框 Android 居中挖孔直屏手机正面居中，屏内显示极简清爽提词手卡（红点录音标 / 120 WPM / 晨露青当前朗读行高亮）",
      "layout": {
        "v": "上衬线大标题与靛紫眉标，中直屏手机压在 4 张错落文稿卡片之上",
        "h": "左 46% 衬线标题与 3 张分章节口播卡片错峰滑入，右 54% 手机实时滚动高亮台词",
        "s": "卡片呈扇形衬底，直屏手机居中聚焦当前朗读句"
      },
      "timeline": [
        [
          "0–2s",
          "白纸画布上三张手稿卡片错峰扇开（mo-stagger-up），衬线标题轻盈淡入"
        ],
        [
          "2–5s",
          "直屏手机入场，顶部红点与「120 WPM」微闪提示准备就绪"
        ],
        [
          "5–12s",
          "提词正文匀速滚动，当前行随节奏切换晨露青软高亮条（mo-marker-highlight）"
        ],
        [
          "12–16s",
          "卡片切出「多语脚本 / 语速微调 / 悬浮窗提词」三枚精致图标条"
        ],
        [
          "16–18s",
          "靛紫/墨石墨简洁 CTA 按钮定格 ≥2s"
        ]
      ],
      "motions": [
        "mo-stagger-up",
        "mo-marker-highlight",
        "mo-blur-in",
        "mo-card-stack"
      ],
      "terms": [
        "cam-desk-slide",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "避免高对比深黑演播室压迫感，不要在背景卡片堆满真实可读杂乱长文（用抽象占位横线）；高亮色块饱和度保持清淡通透，保证字色超高对比。",
      "summary": "汲取 Craft.do 杂志级文档卡片美学：暖纸白留白、细灰边框卡片叠层与晨露青读行高亮，把提词器拍出知识创作者的高级出版感。",
      "scenes": "提词器知识口播/教程创作者投放、阅读类与专注文档工具形象片",
      "imgDesc": "Bright refined editorial studio poster inspired by Craft.do document card aesthetics on warm alabaster paper (#FBFBF9). Layered soft rounded white paper cards with hairline stone-grey borders (#E7E5E0), subtle indigo-purple tab (#5B5FEF) and calm teal bar (#0EA5A4). Centered brushed silver flat punch-hole Android smartphone displaying a clean Teleprompter script UI with '120 WPM', red rec dot, and 'Welcome back today' softly highlighted in pale teal. Elegant serif ink-charcoal headline 'Speak Clearly.' and eyebrow 'SCRIPT CARDS'.",
      "source": {
        "name": "Craft.do",
        "url": "https://www.craft.do/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#FBFBF9,#F2F1EC)",
        "ink": "#1A1A18",
        "label": "SCRIPT · CARDS",
        "title": "Speak Clearly.",
        "sub": "杂志白卡 + 晨露青读行高亮",
        "ctaText": "Read Script",
        "cta": "background:#5B5FEF;color:#FFFFFF;border-radius:8px",
        "phone": "background:#FFFFFF;border:1.5px solid #D6D3CD;border-radius:16px;color:#0EA5A4;box-shadow:0 18px 36px rgba(26,26,24,.10)",
        "font": "serif",
        "deco": "dots",
        "dc": "rgba(91,95,239,.12)"
      },
      "image": "assets/research_270102_29.jpg",
      "css": ".cr-card{background:#FFFFFF;border:1px solid #E7E5E0;border-radius:16px;box-shadow:0 14px 30px -10px rgba(26,26,24,.08)}.cr-active-line{background:rgba(14,165,164,.14);border-radius:8px;padding:4px 10px}"
    },
    {
      "id": "sty-endel-resonant",
      "name": "生成式声景 · 极简几何波环",
      "en": "Endel Generative Wave",
      "category": "暗场科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 20,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#0B0D14",
          "role": "深曜靛黑底"
        },
        {
          "hex": "#F1F5F9",
          "role": "冰白细线字"
        },
        {
          "hex": "#38BDF8",
          "role": "脉冲青波环"
        },
        {
          "hex": "#818CF8",
          "role": "极光紫雾"
        },
        {
          "hex": "#94A3B8",
          "role": "冷雾灰辅字"
        }
      ],
      "fonts": "超洁净现代无衬线 Inter Light/Medium 68–88px（大留白呼吸排版），频率读数 165 Hz 使用等宽 tabular-nums",
      "texture": "深邃午夜靛黑画布上悬浮极细 SVG 椭圆共振线组与轨道微粒，以冰青→极光紫柔和渐变描边；边缘散落几颗微距晶莹水珠暗示声波排水物理情境（本期唯一暗色）",
      "phone": "钛黑哑光 Android 居中挖孔直屏手机融入声波中心，屏内与屏外同心圆环无缝共振，简洁展示「165 Hz / SOUND WAVE / PLAY」",
      "layout": {
        "v": "上极简冰白大字，中直屏手机居中嵌于左右展开的几何椭圆声波场",
        "h": "全宽生成式声波星环铺底，左频率标题与排水步骤，右居中直屏实时脉冲",
        "s": "同心椭圆光环向四角扩散，手机居中锚定"
      },
      "timeline": [
        [
          "0–2s",
          "深曜靛黑画布上单道细线椭圆轻缓苏醒，标题「Sound Out.」模糊渐显（mo-blur-in）"
        ],
        [
          "2–5s",
          "直屏手机浮现，屏内「165 Hz」圆环与屏外生成式声波无缝连通（mo-generative-orbit）"
        ],
        [
          "5–12s",
          "按 4-4-6 呼吸节律（rh-breath-cadence）切换频率波形，微水珠轻柔向两侧脱离"
        ],
        [
          "12–16s",
          "演示清洁模式与音频检测双卡片，克制不浮夸"
        ],
        [
          "16–18s",
          "冰青细描边 PLAY / 立即体验胶囊按钮稳稳停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-generative-orbit",
        "mo-blur-in",
        "mo-number-roll",
        "mo-shimmer-cta"
      ],
      "terms": [
        "rh-breath-cadence",
        "lt-glow",
        "cam-push-in",
        "rh-hold"
      ],
      "avoid": "严禁做出“100%瞬间修好扬声器/绝对排水”等夸大承诺，仅可视化低频声波辅助原理；保持极细 1px 优雅线条，切忌霓虹灯污染和刺眼频闪。",
      "summary": "本期唯一暗色：灵感源自 Endel 生成式声景艺术，以深曜靛黑 + 冰青紫极细几何椭圆波环与微水珠，把扬声器清洁做成美术馆级声音装置。",
      "scenes": "扬声器清洁高端科技形象片、助眠专注声景展示、音频工具差异化投放",
      "imgDesc": "Calm luxury dark ambient poster inspired by Endel generative audio visualizers (Protey Temen) on deep midnight indigo-black (#0B0D14). Ultra-fine concentric elliptical cyan (#38BDF8) to aurora violet (#818CF8) geometric wave lines with tiny glistening micro water droplets. Centered matte titanium-black flat punch-hole Android smartphone showing a minimalist Speaker Cleaner UI with concentric rings, '165 Hz', 'SOUND WAVE', and 'PLAY'. Serene off-white headline 'Sound Out.' and cyan eyebrow 'ACOUSTIC PULSE'.",
      "source": {
        "name": "Endel",
        "url": "https://endel.io/"
      },
      "preview": {
        "bg": "radial-gradient(65% 55% at 50% 58%,rgba(56,189,248,.16),rgba(129,140,248,.08) 45%,transparent 75%),#0B0D14",
        "ink": "#F1F5F9",
        "label": "ACOUSTIC · 165Hz",
        "title": "Sound Out.",
        "sub": "极简生成式几何波环",
        "ctaText": "PLAY",
        "cta": "border:1px solid #38BDF8;background:rgba(56,189,248,.12);color:#F1F5F9;border-radius:999px",
        "phone": "background:#0F121B;border:1.5px solid rgba(241,245,249,.22);border-radius:18px;color:#38BDF8;box-shadow:0 0 36px rgba(56,189,248,.22)",
        "font": "display",
        "deco": "spot",
        "dc": "rgba(129,140,248,.20)"
      },
      "image": "assets/research_270102_30.jpg",
      "css": ".en-stage{background:#0B0D14;color:#F1F5F9}.en-ring{fill:none;stroke:url(#enGrad);stroke-width:1.2;opacity:.75}"
    },
    {
      "id": "sty-swatch-pop",
      "name": "斯沃琪波普 · 亮彩机械表盘",
      "en": "Swatch Pop Clock Dial",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 21,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#FAFAFA",
          "role": "纯白哑光画布"
        },
        {
          "hex": "#1652F0",
          "role": "钴蓝主表圈与启动键"
        },
        {
          "hex": "#FFD21E",
          "role": "明黄刻度弧与高光"
        },
        {
          "hex": "#FF3B30",
          "role": "波普猩红强调点"
        },
        {
          "hex": "#00C2D1",
          "role": "电青半透表圈环"
        },
        {
          "hex": "#111827",
          "role": "表盘粗黑读数"
        }
      ],
      "fonts": "数字与标题 Inter ExtraBold（-0.03em 紧凑字距，tabular-nums 等宽数字）；标签 Inter Bold 全大写宽字距 +0.08em；中文 Noto Sans SC Bold",
      "texture": "哑光纯白摄影棚底面 + 扁平瑞士波普几何色块圆弧 + 边缘半透明亮面彩色塑料圆环折射柔影",
      "phone": "Android 居中挖孔直屏（样图为 9:16 竖版风格概念参考；点击器实际投放严格仅做 16:9 横版，按对应端外观切换）",
      "layout": {
        "v": "9:16 仅作视觉风格参考：纯白几何圆环四周排布，居中直屏展示表盘点击器与 1/2 触点圆标",
        "h": "16:9 实际投放主构图：左 42% 超大波普粗黑卖点标题 + 动效秒针徽章与 START 胶囊，右 58% 清晰横/竖置真机演示多点节拍连击",
        "s": "1:1 居中表盘圆环围合精简卖点与真机（仅用于通用场景）"
      },
      "timeline": [
        [
          "0–2.2s",
          "纯白画布上钴蓝/明黄/猩红圆弧按节拍弹入，标题直击重复手动点击痛点"
        ],
        [
          "2.2–6.0s",
          "表盘秒针按 mo-clock-tick 咔嗒步进，屏内「1」「2」触点圆标随刻度同步触发涟漪"
        ],
        [
          "6.0–10.5s",
          "切换单点/多点/间隔毫秒参数，表盘彩弧分段亮起直观演示节奏精度"
        ],
        [
          "10.5–13.0s",
          "半透明彩塑料圆环缓慢旋转收拢，强化轻快无负担的潮玩工具体感"
        ],
        [
          "13.0–15.0s",
          "钴蓝黄边 START / 立即体验胶囊按钮稳稳停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-clock-tick",
        "mo-tap-ripple",
        "mo-spring-pop",
        "mo-number-roll"
      ],
      "terms": [
        "rh-beat-sync",
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "严禁出现「最快」「100%防封」「永久免费」及任何游戏外挂或社媒刷量暗示；点击器实际 Google 投放仅输出 16:9 横版成片。",
      "summary": "灵感源自 Swatch Pop Art 波普彩表：纯白画布撞钴蓝/明黄/猩红/电青几何表盘与半透塑料彩圈，把重复点击工具做成明快解压的机械节拍器。",
      "scenes": "自动点击器 16:9 横版主力买量、多点定时操作演示、年轻化亮彩效率工具破圈",
      "imgDesc": "Overhead sunlit crisp white matte studio surface (#FAFAFA) decorated with Swiss pop-art geometric circles and bold color-block clock dial segments in cobalt blue (#1652F0), sunshine yellow (#FFD21E), poppy red (#FF3B30), and electric cyan (#00C2D1), with translucent glossy plastic accent rings. Centered modern flat punch-hole Android smartphone displaying a clean clock-dial auto clicker UI with '120', 'AUTO CLICK', 'START', and round tap badges '1' and '2'.",
      "source": {
        "name": "Swatch",
        "url": "https://www.swatch.com/"
      },
      "preview": {
        "bg": "radial-gradient(circle at 12% 18%,#1652F0 0 18%,transparent 19%),radial-gradient(circle at 90% 82%,#FFD21E 0 22%,transparent 23%),radial-gradient(circle at 86% 18%,#FF3B30 0 9%,transparent 10%),#FAFAFA",
        "ink": "#111827",
        "label": "POP DIAL · 120MS",
        "title": "Click On Beat.",
        "sub": "亮彩机械波普表盘",
        "ctaText": "START",
        "cta": "background:#1652F0;color:#FFFFFF;border:3px solid #FFD21E;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #111827;border-radius:18px;color:#1652F0;box-shadow:0 12px 26px rgba(17,24,39,.14)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(0,194,209,.28)"
      },
      "image": "assets/research_270102_31.jpg",
      "css": ".sw-stage{background:#FAFAFA;color:#111827}.sw-ring{border:8px solid #1652F0;border-top-color:#FFD21E;border-right-color:#FF3B30;border-radius:50%}"
    },
    {
      "id": "sty-enamel-keepsake",
      "name": "珐琅纪念徽章 · 柔粉烫金饰卡",
      "en": "Enamel Pin Keepsake",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 21,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FAF6F0",
          "role": "珍珠奶油亚麻底"
        },
        {
          "hex": "#C9A25B",
          "role": "拉丝暖金掐丝边"
        },
        {
          "hex": "#E58C9E",
          "role": "雾玫粉烤漆珐琅"
        },
        {
          "hex": "#8DB596",
          "role": "鼠尾草绿叶片釉"
        },
        {
          "hex": "#6A8EAE",
          "role": "暮蓝色弯月釉面"
        },
        {
          "hex": "#5C4B3B",
          "role": "暖可可铭文文字"
        }
      ],
      "fonts": "核心天数 Playfair Display / Cormorant Garamond 衬线大字（#C9A25B 或 #5C4B3B）；标签 Inter Medium 全大写 +0.12em；中文 思源宋体 / Noto Serif SC",
      "texture": "细密暖白亚麻棉纸纹理 + 1px 拉丝暖金圆角饰框 + 凸起金属包边与光滑烤漆珐琅光泽反射",
      "phone": "Android 居中挖孔直屏（香槟银窄边，投 iOS 须替换为对应灵动岛外观）",
      "layout": {
        "v": "9:16 上下均衡留白：居中直屏饰卡展示「520」核心天数，四角点缀爱心/弯月/叶片实体珐琅胸针",
        "h": "16:9 左 46% 衬线大字标题 + 纪念日徽章陈列盘，右 54% 居中直屏饰卡轻迎光倾转",
        "s": "1:1 珠宝托盘式居中构图，手机与两枚小徽章对称平衡"
      },
      "timeline": [
        [
          "0–2.2s",
          "日光斜影拂过珍珠亚麻桌布，一枚粉金爱心珐琅徽章轻落屏幕中央（mo-spring-pop）"
        ],
        [
          "2.2–6.0s",
          "拉丝金框随镜头微倾掠过柔和流光（mo-enamel-sheen + cam-tilt-card），天数数字从 0 轻滚至 520"
        ],
        [
          "6.0–10.5s",
          "下方「MAY 20」「TRIP」两枚里程碑小圆章先后弹入，展现收集两人共同纪念徽章的仪式感"
        ],
        [
          "10.5–13.0s",
          "切换桌面小组件与纪念日提醒样式，始终保持克制低饱和精品珠宝质感"
        ],
        [
          "13.0–15.0s",
          "暖金细边胶囊按钮与徽章阵列安静定格 ≥2s"
        ]
      ],
      "motions": [
        "mo-enamel-sheen",
        "mo-number-roll",
        "mo-spring-pop",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-tilt-card",
        "lt-architectural-shadow",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "禁止堆砌廉价荧光粉爱心、浮夸彩带爆破或土味玫瑰；保持留白呼吸感与哑光/烤漆对比，金边高光切忌过曝发白。",
      "summary": "汲取 2026–2027 精品文创硬质珐琅胸针趋势：珍珠亚麻底 + 拉丝暖金掐丝边 + 雾玫粉/鼠尾草绿/暮蓝烤漆徽章，把情侣倒数日拍出传家首饰盒般的精致浪漫。",
      "scenes": "情侣倒数日情感向品牌片、纪念日主题皮肤展示、水印相机文艺记录卡",
      "imgDesc": "Overhead sunlit pearl-cream textured linen stationery surface (#FAF6F0) with delicate real hard-enamel lapel pins outlined in raised brushed gold (#C9A25B): dusty-rose heart (#E58C9E), sage-green leaf (#8DB596), dusk-blue crescent moon (#6A8EAE). Centered flat punch-hole Android smartphone displaying an heirloom Couple Countdown UI with gold hairline frame, '520', 'DAYS TOGETHER', and pastel milestone pins 'MAY 20' and 'TRIP'.",
      "source": {
        "name": "The Gray Muse (Enamel Keepsake Trend)",
        "url": "https://thegraymuse.com/"
      },
      "preview": {
        "bg": "linear-gradient(155deg,#FAF6F0 0%,#F3EDE3 100%)",
        "ink": "#5C4B3B",
        "label": "ENAMEL · KEEPSAKE",
        "title": "520 Days.",
        "sub": "柔粉烫金珐琅徽章",
        "ctaText": "SAVE DATE",
        "cta": "background:#E58C9E;color:#FFFFFF;border:1.5px solid #C9A25B;border-radius:999px",
        "phone": "background:#FFFDF9;border:2px solid #C9A25B;border-radius:20px;color:#5C4B3B;box-shadow:0 16px 32px rgba(92,75,59,.14)",
        "font": "serif",
        "deco": "spot",
        "dc": "rgba(229,140,158,.22)"
      },
      "image": "assets/research_270102_33.jpg",
      "css": ".ek-card{background:#FFFDF9;border:1.5px solid #C9A25B;border-radius:20px;color:#5C4B3B}.ek-pin{background:#E58C9E;border:2px solid #C9A25B;border-radius:999px}"
    },
    {
      "id": "sty-substack-editorial",
      "name": "独立专栏 · 暖橙出版提词稿",
      "en": "Independent Newsletter Editorial",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 21,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FAF8F4",
          "role": "暖象牙编辑棉纸底"
        },
        {
          "hex": "#FF6719",
          "role": "独立出版标志炽橙"
        },
        {
          "hex": "#1A1918",
          "role": "深墨印刷正文主字"
        },
        {
          "hex": "#8A857C",
          "role": "退隐上下文浅灰字"
        },
        {
          "hex": "#E4E0D8",
          "role": "石板灰竖栏细网格"
        }
      ],
      "fonts": "提词口播正文 Georgia / Lora / 思源宋体 Regular–Medium（极佳行高 1.48）；时间码与控件 Inter Medium / JetBrains Mono tabular-nums",
      "texture": "哑光暖白书刊纸张肌理 + 中央一列精细竖向方格基准栏 + 窗边自然斜光暖影 + 橙色陶瓷笔架点缀",
      "phone": "Android 居中挖孔直屏（深炭细边框，投 iOS 须改为对应灵动岛外观）",
      "layout": {
        "v": "9:16 居中细格专栏纵贯上下，直屏内突出左侧炽橙竖向游标条与清晰当前读行",
        "h": "16:9 左 44% 独立专栏衬线大标题与橙色导读竖条 + 右 56% 高清居中口播稿直屏滚动演示",
        "s": "1:1 极简居中稿纸栏，放大当前读行与 PLAY 炽橙胶囊"
      },
      "timeline": [
        [
          "0–2.2s",
          "暖象牙纸面上灰色淡出多行文稿，炽橙竖条唰地滑落锁定首行清晰黑字"
        ],
        [
          "2.2–7.0s",
          "随匀速口播逐行上推，当前行全黑锐利、前后行自然褪至浅灰，顶部 01:15 橙色进度条同步推进"
        ],
        [
          "7.0–11.0s",
          "轻触调节字体大小与滚屏语速（mo-karaoke-fill + mo-marker-highlight），直击「拍口播不卡壳」核心价值"
        ],
        [
          "11.0–13.0s",
          "演示悬浮窗提词/镜像模式小卡切换，版面始终干净克制"
        ],
        [
          "13.0–15.0s",
          "炽橙 PLAY / 开始录制胶囊按钮在暖白留白中停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-karaoke-fill",
        "mo-marker-highlight",
        "mo-progress-fill",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-static-lock",
        "lt-architectural-shadow",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "避免满屏霓虹荧光高亮或急促闪烁转场；保持长文阅读的知性安静感，橙色仅限读行游标、进度条与主按钮使用。",
      "summary": "借鉴 Substack 独立创作者出版美学：暖象牙编辑棉纸 + 石灰细格竖栏 + 标志炽橙读行游标与衬线正文，把提词器做出专栏作家般的知性从容。",
      "scenes": "知识博主口播提词器、商业访谈与播客录制、高效安静阅读类屏幕控制投放",
      "imgDesc": "Clean warm ivory matte editorial paper desk (#FAF8F4) with a vertical column of minimalist stone-gray grid lines (#E4E0D8), soft morning architectural shadows, and an orange ceramic pen rest off-edge. Centered flat punch-hole Android smartphone showing an independent-newsletter Teleprompter UI with orange progress bar '01:15', orange left accent bar highlighting dark serif lines 'Speak with / calm clarity / every single take', dimmed neighbor lines, and orange 'PLAY' pill button.",
      "source": {
        "name": "Substack",
        "url": "https://substack.com/"
      },
      "preview": {
        "bg": "linear-gradient(90deg,#FAF8F4 0 30%,#F2EFE8 30% 70%,#FAF8F4 70%)",
        "ink": "#1A1918",
        "label": "EDITORIAL · SCRIPT",
        "title": "Speak Clear.",
        "sub": "暖橙专栏游标提词",
        "ctaText": "PLAY",
        "cta": "background:#FF6719;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFEFC;border:1.5px solid #1A1918;border-radius:16px;color:#1A1918;box-shadow:0 14px 28px rgba(26,25,24,.10)",
        "font": "serif",
        "deco": "grid",
        "dc": "rgba(228,224,216,.8)"
      },
      "image": "assets/research_270102_35.jpg",
      "css": ".sub-stage{background:#FAF8F4;color:#1A1918}.sub-cursor{border-left:5px solid #FF6719;padding-left:14px;font-family:Georgia,serif}"
    },
    {
      "id": "sty-hockney-pool",
      "name": "霍克尼泳池 · 日光碧波水花",
      "en": "Hockney Poolside Caustics",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 21,
      "products": [
        "cleaner",
        "couple"
      ],
      "palette": [
        {
          "hex": "#2BB8C8",
          "role": "碧蓝泳池绿松石"
        },
        {
          "hex": "#F0FCFD",
          "role": "清透晴空瓷白屏底"
        },
        {
          "hex": "#FFFFFF",
          "role": "白格池砖与跃动水花"
        },
        {
          "hex": "#FF6A4A",
          "role": "珊瑚橙泳池梯与主按钮"
        },
        {
          "hex": "#12344D",
          "role": "深海蓝频段数字"
        }
      ],
      "fonts": "频段核心数字 Inter ExtraBold tabular-nums；卖点短句 Montserrat / Inter Bold；中文 思源黑体 Bold",
      "texture": "加州烈日白瓷马赛克方格泳池底 + 锐利晶莹的日光焦散波光网 + 平面波普风格纯白跃动水花（A Bigger Splash）",
      "phone": "Android 居中挖孔直屏（银白防水直边气质，不承诺专业潜水防水等级；投 iOS 须改为对应灵动岛外观）",
      "layout": {
        "v": "9:16 泳池俯拍全景：上方露一角珊瑚橙泳池扶梯，居中直屏悬浮碧波之上，底部扬声器向外溅出利落纯白波普水花",
        "h": "16:9 左 46% 泳池波光大字卖点 + 声波频段示数，右 54% 居中手机演示 165Hz 声波排水溅花",
        "s": "1:1 紧密正方形马赛克水波纹中居中直屏与底部对称水花"
      },
      "timeline": [
        [
          "0–2.0s",
          "烈日碧波焦散波光闪动（lt-pool-caustics），手机底部突然冒出闷音水滴提示，大字直击进水痛点"
        ],
        [
          "2.0–5.8s",
          "点击珊瑚橙「CLEAN」键，屏内同心碧蓝声波环迅速向外扩散，底部溅开平面波普白水花"
        ],
        [
          "5.8–10.5s",
          "165 Hz 频率数字滚落并配双层波环呼吸（mo-bubble-pop + mo-generative-orbit），呈现水珠振落过程"
        ],
        [
          "10.5–13.0s",
          "展示不同强度音频模式切换卡片，色彩始终清澈透亮无压抑暗黑"
        ],
        [
          "13.0–15.0s",
          "阳光瓷白屏 + 珊瑚橙主按钮定格 ≥2s"
        ]
      ],
      "motions": [
        "mo-bubble-pop",
        "mo-tap-ripple",
        "mo-number-roll",
        "mo-spring-pop"
      ],
      "terms": [
        "lt-pool-caustics",
        "lt-caustic-rim",
        "cam-overhead-flatlay",
        "rh-hold"
      ],
      "avoid": "严禁做出「100%瞬间修好进水手机」「硬件级绝对防水」等夸大承诺，仅清晰展示低频声波辅助排出表面水珠的原理；避免浑浊灰蓝水色。",
      "summary": "融合 David Hockney 泳池画作与 Poolsuite 复古加州日光美学：碧蓝绿松石瓷砖池面 + 晶莹焦散波光网 + 珊瑚橙扶梯与纯白波普水花，让人一眼感受排水后的清澈爽透。",
      "scenes": "扬声器清洁夏日爆款投放、年轻化清爽功能短片、情侣夏日海边/泳池纪念皮肤参考",
      "imgDesc": "Overhead sunlit California swimming pool scene inspired by David Hockney and Poolsuite: bright turquoise pool water (#2BB8C8) over white square mosaic tiles illuminated by shimmering sunlight caustic ripples, with a coral-orange pool ladder corner (#FF6A4A). Centered flat punch-hole Android smartphone hovering cleanly above water with crisp stylized pure-white water droplets splashing outward from the bottom speaker edge; screen shows '165 Hz', 'WATER EJECT', concentric turquoise wave rings, and coral-orange 'CLEAN' pill.",
      "source": {
        "name": "Poolsuite (Hockney Poolside Aesthetic)",
        "url": "https://poolsuite.net/"
      },
      "preview": {
        "bg": "linear-gradient(160deg,#4BD0DE 0%,#2BB8C8 55%,#1A99AE 100%)",
        "ink": "#FFFFFF",
        "label": "POOLSIDE · 165Hz",
        "title": "Splash Out.",
        "sub": "霍克尼日光碧波水花",
        "ctaText": "CLEAN",
        "cta": "background:#FF6A4A;color:#FFFFFF;border-radius:999px",
        "phone": "background:#F0FCFD;border:2px solid #FFFFFF;border-radius:18px;color:#12344D;box-shadow:0 16px 32px rgba(18,52,77,.25)",
        "font": "display",
        "deco": "grid",
        "dc": "rgba(255,255,255,.28)"
      },
      "image": "assets/research_270102_36.jpg",
      "css": ".hp-pool{background:linear-gradient(160deg,#4BD0DE,#1A99AE);color:#12344D}.hp-cta{background:#FF6A4A;color:#FFFFFF;border-radius:999px}"
    },
    {
      "id": "sty-nomos-bauhaus",
      "name": "德国包豪斯彩环 · 精密表盘",
      "en": "NOMOS Bauhaus Precision Dial",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 22,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#F6F3EC",
          "role": "素描纸暖白底"
        },
        {
          "hex": "#1B1E23",
          "role": "精密炭黑刻线"
        },
        {
          "hex": "#1D4ED8",
          "role": "包豪斯钴蓝分环"
        },
        {
          "hex": "#E03131",
          "role": "朱红秒针与主按钮"
        },
        {
          "hex": "#F4C430",
          "role": "柠檬黄辅助弧段"
        }
      ],
      "fonts": "主标题几何无衬线 Inter Bold 64px（字距 -0.02em）；核心间隔读数 tabular-nums 56px SemiBold；眉标 15px 全大写钴蓝",
      "texture": "哑光德国素描纸微颗粒质感 + 极细铅笔制图十字准星 + 包豪斯红蓝黄三原色外圈分钟刻度环",
      "phone": "Android 居中挖孔直屏（拉丝银直边机身，9:16 样图仅作视觉风格参考；点击器实际投放严格仅做 16:9 横版，投 iOS 须改用灵动岛外观）",
      "layout": {
        "v": "9:16（概念参考）上 1/4 钴蓝眉标与炭黑大字，居中包豪斯表盘叠放直屏，屏内显示 1-2-3 环形点位与 120 ms 间隔",
        "h": "16:9（点击器实投主力尺寸）左 44% 包豪斯彩环大字卖点与 120 ms 读数徽章，右 56% 高清直屏正面演示多点位定时流程",
        "s": "1:1 紧密居中圆盘构图，手机嵌入红蓝黄刻度环中央，左右留出匀称素描纸呼吸空间"
      },
      "timeline": [
        [
          "0–2.0s",
          "暖白素描纸上细刻线飞速描画成圆（mo-highlight-box），红蓝黄三段弧圈顺次亮起"
        ],
        [
          "2.0–5.5s",
          "直屏落位中央，屏内 120 ms 环形刻度环就位，1 / 2 / 3 号点位圆标依次弹出（mo-spring-pop）"
        ],
        [
          "5.5–10.5s",
          "点击朱红 START 胶囊键，表盘秒针按精准节拍步进（mo-clock-tick），同步高亮依次执行的点位"
        ],
        [
          "10.5–13.0s",
          "展示间隔调节滑动与多步骤保存面板，突出稳定、清晰、低干扰的效率气质"
        ],
        [
          "13.0–15.0s",
          "朱红 START 按钮 + 图标产品名定格停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-clock-tick",
        "mo-highlight-box",
        "mo-spring-pop",
        "mo-tap-ripple"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "cam-static-lock",
        "rh-hold"
      ],
      "avoid": "点击器严禁游戏外挂、社媒点赞、刷量领金币等暗示；实投必须使用 16:9 横版；避免高饱和杂乱色块破坏包豪斯克制精密感。",
      "summary": "借鉴 NOMOS Glashütte Tangente 包豪斯百年纪念表盘：素描纸暖白底 + 红蓝黄三原色精密分钟刻度环 + 纤细几何指针，把点击器的毫秒节拍拍出德国制表般的秩序高级感。",
      "scenes": "点击器 16:9 横版效率投放、定时自动化工具演示、提词器匀速节奏参考",
      "imgDesc": "Vertical 9:16 Bauhaus-inspired NOMOS Glashutte precision dial poster on matte warm cream sketch paper (#F6F3EC) with fine charcoal drafting marks and a crisp circular minute-track ring segmented in cobalt blue (#1D4ED8), vermilion red (#E03131), and lemon yellow (#F4C430). Top headline 'Tap. On Time.' and eyebrow 'AUTO CLICK · PRECISION'. Centered brushed-silver flat punch-hole Android smartphone showing a clean dial ring UI with numbered dots 1-2-3, '120 ms', 'INTERVAL', and vermilion 'START' pill button. Diffused daylight, zero gaming hints.",
      "source": {
        "name": "NOMOS Glashütte (Tangente Bauhaus)",
        "url": "https://nomos-glashuette.com/"
      },
      "preview": {
        "bg": "#F6F3EC",
        "ink": "#1B1E23",
        "label": "BAUHAUS · 120ms",
        "title": "Tap. On Time.",
        "sub": "德国包豪斯彩环精密表盘",
        "ctaText": "START",
        "cta": "background:#E03131;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid #1B1E23;border-radius:16px;color:#1D4ED8;box-shadow:0 12px 28px rgba(27,30,35,.14)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(29,78,216,.14)"
      },
      "image": "assets/research_270102_37.jpg",
      "css": ".nb-dial{background:#F6F3EC;border:1.5px solid #1B1E23;border-radius:50%;color:#1B1E23}.nb-cta{background:#E03131;color:#FFFFFF;border-radius:999px}"
    },
    {
      "id": "sty-hobonichi-grid",
      "name": "巴川纸格纹 · 日式手账年历",
      "en": "Hobonichi Techo Grid Spread",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 22,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FAF8F3",
          "role": "巴川纸米白底"
        },
        {
          "hex": "#D8CEC0",
          "role": "3.7mm 细灰茶方格"
        },
        {
          "hex": "#E56B6F",
          "role": "珊瑚莓红纪念标"
        },
        {
          "hex": "#4EA8A1",
          "role": "青瓷薄荷书签带"
        },
        {
          "hex": "#2F3A4A",
          "role": "钢笔蓝黑主墨字"
        }
      ],
      "fonts": "主标题与恋爱天数使用优雅衬线 Georgia / 思源宋体 Bold；标签与时间轴使用干净无衬线 Inter Medium",
      "texture": "摊开的超薄巴川纸 3.7mm 细方格跨页 + 柔焦晨光窗影斜投 + 底部露出一角编织青瓷丝带书签与珊瑚爱心贴纸",
      "phone": "Android 居中挖孔直屏（香槟银直边机身，平置在摊开手账中缝右侧/中央；投 iOS 须改用灵动岛外观）",
      "layout": {
        "v": "9:16 俯拍摊开手账跨页，顶部留白排钢笔蓝黑衬线标题，居中直屏展示 365 天纪念卡与底部书签进度轴",
        "h": "16:9 左页手账格纹展示恋爱大事记与书签标签，右页平放直屏演示桌面小组件换肤与倒数日提醒",
        "s": "1:1 紧框手账方格跨页中心，直屏 + 爱心贴纸 + 书签丝带形成三角呼应"
      },
      "timeline": [
        [
          "0–2.2s",
          "晨光窗影缓慢斜掠过摊开的 3.7mm 方格巴川纸（lt-architectural-shadow），钢笔字标题淡入"
        ],
        [
          "2.2–5.5s",
          "直屏平稳落位中缝之上，屏内同款格纹皮肤无缝融合，珊瑚红小爱心弹跳落定"
        ],
        [
          "5.5–10.2s",
          "「365」恋爱天数由数字滚动轻柔落定（mo-number-roll），底部青瓷书签沿日期标尺平滑滑动"
        ],
        [
          "10.2–13.0s",
          "轻切展示桌面纪念日小组件、双人备忘与即将到来节点提醒"
        ],
        [
          "13.0–15.0s",
          "珊瑚红胶囊 CTA 与手账画面停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-number-roll",
        "mo-blur-in",
        "mo-spring-pop",
        "mo-marker-highlight"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-architectural-shadow",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "避免杂乱涂鸦与过重手写草书导致可读性下降；保持方格线淡雅柔和（透明度 ≤0.45）；不使用高饱和荧光色破坏日式纸品治愈感。",
      "summary": "致敬日本经典手账 Hobonichi Techo 巴川纸 3.7mm 方格内页：晨光窗影 + 钢笔蓝黑衬线 + 珊瑚莓红爱心与青瓷丝带书签，把情侣倒数日做成值得一年年翻阅的温柔纸品。",
      "scenes": "情侣倒数日核心情感片、桌面小组件种草、日常打卡与纪念日留档",
      "imgDesc": "Vertical 9:16 sunlit Japanese Hobonichi Techo Tomoe River 3.7mm grid planner flat-lay poster on cream paper (#FAF8F3) with faint warm-taupe grid lines (#D8CEC0), diagonal window sunlight shadow, coral heart sticker (#E56B6F), and celadon-teal bookmark ribbon (#4EA8A1). Top typography 'COUPLE COUNTDOWN' and serif headline 'Every Day Counts.' in blue-black ink (#2F3A4A). Centered champagne-silver flat punch-hole Android smartphone displaying a matching grid countdown UI with '365', 'DAYS TOGETHER', and coral 'ANNIVERSARY' pill.",
      "source": {
        "name": "Hobonichi Techo (1101.com)",
        "url": "https://www.1101.com/store/techo/en/"
      },
      "preview": {
        "bg": "#FAF8F3",
        "ink": "#2F3A4A",
        "label": "TECHO · 365 DAYS",
        "title": "Every Day Counts.",
        "sub": "巴川纸格纹 · 日式手账年历",
        "ctaText": "ANNIVERSARY",
        "cta": "background:#E56B6F;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FAF8F3;border:1.5px solid #D8CEC0;border-radius:16px;color:#2F3A4A;box-shadow:0 12px 28px rgba(47,58,74,.14)",
        "font": "serif",
        "deco": "grid",
        "dc": "rgba(216,206,192,.55)"
      },
      "image": "assets/research_270102_39.jpg",
      "css": ".hb-grid{background-color:#FAF8F3;background-image:linear-gradient(#D8CEC0 1px,transparent 1px),linear-gradient(90deg,#D8CEC0 1px,transparent 1px);background-size:18px 18px}.hb-tag{background:#E56B6F;color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-instax-pastel",
      "name": "马卡龙拍立得 · 晴彩糖果日期印",
      "en": "Instax Pastel Candy Stamp",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 22,
      "products": [
        "watermark",
        "couple"
      ],
      "palette": [
        {
          "hex": "#FDF0F3",
          "role": "樱花奶白桌面底"
        },
        {
          "hex": "#7AC7F5",
          "role": "晴空马卡龙蓝机身"
        },
        {
          "hex": "#A6E3C6",
          "role": "薄荷冰绿胶带"
        },
        {
          "hex": "#C7B6F5",
          "role": "芋泥淡紫胶带"
        },
        {
          "hex": "#FF7A59",
          "role": "胶片橙红 LED 日期印"
        },
        {
          "hex": "#232730",
          "role": "深石板标题字"
        }
      ],
      "fonts": "主标题圆润几何粗无衬线 Inter ExtraBold 60px；日期与时间采用等宽复古 LED 数码体 tabular-nums；地点标签 13px Medium",
      "texture": "高明度粉奶油漫射桌面 + 左上角一角马卡龙天蓝圆润拍立得机身 + 右侧薄荷绿与芋泥紫斜贴纸胶带 + 白框即时相纸质感",
      "phone": "Android 居中挖孔直屏（银白直边机身，取景框内套嵌白边拍立得相框与橙红 LED 日期印；投 iOS 须改用灵动岛外观）",
      "layout": {
        "v": "9:16 桌面俯拍，左上角露拍立得相机圆角，顶部橙红胶囊标 + 粗黑标题，居中直屏实时取景并叠放即时日期相框",
        "h": "16:9 左 45% 标题、日期印局部放大贴片与胶带装饰，右 55% 高清直屏展示拍照即出水印成片",
        "s": "1:1 紧凑方幅突出白框实拍与底部橙红 LED 时间戳细节"
      },
      "timeline": [
        [
          "0–2.0s",
          "明快日光粉白桌面中，左上天蓝相机机身与右侧薄荷/淡紫胶带轻快滑入（mo-stagger-up）"
        ],
        [
          "2.0–5.2s",
          "居中直屏开启晴朗公园实时取景，白边拍立得相框弹性套住风景"
        ],
        [
          "5.2–9.0s",
          "轻点底部圆快门键，微快门闪白后底部橙红 LED 日期印 2027.01.02 / 14:20 咔嗒落印（mo-journal-stamp）"
        ],
        [
          "9.0–12.8s",
          "快速切换「日常打卡 / 旅行回忆 / 极简时间」3 套高颜值清爽相框模板"
        ],
        [
          "12.8–15.0s",
          "橙红胶囊 CTA 按钮 + 图标停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-journal-stamp",
        "mo-polaroid-eject",
        "mo-spring-pop",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-soft-pastel-bloom",
        "lt-instant-develop",
        "rh-hold"
      ],
      "avoid": "概念样图中的「2027.01.02 / 14:20 / CITY PARK」仅作版式占位，正式投放必须按目标市场真实本地化城市名与日期制式；严禁「100%防伪造/法院绝对采信/免费」承诺。",
      "summary": "灵感源自 Fujifilm Instax Mini 马卡龙拍立得系列：樱花奶白桌面 + 晴空蓝圆润相机角 + 薄荷/淡紫纸胶带 + 白边即时相纸与橙红 LED 日期印，让年轻向水印相机一眼明亮出片。",
      "scenes": "水印相机年轻旅行/生活打卡投放、校园与城市漫步记录、情侣日常拍立得模板",
      "imgDesc": "Vertical 9:16 joyful sunlit pastel tabletop poster inspired by Fujifilm Instax Mini on soft blush-cream surface (#FDF0F3) with a sky-blue rounded instant camera peeking top-left (#7AC7F5) and diagonal mint (#A6E3C6) and lilac (#C7B6F5) paper tape accents. Orange-coral pill 'TIMESTAMP CAMERA' and bold slate headline 'Snap & Stamp.'. Centered white-silver flat punch-hole Android smartphone showing a sunny city park viewfinder inside a white instant-film frame with orange-red LED date stamp '2027.01.02', '14:20', and 'CITY PARK'.",
      "source": {
        "name": "Fujifilm Instax Official",
        "url": "https://www.instax.com/"
      },
      "preview": {
        "bg": "linear-gradient(155deg,#FDF0F3 0%,#F7F6FC 60%,#ECFBF5 100%)",
        "ink": "#232730",
        "label": "INSTAX · STAMP",
        "title": "Snap & Stamp.",
        "sub": "马卡龙拍立得 · 晴彩糖果日期印",
        "ctaText": "CAPTURE",
        "cta": "background:#FF7A59;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #FFFFFF;border-radius:18px;color:#FF7A59;box-shadow:0 14px 30px rgba(35,39,48,.14)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(122,199,245,.25)"
      },
      "image": "assets/research_270102_40.jpg",
      "css": ".ix-bg{background:#FDF0F3;color:#232730}.ix-stamp{font-family:'JetBrains Mono',monospace;color:#FF7A59;letter-spacing:.08em}"
    },
    {
      "id": "sty-fluted-acoustic",
      "name": "长虹玻璃声学台 · 织物同心波",
      "en": "Fluted Glass & Acoustic Wave",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 22,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#F4F6F8",
          "role": "矿石暖白墙底"
        },
        {
          "hex": "#1E5EFF",
          "role": "钴蓝声学主强调"
        },
        {
          "hex": "#48C4CF",
          "role": "水润青蓝折射色"
        },
        {
          "hex": "#DCE1E7",
          "role": "Kvadrat 燕麦白声学织物"
        },
        {
          "hex": "#182230",
          "role": "深石板建筑主字"
        }
      ],
      "fonts": "主标题建筑几何无衬线 Inter Bold 64px（-0.025em）；核心频率 165 Hz 使用 tabular-nums ExtraBold 48px；眉标 15px 水青大写",
      "texture": "2026–2027 流行建筑长虹压花玻璃砖（纵向半透竖棱折射背后钴蓝与水青渐变）+ 底部 Kvadrat 粗纺燕麦白声学织物台面 + 晶莹反光水珠",
      "phone": "Android 居中挖孔直屏（矿石白银直边机身，底部扬声器孔向下溅出数枚晶莹水珠；投 iOS 须改用灵动岛外观）",
      "layout": {
        "v": "9:16 垂直长虹玻璃折射光幕满铺，居中直屏展示 Uni-Q 同心蓝青声波环与 165 Hz，底部声学织物台面承接溅落水珠",
        "h": "16:9 左 46% 竖棱玻璃折射蓝青渐变托起清晰标题与频率徽章，右 54% 高清直屏与水珠排出现场",
        "s": "1:1 紧凑方幅展示长虹竖棱背景 + 同心波环直屏 + 下沿晶莹水珠"
      },
      "timeline": [
        [
          "0–2.0s",
          "阳光穿过竖向长虹玻璃折射出流动钴蓝青波带（mo-fluted-refract），直击进水闷音痛点"
        ],
        [
          "2.0–5.5s",
          "矿石白直屏稳稳入镜，屏内呈现精致同心声波圆环与清晰 165 Hz 读数"
        ],
        [
          "5.5–10.2s",
          "点击钴蓝 CLEAN 胶囊键，同心声波环向外连续扩张，底部扬声器边缘振出 4–5 枚通透晶莹水珠"
        ],
        [
          "10.2–13.0s",
          "展示低频/中频柔和切换与振动模式卡片，全程通透洁净零暗黑压抑"
        ],
        [
          "13.0–15.0s",
          "矿石白极简屏 + 钴蓝 CLEAN 按钮停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-fluted-refract",
        "mo-bubble-pop",
        "mo-tap-ripple",
        "mo-number-roll"
      ],
      "terms": [
        "lt-fluted-glass",
        "lt-caustic-rim",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "严禁做出「100%瞬间修好进水硬件」「专业级绝对防水」等夸大承诺，仅展示低频声波辅助排出表面水珠的原理；避免玻璃折射过强导致标题或按钮边缘发花。",
      "summary": "融合 2026–2027 建筑长虹玻璃砖趋势与 KEF LSX II（Kvadrat 织物 + Uni-Q 同心点声源）工业美学：阳光竖棱玻璃折射蓝青色光 + 矿石白织物台面 + 晶莹排落水珠，清澈高级且极有物理真实感。",
      "scenes": "扬声器清洁高端现代科技向投放、音频硬件联感短片、明亮清爽工具类片头",
      "imgDesc": "Vertical 9:16 sunlit architectural gallery poster featuring translucent vertical fluted/ribbed glass block panels refracting cobalt blue (#1E5EFF) and aqua cyan (#48C4CF) light against mineral warm white (#F4F6F8) above a woven off-white Kvadrat acoustic textile surface. Eyebrow 'SPEAKER CLEANER' and headline 'Clear Sound.'. Centered mineral-white flat punch-hole Android smartphone displaying concentric cobalt-and-aqua Uni-Q wave rings, '165 Hz', 'WATER EJECT', and cobalt 'CLEAN' pill, with crystal-clear water droplets gently ejected from the bottom speaker edge.",
      "source": {
        "name": "KEF LSX II (Kvadrat Acoustic Design)",
        "url": "https://kef.com/"
      },
      "preview": {
        "bg": "linear-gradient(120deg,#F4F6F8 0%,#DCEBFA 48%,#B9E9EE 100%)",
        "ink": "#182230",
        "label": "ACOUSTIC · 165Hz",
        "title": "Clear Sound.",
        "sub": "长虹玻璃声学台 · 织物同心波",
        "ctaText": "CLEAN",
        "cta": "background:#1E5EFF;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid #DCE1E7;border-radius:18px;color:#1E5EFF;box-shadow:0 16px 34px rgba(24,34,48,.14)",
        "font": "display",
        "deco": "scan",
        "dc": "rgba(30,94,255,.10)"
      },
      "image": "assets/research_270102_42.jpg",
      "css": ".fl-glass{background:repeating-linear-gradient(90deg,rgba(255,255,255,.45) 0 6px,rgba(72,196,207,.16) 6px 12px);backdrop-filter:blur(10px)}.fl-cta{background:#1E5EFF;color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-lofree-dotkey",
      "name": "复古圆点键 · 奶茶机械数字盘",
      "en": "Lofree Dot Mechanical Pastel",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 23,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#F5EFE6",
          "role": "暖奶茶奶油纸底"
        },
        {
          "hex": "#7C9070",
          "role": "开心果鼠尾草绿键帽"
        },
        {
          "hex": "#D96B43",
          "role": "复古陶土橙开始键"
        },
        {
          "hex": "#2C2420",
          "role": "深焙咖啡墨主字"
        },
        {
          "hex": "#C9A46B",
          "role": "香槟黄铜旋钮点缀"
        }
      ],
      "fonts": "几何粗无衬线主标题（Inter / Segoe UI 700–800，字距 -0.02em）搭配清晰等宽数字（tabular-nums）呈现间隔毫秒数与执行次数",
      "texture": "暖奶茶桌面柔光漫反射 + 哑光复古圆形机械键帽（凹面触感 + 柔和投影）+ 细拉丝香槟黄铜旋钮，营造温暖治愈的工业文具美学",
      "phone": "Android 居中挖孔直屏正面平放居中，浅奶油极简 UI 呈现 1/2 鼠尾草绿点击目标圆环、200ms/x20 参数胶囊与陶土橙 START 按钮",
      "layout": {
        "v": "上 1/4 眉标与三段式短口号大字，下 3/4 奶茶底俯拍居中直屏手机与四周散落圆点键帽（点击器样图仅作视觉参考，实投严格仅做 16:9）",
        "h": "左 42% 大字标题与真实可交互参数键帽阵列，右 58% Android 横/竖屏实拍演示与黄铜旋钮呼应（点击器主力投放构图）",
        "s": "手机居中占据视觉核心，左右四角对称布置鼠尾草绿/陶土橙圆点键帽增强机械节奏"
      },
      "timeline": [
        [
          "0.0–1.8s",
          "晨光斜影轻扫奶茶桌面，三枚圆点键帽依次按压弹起（mo-squishy-press），标题「TAP. SET. FLOW.」利落落位"
        ],
        [
          "1.8–4.8s",
          "Android 居中挖孔直屏稳稳入镜，点击目标圆环 1/2 随键帽按压同步点亮波纹（mo-tap-ripple）"
        ],
        [
          "4.8–10.5s",
          "演示设定点击间隔 200ms 与重复次数 x20，黄铜旋钮刻度感轻转同步滚动参数数字（mo-crank-counter）"
        ],
        [
          "10.5–13.0s",
          "展示暂停/保存配置等实用工具流程，严格规避游戏/金币/社媒暗示"
        ],
        [
          "13.0–15.0s",
          "陶土橙 START 胶囊键按压定格，产品图标与名称停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-squishy-press",
        "mo-tap-ripple",
        "mo-crank-counter",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "lt-brushed-metal",
        "rh-hold"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版；严禁任何游戏外挂、领金币、社媒刷赞暗示；键帽配色保持低饱和奶茶暖系，避免做成高饱和霓虹电竞风。",
      "summary": "借鉴 Lofree 复古圆点机械数字盘美学：暖奶茶底色 + 鼠尾草绿/陶土橙哑光圆形键帽 + 拉丝黄铜旋钮，把自动化点击工具做出温暖可触的桌面文具高级感。",
      "scenes": "点击器 16:9 差异化暖系主视觉、提词器外接蓝牙翻页演示、效率工具轻复古投放",
      "imgDesc": "Vertical 9:16 studio commercial mobile app key visual on warm milk-tea cream backdrop (#F5EFE6) with morning daylight shadows. Eyebrow 'AUTO CLICKER' and headline 'TAP. SET. FLOW.' Centered flat-screen punch-hole Android smartphone showing clean cream UI ('AUTO CLICK', sage targets '1' & '2', pills '200ms' & 'x20', terracotta 'START' button), surrounded by matte round mechanical dot keycaps in sage green (#7C9070), cream, terracotta orange (#D96B43), and a brushed champagne-brass knob (#C9A46B).",
      "source": {
        "name": "Lofree Digit Calculator & Mechanical Design",
        "url": "https://www.lofree.co/"
      },
      "preview": {
        "bg": "#F5EFE6",
        "ink": "#2C2420",
        "label": "DOTKEY · 200ms",
        "title": "TAP. SET.",
        "sub": "奶茶圆点键 · 鼠尾草绿 × 陶土橙",
        "ctaText": "START",
        "cta": "background:#D96B43;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FAF7F2;border:1.5px solid #2C2420;border-radius:18px;color:#7C9070;box-shadow:0 12px 26px rgba(44,36,32,.14)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(124,144,112,.14)"
      },
      "image": "assets/research_270102_43.jpg",
      "css": ".lf-desk{background:var(--c1);color:var(--c4)}.lf-cap{border-radius:50%;background:var(--c2);box-shadow:inset 0 2px 3px rgba(255,255,255,.38),0 6px 12px rgba(44,36,32,.18)}.lf-cta{background:var(--c3);color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-bando-retro",
      "name": "复古波浪格 · 活力多巴胺手账",
      "en": "ban.do Retro Checkerboard Planner",
      "category": "高燃排版",
      "tier": "A",
      "date": "2027-01-02",
      "batch": 23,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FFF9EE",
          "role": "奶油手账纸白底"
        },
        {
          "hex": "#F26B9E",
          "role": "甜樱桃粉棋盘格"
        },
        {
          "hex": "#FFD84D",
          "role": "阳光向日葵黄格纹"
        },
        {
          "hex": "#2E6BF5",
          "role": "电光钴蓝内凹花框"
        },
        {
          "hex": "#6B1F43",
          "role": "深树莓莓果粗标题"
        }
      ],
      "fonts": "圆润饱满粗黑展示字体（Fredoka / Rounded Bold 风格）写大天数与标题，内卡辅字使用清晰圆体无衬线",
      "texture": "边缘粉黄双色棋盘格画框 + 钴蓝复古内凹角门票细线 + 哑光白边模切贴纸（小雏菊、星芒、波浪飘带），元气明快、情绪价值拉满",
      "phone": "Android 居中挖孔直屏居中贴合奶油手账底板，屏幕呈现大字 365 DAYS、双人极简手绘头像、爱心图标与 Next Date · Apr 12 卡片",
      "layout": {
        "v": "粉黄棋盘格全周包边，内框上方粗莓果标题，居中直屏手机，四周错落 4–5 枚白边模切贴纸",
        "h": "左 46% 复古花框主标题与贴纸日历角标，右 54% 手机居中展示倒数天数与小组件切换",
        "s": "缩减棋盘格宽度保持内部宽敞，大字标题压上沿，手机居中突出 365 DAYS 核心数字"
      },
      "timeline": [
        [
          "0.0–1.8s",
          "粉黄棋盘格边框向四周铺开，钴蓝复古内凹角细框由 SVG 描线绘出（mo-stroke-draw）"
        ],
        [
          "1.8–4.8s",
          "标题「COUNT EVERY JOY」与 Android 直屏轻快弹入（mo-spring-pop），小雏菊与星芒贴纸错峰落位"
        ],
        [
          "4.8–10.2s",
          "365 天纪念日数字快速滚动定格（mo-number-roll），演示添加下一个纪念日与桌面小组件"
        ],
        [
          "10.2–13.0s",
          "丝带贴纸轻拂换出甜蜜日程提醒列表"
        ],
        [
          "13.0–15.0s",
          "莓果色标题与粉黄棋盘格全画面欢快定格 ≥2s"
        ]
      ],
      "motions": [
        "mo-spring-pop",
        "mo-stroke-draw",
        "mo-number-roll",
        "mo-orbit"
      ],
      "terms": [
        "rh-beat-sync",
        "cam-tilt-card",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "棋盘格只做外边框装饰，切勿铺满屏幕核心文案后方影响阅读；贴纸数量控制在 4–6 枚避免凌乱；实投时日期与头像须支持多地区本地化。",
      "summary": "借鉴 ban.do 乐观多巴胺文具美学：粉黄双色棋盘格边框 + 钴蓝复古内凹票框 + 甜莓圆体大字与白边贴纸，把情侣倒数日做出扑面而来的欢快仪式感。",
      "scenes": "情侣倒数日节日/周年投放、年轻人生活记录 App、亮彩多巴胺高点击首帧",
      "imgDesc": "Vertical 9:16 cheerful retro checkerboard stationery planner key visual on warm cream paper (#FFF9EE) framed by pink (#F26B9E) and sunny yellow (#FFD84D) checkerboard borders and electric cobalt (#2E6BF5) notched retro inner line. Bold deep-berry (#6B1F43) headline 'COUNT EVERY JOY' and eyebrow 'COUPLE DAYS'. Centered flat punch-hole Android smartphone displaying 'Couple Countdown', '365 DAYS', two minimal couple avatars with pink heart, and 'Next Date · Apr 12' card. Matte die-cut daisy, sparkle, and ribbon stickers around edges.",
      "source": {
        "name": "ban.do Playful Stationery & Planner Aesthetic",
        "url": "https://www.bando.com/"
      },
      "preview": {
        "bg": "repeating-conic-gradient(#F26B9E 0 25%,#FFD84D 0 50%) 0 0/22px 22px",
        "ink": "#6B1F43",
        "label": "COUPLE · 365d",
        "title": "JOYFUL.",
        "sub": "粉黄棋盘格 × 钴蓝复古花框",
        "ctaText": "COUNT",
        "cta": "background:#2E6BF5;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFF9EE;border:2px solid #2E6BF5;border-radius:16px;color:#6B1F43;box-shadow:0 10px 22px rgba(107,31,67,.20)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(255,255,255,.22)"
      },
      "image": "assets/research_270102_45.jpg",
      "css": ".bd-frame{background:var(--c1);border:3px solid var(--c4);border-radius:18px;box-shadow:0 0 0 12px var(--c2)}.bd-title{color:var(--c5);font-weight:800}.bd-checker{background:repeating-conic-gradient(var(--c2) 0 25%,var(--c3) 0 50%) 0 0/24px 24px}"
    },
    {
      "id": "sty-bear-editorial",
      "name": "温暖红石墨 · 极简书稿提词纸",
      "en": "Bear Red Graphite Editorial",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 23,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FCFAF7",
          "role": "棉白书稿稿纸底"
        },
        {
          "hex": "#CC4541",
          "role": "朱红石墨强调线"
        },
        {
          "hex": "#FBE8E7",
          "role": "柔粉当前行高亮带"
        },
        {
          "hex": "#2E2E30",
          "role": "墨灰清晰正文"
        },
        {
          "hex": "#9C9895",
          "role": "暖铅灰辅助横格"
        }
      ],
      "fonts": "人文衬线大标题（Georgia / Charter / Source Serif）配极易扫读的洁净无衬线口播正文，底部语速读数使用等宽数字",
      "texture": "棉白信笺微细横线格纹 + 清晨斜窗柔和光影 + 一支钢笔尖与折叠手卡边缘探入，温润克制、阅读零疲劳",
      "phone": "Android 居中挖孔直屏居中放置，屏内极简提词界面以柔粉底带 + 左侧朱红竖条精准标记当前正在朗读的口播行，底部显示 120 WPM 与朱红播放键",
      "layout": {
        "v": "上 1/4 朱红眉标与衬线优雅大标题，下 3/4 棉白横格底居中直屏手机，右下角探出钢笔与卡片边角",
        "h": "左 42% 衬线大字与语速说明卡，右 58% 放大展示清晰可读的提词台词与朱红竖条跟随滚动",
        "s": "手机居中突出柔粉高亮行特写，顶部简洁衬线短标，左右留出充足呼吸棉白"
      },
      "timeline": [
        [
          "0.0–1.8s",
          "清晨窗影缓缓铺上棉白横格稿纸，朱红竖条自上而下利落绘出（mo-stroke-draw），标题柔和淡入"
        ],
        [
          "1.8–4.8s",
          "Android 直屏平稳呈现，三行大字口播稿排布清晰舒适，对比度极高"
        ],
        [
          "4.8–10.5s",
          "柔粉高亮带与朱红左书签条平滑下移切换当前句（mo-marker-highlight），底部 120 WPM 可调语速顺滑演示"
        ],
        [
          "10.5–13.0s",
          "轻点朱红播放键，展示悬浮录屏与字号无级调节的安静高效感"
        ],
        [
          "13.0–15.0s",
          "钢笔与书稿静谧收框，主标题与 CTA 稳停 ≥2s"
        ]
      ],
      "motions": [
        "mo-marker-highlight",
        "mo-blur-in",
        "mo-stroke-draw",
        "mo-stagger-up"
      ],
      "terms": [
        "lt-dappled",
        "cam-push-in",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "避免把提词正文缩得过小或低对比；高亮粉底须保持柔和通透不抢字；严禁承诺「一条过/100%爆款」等夸大口播结果词。",
      "summary": "借鉴 Apple Design Award 获奖应用 Bear（Red Graphite 经典主题）的治愈写作气质：棉白横格书稿 + 朱红竖条书签 + 柔粉当前行高亮，打造不刺眼、极易跟读的高级提词视觉。",
      "scenes": "提词器知识博主/教育口播向投放、温和知性创作者效率短片、屏幕控制护眼阅读模式",
      "imgDesc": "Vertical 9:16 warm minimalist editorial writing-paper mobile app key visual on soft cotton off-white ruled paper (#FCFAF7) with calm window daylight shadows. Vermilion eyebrow 'TELEPROMPTER' and charcoal serif headline 'SPEAK WITH EASE'. Centered flat punch-hole Android smartphone displaying readable dark-charcoal script lines where the active middle line is highlighted by a soft blush-pink band (#FBE8E7) and left vermilion cue bar (#CC4541), plus bottom '120 WPM' and red play button. Subtle fountain pen nib and folded cream card peek at bottom corner.",
      "source": {
        "name": "Bear App · Red Graphite Writing Aesthetic",
        "url": "https://bear.app/"
      },
      "preview": {
        "bg": "#FCFAF7",
        "ink": "#2E2E30",
        "label": "EDITOR · 120 WPM",
        "title": "Speak Ease.",
        "sub": "棉白横格稿纸 · 朱红石墨书签",
        "ctaText": "READ",
        "cta": "background:#CC4541;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid #2E2E30;border-radius:16px;color:#CC4541;box-shadow:0 12px 26px rgba(46,46,48,.12)",
        "font": "serif",
        "deco": "grid",
        "dc": "rgba(156,152,149,.16)"
      },
      "image": "assets/research_270102_47.jpg",
      "css": ".br-paper{background:repeating-linear-gradient(180deg,transparent 0 27px,rgba(156,152,149,.18) 28px),var(--c1)}.br-cue{background:var(--c3);border-left:4px solid var(--c2);color:var(--c4);padding:8px 14px}"
    },
    {
      "id": "sty-devialet-acoustic",
      "name": "深海香槟声压波 · 雕塑声学（本期唯一暗色）",
      "en": "Devialet Sculptural Sonic Wave",
      "category": "暗场科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 23,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#0A1120",
          "role": "深海曜黑曜蓝背景"
        },
        {
          "hex": "#D9B675",
          "role": "香槟流金金属轮廓光"
        },
        {
          "hex": "#38D9E8",
          "role": "电光水青声压波纹"
        },
        {
          "hex": "#EDF1F7",
          "role": "拉丝银白主标题"
        },
        {
          "hex": "#1B2840",
          "role": "深钢蓝次级环境光"
        }
      ],
      "fonts": "挺拔利落现代几何无衬线（Inter 700–800，略收紧字距），频率 165 Hz 使用精准等宽 tabular-nums 呈现",
      "texture": "深海曜蓝建筑级暗场 + 香槟金与电光水青双色金属轮廓光 + 手机两侧对称炸裂的透明声波水浪与悬停微水珠，兼具奢华硬件工业感与物理真实力道",
      "phone": "Android 居中挖孔直屏哑光枪灰边框居中，屏内同心发光双色声压环围绕大字 165 Hz / WATER EJECT / ACTIVE 状态胶囊",
      "layout": {
        "v": "上 1/4 银白利落大标题与眉标，下 3/4 居中直屏四周对称绽放水青声波环与悬停水珠",
        "h": "左 42% 深海大字标题与频率读数，右 58% 横向对称声压冲击波环包裹手机特写",
        "s": "手机居中强化双色发光圆形声压环，四角保留深海留白凸显金属高光"
      },
      "timeline": [
        [
          "0.0–1.8s",
          "深海曜蓝背景中香槟金细环微亮，银白大字「CLEAR THE SOUND」沉稳推入（cam-push-in）"
        ],
        [
          "1.8–4.8s",
          "Android 直屏轮廓被双色金属光勾亮（lt-rim），165 Hz 读数滚动就位（mo-number-roll）"
        ],
        [
          "4.8–10.5s",
          "点击触发 ACTIVE 排水脉冲，水青同心声压波向外爆裂扩散（mo-cymatics-pulse），微水珠沿轨道溅散飞离（mo-offset-orbit）"
        ],
        [
          "10.5–13.0s",
          "切换柔和除尘/音频检测波形，展示理性物理原理"
        ],
        [
          "13.0–15.0s",
          "声波收束至静谧金色圆环，CTA 与品牌名停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-cymatics-pulse",
        "mo-offset-orbit",
        "mo-number-roll",
        "mo-tap-ripple"
      ],
      "terms": [
        "lt-caustic-rim",
        "lt-rim",
        "cam-push-in",
        "rh-hold"
      ],
      "avoid": "严禁出现「100%排出/彻底修复进水主板」等违规承诺，仅表达低频声波辅助振动排出扬声器孔表面水珠；本期仅此 1 条暗色，避免批量暗黑同质化。",
      "summary": "本期唯一暗色备选：借鉴法国声学雕塑品牌 Devialet（帝瓦雷 Phantom）工业光影，深海曜蓝暗底 + 香槟金/电光水青双色发光声压环与悬停飞溅水珠，质感媲美高端音频硬件发布会。",
      "scenes": "扬声器清洁高端声学科技感投放、音频硬件联感开场片、夜间强对比高冲击首帧",
      "imgDesc": "Vertical 9:16 sculptural luxury acoustic engineering mobile app key visual on deep abyssal obsidian-navy background (#0A1120). Crisp silver-white headline 'CLEAR THE SOUND' and eyebrow 'SPEAKER CLEANER'. Centered flat punch-hole Android smartphone with brushed gunmetal frame displaying a luminous circular pressure-wave ring in champagne gold (#D9B675) and aqua cyan (#38D9E8), '165 Hz', 'WATER EJECT', and 'ACTIVE' pill. Symmetrical translucent cyan sonic shockwaves and suspended micro water droplets rim-lit by champagne gold surround the device.",
      "source": {
        "name": "Devialet Phantom Sculptural Acoustics",
        "url": "https://www.devialet.com/"
      },
      "preview": {
        "bg": "radial-gradient(60% 50% at 50% 60%,rgba(56,217,232,.28),rgba(217,182,117,.14) 45%,transparent 75%),#0A1120",
        "ink": "#EDF1F7",
        "label": "SONIC · 165 Hz",
        "title": "Clear Sound.",
        "sub": "深海曜蓝 · 香槟金水青声压波",
        "ctaText": "ACTIVE",
        "cta": "background:linear-gradient(90deg,#D9B675,#38D9E8);color:#0A1120;border-radius:999px;font-weight:800",
        "phone": "background:#0F172A;border:1.5px solid #D9B675;border-radius:18px;color:#38D9E8;box-shadow:0 0 28px rgba(56,217,232,.35)",
        "font": "display",
        "deco": "spot",
        "dc": "rgba(56,217,232,.22)"
      },
      "image": "assets/research_270102_48.jpg",
      "css": ".dv-stage{background:radial-gradient(circle at 50% 58%,rgba(56,217,232,.22),transparent 58%),var(--c1)}.dv-ring{border:2px solid var(--c2);box-shadow:0 0 24px rgba(56,217,232,.55),inset 0 0 20px rgba(217,182,117,.35);border-radius:50%}"
    },
    {
      "id": "sty-ikea-blueprint",
      "name": "宜家平板图解 · 钴蓝明黄线稿",
      "en": "Scandinavian Flat-Pack Manual",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 24,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#FAFAFA",
          "role": "图纸雾白底"
        },
        {
          "hex": "#0058A3",
          "role": "钴蓝步骤主色"
        },
        {
          "hex": "#FFDB00",
          "role": "明黄启动强调"
        },
        {
          "hex": "#111318",
          "role": "墨黑等距线稿"
        },
        {
          "hex": "#E5E7EB",
          "role": "细灰网格底纹"
        }
      ],
      "fonts": "几何无衬线粗体（Inter / Futura 风格 700–800，略收紧字距，全大写短口号），步骤号与参数使用 tabular-nums 清晰等宽",
      "texture": "哑光雾白方格图纸 + 纯黑等宽向量线稿 + 弧形虚线动作箭头 + 2× 圆形放大泡与尺寸标尺线；零渐变、零阴影堆砌，靠极简图解逻辑瞬间讲清操作",
      "phone": "Android 居中挖孔直屏哑光黑边框居中放置，屏内显示极简白底 STEP 01 / STEP 02 / INTERVAL 120ms 与 1/2 蓝色圆点靶心，底部明黄 START 胶囊键",
      "layout": {
        "v": "（点击器实投仅做 16:9，本竖版仅作概念风格参考）上 1/4 眉标与黑体大字，下 3/4 居中直屏四周分布 01/02/03 彩标与 2× 放大泡",
        "h": "左 44% 钴蓝编号步骤图解与大字标题（STEP 01 → 02 → 03），右 56% 居中直屏联动弧形虚线箭头与放大泡",
        "s": "直屏居中缩至 70%，左右两侧各 1 枚 2× 放大泡对称压线"
      },
      "timeline": [
        [
          "0.0–1.8s",
          "网格图纸与尺寸标尺线利落描出（mo-stroke-draw），大字「TAP. SET. GO.」干净定格"
        ],
        [
          "1.8–4.8s",
          "Android 直屏入画，步骤 01 钴蓝圆标弹出并引出弧形虚线指向屏内靶心 1（cam-step-callout）"
        ],
        [
          "4.8–9.8s",
          "步骤 02 虚线接入靶心 2，右上角 2× 放大泡清晰放大准星点击与 INTERVAL 120ms 参数"
        ],
        [
          "9.8–13.0s",
          "步骤 03 明黄圆标点亮，左下角 2× 对勾泡弹出反馈，串联流畅操作闭环"
        ],
        [
          "13.0–15.0s",
          "底部明黄 START 按钮按压脉冲（mo-squishy-press）+ 产品图标停稳 ≥2s"
        ]
      ],
      "motions": [
        "mo-stroke-draw",
        "mo-squishy-press",
        "mo-stagger-up",
        "mo-tap-ripple"
      ],
      "terms": [
        "cam-step-callout",
        "cam-static-lock",
        "rh-hold"
      ],
      "avoid": "严禁出现「IKEA」商标字样或蓝黄椭圆 Logo；点击器正式投放严格仅做 16:9 横版，严禁暗示游戏外挂/刷赞/领金币；仅用钴蓝与明黄双主色，勿混入杂色。",
      "summary": "借鉴北欧无字拼装说明书的视觉秩序：雾白网格纸 + 纯黑矢量虚线箭头 + 2× 放大泡 + 钴蓝/明黄步骤圆标，零阅读门槛一秒看懂点击器配置流程。",
      "scenes": "点击器 16:9 横版步骤教学、提词器极简操作说明、多语言无文字障碍高转化买量素材",
      "imgDesc": "Vertical 9:16 Scandinavian flat-pack wordless instruction manual graphic style poster on matte off-white gridded paper (#FAFAFA). Cobalt-blue eyebrow 'MANUAL · GUIDE' and bold dark headline 'TAP. SET. GO.'. Centered punch-hole Android smartphone showing clean Auto Clicker UI ('STEP 01', 'STEP 02', 'INTERVAL 120ms', targets 1 and 2, sunny yellow 'START' pill). Pure-black dashed vector arrows, circular 2x crosshair and checkmark zoom callout bubbles, numbered cobalt-blue and yellow step badges. Zero brand logos.",
      "source": {
        "name": "IKEA 平板拼装说明书无字图解系统",
        "url": "https://www.ikea.com/"
      },
      "preview": {
        "bg": "#FAFAFA",
        "ink": "#111318",
        "label": "MANUAL · 01-03",
        "title": "TAP. SET. GO.",
        "sub": "雾白方格线稿 · 钴蓝明黄步骤泡",
        "ctaText": "START",
        "cta": "background:#FFDB00;color:#111318;border-radius:999px;font-weight:800",
        "phone": "background:#FFFFFF;border:2px solid #111318;border-radius:14px;color:#0058A3;box-shadow:none",
        "font": "display",
        "deco": "grid",
        "dc": "rgba(0,88,163,.09)"
      },
      "image": "assets/research_270102_49.jpg",
      "css": ".ik-grid{background-color:var(--c1);background-image:linear-gradient(var(--c5) 1px,transparent 1px),linear-gradient(90deg,var(--c5) 1px,transparent 1px);background-size:24px 24px}.ik-step{background:var(--c2);color:#fff;border-radius:50%;font-weight:800}.ik-cta{background:var(--c3);color:var(--c4);border-radius:999px;font-weight:800}"
    },
    {
      "id": "sty-retro-album",
      "name": "温暖胶片周记 · 奶油复古相册墙",
      "en": "Warm Analog Weekly Photo Journal",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 24,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#F9F6F0",
          "role": "阳光亚麻奶油底"
        },
        {
          "hex": "#FFFFFF",
          "role": "哑光相纸白框"
        },
        {
          "hex": "#1F1A17",
          "role": "深烘浓缩咖啡字"
        },
        {
          "hex": "#D96F42",
          "role": "赤陶暖橘标签"
        },
        {
          "hex": "#8DA399",
          "role": "鼠尾草纸片点缀"
        }
      ],
      "fonts": "温润人文衬线标题（Playfair / Georgia / 思源宋体 500–600），天数大数字与 MON–THU 标签用干净人文无衬线",
      "texture": "真实亚麻奶油纸微肌理 + 午后斜射柔和窗影与叶影 + 四周轻微 ±3° 倾角的哑光纯白小方相片、赤陶棉线日期签与鼠尾草纸签，毫无算法喧嚣的松弛私密质感",
      "phone": "Android 居中挖孔直屏暖银浅框置于视觉中央，屏内纯白极简 UI 展示双人咖啡手部合照圆角图、520 Days Together 与 MON–THU 一周迷你相片条",
      "layout": {
        "v": "上 1/4 叶影留白与衬线主标，下 3/4 居中直屏四周错落平铺 3 张白框方片与赤陶日期签",
        "h": "左 46% 衬线温暖标题与斜铺相片组，右 54% 正面直屏展示恋爱天数与周记相片条",
        "s": "直屏居中偏右，左侧紧贴海边日落白框照片与日期签形成温馨三角"
      },
      "timeline": [
        [
          "0.0–2.0s",
          "阳光亚麻底上窗边叶影轻轻飘移（lt-dappled），衬线标题「Every Day Together.」柔润淡入（mo-blur-in）"
        ],
        [
          "2.0–5.2s",
          "居中 Android 直屏安静落位，屏内「520 Days」由数字轻滚定格（mo-number-roll）"
        ],
        [
          "5.2–9.8s",
          "四周三张生活小方片依次如相册翻落般轻旋贴合（mo-card-stack），屏内 MON–THU 相片条逐格点亮"
        ],
        [
          "9.8–13.0s",
          "赤陶棉线日期签「OCT 18」轻微回弹落位，串联日常纪念仪式感"
        ],
        [
          "13.0–15.0s",
          "画面微缓定格，呈现温暖留白与清爽 CTA ≥2s"
        ]
      ],
      "motions": [
        "mo-card-stack",
        "mo-number-roll",
        "mo-blur-in",
        "mo-stagger-up"
      ],
      "terms": [
        "lt-dappled",
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "严禁混入过度饱和的霓虹粉或强对比黑框；相片素材必须自然真实且无第三方水印；切勿承诺「永不分手」等绝对化情绪文案。",
      "summary": "灵感源自低压力私密相册应用 Retro：阳光亚麻奶油底 + 柔和叶影 + 白框方形周记相片 + 赤陶纸签，把情侣倒数日拍出温柔耐久的生活感。",
      "scenes": "情侣倒数日周记小组件、恋爱日常照片墙、水印相机温暖旅行日记归档",
      "imgDesc": "Vertical 9:16 warm nostalgic analog weekly photo journal flatlay on sunlit cream linen paper (#F9F6F0) with soft afternoon leaf shadow. Terracotta eyebrow 'WEEKLY JOURNAL' and espresso serif headline 'Every Day Together.'. Centered punch-hole Android smartphone showing Couple Countdown UI with coffee hands photo, '520 Days Together', and MON-THU mini photo strip. Three tilted matte white square prints, terracotta tag 'OCT 18', sage paper tab. Zero logos.",
      "source": {
        "name": "Retro · 温暖私密周记相册 App",
        "url": "https://retro.app/"
      },
      "preview": {
        "bg": "#F9F6F0",
        "ink": "#1F1A17",
        "label": "WEEKLY JOURNAL",
        "title": "520 Days.",
        "sub": "亚麻奶油纸 · 白框周记相片",
        "ctaText": "Save Memory",
        "cta": "background:#D96F42;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid #DFD7CA;border-radius:18px;color:#1F1A17;box-shadow:0 16px 32px rgba(31,26,23,.12)",
        "font": "serif",
        "deco": "noise",
        "dc": "rgba(217,111,66,.08)"
      },
      "image": "assets/research_270102_51.jpg",
      "css": ".ra-desk{background:var(--c1);color:var(--c3)}.ra-print{background:var(--c2);padding:8px 8px 20px;box-shadow:0 12px 26px rgba(31,26,23,.11);transform:rotate(-3deg)}.ra-tag{background:var(--c4);color:#fff;border-radius:6px}"
    },
    {
      "id": "sty-moleskine-ivory",
      "name": "象牙笔记本 · 经典猩红丝带提词册",
      "en": "Classic Ivory Ruled Script Notebook",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 24,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#F6F2E8",
          "role": "经典象牙纸底"
        },
        {
          "hex": "#C8282B",
          "role": "猩红丝带书签"
        },
        {
          "hex": "#FFF1A8",
          "role": "黄油当前行高亮"
        },
        {
          "hex": "#181818",
          "role": "石墨深黑正文"
        },
        {
          "hex": "#E2DDD2",
          "role": "雅致横格细线"
        }
      ],
      "fonts": "经典书籍衬线标题（Georgia / 思源宋体 / Caslon 风格 500–600），屏内口播台词选用高可读大字号衬线正文，行高 ≥1.5",
      "texture": "真实精装象牙纸横格纹理 + 左侧深炭布纹书脊窄边 + 右上角垂直垂落的猩红缎面丝带书签 + 右下角斜入的哑光黑钢笔尖与午后柔和窗影，散发经典出版物的沉静专业感",
      "phone": "Android 居中挖孔直屏哑光石墨窄边框正面平放，屏内同款象牙横格纸底呈现口播稿，黄油色高亮带稳稳托起当前读行，配猩红 1.0x 语速胶囊与圆润录制键",
      "layout": {
        "v": "左窄炭黑书脊、右上猩红丝带垂直垂落，上留白排标题，中下居中直屏与右下笔尖平衡",
        "h": "模拟展开的精装笔记本跨页：左页排书卷气主标与丝带书签，右页居中直屏展示跟读台词",
        "s": "直屏居中占画高 74%，猩红丝带自顶部轻垂点亮右上角"
      },
      "timeline": [
        [
          "0.0–1.8s",
          "猩红丝带书签自画面顶边轻柔滑落并微摆定格（mo-ribbon-reveal），衬线主标「Read With Grace.」随之显现"
        ],
        [
          "1.8–4.8s",
          "居中 Android 直屏平稳落于横格书页上，首句台词「Welcome back,」干净呈现"
        ],
        [
          "4.8–10.5s",
          "黄油色读行高亮条丝滑扫过「Keep your eyes steady」（mo-marker-highlight），随后柔和上移引导至下一句"
        ],
        [
          "10.5–13.0s",
          "轻触切换猩红 1.0x → 1.2x 语速胶囊与字号微调，直观展现从容控速能力"
        ],
        [
          "13.0–15.0s",
          "猩红圆润录制键微脉冲提醒，标题与品牌 CTA 静稳留白 ≥2s"
        ]
      ],
      "motions": [
        "mo-ribbon-reveal",
        "mo-marker-highlight",
        "mo-blur-in",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-architectural-shadow",
        "rh-hold"
      ],
      "avoid": "严禁出现「Moleskine」商标压纹或标志；横格线对比度需保持极低（≤0.25）避免干扰口播正文；禁止塞入过多装饰文具破坏出版级留白。",
      "summary": "致敬百年经典象牙精装笔记本美学：暖象牙横格纸 + 猩红缎面丝带书签 + 黄油色高亮当前读行，把提词器拍出知识创作者与专栏作家的优雅从容感。",
      "scenes": "提词器知识口播、书评/课程创作者录制、屏幕控制阅读与写作专注时段",
      "imgDesc": "Vertical 9:16 classic ivory hardcover ruled notebook key visual (#F6F2E8) with charcoal cloth spine on left edge and scarlet satin bookmark ribbon (#C8282B) dropping from top right. Scarlet eyebrow 'SCRIPT NOTEBOOK' and refined dark serif headline 'Read With Grace.'. Centered punch-hole Android smartphone showing Teleprompter UI on ruled ivory paper with butter-yellow (#FFF1A8) highlighted line 'Keep your eyes steady', '1.0x' pill, scarlet record button. Matte black pen tip at bottom right. Zero brand logos.",
      "source": {
        "name": "Moleskine Classic 象牙笔记本装帧美学",
        "url": "https://www.moleskine.com/"
      },
      "preview": {
        "bg": "repeating-linear-gradient(180deg,transparent 0 22px,rgba(226,221,210,.75) 23px),#F6F2E8",
        "ink": "#181818",
        "label": "SCRIPT · 1.0x",
        "title": "Read Grace.",
        "sub": "象牙横格纸 · 猩红丝带书签",
        "ctaText": "Record",
        "cta": "background:#C8282B;color:#FFFFFF;border-radius:999px",
        "phone": "background:#F6F2E8;border:2px solid #181818;border-radius:16px;color:#C8282B;box-shadow:0 16px 34px rgba(24,24,24,.14)",
        "font": "serif",
        "deco": "spot",
        "dc": "rgba(255,241,168,.45)"
      },
      "image": "assets/research_270102_53.jpg",
      "css": ".mk-page{background:repeating-linear-gradient(180deg,transparent 0 27px,var(--c5) 28px),var(--c1);border-left:14px solid var(--c4)}.mk-line{background:var(--c3);padding:4px 10px;border-radius:4px;color:var(--c4)}.mk-ribbon{background:var(--c2);width:18px}"
    },
    {
      "id": "sty-ue-boom-mesh",
      "name": "防水织网音箱 · 钴蓝珊瑚波纹爆水",
      "en": "Waterproof Acoustic Mesh Splash",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 24,
      "products": [
        "cleaner",
        "hotspot"
      ],
      "palette": [
        {
          "hex": "#E8F6FA",
          "role": "日光晴空水蓝底"
        },
        {
          "hex": "#0066CC",
          "role": "电光钴蓝织网色"
        },
        {
          "hex": "#FF4A5A",
          "role": "波普珊瑚红按钮"
        },
        {
          "hex": "#FFD426",
          "role": "活力柠檬黄波带"
        },
        {
          "hex": "#0E2239",
          "role": "深海军蓝主标题"
        }
      ],
      "fonts": "紧致厚重几何无衬线（Poppins / Inter ExtraBold 800），165 Hz 关键频率等宽加粗，+ / − 巨型符号作为高识别图形视觉锤",
      "texture": "晴朗日光浅青背景 + 同心白色扩张波环 + 斜切嵌入的钴蓝编织防水音箱织物网布（lt-fabric-weave）+ 波普珊瑚红巨型 + / − 符号与柠檬黄流线弧 + 高速凝固的晶莹飞溅水花",
      "phone": "Android 居中挖孔直屏正面对齐，屏内干净白底托起钴蓝 165 Hz 圆环、对称声波条与珊瑚红 EJECT WATER 胶囊按钮，机身底部四周高速溅起清透水浪",
      "layout": {
        "v": "上 1/4 晴空标题与 + 徽章，下 3/4 居中直屏四周斜切钴蓝织网色块与飞溅水花弧",
        "h": "左 42% 深蓝大字标题、巨型 + / − 徽章与 165 Hz 频率标，右 58% 直屏底部水花爆开与织网背景",
        "s": "直屏居中放大声波圆环，四角斜切钴蓝织网与黄波带形成强力运动感"
      },
      "timeline": [
        [
          "0.0–1.6s",
          "柠檬黄弧带与钴蓝织网斜角快切入画（mo-color-wipe），大字「Clear the Wave.」高能定格"
        ],
        [
          "1.6–4.5s",
          "居中 Android 直屏浮现，同心白波环向外展开，屏内 165 Hz 进度环快速就位（mo-progress-fill）"
        ],
        [
          "4.5–9.8s",
          "按下珊瑚红 EJECT WATER 按钮触发波纹涟漪（mo-tap-ripple），对称声波柱律动，底部晶莹水珠黏连聚散并向两侧飞溅（mo-gooey-merge）"
        ],
        [
          "9.8–12.8s",
          "珊瑚红巨型 + / − 符号随低频共振弹性弹跳，直观传达音量恢复与通透感"
        ],
        [
          "12.8–15.0s",
          "水花散尽露清透亮面机身，按钮与标题稳停 ≥2s"
        ]
      ],
      "motions": [
        "mo-gooey-merge",
        "mo-progress-fill",
        "mo-color-wipe",
        "mo-tap-ripple"
      ],
      "terms": [
        "lt-fabric-weave",
        "lt-caustic-rim",
        "cam-snap-zoom",
        "rh-beat-sync"
      ],
      "avoid": "严禁出现「Ultimate Ears / UE BOOM」等第三方商标；严禁承诺「100%防水/彻底修好进水硬件」等违规夸大话术，仅表达声波辅助振动排出表面水珠；保持全亮日光感，切勿做成压抑暗黑赛博风。",
      "summary": "借鉴户外防水音箱的明快工业基因：晴空浅青 + 钴蓝编织网布 + 波普珊瑚红 + / − 徽章 + 柠檬黄波带与高速爆溅水花，让扬声器清洁焕发清爽阳光运动力。",
      "scenes": "扬声器清洁高频点击爽感首帧、户外夏日防水场景投放、个人热点高活跃信号活力版",
      "imgDesc": "Vertical 9:16 bright outdoor waterproof acoustic speaker app key visual on luminous aqua-sky background (#E8F6FA) with concentric white wave rings. Tactile cobalt-blue (#0066CC) woven speaker fabric mesh panels framing corners, giant matte coral-red (#FF4A5A) '+' and '−' pop-art symbols, sweeping lemon-yellow (#FFD426) wave arc. Centered punch-hole Android smartphone showing Speaker Cleaner UI ('165 Hz', blue soundwave bars, coral 'EJECT WATER' pill) with sparkling high-speed water droplets bursting around bottom speaker. Zero logos.",
      "source": {
        "name": "Ultimate Ears 户外防水织网音箱美学",
        "url": "https://www.ultimateears.com/"
      },
      "preview": {
        "bg": "linear-gradient(135deg,#E8F6FA 0%,#D3EFF8 100%)",
        "ink": "#0E2239",
        "label": "WATERPROOF · 165 Hz",
        "title": "Clear Wave.",
        "sub": "钴蓝织网 · 珊瑚波普 · 日光爆水",
        "ctaText": "EJECT WATER",
        "cta": "background:#FF4A5A;color:#FFFFFF;border-radius:999px;font-weight:800",
        "phone": "background:#FFFFFF;border:2px solid #0066CC;border-radius:18px;color:#0066CC;box-shadow:0 16px 32px rgba(0,102,204,.2)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(0,102,204,.16)"
      },
      "image": "assets/research_270102_54.jpg",
      "css": ".ue-mesh{background-color:var(--c2);background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.14) 0 2px,transparent 2px 6px),repeating-linear-gradient(-45deg,rgba(0,0,0,.18) 0 2px,transparent 2px 6px)}.ue-cta{background:var(--c3);color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-figjam-canvas",
      "name": "无限点阵画布 · 彩标路径连线",
      "en": "Dot-Grid Collaborative Flow",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 25,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#F7F7F5",
          "role": "暖白点阵底"
        },
        {
          "hex": "#9747FF",
          "role": "协同紫罗兰"
        },
        {
          "hex": "#7EE081",
          "role": "青柠绿标签"
        },
        {
          "hex": "#FFD84D",
          "role": "明黄靶标"
        },
        {
          "hex": "#FF8FA3",
          "role": "珊瑚粉卡片"
        },
        {
          "hex": "#1E1E1E",
          "role": "墨黑标题"
        }
      ],
      "fonts": "几何无衬线 ExtraBold（Inter / Plus Jakarta Sans 800）大标题 72–96px；点位编号 01/02/03 与 120 ms 用等宽数字 tabular-nums",
      "texture": "无限延伸的暖白点阵画布（#F7F7F5 + 24px 间距浅灰圆点）；周围散布紫/黄/青柠/珊瑚四色圆角微卡片、细黑描边光标指针与弯曲虚线贝塞尔引导箭头；明亮干净的日光平光质感",
      "phone": "Android 居中挖孔直屏直板机正面居中，屏幕白底显示 01→02→03 三枚彩色圆形触控靶点、虚线路径、120 ms 间隔胶囊与墨黑 START 按钮",
      "layout": {
        "v": "（点击器概念参考，实际投放严格仅做 16:9 横版）上 1/4 紫色眉标 + 巨型黑字标题，下 3/4 直屏手机居中，两侧各 3 枚彩标卡以虚线箭头指向手机",
        "h": "左 42% 超大两行黑字标题 + 紫/黄/青柠三步说明卡片纵排；右 58% 点阵白板画布展开直屏手机与横向路径连线（01→02→03）",
        "s": "手机居中，四角分布紫/黄/青柠/珊瑚四色标签以弧形虚线指向中心"
      },
      "timeline": [
        [
          "0–2s",
          "暖白点阵画布铺开，紫色 AUTO FLOW 胶囊与墨黑标题「MAP. TAP.」弹性落位（mo-spring-pop）"
        ],
        [
          "2–5s",
          "直屏手机入场，01/02/03 三枚彩色靶标圆点依次弹出并用虚线贝塞尔箭头串联（mo-stroke-draw）"
        ],
        [
          "5–12s",
          "光标沿曲线磁吸滑动到各点位（mo-magnetic-snap），外围彩标同步高亮提示间隔 120 ms 与重复执行参数"
        ],
        [
          "12–15s",
          "拉远展现完整白板路径逻辑，点击底部墨黑 START 键产生柔和涟漪"
        ],
        [
          "15–17s",
          "品牌图标与简洁 CTA 静稳停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-magnetic-snap",
        "mo-stroke-draw",
        "mo-spring-pop",
        "mo-tap-ripple"
      ],
      "terms": [
        "cam-bezier-follow",
        "cam-static-lock",
        "lt-soft-shadow",
        "rh-beat-sync"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版（9:16 样图仅作视觉风格概念参考）；严禁任何游戏外挂、社媒点赞、刷量或领金币暗示；严禁出现 Figma / FigJam 商标 Logo；勿把彩卡做成凌乱便利贴文字墙，保持清晰路径连线逻辑。",
      "summary": "暖白无限点阵画布 + 四色轻量节点小卡 + 虚线贝塞尔路径箭头 + 编号光标，直观清爽地讲透自动化点击多点路径，完全告别暗黑极客与键盘同质化。",
      "scenes": "点击器 16:9 横版多点位自动化教学、提词器结构化分段脚本展示、轻量协作效率风",
      "imgDesc": "Vertical 9:16 bright infinite collaborative dot-grid whiteboard canvas (#F7F7F5) key visual with floating rounded badges in violet (#9747FF), lime (#7EE081), sunny yellow (#FFD84D), and coral pink (#FF8FA3) linked by curved dashed arrows and numbered cursor pointers (01, 02, 03). Centered flat-screen punch-hole Android smartphone showing Auto Clicker path UI (01->02->03, 120 ms, START). Headline 'MAP. TAP.' with violet eyebrow 'AUTO FLOW'. No logos, no game cues.",
      "source": {
        "name": "Figma FigJam 协作画布美学",
        "url": "https://www.figma.com/figjam/"
      },
      "preview": {
        "bg": "#F7F7F5",
        "ink": "#1E1E1E",
        "label": "AUTO FLOW · DOT GRID",
        "title": "MAP. TAP.",
        "sub": "无限点阵画布 · 彩标连线",
        "ctaText": "START",
        "cta": "background:#1E1E1E;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #1E1E1E;border-radius:16px;color:#9747FF;box-shadow:0 14px 28px rgba(30,30,30,.12)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(30,30,30,.11)"
      },
      "image": "assets/research_270102_55.jpg",
      "css": ".fj-grid{background-color:var(--c1);background-image:radial-gradient(rgba(30,30,30,.12) 1.5px,transparent 1.5px);background-size:22px 22px}.fj-pin{border-radius:999px;font-weight:800;box-shadow:0 8px 18px rgba(30,30,30,.12)}.fj-cta{background:var(--c6);color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-glossier-blush",
      "name": "极简婴儿粉 · 漆红贴纸画报",
      "en": "Minimalist Blush Editorial",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 25,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FBE1E1",
          "role": "婴儿粉底"
        },
        {
          "hex": "#FFFFFF",
          "role": "瓷白贴纸卡"
        },
        {
          "hex": "#E03131",
          "role": "漆红点缀"
        },
        {
          "hex": "#111111",
          "role": "墨黑斜体字"
        },
        {
          "hex": "#E8D5D5",
          "role": "柔雾阴影边"
        }
      ],
      "fonts": "自信高对比无衬线斜体（Helvetica / Inter Black Italic）标题 68–84px；数字天数 112px 粗斜体；辅助英文大写拉开字距 0.14em",
      "texture": "天鹅绒般哑光婴儿粉纯色底（#FBE1E1）+ 极柔和顶部柔光；周围点缀 2 枚镂空纯白拍立得相框贴纸、两颗微型光泽漆红立体爱心与一枚极细红色圆形纪念日印章，克制留白、高级时尚不甜腻",
      "phone": "Android 居中挖孔直屏直板机正面居中，纯白屏幕中央一枚漆红爱心 + 巨型黑色斜体天数「365」+「DAYS TOGETHER」与浅粉圆角胶囊「NEXT DATE」",
      "layout": {
        "v": "上 1/4 细字距眉标 + 黑色粗斜体主标（末尾带一颗漆红句点），下 3/4 手机居中，左右错落白色镂空相框与红色圆戳",
        "h": "左 46% 婴儿粉大留白与斜体宣言文案 + 红色圆戳；右 54% 手机与轻微斜置的白色拍立得相框叠层",
        "s": "手机居中占据视觉核心，两枚白色相框与迷你漆红爱心做对角轻平衡"
      },
      "timeline": [
        [
          "0–2s",
          "柔和婴儿粉画布渐明，黑色粗斜体「Every Day.」连同漆红句点利落淡入（mo-blur-in）"
        ],
        [
          "2–5s",
          "直屏手机平稳上浮，左右纯白拍立得相框轻盈错峰贴入（mo-card-stack）"
        ],
        [
          "5–10s",
          "屏内恋爱天数由 358 快速滚动定格到 365（mo-number-roll），红心轻微脉动"
        ],
        [
          "10–13s",
          "右下角漆红圆形纪念日印章清脆盖落回弹（mo-journal-stamp）"
        ],
        [
          "13–15s",
          "轻点 NEXT DATE 胶囊预览下一纪念日，画面静稳停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-number-roll",
        "mo-journal-stamp",
        "mo-card-stack",
        "mo-blur-in"
      ],
      "terms": [
        "lt-soft-shadow",
        "cam-tilt-card",
        "rh-hold"
      ],
      "avoid": "严禁出现 Glossier 等第三方美妆商标或文案；红色仅用于句点、小爱心与圆戳，切忌铺成大面积正红破坏粉白高级感；装饰贴纸控制在 4 件以内保持杂志留白。",
      "summary": "高定美妆画报级极简粉白美学：大面积哑光婴儿粉 + 瓷白贴纸卡 + 自信粗斜体黑字与一抹漆红点缀，浪漫高级又年轻清爽，区别于常规手账拼贴。",
      "scenes": "情侣倒数日高审美年轻女性向投放、纪念日卡片分享、水印相机轻复古日常记录",
      "imgDesc": "Vertical 9:16 minimalist baby-pink (#FBE1E1) beauty-editorial poster key visual. Bold black italic sans-serif headline 'Every Day.' with a lacquer-red dot, eyebrow 'LOVE COUNTER'. Centered punch-hole Android smartphone showing crisp white Couple Countdown UI ('365', 'DAYS TOGETHER', red heart, 'NEXT DATE' soft-pink pill). Framed sparingly by two pure-white cut-out polaroid frames, two tiny glossy lacquer-red heart stickers, and one minimalist red circular date stamp. Zero logos.",
      "source": {
        "name": "Glossier 极简美妆画报视觉",
        "url": "https://www.glossier.com/"
      },
      "preview": {
        "bg": "#FBE1E1",
        "ink": "#111111",
        "label": "LOVE COUNTER",
        "title": "Every Day.",
        "sub": "婴儿粉 · 粗斜体 · 漆红戳",
        "ctaText": "NEXT DATE",
        "cta": "background:#E03131;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid #111111;border-radius:18px;color:#E03131;box-shadow:0 16px 34px rgba(17,17,17,.12)",
        "font": "display"
      },
      "image": "assets/research_270102_57.jpg",
      "css": ".gl-bg{background:var(--c1)}.gl-title{font-weight:900;font-style:italic;letter-spacing:-.025em;color:var(--c4)}.gl-stamp{border:1.5px solid var(--c3);color:var(--c3);border-radius:50%;letter-spacing:.12em}"
    },
    {
      "id": "sty-newyorker-press",
      "name": "象牙刊印 · 文学衬线提词稿",
      "en": "Ivory Literary Press",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 25,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FAF7F0",
          "role": "象牙未涂布纸"
        },
        {
          "hex": "#121212",
          "role": "浓墨黑字"
        },
        {
          "hex": "#C81D25",
          "role": "刊头绯红"
        },
        {
          "hex": "#DDD7CC",
          "role": "发丝细线"
        },
        {
          "hex": "#6E6A63",
          "role": "铅灰注脚"
        }
      ],
      "fonts": "经典文学衬线（Caslon / Georgia / 思源宋体）主标 58–72px 与口播正文 40px；眉标无衬线全大写字距 0.16em 配绯红小圆点",
      "texture": "暖象牙未涂布纸张纤维微噪点 + 严格 0px 直角出版结构 + 四角极细 0.5px 裁切对位标线与横向发丝分隔线，克制且具权威阅读感",
      "phone": "Android 居中挖孔直屏直板机正面居中，屏内与底纸同色象牙白提词界面，当前朗读行以浓墨黑大字加左侧 3px 绯红竖杠突出，上下行降为柔和铅灰",
      "layout": {
        "v": "上 1/4 左对齐绯红小圆点眉标 + 文学衬线主标题；下 3/4 手机居中，四周极细裁切角标收框",
        "h": "左 44% 杂志封面式左对齐大标题 + 出版栏线说明；右 56% 手机展示竖向滚动的文学衬线台词",
        "s": "手机居中，上下两条发丝横线夹住绯红高亮朗读行作为视觉焦点"
      },
      "timeline": [
        [
          "0–2s",
          "四角裁切标线与横向发丝细线优雅绘出（mo-stroke-draw），绯红小点亮起"
        ],
        [
          "2–5s",
          "经典衬线主标「Read with poise.」平稳显现（mo-blur-in），手机轻柔投影落位"
        ],
        [
          "5–12s",
          "屏内提词台词如印刷铅字般匀速上移，当前朗读行精准对齐左侧绯红竖杠并由铅灰变为浓墨黑"
        ],
        [
          "12–15s",
          "展示语速微调与字号清晰的从容口播节奏"
        ],
        [
          "15–17s",
          "绯红小点旁收束简洁 CTA，静稳停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-mask-wipe",
        "mo-stroke-draw",
        "mo-blur-in",
        "mo-stagger-up"
      ],
      "terms": [
        "cam-static-lock",
        "lt-paper-drop",
        "rh-hold"
      ],
      "avoid": "严禁出现 The New Yorker 等任何真实杂志名称、刊头字体徽标或插画角色；切忌圆润糖果气泡或荧光霓虹色破坏刊印庄重感；非拉丁语种须替换为对应语种的高清晰衬线体。",
      "summary": "百年文学期刊式克制排版：暖象牙未涂布纸 + 发丝横线与直角裁切标 + 权威文学衬线 + 外科手术般精准的一抹绯红，让提词器自带主持人与专栏作家般的从容气质。",
      "scenes": "提词器知识博主/播客/演讲口播投放、屏幕控制深度阅读专注模式",
      "imgDesc": "Vertical 9:16 classic literary magazine print-editorial Teleprompter key visual on warm uncoated ivory archival paper (#FAF7F0) with hairline ink divider rules (#DDD7CC) and 0px square crop marks. Eyebrow 'SCRIPT EDITION' with a crimson-red dot (#C81D25), refined serif headline 'Read with poise.' in ink black (#121212). Centered flat-screen punch-hole Android smartphone showing matching ivory Teleprompter UI with highlighted active serif line 'Speak clearly.' marked by a thin crimson left bar. Zero logos.",
      "source": {
        "name": "The New Yorker 经典刊印版式美学",
        "url": "https://www.newyorker.com/"
      },
      "preview": {
        "bg": "#FAF7F0",
        "ink": "#121212",
        "label": "SCRIPT EDITION",
        "title": "Read with poise.",
        "sub": "象牙刊印 · 文学衬线 · 绯红杠",
        "ctaText": "READ SCRIPT",
        "cta": "background:#C81D25;color:#FFFFFF;border-radius:0",
        "phone": "background:#FAF7F0;border:1.5px solid #121212;border-radius:10px;color:#121212;box-shadow:0 12px 26px rgba(18,18,18,.12)",
        "font": "serif",
        "deco": "noise"
      },
      "image": "assets/research_270102_59.jpg",
      "css": ".ny-paper{background:var(--c1);color:var(--c2);font-family:Georgia,'Times New Roman',serif}.ny-rule{border-top:1px solid var(--c4)}.ny-active{border-left:3px solid var(--c3);padding-left:14px;color:var(--c2)}"
    },
    {
      "id": "sty-crystal-dome",
      "name": "透明声学穹顶 · 冰晶水波共振",
      "en": "Crystal Acoustic Dome",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 25,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#EEF6FA",
          "role": "晴透冰白底"
        },
        {
          "hex": "#FFFFFF",
          "role": "玻璃高光白"
        },
        {
          "hex": "#0EA5E9",
          "role": "晴空波光蓝"
        },
        {
          "hex": "#2DD4BF",
          "role": "冰青水波色"
        },
        {
          "hex": "#1E293B",
          "role": "钛银深墨字"
        }
      ],
      "fonts": "清爽现代无衬线（Inter Bold 700）主标题 64–76px；频率读数 165 Hz 等宽加粗 tabular-nums；眉标大写间距 0.14em 晴空蓝",
      "texture": "明亮通透的晴透冰白摄影棚渐变背景（#EEF6FA → #DCEEF7）+ 吹制透明玻璃声学穹顶与拉丝银白圆形底座，穹顶内部折射出层层湖蓝与冰青同心声波涟漪；底部悬浮晶莹微水珠带真实高光折射",
      "phone": "银白边框 Android 居中挖孔直屏直板机正面居中，洁白界面展现发光的晴空蓝同心圆声波环、加粗 165 Hz 与冰青→晴空蓝渐变胶囊按钮 CLEAR WAVE",
      "layout": {
        "v": "上 1/4 蓝标眉标 + 深墨主标题，下 3/4 透明玻璃穹顶包裹居中直屏手机，底沿晶莹微水珠对称向外飞散",
        "h": "左 40% 清爽标题 + 165 Hz 参数说明卡；右 60% 透明穹顶与直屏手机居中，声波涟漪横向扩散",
        "s": "透明穹顶圆形轮廓居正中框住手机，底部微水珠形成柔和反射地平线"
      },
      "timeline": [
        [
          "0–2s",
          "晴透冰白光影渐亮，透明玻璃穹顶边缘高光掠过，主标「Pure Resonance.」柔焦浮现（mo-blur-in）"
        ],
        [
          "2–5s",
          "直屏手机平稳入镜，屏内与穹顶同步泛起晴空蓝/冰青双色同心涟漪"
        ],
        [
          "5–12s",
          "频率数字升至 165 Hz（mo-number-roll），水波折射滤波器缓慢律动（mo-liquid-displace），微水珠从手机底部扬声器处轻盈飞溅"
        ],
        [
          "12–15s",
          "水珠散尽，玻璃穹顶澄澈归静，显示 CLEAR WAVE 完成态提示"
        ],
        [
          "15–17s",
          "渐变蓝青胶囊 CTA 静稳停留 ≥2s"
        ]
      ],
      "motions": [
        "mo-liquid-displace",
        "mo-number-roll",
        "mo-blur-in",
        "mo-progress-fill"
      ],
      "terms": [
        "lt-glass-caustic-dome",
        "lt-caustic-rim",
        "cam-push-in",
        "rh-hold"
      ],
      "avoid": "严禁出现 Harman Kardon / Aura 等任何第三方音响品牌商标；严禁承诺「100%防水/彻底修复进水主板」等违规话术，仅表达声波辅助振动排出表面水珠；保持通透亮白色调，切勿做成压抑暗黑风。",
      "summary": "雕塑级吹制透明玻璃声学穹顶 + 湖蓝冰青同心声波折射 + 晴透日光微水珠，把扬声器排水清洁做出高端家居音响般清澈治愈的工业高级感。",
      "scenes": "扬声器清洁高端信任感与清爽品牌片、屏幕控制纯净声景/白噪音辅助展示",
      "imgDesc": "Vertical 9:16 luminous transparent blown-glass acoustic dome key visual on icy sky-white studio gradient (#EEF6FA). Clear glass dome on a brushed pale-silver base refracts serene concentric sky-blue (#0EA5E9) and crystal aqua (#2DD4BF) sound ripples behind a centered silver-white punch-hole Android smartphone showing Speaker Cleaner UI ('165 Hz', 'CLEAR WAVE' aqua-blue pill). Sparkling micro water droplets arc gently from bottom edge. Headline 'Pure Resonance.' above. Zero logos.",
      "source": {
        "name": "Harman Kardon Aura 透明声学雕塑美学",
        "url": "https://www.harmankardon.com/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#EEF6FA 0%,#DCEEF7 100%)",
        "ink": "#1E293B",
        "label": "ACOUSTIC WAVE · 165 Hz",
        "title": "Pure Resonance.",
        "sub": "透明玻璃穹顶 · 冰青声波",
        "ctaText": "CLEAR WAVE",
        "cta": "background:linear-gradient(90deg,#2DD4BF,#0EA5E9);color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #CBD5E1;border-radius:18px;color:#0EA5E9;box-shadow:0 16px 36px rgba(14,165,233,.18)",
        "font": "display"
      },
      "image": "assets/research_270102_60.jpg",
      "css": ".cd-dome{border:1px solid rgba(255,255,255,.85);border-radius:50% 50% 18px 18px;background:radial-gradient(circle at 50% 35%,rgba(45,212,191,.18),rgba(14,165,233,.1) 55%,rgba(255,255,255,.38) 100%);box-shadow:inset 0 2px 18px rgba(255,255,255,.9),0 24px 48px rgba(14,165,233,.12)}.cd-cta{background:linear-gradient(90deg,var(--c4),var(--c3));color:#fff;border-radius:999px}"
    },
    {
      "id": "sty-mondaine-sbb",
      "name": "瑞士铁路时钟 · 红圆盘节拍表",
      "en": "Swiss Railway Precision Dial",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 26,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#EAECEF",
          "role": "站台雾灰瓷砖底"
        },
        {
          "hex": "#FAFAFA",
          "role": "哑光纯白表盘"
        },
        {
          "hex": "#141414",
          "role": "墨黑矩形刻度"
        },
        {
          "hex": "#E30613",
          "role": "铁路信号红圆盘指针"
        },
        {
          "hex": "#D5D9DF",
          "role": "拉丝银金属边框"
        }
      ],
      "fonts": "瑞士新无衬线（Helvetica Neue / Inter Bold 700）主标题 64–76px；频率读数 120 等宽加粗 tabular-nums；标签全大写字距 0.14em",
      "texture": "明亮晨光斜射的站台哑光白灰瓷砖网格背景（#EAECEF）+ 巨大极简瑞士铁路时钟表盘底图（无数字、仅粗黑长短矩形刻度与红圆盘信号指针），零多余装饰与噪点",
      "phone": "拉丝银金属边框 Android 居中挖孔直屏直板机正面居中，纯白界面中央呈现同心圆黑刻度表盘、红色圆盘指针、加粗 tabular-nums 读数 120 TAP/MIN 及单枚信号红圆按钮 START",
      "layout": {
        "v": "上 1/4 大写无衬线主标 PRECISION，下 3/4 巨大白色圆表盘托起居中直屏手机，右侧探出红圆盘指针形成视觉呼应（注：点击器 9:16 仅作概念参考）",
        "h": "左 42% 瑞士网格左对齐主标与节拍参数说明卡；右 58% 大表盘半出画托起直屏手机，红指针随节拍精准停顿步进（实投 16:9 必选）",
        "s": "表盘圆环居正中框住手机，单枚红按钮与外圈红圆盘形成极简几何平衡"
      },
      "timeline": [
        [
          "0–2s",
          "站台晨光渐亮，外圈黑刻度依次落位，红圆盘指针停于 12 点位蓄力，主标 PRECISION 利落切入（mo-mask-wipe）"
        ],
        [
          "2–5s",
          "直屏手机正面居中落位，屏内表盘与外盘刻度同频对齐，显示 120 TAP / MIN"
        ],
        [
          "5–11s",
          "轻触信号红 START 圆按钮触发细红点击涟漪（mo-tap-ripple），红圆盘指针按 Stop2go 律动疾走并在 12 点位短暂停顿蓄力再跳格（mo-stop2go-hand）"
        ],
        [
          "11–14s",
          "数字从 60 稳步滚动定格至 120（mo-number-roll），强调稳定可预期节拍"
        ],
        [
          "14–16s",
          "画面收稳，信号红按钮与 PRECISION 标题定格停留 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-stop2go-hand",
        "mo-tap-ripple",
        "mo-number-roll",
        "mo-mask-wipe"
      ],
      "terms": [
        "cam-static-lock",
        "lt-soft-shadow",
        "rh-hold",
        "rh-beat-sync"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版（本 9:16 样图仅作视觉风格概念参考）；严禁出现 Mondaine / SBB 等第三方商标 Logo；严禁任何游戏挂机、社媒刷赞、抢票或领金币暗示；严禁「免费/最快/100%」等夸大承诺。",
      "summary": "致敬 1944 年瑞士联邦铁路车站钟设计语言：站台雾灰瓷砖 + 纯白极简表盘 + 墨黑矩形刻度 + 标志性信号红圆盘指针，把点击器的毫秒稳态做出传世工业美学。",
      "scenes": "自动点击器精准定时与节拍演示（实投 16:9）、提词器匀速控速辅助视觉",
      "imgDesc": "Vertical 9:16 bright daylight studio product poster inspired by 1944 Swiss Federal Railway clock design. Cool-gray ceramic station tile background (#EAECEF), large matte-white minimalist clock dial with sharp black baton ticks (#141414) and iconic signal-red paddle hand (#E30613). Centered silver punch-hole Android smartphone displaying auto-clicker dial UI ('120 TAP / MIN', red circle 'START'). Header 'PRECISION'. Zero brand logos.",
      "source": {
        "name": "Mondaine Official Swiss Railways Clock",
        "url": "https://www.mondaine.com/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#F2F4F7 0%,#E5E8EC 100%)",
        "ink": "#141414",
        "label": "SWISS RAIL · STOP2GO",
        "title": "PRECISION",
        "sub": "纯白表盘 · 信号红圆盘指针",
        "ctaText": "START",
        "cta": "background:#E30613;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FAFAFA;border:2px solid #D5D9DF;border-radius:18px;color:#141414;box-shadow:0 16px 34px rgba(20,20,20,.14)",
        "font": "display",
        "deco": "grid",
        "dc": "rgba(20,20,20,.08)"
      },
      "image": "assets/research_270102_61.jpg",
      "prompts": {
        "overview": "瑞士铁路时钟 · 红圆盘节拍表（sty-mondaine-sbb）｜适配点击器（主，实投 16:9）/ 提词器｜色板 #EAECEF / #FAFAFA / #141414 / #E30613 / #D5D9DF｜无任何第三方品牌 Logo，聚焦稳态定时与精准节拍表达。",
        "imagePrompt": "Vertical 9:16 bright daylight studio product poster inspired by iconic 1944 Swiss Federal Railway station clock design. Clean matte cool-gray ceramic station tile background (#EAECEF) with crisp soft sunlight shadow. Large matte-white clock dial behind a centered flat-edge brushed-silver punch-hole Android smartphone, bold black rectangular baton ticks (#141414), vibrant signal-red circular paddle hand (#E30613). Screen shows '120', 'TAP / MIN', and red round 'START' button with tiny tap ripple ring. Header 'PRECISION'. Zero trademarks or logos.",
        "videoPrompt": "按「瑞士铁路时钟 · 红圆盘节拍表（sty-mondaine-sbb）」制作自动点击器 16:9 横版投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #EAECEF/#FAFAFA/#141414/#E30613/#D5D9DF；左 42% 瑞士网格左对齐标题与参数卡，右 58% 大表盘托起 Android 居中挖孔直屏；使用 mo-stop2go-hand + mo-tap-ripple + mo-number-roll，配合清脆机械滴答音效。严禁任何游戏/刷量暗示及第三方商标。",
        "codeSnippet": ":root{--tile:#EAECEF;--dial:#FAFAFA;--ink:#141414;--red:#E30613;--bezel:#D5D9DF}\n.sbb-hand{width:3px;height:42%;background:var(--red);transform-origin:bottom center;position:relative}\n.sbb-hand::after{content:'';position:absolute;top:-7px;left:-6.5px;width:16px;height:16px;border-radius:50%;background:var(--red)}"
      }
    },
    {
      "id": "sty-papier-stripes",
      "name": "英伦条纹信笺 · 纪念日礼盒本",
      "en": "Heritage Stripe Stationery",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 26,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FCF9F2",
          "role": "100gsm 暖象牙棉纸底"
        },
        {
          "hex": "#6D8F73",
          "role": "鼠尾草绿竖条纹"
        },
        {
          "hex": "#D97A73",
          "role": "陶土玫瑰粉条纹"
        },
        {
          "hex": "#EFC563",
          "role": "黄油暖黄条纹"
        },
        {
          "hex": "#263B59",
          "role": "英伦经典海军蓝"
        }
      ],
      "fonts": "优雅编辑衬线（Playfair Display / Georgia Regular & Bold）主标 58–72px；纪念日大数字 84px tabular-nums 海军蓝；小标大写 12px 字距 0.16em",
      "texture": "真实细腻的 100gsm 暖象牙未涂布棉纸肌理（#FCF9F2）叠加英伦复古宽窄垂直彩条纹（鼠尾草绿/陶土粉/黄油黄/海军蓝）+ 拉丝烫金双细线礼盒边（#C5A059）+ 午后斜射窗影，手机底角微微探出米白缎面书签丝带",
      "phone": "香槟银金属边框 Android 居中挖孔直屏直板机正面居中，屏内顶部延续同款竖彩条纹页眉，主体为象牙双金线信笺卡：衬线标题 OUR DAYS、陶土粉手绘细线爱心、超大海军蓝 520 DAYS TOGETHER 与胶囊卡 NEXT DATE · 14 FEB",
      "layout": {
        "v": "满幅英伦竖条纹象牙棉纸配金箔细边框，居中直屏手机，右下角轻探一条米白缎面丝带",
        "h": "左 40% 象牙纯白金线框承载情侣标题与倒数日参数，右 60% 满版复古彩条衬托直屏手机与斜射窗影",
        "s": "金线矩形内框居中，竖条纹上下贯通贯穿，手机置中留白通透"
      },
      "timeline": [
        [
          "0–2s",
          "午后暖阳斜影扫过象牙棉纸，四色复古竖条纹自上而下优雅展开（mo-mask-wipe）"
        ],
        [
          "2–5s",
          "金线礼盒框勾勒入场（mo-stroke-draw），居中 Android 直屏手机柔和浮现，丝带书签轻垂滑落"
        ],
        [
          "5–10s",
          "陶土粉手绘爱心自绘成形，数字优雅滚动定格于 520 DAYS TOGETHER（mo-number-roll）"
        ],
        [
          "10–13s",
          "底部象牙胶囊卡提示下一纪念日 NEXT DATE · 14 FEB，背景光影微缓流动"
        ],
        [
          "13–15s",
          "镜头微推收稳，保持温暖精致的礼盒静止画面 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-stroke-draw",
        "mo-number-roll",
        "mo-mask-wipe",
        "mo-ribbon-reveal"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-architectural-shadow",
        "lt-golden-hour",
        "rh-hold"
      ],
      "avoid": "严禁出现 Papier 或其他文具品牌商标；保持柔和复古低饱和度英伦色调，切勿加刺眼霓虹荧光或杂乱贴纸；日期与天数实投需随目标地区习惯本地化。",
      "summary": "借鉴伦敦精品文具品牌 Papier 标志性复古竖条纹美学：暖象牙棉纸 + 鼠尾草绿/陶土粉/黄油黄/海军蓝竖条 + 烫金细框与缎面丝带，把情侣倒数日拍成值得珍藏的精装礼盒本。",
      "scenes": "情侣倒数日品牌调性片与纪念日卡片展示、水印相机温暖文艺旅拍边框方向",
      "imgDesc": "Vertical 9:16 editorial flat-lay poster on tactile ivory cotton paper (#FCF9F2) with vintage vertical heritage stripes in sage green (#6D8F73), dusty terracotta rose (#D97A73), buttercream yellow (#EFC563), and classic navy (#263B59). Thin brushed gold foil border (#C5A059), warm diagonal window sunlight. Centered champagne-silver punch-hole Android phone with matching striped header, serif 'OUR DAYS', hand-drawn rose heart, '520 DAYS TOGETHER', 'NEXT DATE · 14 FEB' pill, cream ribbon peeking underneath. Zero logos.",
      "source": {
        "name": "Papier London Stationery",
        "url": "https://www.papier.com/"
      },
      "preview": {
        "bg": "repeating-linear-gradient(90deg,#FCF9F2 0 18px,#6D8F73 18px 32px,#FCF9F2 32px 50px,#D97A73 50px 64px,#FCF9F2 64px 82px,#EFC563 82px 96px,#FCF9F2 96px 114px,#263B59 114px 128px)",
        "ink": "#263B59",
        "label": "HERITAGE STATIONERY",
        "title": "OUR DAYS",
        "sub": "复古彩条棉纸 · 烫金细线",
        "ctaText": "520 DAYS",
        "cta": "background:#FCF9F2;color:#263B59;border:1.5px solid #C5A059;border-radius:999px",
        "phone": "background:#FCF9F2;border:2px solid #C5A059;border-radius:18px;color:#263B59;box-shadow:0 16px 34px rgba(38,59,89,.18)",
        "font": "serif"
      },
      "image": "assets/research_270102_63.jpg",
      "prompts": {
        "overview": "英伦条纹信笺 · 纪念日礼盒本（sty-papier-stripes）｜适配情侣倒数日（主）/ 水印相机｜色板 #FCF9F2 / #6D8F73 / #D97A73 / #EFC563 / #263B59｜拉丝金边 #C5A059，无第三方商标，温暖礼盒感极强。",
        "imagePrompt": "Vertical 9:16 bright luxury stationery editorial flat-lay poster on 100gsm ivory cotton paper (#FCF9F2) patterned with vintage vertical heritage stripes in sage green (#6D8F73), dusty terracotta rose (#D97A73), buttercream yellow (#EFC563), and classic navy blue (#263B59), framed by hairline brushed gold foil (#C5A059) with soft morning window shadow. Centered champagne-silver punch-hole Android smartphone showing ivory double-gold-bordered countdown UI: serif 'OUR DAYS', fine rose heart line, bold navy '520', 'DAYS TOGETHER', and pill 'NEXT DATE · 14 FEB', cream satin ribbon peeking beneath. Zero logos.",
        "videoPrompt": "按「英伦条纹信笺 · 纪念日礼盒本（sty-papier-stripes）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #FCF9F2/#6D8F73/#D97A73/#EFC563/#263B59 与烫金 #C5A059；搭配 mo-stroke-draw + mo-number-roll + mo-ribbon-reveal；9:16 竖条纹满幅配居中手机，16:9 左象牙信笺文案右彩条手机，1:1 方形礼盒金框居中。",
        "codeSnippet": ":root{--paper:#FCF9F2;--sage:#6D8F73;--rose:#D97A73;--butter:#EFC563;--navy:#263B59;--gold:#C5A059}\n.ps-stripes{background:repeating-linear-gradient(90deg,var(--paper) 0 36px,var(--sage) 36px 64px,var(--paper) 64px 100px,var(--rose) 100px 128px,var(--paper) 128px 164px,var(--butter) 164px 192px,var(--paper) 192px 228px,var(--navy) 228px 256px)}"
      }
    },
    {
      "id": "sty-grammarly-mint",
      "name": "薄荷绿校准线 · 清透口播校对稿",
      "en": "Mint Editorial Coach",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 26,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FFFFFF",
          "role": "纯白精稿纸底"
        },
        {
          "hex": "#F9FAFB",
          "role": "微灰卡片叠层"
        },
        {
          "hex": "#E3E6E8",
          "role": "1px 细灰框线"
        },
        {
          "hex": "#027E6F",
          "role": "深翡翠主强调绿"
        },
        {
          "hex": "#19CFA3",
          "role": "活力薄荷校准线"
        },
        {
          "hex": "#232627",
          "role": "柔炭黑正文墨色"
        }
      ],
      "fonts": "高可读人性化无衬线（Inter SemiBold / Medium）口播正文 44–56px；辅句浅灰 #6B6F76；语速指标 130 WPM 等宽 tabular-nums；页眉大写字距 0.14em",
      "texture": "极致清透的纯白桌面编辑纸层叠构图（#FFFFFF / #F9FAFB），配 1px 细灰几何参考线框与晨光斜影；右上角轻探一张半透明薄荷绿勾选校准卡，视觉轻盈知性、零阅读负担",
      "phone": "银白边框 Android 居中挖孔直屏直板机正面居中，顶部薄荷绿分段阅读进度条，上下灰化占位辅句 Take a steady breath.，中央高对比炭黑主句 Speak with calm clarity. 配平滑薄荷绿下划线与深翡翠胶囊徽章 PACE，底部极简翡翠绿录制圆环与 130 WPM",
      "layout": {
        "v": "上部极简双行页眉 TELEPROMPTER / 01 PACE & FLOW，中部叠层白纸托起居中直屏手机，右上角探出薄荷绿勾标卡片",
        "h": "左 42% 纸白编辑栏呈现标题与薄荷绿校准下划线卖点；右 58% 层叠文稿托起直屏手机展示口播跟读与录制态",
        "s": "方形细框构图，手机与后置薄荷对勾卡形成简洁错层"
      },
      "timeline": [
        [
          "0–2s",
          "层叠白纸随晨光错峰微浮入场（mo-stagger-up），右上角薄荷绿校准卡轻盈滑出"
        ],
        [
          "2–5s",
          "直屏手机居中就位，顶部薄荷进度条平稳推进，上下辅句柔和退灰"
        ],
        [
          "5–11s",
          "中央主句逐词点亮清晰聚焦，下方薄荷绿校准下划线从左至右丝滑划过（mo-marker-highlight），右侧 PACE 徽章轻弹提示"
        ],
        [
          "11–14s",
          "底部翡翠绿录制环呼吸脉动，显示稳定语速 130 WPM（mo-progress-fill）"
        ],
        [
          "14–16s",
          "画面收稳保持干净通透留白 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-marker-highlight",
        "mo-progress-fill",
        "mo-stagger-up",
        "mo-karaoke-fill"
      ],
      "terms": [
        "cam-push-in",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "严禁出现 Grammarly 品牌 Logo 或名称；严禁「AI 一键生成爆款/100% 不忘词」等夸大承诺；样图上下灰色辅句均用 Take a steady breath. 作版式占位，实投须替换为本地化真实口播短句。",
      "summary": "借鉴 Grammarly 清爽智能的编辑校对语言：纯白叠层纸稿 + 1px 细灰框 + 深翡翠/活力薄荷绿实时校准下划线，把提词器拍出理性、清透、毫不紧张的口播助教质感。",
      "scenes": "提词器知识博主/职场口播/英语跟读投放片、屏幕控制纯净阅读专注场景",
      "imgDesc": "Vertical 9:16 ultra-clean white editorial concept poster (#FFFFFF, #F9FAFB, #E3E6E8). Layered matte paper sheets with a translucent mint-green checkmark card peeking behind a centered silver punch-hole Android smartphone. Crisp teleprompter UI showing muted gray upper/lower context lines 'Take a steady breath.', active bold charcoal line 'Speak with calm clarity.' underlined in vivid mint green (#19CFA3) with teal pill badge 'PACE' (#027E6F), top progress bar, bottom teal record ring and '130 WPM'. Header 'TELEPROMPTER'. Zero logos.",
      "source": {
        "name": "Grammarly Editorial Brand UI",
        "url": "https://www.grammarly.com/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#FFFFFF 0%,#F4F6F7 100%)",
        "ink": "#232627",
        "label": "01 / PACE & FLOW",
        "title": "Speak Clearly.",
        "sub": "纯白叠纸 · 薄荷绿校准下划线",
        "ctaText": "130 WPM",
        "cta": "background:#027E6F;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid #E3E6E8;border-radius:18px;color:#027E6F;box-shadow:0 16px 34px rgba(2,126,111,.12)",
        "font": "display",
        "deco": "grid",
        "dc": "rgba(2,126,111,.05)"
      },
      "image": "assets/research_270102_65.jpg",
      "prompts": {
        "overview": "薄荷绿校准线 · 清透口播校对稿（sty-grammarly-mint）｜适配提词器（主）/ 屏幕控制｜色板 #FFFFFF / #F9FAFB / #E3E6E8 / #027E6F / #19CFA3 / #232627｜无第三方商标，清透理性极易读。",
        "imagePrompt": "Vertical 9:16 ultra-clean daylight editorial paper poster on pure white (#FFFFFF) with subtle soft-gray (#F9FAFB) layered sheets and hairline borders (#E3E6E8). Translucent mint-green rounded check card peeking top-right behind a centered silver punch-hole Android smartphone. Teleprompter UI: muted gray lines 'Take a steady breath.', active bold dark charcoal line 'Speak with calm clarity.' with smooth mint-green (#19CFA3) underline and deep teal (#027E6F) 'PACE' pill badge, top mint progress bar, bottom teal record ring and '130 WPM'. Minimal header 'TELEPROMPTER / 01 / PACE & FLOW'. Zero logos.",
        "videoPrompt": "按「薄荷绿校准线 · 清透口播校对稿（sty-grammarly-mint）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #FFFFFF/#F9FAFB/#E3E6E8/#027E6F/#19CFA3/#232627；使用 mo-marker-highlight + mo-karaoke-fill + mo-progress-fill；实投须将占位句替换为目标语种真实口播台词。无第三方 Logo。",
        "codeSnippet": ":root{--bg:#FFFFFF;--surface:#F9FAFB;--line:#E3E6E8;--teal:#027E6F;--mint:#19CFA3;--ink:#232627}\n.gm-active{position:relative;display:inline-block;color:var(--ink);font-weight:700}\n.gm-active::after{content:'';position:absolute;left:0;right:0;bottom:-6px;height:4px;border-radius:99px;background:var(--mint)}"
      }
    },
    {
      "id": "sty-frutiger-aqua",
      "name": "清澈水润球 · 日光玻璃排水风",
      "en": "Frutiger Aero Aqua Revival",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 26,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#0EA5E9",
          "role": "晴空蔚蓝主底"
        },
        {
          "hex": "#7DD3FC",
          "role": "天光冰蓝高光"
        },
        {
          "hex": "#4ADE80",
          "role": "鲜活嫩草地平线"
        },
        {
          "hex": "#FFFFFF",
          "role": "玻璃高光弧与气泡"
        },
        {
          "hex": "#0C4A6E",
          "role": "深海湖蓝对比字"
        }
      ],
      "fonts": "人文主义清爽无衬线（Frutiger / Inter Bold 700）主标 68–80px 纯白微柔影；核心频率 165 Hz 加粗 tabular-nums；胶囊按键洁白居中",
      "texture": "2026–2027 强势复兴的 Frutiger Aero 乐观自然未来美学：蔚蓝晴空渐变 + 透明高光丝带光斑 + 悬浮水晶折射泡泡 + 底部鲜活嫩草绿弧形地平线辉光，整体通透干净、零暗沉浊感",
      "phone": "亮银白色直边 Android 居中挖孔直屏直板机正面居中，屏内清透天蓝水光同心波纹环配 4 枚晶莹水滴矢量、加粗纯白 165 Hz SOUND EJECT 与高光液态玻璃胶囊按钮 CLEAN；底部双侧扬声器孔对称喷涌晶莹水珠",
      "layout": {
        "v": "上 1/4 纯白加粗主标 CLEAR SOUND 悬于晴空之上，中部直屏手机居中环绕透明玻璃气泡与光带，底缘嫩草绿弧线托起对称飞溅水珠",
        "h": "左 40% 晴空大字标题与高光玻璃参数徽章，右 60% 直屏手机居中搭配舒展水波光带与对称飞散水滴",
        "s": "手机居正中，两侧晶莹玻璃球平衡留白，底缘嫩绿弧光锚定构图"
      },
      "timeline": [
        [
          "0–2s",
          "晴空日光渐变渐亮，透明玻璃气泡与柔光光斑轻盈浮升（mo-bubble-pop）"
        ],
        [
          "2–5s",
          "银白直屏手机稳稳入镜，屏内液态玻璃同心波纹环由内向外柔和绽放"
        ],
        [
          "5–11s",
          "轻点高光玻璃胶囊 CLEAN，频率显示 165 Hz（mo-number-roll），屏内声波环脉冲扩散，晶莹水珠从底部扬声器孔对称飞散而出"
        ],
        [
          "11–14s",
          "水珠散尽化成清透光晕，底部嫩草绿弧光轻亮示意排水完成"
        ],
        [
          "14–16s",
          "纯白 CLEAR SOUND 标题与洁净手机画面定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-bubble-pop",
        "mo-number-roll",
        "mo-conic-sweep",
        "mo-liquid-displace"
      ],
      "terms": [
        "lt-aero-glass-bubble",
        "lt-caustic-rim",
        "lt-sunbeam-prism",
        "rh-hold"
      ],
      "avoid": "严禁出现复古 Windows Vista / 苹果旧版 Aqua 图标与任何第三方商标；严禁承诺「100% 排水/彻底修好进水硬件」等违规话术，仅展示低频声波辅助振出表面水珠；保持高明度晴空水润感，避免低质廉价拟物。",
      "summary": "把握 2026–2027 设计圈 Frutiger Aero 复兴浪潮：蔚蓝晴空 + 晶莹高光玻璃泡泡 + 鲜活嫩草绿弧光 + 对称飞溅水珠，把扬声器声波排水做得清新透亮、一眼解压。",
      "scenes": "扬声器声波排水年轻化/爽感爆款主投方向、屏幕控制清澈治愈氛围片",
      "imgDesc": "Vertical 9:16 bright optimistic Frutiger Aero revival poster: clear sky-blue gradient (#0EA5E9 to #7DD3FC), floating translucent glossy glass bubbles, airy sunlight bokeh flares, luminous lush meadow-green horizon glow curve (#4ADE80) at bottom. Centered glossy silver-white punch-hole Android smartphone with liquid-glass UI showing concentric aqua wave ring, water drops, '165 Hz', 'SOUND EJECT', glossy 'CLEAN' pill. Sparkling crystal water droplets eject symmetrically from bottom speaker edge. White header 'CLEAR SOUND'. Zero logos.",
      "source": {
        "name": "CARI · Frutiger Aero Aesthetic Archive",
        "url": "https://cari.institute/aesthetics/frutiger-aero"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#0EA5E9 0%,#7DD3FC 78%,#4ADE80 100%)",
        "ink": "#FFFFFF",
        "label": "FRUTIGER AERO · 165 Hz",
        "title": "CLEAR SOUND",
        "sub": "晴空蔚蓝 · 水润玻璃泡泡",
        "ctaText": "CLEAN",
        "cta": "background:linear-gradient(180deg,rgba(255,255,255,.72),rgba(255,255,255,.28));color:#FFFFFF;border:1px solid rgba(255,255,255,.85);border-radius:999px",
        "phone": "background:linear-gradient(180deg,#5CC8F9,#0B84D8);border:2px solid rgba(255,255,255,.85);border-radius:18px;color:#FFFFFF;box-shadow:0 18px 38px rgba(12,74,110,.28)",
        "font": "display"
      },
      "image": "assets/research_270102_66.jpg",
      "prompts": {
        "overview": "清澈水润球 · 日光玻璃排水风（sty-frutiger-aqua）｜适配扬声器清洁（主）/ 屏幕控制｜色板 #0EA5E9 / #7DD3FC / #4ADE80 / #FFFFFF / #0C4A6E｜无旧版系统图标与第三方商标，晴透解压。",
        "imagePrompt": "Vertical 9:16 bright optimistic glossy concept poster inspired by modern Frutiger Aero revival. Clear sunny sky-blue gradient (#0EA5E9 to #7DD3FC), floating translucent glossy glass spheres, luminous meadow-green horizon curve glow (#4ADE80), delicate bokeh sunlight flares. Centered glossy silver-white punch-hole Android smartphone displaying liquid-glass interface: concentric aqua sound wave ring, crisp vector droplets, bold '165 Hz', 'SOUND EJECT', glossy pill 'CLEAN'. Crystal-clear water droplets symmetrically eject from bottom speaker grille. Crisp white heading 'CLEAR SOUND'. Zero logos.",
        "videoPrompt": "按「清澈水润球 · 日光玻璃排水风（sty-frutiger-aqua）」制作扬声器清洁投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #0EA5E9/#7DD3FC/#4ADE80/#FFFFFF/#0C4A6E；组合 mo-bubble-pop + mo-liquid-displace + mo-number-roll；配合轻快清澈水滴与 165Hz 柔和正弦扫频音效。严禁任何 100% 承诺。",
        "codeSnippet": ":root{--sky:#0EA5E9;--ice:#7DD3FC;--grass:#4ADE80;--white:#FFFFFF;--deep:#0C4A6E}\n.fa-pill{background:linear-gradient(180deg,rgba(255,255,255,.65) 0%,rgba(255,255,255,.18) 52%,rgba(14,165,233,.45) 100%);border:1px solid rgba(255,255,255,.88);box-shadow:inset 0 2px 2px rgba(255,255,255,.9),0 10px 24px rgba(12,74,110,.25);border-radius:999px}"
      }
    },
    {
      "id": "sty-casio-colorful",
      "name": "糖果计算器 · 复古树脂按键盘",
      "en": "Colorful Resin Calculator",
      "category": "高燃排版",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 27,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#F7F5EE",
          "role": "雾白哑光底"
        },
        {
          "hex": "#F6DF4C",
          "role": "柠檬果冻黄"
        },
        {
          "hex": "#FF6B4A",
          "role": "活力珊瑚橘"
        },
        {
          "hex": "#D5E0D0",
          "role": "淡灰绿液晶窗"
        },
        {
          "hex": "#1E242B",
          "role": "墨炭按键字"
        }
      ],
      "fonts": "几何无衬线粗体（Inter / Space Grotesk Bold 700）主标 64–78px，字距 -0.02em；液晶读数与点位参数用等宽 tabular-nums（JetBrains Mono 700）",
      "texture": "致敬 Casio 彩色树脂计算器与现代触感工具设计：哑光暖雾白摄影台面 + 敦实圆角果冻黄/珊瑚橘树脂按键实体 + 淡灰绿 LCD 数码窗口，按压瞬间下沉并收拢底阴影，零游戏廉价感",
      "phone": "Android 居中挖孔直屏直板机正面居中（概念样图为 9:16 竖版参考；实际投放仅做 16:9 横版），屏内顶部一块淡灰绿 LCD 数字窗显示 120 ms，下方整齐排列 POINT 01 / POINT 02 / REPEAT ×5 三枚圆角按键卡与珊瑚橘 START 主键",
      "layout": {
        "v": "（仅作风格概念参考，点击器实投只出 16:9）上 1/4 大字 TAP. REPEAT.，中部直屏手机居中，两侧错落放置柠檬黄与珊瑚橘哑光树脂键帽",
        "h": "左 42% 超大粗体标题 + LCD 节奏读数卡 + 实体黄橘按键组，右 58% Android 直屏正面清晰演示自动点击点位添加与执行",
        "s": "手机居正中，四角围绕四枚大圆角树脂功能键帽，干净对称"
      },
      "timeline": [
        [
          "0–2s",
          "雾白台面日光亮起，柠檬黄与珊瑚橘树脂键帽依次轻弹落位（mo-spring-pop），顶标 TAP. REPEAT. 可变宽幅拉伸入场（mo-var-stretch）"
        ],
        [
          "2–5s",
          "直屏手机正面稳入，屏内淡灰绿 LCD 窗口闪烁锁定初始间隔 120 ms"
        ],
        [
          "5–12s",
          "点击键帽触发按压下沉反馈（mo-squishy-press），手机屏内依次弹出 POINT 01 / POINT 02 并循环执行 REPEAT ×5"
        ],
        [
          "12–15s",
          "LCD 计数窗随节奏清晰跳动（mo-number-roll），珊瑚橘 START 按钮完成一轮节拍收束"
        ],
        [
          "15–17s",
          "主标与简洁工具界面定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-var-stretch",
        "mo-squishy-press",
        "mo-number-roll",
        "mo-tap-ripple"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "rh-hold",
        "rh-beat-sync"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版（本条目 9:16 样图仅作视觉风格参考）；严禁任何游戏外挂/刷量/领金币/社媒点赞暗示；严禁出现 Casio 等第三方品牌商标；保持哑光实用工具质感。",
      "summary": "雾白哑光底 + 柠檬果冻黄与珊瑚橘复古树脂按键 + 淡灰绿 LCD 计数窗，把自动点击器做出一按就解压的桌面实用工具手感。",
      "scenes": "点击器 16:9 横版主打亮彩差异化方向、提词器实体快捷键/节奏参数卡",
      "imgDesc": "Vertical 9:16 bright tactile retro-industrial desk poster inspired by colorful matte resin calculators. Warm off-white matte backdrop (#F7F5EE) arranged with chunky lemon-yellow (#F6DF4C) and coral-orange (#FF6B4A) rounded tactile resin keycaps and a sage-grey LCD window accent (#D5E0D0). Centered flat-screen punch-hole Android smartphone displaying an Auto Clicker utility UI with LCD readout '120 ms', cards 'POINT 01', 'POINT 02', 'REPEAT ×5', and coral button 'START'. Headline 'TAP. REPEAT.' in charcoal ink (#1E242B). Zero logos, zero game hints.",
      "source": {
        "name": "Casio Colorful Tactile Calculator Design",
        "url": "https://www.casio.com/"
      },
      "preview": {
        "bg": "#F7F5EE",
        "ink": "#1E242B",
        "label": "TACTILE · 120 ms",
        "title": "TAP. REPEAT.",
        "sub": "柠檬黄树脂键 × 淡灰绿 LCD",
        "ctaText": "START",
        "cta": "background:#FF6B4A;color:#FFFFFF;border-radius:10px;box-shadow:0 4px 0 #c9482c",
        "phone": "background:#FFFFFF;border:3px solid #1E242B;border-radius:16px;color:#1E242B;box-shadow:0 14px 28px rgba(30,36,43,.14)",
        "font": "display"
      },
      "prompts": {
        "overview": "糖果计算器 · 复古树脂按键盘（sty-casio-colorful）｜适配点击器（主，9:16 样图仅作概念参考，实投严格 16:9）/ 提词器｜色板 #F7F5EE / #F6DF4C / #FF6B4A / #D5E0D0 / #1E242B｜零第三方品牌 Logo、零游戏/刷量暗示。",
        "imagePrompt": "Vertical 9:16 bright tactile retro-industrial desk poster inspired by colorful matte resin desktop calculators. Soft warm off-white matte studio backdrop (#F7F5EE) with chunky matte lemon-yellow (#F6DF4C) and coral-orange (#FF6B4A) rounded tactile resin keycaps and sage-grey LCD accent (#D5E0D0) casting crisp soft daylight shadows. Centered flat-screen punch-hole Android smartphone showing minimal Auto Clicker utility interface with sage-grey LCD readout '120 ms', three rounded cards 'POINT 01', 'POINT 02', 'REPEAT ×5', and coral-orange button 'START'. Bold charcoal headline 'TAP. REPEAT.' above. Zero logos, zero game/coin/like symbols.",
        "videoPrompt": "按「糖果计算器 · 复古树脂按键盘（sty-casio-colorful）」制作点击器 16:9 横版投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #F7F5EE/#F6DF4C/#FF6B4A/#D5E0D0/#1E242B；左 42% 标题与实体黄橘按键组、右 58% Android 挖孔直屏演示点位 01/02 与间隔 120 ms 设定；组合 mo-var-stretch + mo-squishy-press + mo-number-roll；严禁游戏或社媒刷量暗示。",
        "codeSnippet": ":root{--bg:#F7F5EE;--yellow:#F6DF4C;--coral:#FF6B4A;--lcd:#D5E0D0;--ink:#1E242B}\n.casio-lcd{background:var(--lcd);border:2px solid var(--ink);border-radius:10px;font:700 28px/1 'JetBrains Mono',monospace;font-variant-numeric:tabular-nums;color:var(--ink)}\n.casio-key{background:var(--coral);color:#fff;border-radius:12px;box-shadow:0 5px 0 #c9482c}"
      },
      "image": "assets/research_270102_67.jpg"
    },
    {
      "id": "sty-poketo-geo",
      "name": "彩块几何文具 · 现代治愈恋爱志",
      "en": "Geometric Color-Block Stationery",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 27,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#FCF8F2",
          "role": "暖米杏棉纸底"
        },
        {
          "hex": "#F5A6B8",
          "role": "落日粉红拱门"
        },
        {
          "hex": "#A6C98C",
          "role": "开心果鼠尾绿"
        },
        {
          "hex": "#82B9E6",
          "role": "晴空粉蓝半月"
        },
        {
          "hex": "#F2C14E",
          "role": "芥末姜黄耳标"
        },
        {
          "hex": "#242A3A",
          "role": "深靛墨字"
        }
      ],
      "fonts": "圆润几何无衬线（Plus Jakarta Sans / Inter ExtraBold 800）主标 58–68px 深靛色；纪念日天数 365 DAYS 采用大号 tabular-nums 居中强化",
      "texture": "致敬洛杉矶设计品牌 Poketo 现代几何文具语言：非涂布暖米杏棉纸纹理 + 纯平低饱和糖果彩块剪纸（圆拱、整圆、半月、扇贝耳标）+ 极柔和一层纸片微阴影，甜而不腻、清爽现代",
      "phone": "Android 居中挖孔直屏直板机正面置于彩块几何层叠中央，屏幕以奶油卡片展示双人极简圆形剪影徽章与小珊瑚爱心、365 DAYS 纪念日数字、ANNIVERSARY 眉标及彩条日期 01 · 02 · 2027",
      "layout": {
        "v": "上 1/5 深靛大字 EVERY DAY COUNTS，四周环绕落日粉拱门/开心果绿圆/晴空蓝半月/姜黄扇贝耳标，中央直屏手机正读 365 DAYS",
        "h": "左 42% 几何彩块拼贴与大字纪念日标题，右 58% 直屏手机居中展示双人倒数日小组件",
        "s": "暖米杏底居中手机，四角对称压叠四色几何纸片"
      },
      "timeline": [
        [
          "0–2s",
          "暖米杏棉纸底渐亮，四色几何纸片从四周柔和拼合（cam-ordinary-parallax）"
        ],
        [
          "2–5s",
          "直屏手机正面居中展开（mo-iris-reveal），双人徽章与小爱心轻弹连结"
        ],
        [
          "5–11s",
          "纪念日天数从 360 滚动定格至 365 DAYS（mo-number-roll），彩条日期 01 · 02 · 2027 轻亮"
        ],
        [
          "11–14s",
          "扇贝耳标微微摆动呼应纪念节点"
        ],
        [
          "14–16s",
          "EVERY DAY COUNTS 与手机画面干净停稳 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-iris-reveal",
        "mo-number-roll",
        "mo-paper-parallax",
        "mo-spring-pop"
      ],
      "terms": [
        "lt-paper-drop",
        "cam-overhead-flatlay",
        "cam-ordinary-parallax",
        "rh-hold"
      ],
      "avoid": "严禁出现 Poketo 等第三方商标；不要使用过多高饱和荧光色或杂乱碎花，严格保持 4 枚低饱和高级几何彩块与充足暖米杏留白。",
      "summary": "暖米杏棉纸底 + 落日粉/鼠尾绿/晴空蓝/芥末黄四色几何剪纸拼贴，告别俗套粉红泡泡，做出高级文具感的情侣倒数日。",
      "scenes": "情侣倒数日全年龄年轻向主投、水印相机明信片旅行日期卡",
      "imgDesc": "Vertical 9:16 cheerful color-blocked geometric stationery poster on warm cream-apricot paper (#FCF8F2) with flat matte blush pink arch (#F5A6B8), sage green circle (#A6C98C), sky blue half-moon (#82B9E6), mustard scalloped tab (#F2C14E). Centered flat-screen punch-hole Android smartphone displaying Couple Countdown card '365 DAYS', 'ANNIVERSARY', '01 · 02 · 2027'. Deep indigo headline 'EVERY DAY COUNTS'. Zero logos.",
      "source": {
        "name": "Poketo Geometric Stationery Aesthetic",
        "url": "https://thepoketo.com/"
      },
      "preview": {
        "bg": "radial-gradient(circle at 12% 22%,#F5A6B8 0 18%,transparent 19%),radial-gradient(circle at 88% 30%,#A6C98C 0 14%,transparent 15%),radial-gradient(circle at 16% 80%,#82B9E6 0 16%,transparent 17%),#FCF8F2",
        "ink": "#242A3A",
        "label": "COUPLE LOG · 01.02",
        "title": "365 DAYS",
        "sub": "彩块几何文具 · 暖棉纸拼贴",
        "ctaText": "ANNIVERSARY",
        "cta": "background:#F2C14E;color:#242A3A;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #242A3A;border-radius:16px;color:#242A3A;box-shadow:0 12px 24px rgba(36,42,58,.12)",
        "font": "display"
      },
      "prompts": {
        "overview": "彩块几何文具 · 现代治愈恋爱志（sty-poketo-geo）｜适配情侣倒数日（主）/ 水印相机｜色板 #FCF8F2 / #F5A6B8 / #A6C98C / #82B9E6 / #F2C14E / #242A3A｜高质感现代几何剪纸浪漫美学。",
        "imagePrompt": "Vertical 9:16 cheerful art-forward color-blocked geometric stationery poster on warm cream-apricot uncoated paper (#FCF8F2). Flat tactile paper shapes: blush pink arch (#F5A6B8), sage green circle (#A6C98C), sky blue half-moon (#82B9E6), mustard scalloped tab (#F2C14E). Centered flat-screen punch-hole Android smartphone showing Couple Countdown UI with two minimal silhouette badges joined by a small coral heart, '365 DAYS', 'ANNIVERSARY', '01 · 02 · 2027'. Deep indigo headline 'EVERY DAY COUNTS' above. Zero logos.",
        "videoPrompt": "按「彩块几何文具 · 现代治愈恋爱志（sty-poketo-geo）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #FCF8F2/#F5A6B8/#A6C98C/#82B9E6/#F2C14E/#242A3A；组合 mo-iris-reveal + mo-paper-parallax + mo-number-roll；轻快暖木吉他与铃铛 BGM；严禁第三方品牌标识。",
        "codeSnippet": ":root{--paper:#FCF8F2;--pink:#F5A6B8;--sage:#A6C98C;--sky:#82B9E6;--mustard:#F2C14E;--ink:#242A3A}\n.pk-arch{background:var(--pink);border-radius:999px 999px 0 0;box-shadow:0 8px 20px rgba(36,42,58,.08)}"
      },
      "image": "assets/research_270102_69.jpg"
    },
    {
      "id": "sty-ft-salmon",
      "name": "三文鱼粉社论 · 权威财经提词稿",
      "en": "Salmon Broadsheet Editorial",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 27,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FFF1E5",
          "role": "三文鱼粉新闻纸"
        },
        {
          "hex": "#990F3D",
          "role": "勃艮第酒红指示条"
        },
        {
          "hex": "#0D7680",
          "role": "牛津深青速率标签"
        },
        {
          "hex": "#1D1C1B",
          "role": "报刊墨黑字"
        },
        {
          "hex": "#E6D0C0",
          "role": "暖沙 1px 分割线"
        }
      ],
      "fonts": "权威人文衬线（Georgia / Playfair Display / 思源宋体 SemiBold 600）主标 58–70px；提词正文采用高易读衬线/无衬线大字 28–36px，当前行加粗纯墨色，前后句降权暖灰；速率徽章 120 WPM 用无衬线等宽",
      "texture": "全球最高辨识度的财经报刊色板：柔和温暖的三文鱼粉哑光新闻纸（#FFF1E5）+ 极细 1px 暖沙水平分割线 + 醒目勃艮第酒红竖向当前朗读定位条与录制圆点 + 牛津深青胶囊参数徽章，信息密度高但呼吸极佳",
      "phone": "哑光深黑直边 Android 居中挖孔直屏直板机正面居中，屏内沿用三文鱼粉纸底，当前句「Speak with clarity on every take.」右侧/左侧配酒红竖条高对比高亮，上下辅助行退隐为暖灰，顶部牛津深青 120 WPM 胶囊与酒红录制圆点",
      "layout": {
        "v": "上 1/4 报刊衬线主标 Read Naturally. 配 1px 细线，中下部直屏手机居正中展示三文鱼粉滚动口播稿",
        "h": "左 42% 报刊头条式排版与速率/语速参数栏，右 58% 大屏展示滚动提词界面与酒红阅读锚线",
        "s": "暖粉纸满幅细线骨架，手机居中突显高对比黑字朗读行"
      },
      "timeline": [
        [
          "0–2s",
          "三文鱼粉纸底展开，1px 暖沙水平线自左向右绘出（mo-stroke-draw），主标 Read Naturally. 利落显现"
        ],
        [
          "2–5s",
          "哑光黑 Android 直屏手机从纸面稳稳浮入，勃艮第酒红竖条锁定阅读基准线"
        ],
        [
          "5–12s",
          "口播文本按 120 WPM 平稳上滚，当前句随节奏逐词提亮（mo-karaoke-fill），牛津深青速率标签轻亮"
        ],
        [
          "12–14s",
          "录制圆点轻脉冲示意口播完成，文字切换收束"
        ],
        [
          "14–16s",
          "报刊版式与品牌标识安静定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-karaoke-fill",
        "mo-stroke-draw",
        "mo-var-stretch",
        "mo-blur-in"
      ],
      "terms": [
        "cam-desk-slide",
        "lt-film-grain",
        "rh-hold",
        "cam-push-in"
      ],
      "avoid": "严禁出现 Financial Times / FT 字母徽章等任何第三方报刊商标；三文鱼粉纸面需保持柔和温润，避免调成荧光粉；多语言版本长句需提前自动缩字号防止换行裁切。",
      "summary": "经典三文鱼粉新闻纸底 + 1px 暖沙细线 + 勃艮第酒红当前行指示条 + 牛津深青参数标，在满屏黑白蓝信息流里一秒截停的知识型口播风。",
      "scenes": "提词器财经/职场/知识博主口播主投、屏幕控制深度阅读模式",
      "imgDesc": "Vertical 9:16 editorial broadsheet poster on pale salmon-pink matte newsprint (#FFF1E5) with 1px warm-sand horizontal hairline rules (#E6D0C0), burgundy-crimson vertical bar (#990F3D), Oxford-teal badge (#0D7680). Centered matte-black punch-hole Android smartphone showing Teleprompter UI with crisp ink highlighted reading line 'Speak with clarity on every take.', dimmed grey adjacent lines, teal '120 WPM' pill, burgundy record dot. Editorial serif headline 'Read Naturally.'. Zero newspaper logos.",
      "source": {
        "name": "Financial Times Editorial Color System",
        "url": "https://www.ft.com/"
      },
      "preview": {
        "bg": "#FFF1E5",
        "ink": "#1D1C1B",
        "label": "STUDIO SCRIPT · 120 WPM",
        "title": "Read Naturally.",
        "sub": "三文鱼粉纸 × 酒红定位条",
        "ctaText": "120 WPM",
        "cta": "background:#0D7680;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFF1E5;border:2px solid #1D1C1B;border-radius:14px;color:#1D1C1B;box-shadow:0 14px 30px rgba(29,28,27,.14)",
        "font": "serif"
      },
      "prompts": {
        "overview": "三文鱼粉社论 · 权威财经提词稿（sty-ft-salmon）｜适配提词器（主）/ 屏幕控制｜色板 #FFF1E5 / #990F3D / #0D7680 / #1D1C1B / #E6D0C0｜零报刊商标、极致阅读层级与差异化吸睛色。",
        "imagePrompt": "Vertical 9:16 authoritative warm editorial print-inspired Teleprompter poster on pale salmon-pink matte newsprint (#FFF1E5), 1px warm-sand horizontal rules (#E6D0C0), burgundy-crimson indicator bar (#990F3D), subtle Oxford-teal accent pill (#0D7680). Centered matte-black punch-hole Android smartphone showing salmon paper Teleprompter UI with active reading line 'Speak with clarity on every take.' beside a burgundy bar, softer grey secondary lines above/below, teal pill '120 WPM', compact burgundy record dot. Serif headline 'Read Naturally.' above. Zero logos.",
        "videoPrompt": "按「三文鱼粉社论 · 权威财经提词稿（sty-ft-salmon）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #FFF1E5/#990F3D/#0D7680/#1D1C1B/#E6D0C0；文本按 120 WPM 确定性匀速滚动并通过 mo-karaoke-fill 强调当前行；配温暖柔和键盘与翻纸微音效；严禁任何第三方媒体商标。",
        "codeSnippet": ":root{--paper:#FFF1E5;--burgundy:#990F3D;--teal:#0D7680;--ink:#1D1C1B;--rule:#E6D0C0}\n.ft-active{border-left:4px solid var(--burgundy);padding-left:14px;color:var(--ink);font-family:Georgia,serif;font-weight:700}\n.ft-pill{background:var(--teal);color:#fff;border-radius:999px;font:600 12px/1 'JetBrains Mono',monospace}"
      },
      "image": "assets/research_270102_71.jpg"
    },
    {
      "id": "sty-transparent-audio",
      "name": "透明钢化声学 · 银铝棱纹共振",
      "en": "Transparent Aluminum Acoustics",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-02",
      "batch": 27,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#EEF3F6",
          "role": "晴明冰银灰底"
        },
        {
          "hex": "#D8DFE6",
          "role": "拉丝银白铝框"
        },
        {
          "hex": "#06B6D4",
          "role": "冰水清青声波"
        },
        {
          "hex": "#FFFFFF",
          "role": "钢化玻璃高光"
        },
        {
          "hex": "#0F172A",
          "role": "深石板读数字"
        }
      ],
      "fonts": "极简几何无衬线（Inter / Neue Haas Grotesk SemiBold 600）主标 60–72px；频率读数 165 Hz 用等宽 tabular-nums（JetBrains Mono Bold），小字全大写字距 0.18em",
      "texture": "致敬瑞典极简音箱 Transparent Sound 的模块化透明钢化玻璃与拉丝银铝框架美学：高明度冰银灰棚拍底 + 同心CNC银铝声学细框 + 悬浮透明玻璃切边反光，视觉轻盈洁净、自带高级工业声学说服力",
      "phone": "银白直边 Android 居中挖孔直屏直板机正面居中，屏内清透白冰底叠加同心冰水清青声波环与精细圆形扬声器网孔矢量，读数 165 Hz / WAVE EJECT 与清青胶囊按钮 START，底部扬声器孔对称喷射晶莹微水珠",
      "layout": {
        "v": "上 1/4 极简深石板主标 SOUND CLEAR. 配冰青眉标，中下部银白直屏手机嵌于透明玻璃与同心铝框之内，底缘对称飞散晶莹水珠",
        "h": "左 40% 大字标题与透明玻璃频率卡，右 60% 横向舒展声波纹路与银白直屏手机排水瞬间",
        "s": "方形银铝透明边框套住直屏手机，左右留白对称呈现纯净感"
      },
      "timeline": [
        [
          "0–2s",
          "冰银灰棚拍亮光展开，透明玻璃切边折射微亮高光，主标 SOUND CLEAR. 虹膜微开揭示（mo-iris-reveal）"
        ],
        [
          "2–5s",
          "银白直屏手机嵌入同心铝框居中落位，屏内扬声器网孔矢量与 165 Hz 就绪"
        ],
        [
          "5–11s",
          "轻点冰青胶囊 START，同心清青声波环向外扩散（mo-ripple），晶莹水珠自底部对称喷出定格慢放"
        ],
        [
          "11–14s",
          "水雾散尽回归极简通透状态，165 Hz 读数轻缓收束"
        ],
        [
          "14–16s",
          "洁净音箱级画面定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-iris-reveal",
        "mo-liquid-displace",
        "mo-number-roll",
        "mo-tap-ripple"
      ],
      "terms": [
        "lt-brushed-metal",
        "lt-caustic-rim",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "严禁出现 Transparent 等第三方音箱品牌标志；严禁承诺「100% 排水/彻底修好进水硬件」等违规话术；保持明亮通透工业摄影感，不要做回暗黑赛博蓝。",
      "summary": "冰银灰棚拍底 + 拉丝银铝框 + 透明钢化玻璃切边 + 清青同心声波与晶莹飞珠，把扬声器排水做出北欧高级音响级清爽质感。",
      "scenes": "扬声器声波排水高端工业风主投、屏幕控制静音白噪音/纯净工具",
      "imgDesc": "Vertical 9:16 ultra-clean Scandinavian modular acoustic poster inspired by transparent tempered glass and brushed aluminum speakers. Bright cool ice-silver backdrop (#EEF3F6) with subtle concentric aluminum frame lines (#D8DFE6) and clear glass edges. Centered silver-frame punch-hole Android smartphone showing bright cyan concentric sound wave rings (#06B6D4) over speaker grille, '165 Hz', 'WAVE EJECT', pill button 'START'. Tiny crystal water droplets spray symmetrically from bottom speaker edge. Headline 'SOUND CLEAR.'. Zero logos.",
      "source": {
        "name": "Transparent Modular Glass Speaker Design",
        "url": "https://transpa.rent/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#EEF3F6 0%,#E1EBF0 100%)",
        "ink": "#0F172A",
        "label": "GLASS ACOUSTICS · 165 Hz",
        "title": "SOUND CLEAR.",
        "sub": "透明钢化玻璃 × 拉丝银铝框",
        "ctaText": "START",
        "cta": "background:#06B6D4;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #C8D4DE;border-radius:16px;color:#06B6D4;box-shadow:0 16px 34px rgba(15,23,42,.12)",
        "font": "display"
      },
      "prompts": {
        "overview": "透明钢化声学 · 银铝棱纹共振（sty-transparent-audio）｜适配扬声器清洁（主）/ 屏幕控制｜色板 #EEF3F6 / #D8DFE6 / #06B6D4 / #FFFFFF / #0F172A｜北欧透明铝框高明度工业声学美学。",
        "imagePrompt": "Vertical 9:16 ultra-clean Scandinavian modular acoustic poster for a Speaker Cleaner app, inspired by transparent tempered glass and brushed aluminum frames. Luminous cool ice-silver daylight backdrop (#EEF3F6) with subtle concentric brushed aluminum lines (#D8DFE6) and clear glass edges behind a centered silver punch-hole Android smartphone. Screen displays crisp cyan (#06B6D4) concentric sound wave rings over a speaker grille, monospace readout '165 Hz', 'WAVE EJECT', and rounded cyan button 'START'. Tiny glistening water droplets spray symmetrically outward from bottom speaker edge. Dark-slate headline 'SOUND CLEAR.' above. Zero logos, zero 100% claims.",
        "videoPrompt": "按「透明钢化声学 · 银铝棱纹共振（sty-transparent-audio）」制作扬声器清洁投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #EEF3F6/#D8DFE6/#06B6D4/#FFFFFF/#0F172A；组合 mo-iris-reveal + mo-liquid-displace + mo-number-roll；搭配清澈柔和的 165Hz 正弦扫频与微水珠音效；严禁夸大承诺与第三方品牌标识。",
        "codeSnippet": ":root{--bg:#EEF3F6;--alu:#D8DFE6;--cyan:#06B6D4;--white:#FFFFFF;--ink:#0F172A}\n.ta-frame{background:rgba(255,255,255,.55);border:1.5px solid var(--alu);box-shadow:inset 0 1px 0 #fff,0 20px 40px rgba(15,23,42,.08);backdrop-filter:blur(10px)}"
      },
      "image": "assets/research_270102_72.jpg"
    },
    {
      "id": "sty-rotring-drafting",
      "name": "红环精密绘图 · 德系机械点按",
      "en": "rOtring Red-Ring Drafting",
      "category": "印刷版画",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 28,
      "products": [
        "clicker",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#F7F6F2",
          "role": "毫米格纸白底"
        },
        {
          "hex": "#D8DCE2",
          "role": "建筑细格线"
        },
        {
          "hex": "#1C1F24",
          "role": "制图墨黑字"
        },
        {
          "hex": "#D92B2B",
          "role": "标志红环强调"
        },
        {
          "hex": "#C6CBD2",
          "role": "拉丝钢银尺"
        }
      ],
      "fonts": "几何无衬线粗体（Inter Bold 64–92px，字距 -0.02em）+ 等宽工程参数（JetBrains Mono tabular-nums，120 ms / x10 / 01–03）",
      "texture": "明亮毫米方格绘图纸基底，搭配置于两侧的哑光炭黑六角绘图笔（细红环装饰）与拉丝钢尺边缘，极简红色十字准星标注，零多余装饰与零阴影堆砌",
      "phone": "Android 居中挖孔直屏手机正面平放，屏内呈现点位圆环 01→02→03 细黑折线路径、底部等宽参数栏（120 ms / x10）与红环圆形开始键",
      "layout": {
        "v": "9:16 概念样图参考：顶部居中红色眉标 + 墨黑主标，中部直屏手机平置格纸，左右分列钢尺与六角红环笔",
        "h": "16:9 实际投放主构图：左 42% 制图标题与坐标参数卡（01/02/03 步进清单 + 120 ms 间隔读数），右 58% 横幅绘图桌面与居中直屏操作演示",
        "s": "1:1 方版：格纸正中直屏手机 + 四角十字准星标注 + 底部红环开始键特写"
      },
      "timeline": [
        [
          "0–2s",
          "毫米格纸自左向右展开（mo-slat-blinds），红色十字准星卡位定格"
        ],
        [
          "2–5s",
          "直屏手机平稳落位，01/02/03 三个圆环靶点按顺序弹出并以细黑折线相连（mo-stroke-draw）"
        ],
        [
          "5–11s",
          "等宽间隔与次数滚动就位（120 ms / x10，mo-number-roll），红环圆形开始键按压触发轻涟漪（mo-tap-ripple）"
        ],
        [
          "11–14s",
          "路径节点沿折线平稳循环一次，凸显自动化效率节奏"
        ],
        [
          "14–16s",
          "画面收束至清晰全景与红环 CTA，定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-slat-blinds",
        "mo-stroke-draw",
        "mo-number-roll",
        "mo-tap-ripple"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "cam-slat-wipe",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版（9:16 样图仅作视觉风格参考）；严禁任何游戏、自动点赞、领金币或刷量暗示；绘图笔身与界面严禁出现 rOtring 等第三方商标。",
      "summary": "毫米方格纸白底 + 德系哑光炭黑六角绘图笔标志红环 + 十字准星折线路径，把点击器做出建筑制图级精密机械感。",
      "scenes": "点击器 16:9 效率自动化主投、水印相机工程测量标尺风、高精度工具形象片",
      "imgDesc": "Vertical 9:16 bright German technical drafting precision key visual on off-white millimeter graph paper (#F7F6F2) with delicate gray grid lines (#D8DCE2). Centered flat-screen punch-hole Android smartphone showing Auto Clicker UI with circular pins 01, 02, 03 linked by thin dark line, bottom bar 120 ms, x10, red play circle (#D92B2B). Flanking matte charcoal hexagonal drafting pen with thin red ring (no logo) and brushed steel ruler edge. Bold headline PRECISE TAPS and red eyebrow DRAFTING · GRID.",
      "source": {
        "name": "rOtring German Technical Drafting Design",
        "url": "https://www.rotring.com/"
      },
      "preview": {
        "bg": "#F7F6F2",
        "ink": "#1C1F24",
        "label": "DRAFTING · GRID",
        "title": "PRECISE TAPS",
        "sub": "毫米格纸 × 德系红环绘图笔",
        "ctaText": "120 ms",
        "cta": "background:#D92B2B;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #1C1F24;border-radius:14px;color:#D92B2B;box-shadow:0 14px 28px rgba(28,31,36,.12)",
        "font": "mono",
        "deco": "grid",
        "dc": "rgba(28,31,36,.07)"
      },
      "prompts": {
        "overview": "红环精密绘图 · 德系机械点按（sty-rotring-drafting）｜适配点击器（主，实际投放 16:9 / 9:16 样图仅作概念参考）/ 水印相机｜色板 #F7F6F2 / #D8DCE2 / #1C1F24 / #D92B2B / #C6CBD2｜德国建筑制图格纸与经典红环美学，极简理性且辨识度极高。",
        "imagePrompt": "Vertical 9:16 bright German technical drafting key visual for an Auto Clicker productivity app. Off-white millimeter graph paper (#F7F6F2) with delicate light gray grid (#D8DCE2). Centered flat-screen Android punch-hole phone displaying clean light grid UI with pins '01', '02', '03' connected by thin charcoal lines, bottom panel '120 ms', 'x10', bold red circular play button (#D92B2B). Flanking unbranded matte charcoal hexagonal drafting pen with thin red ring accent and brushed steel ruler edge, tiny red crosshairs. Headline 'PRECISE TAPS', eyebrow 'DRAFTING · GRID'. Zero gaming hints, zero logos.",
        "videoPrompt": "按「红环精密绘图 · 德系机械点按（sty-rotring-drafting）」制作点击器 16:9 横版投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #F7F6F2/#D8DCE2/#1C1F24/#D92B2B/#C6CBD2；左 42% 排主标与参数卡，右 58% 演示 01/02/03 折线路径；组合 mo-slat-blinds + mo-stroke-draw + mo-number-roll + mo-tap-ripple；严禁游戏/刷量/领金币暗示及第三方商标。",
        "codeSnippet": ":root{--bg:#F7F6F2;--grid:#D8DCE2;--ink:#1C1F24;--red:#D92B2B;--steel:#C6CBD2}\n.rt-paper{background-color:var(--bg);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:20px 20px}\n.rt-pin{width:34px;height:34px;border-radius:50%;border:1.5px solid var(--ink);background:#fff;color:var(--ink);font:700 12px/1 'JetBrains Mono',monospace}"
      },
      "image": "assets/research_270103_01.jpg"
    },
    {
      "id": "sty-hay-danish",
      "name": "丹麦彩格家居 · 奶油黄茄红撞色",
      "en": "HAY Danish Color Crate",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 28,
      "products": [
        "couple",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FAF6EE",
          "role": "暖燕麦桌面白"
        },
        {
          "hex": "#F7DE79",
          "role": "黄油奶黄主格"
        },
        {
          "hex": "#82B9E3",
          "role": "晴空粉蓝次格"
        },
        {
          "hex": "#DF4A36",
          "role": "番茄亮红强调"
        },
        {
          "hex": "#C5B8EA",
          "role": "柔和薰衣草"
        },
        {
          "hex": "#23201E",
          "role": "深炭黑字"
        }
      ],
      "fonts": "圆润现代北欧无衬线（Plus Jakarta Sans / Inter 700–800，字距 -0.02em），纪念日天数采用特粗高对比数字（365 DAYS）",
      "texture": "暖燕麦哑光桌面俯拍，四周整齐排布奶油黄、晴空蓝、番茄红与薰衣草紫模块化几何托盘/彩格块，自然北欧日光投下柔和斜影，清爽摩登不甜腻",
      "phone": "Android 居中挖孔直屏手机融入彩格矩阵中央，屏内以彩色圆角 Bento 砖块呈现双人头像剪影、黄油黄「365 DAYS」主卡、晴空蓝「Next Trip · 14d」与番茄红爱心砖",
      "layout": {
        "v": "9:16 竖版：顶部番茄红眉标 + 深炭主标，中下方彩格矩阵环绕居中直屏手机",
        "h": "16:9 横版：左 42% 彩格堆叠与大号纪念日文案，右 58% 手机与倒数日小组件拼板展开",
        "s": "1:1 方版：3×3 丹麦彩格阵，正中嵌入手机屏与黄油黄主卡"
      },
      "timeline": [
        [
          "0–2s",
          "暖燕麦桌面日光渐亮，四周彩格托盘从边缘轻盈卡位（mo-stagger-up）"
        ],
        [
          "2–5s",
          "直屏手机从中心格子微弹落位（mo-spring-pop），双人极简头像线连结"
        ],
        [
          "5–11s",
          "黄油黄主卡数字滚动定格「365 DAYS」（mo-number-roll），晴空蓝行程卡与番茄红爱心块依次亮起"
        ],
        [
          "11–14s",
          "彩格轻微百叶错移切换下一张纪念日卡片（mo-slat-blinds）"
        ],
        [
          "14–16s",
          "明亮清爽的北欧生活全景定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-stagger-up",
        "mo-spring-pop",
        "mo-number-roll",
        "mo-slat-blinds"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "cam-slat-wipe",
        "rh-hold"
      ],
      "avoid": "严禁出现 HAY 等第三方家居品牌商标；色彩保持北欧哑光柔和撞色，避免高饱和荧光霓虹；情侣文案温柔自然不油腻。",
      "summary": "暖燕麦桌面 + 黄油黄/晴空蓝/番茄红/薰衣草丹麦彩格几何矩阵，摆脱甜腻粉紫套路，让情侣倒数日拥有当代设计商店级清爽高级感。",
      "scenes": "情侣倒数日差异化明亮主投、纪念日桌面小组件墙、屏幕控制温和生活节奏",
      "imgDesc": "Vertical 9:16 vibrant Danish contemporary furniture color-block flat-lay on warm oatmeal tabletop (#FAF6EE) with soft Nordic daylight shadows. Minimalist matte modular grid blocks in butter yellow (#F7DE79), sky blue (#82B9E3), tomato red (#DF4A36), and lavender (#C5B8EA) surrounding a centered punch-hole Android smartphone. Screen shows couple countdown widgets: two minimal avatars, butter-yellow 365 DAYS tile, sky-blue Next Trip · 14d tile, tomato-red heart tile. Headline Every Day, eyebrow DAYS · TOGETHER.",
      "source": {
        "name": "HAY Danish Contemporary Color System",
        "url": "https://hay.com/"
      },
      "preview": {
        "bg": "#FAF6EE",
        "ink": "#23201E",
        "label": "DAYS · TOGETHER",
        "title": "Every Day",
        "sub": "丹麦彩格 × 奶黄蓝红撞色",
        "ctaText": "365 DAYS",
        "cta": "background:#DF4A36;color:#FFFFFF;border-radius:10px",
        "phone": "background:#FFFFFF;border:2px solid #23201E;border-radius:16px;color:#DF4A36;box-shadow:0 12px 26px rgba(35,32,30,.12)",
        "font": "display"
      },
      "prompts": {
        "overview": "丹麦彩格家居 · 奶油黄茄红撞色（sty-hay-danish）｜适配情侣倒数日（主）/ 屏幕控制｜色板 #FAF6EE / #F7DE79 / #82B9E3 / #DF4A36 / #C5B8EA / #23201E｜以丹麦当代家居色彩体系打破传统粉紫模板，营造明亮治愈的几何秩序。",
        "imagePrompt": "Vertical 9:16 cheerful Danish contemporary color-block flat-lay mobile app key visual for a Couple Countdown app on warm oatmeal matte tabletop (#FAF6EE) bathed in soft Nordic daylight. Curated modular tray blocks in butter yellow (#F7DE79), sky blue (#82B9E3), tomato red (#DF4A36), and soft lavender (#C5B8EA) neatly framing a centered flat-screen Android punch-hole phone. UI displays two minimal silhouette avatars, large butter-yellow tile '365 DAYS', sky-blue tile 'Next Trip · 14d', and tomato-red heart tile. Headline 'Every Day', eyebrow 'DAYS · TOGETHER'. Zero logos.",
        "videoPrompt": "按「丹麦彩格家居 · 奶油黄茄红撞色（sty-hay-danish）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #FAF6EE/#F7DE79/#82B9E3/#DF4A36/#C5B8EA/#23201E；组合 mo-stagger-up + mo-spring-pop + mo-number-roll + mo-slat-blinds；搭配轻快原声木琴/尤克里里 BGM，节奏明亮温暖。",
        "codeSnippet": ":root{--bg:#FAF6EE;--butter:#F7DE79;--sky:#82B9E3;--tomato:#DF4A36;--lilac:#C5B8EA;--ink:#23201E}\n.hay-tile{border-radius:18px;background:var(--butter);color:var(--ink);font:800 32px/1 'Plus Jakarta Sans',sans-serif;box-shadow:0 10px 24px rgba(35,32,30,.08)}"
      },
      "image": "assets/research_270103_03.jpg"
    },
    {
      "id": "sty-pitch-deck",
      "name": "Pitch 演示画布 · 柔雾彩晕口播卡",
      "en": "Pitch Studio Slide Glow",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 28,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#FBFBFF",
          "role": "画廊纯白底"
        },
        {
          "hex": "#5057FF",
          "role": "电光钴蓝光晕"
        },
        {
          "hex": "#FF9E7D",
          "role": "蜜桃柔雾光晕"
        },
        {
          "hex": "#6EE7C8",
          "role": "薄荷清雾光晕"
        },
        {
          "hex": "#17162B",
          "role": "墨紫黑主字"
        }
      ],
      "fonts": "清爽现代无衬线（Inter SemiBold/Bold 56–76px，字距 -0.025em），提词正文高可读性行高 1.38，左侧钴蓝细竖条引导视线",
      "texture": "画廊纯白画布上铺陈大半径高斯模糊有机彩晕（电光钴蓝/蜜桃橙/薄荷青），左右轻倾悬浮两张极简圆角幻灯占位卡片，通透轻盈且充满现代协作软件质感",
      "phone": "Android 居中挖孔直屏手机正面居中，顶部留有克制深靛蓝预览渐变缘，中央为纯白圆角提词脚本卡，当前句墨黑加粗配钴蓝竖线，下一句柔和灰显，底部极简珊瑚红圆点录制键",
      "layout": {
        "v": "9:16 竖版：顶部钴蓝胶囊眉标 + 大标，中部彩晕托起手机，两侧轻倾悬浮幻灯副卡",
        "h": "16:9 横版：左 40% 演示文稿主标与核心卖点，右 60% 手机与横向脚本卡片流展开",
        "s": "1:1 方版：三色彩晕正中手机特写，突出钴蓝视线引导竖条"
      },
      "timeline": [
        [
          "0–2s",
          "纯白画布亮起，钴蓝/蜜桃/薄荷三团柔雾彩晕平稳浮现（mo-blur-in）"
        ],
        [
          "2–5s",
          "直屏手机居中上浮，左右两张幻灯副卡带微倾角错峰滑入（mo-card-stack）"
        ],
        [
          "5–11s",
          "屏内提词正文逐行高亮推进，钴蓝左侧竖条随句滑移，下方句子从淡灰平滑点亮"
        ],
        [
          "11–14s",
          "录制圆点轻 pulse 呼吸示意开录状态，镜头轻推聚焦清晰排版（cam-push-in）"
        ],
        [
          "14–16s",
          "画廊白净全景与 cobalt 胶囊定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-blur-in",
        "mo-card-stack",
        "mo-stagger-up",
        "mo-tap-ripple"
      ],
      "terms": [
        "lt-soft-shadow",
        "cam-push-in",
        "cam-slat-wipe",
        "rh-hold"
      ],
      "avoid": "严禁出现 Pitch 等第三方软件商标；彩晕模糊半径须大而柔和，绝不遮挡正文可读性；避免把提词卡做成暗沉 PPT 模板。",
      "summary": "画廊纯白底 + 钴蓝蜜桃薄荷有机柔雾彩晕 + 悬浮演示卡片骨架，把提词器口播脚本做出大厂发布会演示软件级精致感。",
      "scenes": "提词器创作者/职场演示主投、演讲稿逐卡提词、屏幕控制轻盈效率片",
      "imgDesc": "Vertical 9:16 bright modern presentation-deck studio key visual on gallery white (#FBFBFF) with soft diffused organic aurora blurs in electric cobalt (#5057FF), peach coral (#FF9E7D), and fresh mint (#6EE7C8). Centered punch-hole Android smartphone showing clean Teleprompter UI: white script card reading Keep your gaze steady with cobalt vertical highlight bar, grey line and speak naturally., coral-red record dot at bottom. Two subtly tilted floating white card mockups beside phone. Headline Read Smooth, pill SCRIPT · SLIDES.",
      "source": {
        "name": "Pitch Presentation Brand & Motion System",
        "url": "https://pitch.com/"
      },
      "preview": {
        "bg": "radial-gradient(45% 45% at 22% 35%,rgba(80,87,255,.28),transparent),radial-gradient(45% 45% at 82% 65%,rgba(255,158,125,.32),transparent),#FBFBFF",
        "ink": "#17162B",
        "label": "SCRIPT · SLIDES",
        "title": "Read Smooth",
        "sub": "纯白画布 × 有机彩晕提词卡",
        "ctaText": "Record",
        "cta": "background:#5057FF;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid rgba(23,22,43,.14);border-radius:16px;color:#5057FF;box-shadow:0 16px 34px rgba(80,87,255,.16)",
        "font": "display"
      },
      "prompts": {
        "overview": "Pitch 演示画布 · 柔雾彩晕口播卡（sty-pitch-deck）｜适配提词器（主）/ 屏幕控制｜色板 #FBFBFF / #5057FF / #FF9E7D / #6EE7C8 / #17162B｜把枯燥提词界面升级为高明度现代 SaaS 演示卡片流。",
        "imagePrompt": "Vertical 9:16 bright gallery-white (#FBFBFF) mobile app key visual inspired by modern presentation studios. Large soft organic blurred color auras in electric cobalt (#5057FF), soft peach (#FF9E7D), and fresh mint (#6EE7C8) floating behind a centered Android punch-hole phone. Screen shows clean Teleprompter UI: white rounded script card reading 'Keep your gaze steady' in dark ink (#17162B) with cobalt vertical left highlight bar, muted line 'and speak naturally.', coral-red round record dot below. Two subtly tilted floating white card mockups flank the phone. Headline 'Read Smooth', cobalt pill 'SCRIPT · SLIDES'. Zero logos.",
        "videoPrompt": "按「Pitch 演示画布 · 柔雾彩晕口播卡（sty-pitch-deck）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #FBFBFF/#5057FF/#FF9E7D/#6EE7C8/#17162B；组合 mo-blur-in + mo-card-stack + mo-stagger-up；模拟演说卡片推进与左侧钴蓝视线指示条，搭配轻快干净的极简电子节拍。",
        "codeSnippet": ":root{--bg:#FBFBFF;--cobalt:#5057FF;--peach:#FF9E7D;--mint:#6EE7C8;--ink:#17162B}\n.pt-aura{background:radial-gradient(40% 45% at 25% 40%,rgba(80,87,255,.28),transparent),radial-gradient(38% 42% at 78% 60%,rgba(255,158,125,.30),transparent),radial-gradient(36% 36% at 62% 85%,rgba(110,231,200,.28),transparent),var(--bg)}\n.pt-bar{border-left:3.5px solid var(--cobalt);padding-left:14px;color:var(--ink)}"
      },
      "image": "assets/research_270103_05.jpg"
    },
    {
      "id": "sty-sennheiser-cobalt",
      "name": "森海钴蓝声场 · 精密波形舱",
      "en": "Sennheiser Cobalt Acoustic",
      "category": "暗场科技",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 28,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#0B121D",
          "role": "深曜蓝黑底"
        },
        {
          "hex": "#037CC2",
          "role": "经典声学钴蓝"
        },
        {
          "hex": "#58C7FF",
          "role": "冰青高光波线"
        },
        {
          "hex": "#EEF4F9",
          "role": "钛银白主字"
        },
        {
          "hex": "#7B8FA6",
          "role": "雾钢灰辅字"
        }
      ],
      "fonts": "精密工业无衬线粗体（Inter Bold 60–84px），频率读数 165 Hz 与眉标采用 JetBrains Mono 等宽数字",
      "texture": "深曜蓝黑声学暗室居中透出柔和钴蓝光晕，手机下缘向左右铺开多轨平行精密正弦声波线阵，带微弱高光的水珠轻盈浮起脱离底缘，克制专业而非廉价赛博霓虹",
      "phone": "Android 居中挖孔直屏手机正面微发光，深蓝屏面中央为冰青圆环与贯穿左右的细腻频谱波纹，居中显示「165 Hz」，下方钴蓝胶囊按钮「PLAY TONE」",
      "layout": {
        "v": "9:16 竖版：顶部冰青等宽眉标 + 钛白大标，中部直屏手机，下缘多轨钴蓝声波横贯全宽并托起水珠",
        "h": "16:9 横版：左 38% 标题与声波参数说明，右 62% 手机与延展全宽精密正弦声波线阵",
        "s": "1:1 方版：聚焦「165 Hz」发光圆环与底缘声波托珠特写"
      },
      "timeline": [
        [
          "0–2s",
          "深曜暗室中央亮起柔和钴蓝光晕，精密声波曲线从水平基线缓幅起振（mo-wave-array）"
        ],
        [
          "2–5s",
          "直屏手机正面浮现，圆环频率读数快速收敛至「165 Hz」（mo-number-roll）"
        ],
        [
          "5–11s",
          "按下钴蓝「PLAY TONE」键触发脉冲（mo-tap-ripple），底缘多轨正弦线阵振幅增强，晶莹水珠随波轻振浮离"
        ],
        [
          "11–14s",
          "频率与波纹平稳收束回归洁净水平线，体现声学清晰度"
        ],
        [
          "14–16s",
          "钛白大标与精密钴蓝圆环定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-wave-array",
        "mo-number-roll",
        "mo-tap-ripple",
        "mo-blur-in"
      ],
      "terms": [
        "lt-glow",
        "lt-caustic-rim",
        "cam-push-in",
        "rh-hold"
      ],
      "avoid": "本期唯一暗色方向（1/6）；严禁出现 Sennheiser 等第三方音频品牌标志；严禁承诺「100% 排水/永久修好进水硬件」等违规话术；波线保持 1px 细腻克制，绝不做成高饱和电竞 RGB。",
      "summary": "深曜蓝黑声学舱 + 经典钴蓝与冰青多轨正弦波形线阵 + 悬浮高光水珠，把扬声器声波排水做出德系精密音响工程级质感。",
      "scenes": "扬声器清洁高端声学工程风主投、白噪音/音频工具、暗场对比差异化方案",
      "imgDesc": "Vertical 9:16 refined deep cobalt acoustic engineering key visual on matte navy-slate backdrop (#0B121D) with soft cobalt glow (#037CC2) and ice-cyan accents (#58C7FF). Centered flat-screen Android punch-hole phone displaying minimalist Speaker Cleaner UI with glowing frequency ring 165 Hz and cobalt pill PLAY TONE. Fine multi-layered parallel cobalt and ice-cyan sine acoustic wave curves fan across bottom edge lifting tiny clear glossy water droplets with specular highlights. Titanium white headline Clear Wave and eyebrow ACOUSTIC · PULSE. Zero logos, not cyberpunk.",
      "source": {
        "name": "Sennheiser Acoustic Identity & Waveform Heritage",
        "url": "https://www.sennheiser.com/"
      },
      "preview": {
        "bg": "radial-gradient(60% 50% at 50% 45%,rgba(3,124,194,.42),transparent 72%),#0B121D",
        "ink": "#EEF4F9",
        "label": "ACOUSTIC · PULSE",
        "title": "Clear Wave",
        "sub": "精密钴蓝声场 × 多轨正弦线阵",
        "ctaText": "PLAY TONE",
        "cta": "background:#037CC2;color:#FFFFFF;border-radius:999px",
        "phone": "background:#0F1826;border:1.5px solid #58C7FF;border-radius:16px;color:#58C7FF;box-shadow:0 0 36px rgba(3,124,194,.38)",
        "font": "mono"
      },
      "prompts": {
        "overview": "森海钴蓝声场 · 精密波形舱（sty-sennheiser-cobalt，本期唯一暗色 1/6）｜适配扬声器清洁（主）/ 屏幕控制｜色板 #0B121D / #037CC2 / #58C7FF / #EEF4F9 / #7B8FA6｜以经典声学钴蓝与细密正弦线阵具象化看不见的音频频率。",
        "imagePrompt": "Vertical 9:16 sleek deep cobalt acoustic engineering key visual for a Speaker Cleaner app on deep matte navy-slate backdrop (#0B121D) with focused cobalt glow (#037CC2) and ice-cyan rim accents (#58C7FF). Centered Android punch-hole flat-screen phone showing minimalist UI with glowing circular ring reading '165 Hz', subtle horizontal waveforms inside, and cobalt rounded button 'PLAY TONE'. Multi-layered fine cobalt and cyan sine wave curves sweep behind bottom edge lifting tiny glistening water droplets. Titanium white headline 'Clear Wave', cyan monospace eyebrow 'ACOUSTIC · PULSE'. Refined audio studio feel, not cyberpunk, zero logos.",
        "videoPrompt": "按「森海钴蓝声场 · 精密波形舱（sty-sennheiser-cobalt）」制作扬声器清洁投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #0B121D/#037CC2/#58C7FF/#EEF4F9/#7B8FA6；组合 mo-wave-array + mo-number-roll + mo-tap-ripple；配清澈柔和的 165Hz 扫频纯音与轻微水珠音效；严禁承诺 100% 排水或硬件修复。",
        "codeSnippet": ":root{--bg:#0B121D;--cobalt:#037CC2;--cyan:#58C7FF;--ink:#EEF4F9;--muted:#7B8FA6}\n.sc-ring{border:2px solid var(--cyan);border-radius:50%;box-shadow:0 0 28px rgba(88,199,255,.35),inset 0 0 18px rgba(3,124,194,.25);color:var(--ink)}"
      },
      "image": "assets/research_270103_06.jpg"
    },
    {
      "id": "sty-nuphy-coast",
      "name": "低矮磨砂键帽 · 奶油抹茶轻轴",
      "en": "Low-Profile Tactile Keycap Pastel",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 29,
      "products": [
        "clicker",
        "prompter"
      ],
      "palette": [
        {
          "hex": "#F4F2EC",
          "role": "温润象牙桌面底"
        },
        {
          "hex": "#84B395",
          "role": "抹茶轻绿路径"
        },
        {
          "hex": "#F28C6B",
          "role": "杏桃珊瑚功能键"
        },
        {
          "hex": "#5B8FB9",
          "role": "晴空石板蓝眉标"
        },
        {
          "hex": "#262A2E",
          "role": "深岩灰主字"
        }
      ],
      "fonts": "几何无衬线粗体（Inter / Plus Jakarta Sans ExtraBold 60–88px，字距 -0.02em）+ 等宽参数读数（JetBrains Mono tabular-nums，150 ms / x12 / 01–03）",
      "texture": "明亮温润象牙白桌面基底，搭配低矮球面磨砂 PBT 键帽道具（奶油白、抹茶绿、杏桃橙、石板蓝无字符纯色键帽），柔和棚拍漫射接触阴影，轻盈清爽的桌搭触感美学",
      "phone": "Android 居中挖孔直屏手机正面居中平置，屏幕呈现米白干净浅色界面：01→02→03 三枚抹茶绿圆环靶点以细绿线相连，底部圆角控制胶囊显示 150 ms | x12 与杏桃橙圆形播放键",
      "layout": {
        "v": "9:16 概念样图参考：顶部石板蓝眉标 + 深岩灰主标，中部直屏手机正面居中，下方散落低矮磨砂彩色键帽道具",
        "h": "16:9 实际投放主构图：左 42% 标题 + 彩色键帽参数模块（150 ms / x12 / 01–03 步进说明），右 58% 象牙桌面直屏操作演示与周围键帽轻视差",
        "s": "1:1 方版：居中直屏路径演示，四角点缀抹茶/杏桃/石板蓝磨砂键帽"
      },
      "timeline": [
        [
          "0–2s",
          "象牙白桌面柔光展开，底部三色磨砂键帽错峰轻弹落位（mo-spring-pop）"
        ],
        [
          "2–5s",
          "直屏手机平稳浮现，01→02→03 点位圆环与细绿折线顺序描出（mo-stroke-draw）"
        ],
        [
          "5–11s",
          "等宽参数滚动就位（150 ms / x12，mo-number-roll），杏桃橙圆形开始键触发轻涟漪（mo-tap-ripple）"
        ],
        [
          "11–14s",
          "绿色路径节点平稳循环演示一次，体现轻快节律与无感自动化效率"
        ],
        [
          "14–16s",
          "画面收束至全景清晰构图与 CTA，定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-spring-pop",
        "mo-stroke-draw",
        "mo-number-roll",
        "mo-tap-ripple"
      ],
      "terms": [
        "cam-overhead-flatlay",
        "lt-soft-shadow",
        "cam-parallax",
        "rh-hold"
      ],
      "avoid": "点击器实际投放严格仅做 16:9 横版（9:16 样图仅作工作台视觉概念参考）；严禁任何游戏挂机、社媒点赞、领金币或刷量暗示；键帽与界面严禁出现 NuPhy 等第三方商标。",
      "summary": "奶油象牙底 + 低矮球面磨砂抹茶/杏桃/石板蓝键帽 + 极简折线点位卡，把点击器做出清爽治愈的轻量化桌搭机械感。",
      "scenes": "点击器 16:9 日常效率主投、提词器快捷键遥控说明、年轻职场人群轻量化工具片",
      "imgDesc": "Vertical 9:16 bright tactile editorial key visual for an Auto Clicker productivity app on warm ivory desk (#F4F2EC). Centered flat-screen punch-hole Android smartphone showing pins 01, 02, 03 connected by thin matcha green lines (#84B395), bottom pill 150 ms, x12, apricot orange play button (#F28C6B). Blank matte low-profile pastel PBT keycaps around the phone bottom. Slate blue eyebrow TACTILE · FLOW and charcoal headline SMOOTH TAPS. Zero logos, zero gaming hints.",
      "source": {
        "name": "NuPhy Air75 COAST Low-Profile Keycap Design",
        "url": "https://nuphy.com/"
      },
      "preview": {
        "bg": "#F4F2EC",
        "ink": "#262A2E",
        "label": "TACTILE · FLOW",
        "title": "SMOOTH TAPS",
        "sub": "奶油抹茶低矮磨砂键帽",
        "ctaText": "150 ms",
        "cta": "background:#F28C6B;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FAF9F5;border:2px solid #262A2E;border-radius:16px;color:#84B395;box-shadow:0 14px 28px rgba(38,42,46,.12)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(91,143,185,.12)"
      },
      "prompts": {
        "overview": "低矮磨砂键帽 · 奶油抹茶轻轴（sty-nuphy-coast）｜适配点击器（主，实投 16:9 / 9:16 样图仅作概念参考）、提词器｜色板 #F4F2EC / #84B395 / #F28C6B / #5B8FB9 / #262A2E｜柔和治愈的低矮球面 PBT 键帽桌搭语言，差异化跳出暗黑极客风点击器。",
        "imagePrompt": "Vertical 9:16 bright tactile editorial product key visual for an Auto Clicker productivity app. Warm ivory desk (#F4F2EC) with soft studio daylight shadows. Centered flat-screen Android punch-hole phone showing clean light UI with pins '01', '02', '03' connected by thin matcha green lines (#84B395), bottom pill reading '150 ms | x12' and coral-apricot circular play button (#F28C6B). Unbranded blank matte low-profile spherical PBT keycaps in matcha, apricot, slate blue, and cream around the lower edges. Eyebrow 'TACTILE · FLOW', headline 'SMOOTH TAPS'. Zero logos, zero gaming hints.",
        "videoPrompt": "按「低矮磨砂键帽 · 奶油抹茶轻轴（sty-nuphy-coast）」制作点击器 16:9 横版投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #F4F2EC / #84B395 / #F28C6B / #5B8FB9 / #262A2E；左 42% 排主标与参数卡，右 58% 演示 01/02/03 折线路径；组合 mo-spring-pop + mo-stroke-draw + mo-number-roll + mo-tap-ripple；严禁游戏/刷量/点赞暗示及第三方商标。",
        "codeSnippet": ":root{--bg:#F4F2EC;--matcha:#84B395;--apricot:#F28C6B;--slate:#5B8FB9;--ink:#262A2E}\n.np-pin{width:40px;height:40px;border-radius:50%;border:2px solid var(--matcha);background:#FAF9F5;color:var(--ink);font:700 13px/1 'JetBrains Mono',monospace;box-shadow:0 0 0 6px rgba(132,179,149,.18)}\n.np-keycap{border-radius:10px;box-shadow:inset 0 2px 4px rgba(255,255,255,.55),0 6px 14px rgba(38,42,46,.14)}"
      },
      "image": "assets/research_270103_07.jpg"
    },
    {
      "id": "sty-appointed-linen",
      "name": "亚麻布纹手账 · 烫金纪念册",
      "en": "Woven Linen Bookcloth Keepsake",
      "category": "温暖生活",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 29,
      "products": [
        "couple",
        "watermark"
      ],
      "palette": [
        {
          "hex": "#F5EFE6",
          "role": "天然亚麻棉布底"
        },
        {
          "hex": "#E4B4B4",
          "role": "暮粉布纹耳标"
        },
        {
          "hex": "#6E8BA4",
          "role": "丹宁蓝里程碑点"
        },
        {
          "hex": "#C29B48",
          "role": "哑光黄铜烫金"
        },
        {
          "hex": "#3B312B",
          "role": "浓缩棕主字"
        }
      ],
      "fonts": "优雅古典衬线标题（Playfair Display / Libre Baskerville 58–80px）+ 简洁等距无衬线大写副标（12–14px，字距 0.16em）；数字 365 使用衬线粗体呈现纪念册烫印质感",
      "texture": "晨光斜照下的天然燕麦亚麻棉布精装封面肌理（lt-bookcloth-emboss），左侧露出复古黄铜双线圈装订环与暮粉织物标签，右下点缀黄铜回形针与一枝浅奶油干花，高端实体文具温度感",
      "phone": "Android 居中挖孔直屏手机端正平置精装亚麻手账中央，屏内延续暖棉纸底：顶部黄铜细线爱心、居中大号浓缩棕 365 与 DAYS TOGETHER、暮粉与丹宁蓝圆点里程碑进度条及圆角描边 OUR STORY 胶囊",
      "layout": {
        "v": "9:16 概念样图参考：左侧黄铜双线圈纵向收边，上部烫金眉标 + 衬线主标，中部直屏手机平放亚麻封面，右下干花与黄铜夹点缀",
        "h": "16:9 横版构图：左侧 45% 展示亚麻手账页与 365 天里程碑叙事，右侧 55% 直屏小组件与纪念日列表演示",
        "s": "1:1 方版：以直屏 365 爱心卡片为中心，左侧露出装订环与暮粉布标，构图饱满平衡"
      },
      "timeline": [
        [
          "0–2s",
          "晨光斜影掠过亚麻布纹封面，黄铜烫金眉标与 365 DAYS 柔和显影（lt-bookcloth-emboss）"
        ],
        [
          "2–5s",
          "直屏手机平稳落位，细线黄铜爱心轻柔描出（mo-stroke-draw）"
        ],
        [
          "5–10.5s",
          "数字由 360 轻快滚动定格 365（mo-number-roll），暮粉/丹宁蓝里程碑圆点依次点亮（mo-stagger-up）"
        ],
        [
          "10.5–13.5s",
          "轻推突出布纹与屏内纸感一致性（cam-push-in）"
        ],
        [
          "13.5–16s",
          "OUR STORY 描边按钮微亮，全景温柔定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-stroke-draw",
        "mo-number-roll",
        "mo-stagger-up",
        "mo-blur-in"
      ],
      "terms": [
        "lt-bookcloth-emboss",
        "cam-overhead-flatlay",
        "cam-push-in",
        "rh-hold"
      ],
      "avoid": "避免过多杂乱文具道具破坏高端留白；衬线字体在非拉丁语种（如日/韩/泰/阿语）须替换当地优雅衬线或清晰无衬线；严禁出现 Appointed 等第三方品牌标志。",
      "summary": "天然亚麻棉布封面 + 复古黄铜双线圈与暮粉布标 + 浓缩棕衬线烫印数字，把情侣倒数日拍出实体典藏纪念册质感。",
      "scenes": "情侣倒数日周年庆/桌面小组件推广、水印相机旅行纪念册风、高审美礼赠情绪片",
      "imgDesc": "Vertical 9:16 sunlit flat-lay editorial key visual for a Couple Countdown app on oatmeal woven linen bookcloth (#F5EFE6) with antique brass wire-o spiral binding on left and blush pink cloth tab (#E4B4B4). Headline LOVE · JOURNAL and 365 DAYS in espresso serif (#3B312B). Centered flat-screen punch-hole Android phone showing brass thin-line heart, 365 DAYS TOGETHER, blush and chambray blue (#6E8BA4) milestone dot strip, OUR STORY pill. Brass paper clip and tiny dried baby's breath sprig in corner. Zero logos.",
      "source": {
        "name": "Appointed Woven Bookcloth Planner Palette",
        "url": "https://appointed.co/"
      },
      "preview": {
        "bg": "#F5EFE6",
        "ink": "#3B312B",
        "label": "LOVE · JOURNAL",
        "title": "365 DAYS",
        "sub": "亚麻布纹 × 黄铜烫金纪念册",
        "ctaText": "OUR STORY",
        "cta": "background:transparent;border:1.5px solid #C29B48;color:#3B312B;border-radius:999px",
        "phone": "background:#FAF6F0;border:2px solid #3B312B;border-radius:16px;color:#C29B48;box-shadow:0 16px 32px rgba(59,49,43,.14)",
        "font": "serif",
        "deco": "noise"
      },
      "prompts": {
        "overview": "亚麻布纹手账 · 烫金纪念册（sty-appointed-linen）｜适配情侣倒数日（主）、水印相机｜色板 #F5EFE6 / #E4B4B4 / #6E8BA4 / #C29B48 / #3B312B｜天然亚麻棉布、黄铜线圈与哑光烫金压凹的高端极简文具风。",
        "imagePrompt": "Vertical 9:16 sunlit tabletop flat-lay editorial key visual for a Couple Countdown app. Natural oatmeal woven linen bookcloth planner (#F5EFE6) with morning window shadow, antique brass double-loop wire binding on the left edge, blush pink cloth tab (#E4B4B4). Brass eyebrow 'LOVE · JOURNAL', espresso serif headline '365 DAYS' (#3B312B). Centered flat-screen Android punch-hole phone showing warm cream UI with thin brass heart, '365', 'DAYS TOGETHER', blush and chambray blue (#6E8BA4) milestone dot row, outlined pill 'OUR STORY'. Minimal brass clip and tiny dried baby's breath sprig. Zero logos.",
        "videoPrompt": "按「亚麻布纹手账 · 烫金纪念册（sty-appointed-linen）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #F5EFE6 / #E4B4B4 / #6E8BA4 / #C29B48 / #3B312B；9:16 顶标 + 左侧线圈 + 居中直屏；16:9 左叙事卡右直屏；1:1 聚焦 365 与里程碑点列；动效组合 mo-stroke-draw + mo-number-roll + mo-stagger-up；配 lt-bookcloth-emboss 晨光斜影与柔缓钢琴声。",
        "codeSnippet": ":root{--linen:#F5EFE6;--blush:#E4B4B4;--chambray:#6E8BA4;--brass:#C29B48;--espresso:#3B312B}\n.ap-linen{background:repeating-linear-gradient(0deg,rgba(59,49,43,.025) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(59,49,43,.02) 0 1px,transparent 1px 3px),var(--linen)}\n.ap-foil{color:var(--brass);text-shadow:0 1px 0 rgba(255,255,255,.55)}"
      },
      "image": "assets/research_270103_09.jpg"
    },
    {
      "id": "sty-ulysses-sheet",
      "name": "极简白纸稿笺 · 柔灰打字机聚焦",
      "en": "Minimalist Sheet Typewriter Focus",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 29,
      "products": [
        "prompter",
        "screen"
      ],
      "palette": [
        {
          "hex": "#F7F9FC",
          "role": "雪雾稿纸底"
        },
        {
          "hex": "#2B83E2",
          "role": "晴空钢笔蓝"
        },
        {
          "hex": "#E8EFF7",
          "role": "浅冰蓝聚焦条"
        },
        {
          "hex": "#8A99AB",
          "role": "失焦辅句灰"
        },
        {
          "hex": "#1C2530",
          "role": "石墨正文黑"
        }
      ],
      "fonts": "清爽原生无衬线 / 人文正文体（Inter / SF Pro / 思源黑体 Regular-SemiBold），正文行距 1.8，当前高亮句加大字重并居中锚定，失焦上下句降至 45% 不透明度",
      "texture": "极致克制的雪雾白稿笺背景与顶部极淡天蓝漫射光，手机后方微微斜叠两张极简纯白纸角，营造原生写作软件级无干扰沉浸感",
      "phone": "Android 居中挖孔直屏手机纯净悬浮，屏内顶部一条晴空蓝细速度进度条，中央启用打字机居中聚焦条（浅冰蓝圆角底 + 3px 晴空蓝左竖线），加粗高亮当前句，上下辅句柔和退灰，底部简洁蓝色播放键与 1.0x",
      "layout": {
        "v": "9:16 概念样图参考：顶部晴空蓝眉标 + 石墨主标，居中直屏手机与后方轻叠双层白纸角，呼吸留白充足",
        "h": "16:9 横版构图：左 40% 主标与无干扰提词卖点卡（语速 1.0x / 居中聚焦），右 60% 大幅直屏稿笺实时滚动演示",
        "s": "1:1 方版：聚焦手机中部三行台词对比与浅冰蓝高亮聚焦条"
      },
      "timeline": [
        [
          "0–2s",
          "雪雾纸底与淡蓝顶光轻入，后方白纸角轻柔展开（mo-blur-in）"
        ],
        [
          "2–5s",
          "直屏手机浮现，顶部速度条平滑推进，三行稿件就位"
        ],
        [
          "5–12s",
          "打字机居中滚动逐句切换高亮（mo-typewriter-scroll），当前句保持在浅冰蓝聚焦条内清晰可读"
        ],
        [
          "12–14s",
          "轻点底部 1.0x 播放控件显示平稳滚动反馈（mo-tap-ripple）"
        ],
        [
          "14–16s",
          "全景安静停稳 ≥2s，凸显清晰、不焦虑的口播阅读体验（rh-hold）"
        ]
      ],
      "motions": [
        "mo-typewriter-scroll",
        "mo-blur-in",
        "mo-tap-ripple",
        "mo-progress-fill"
      ],
      "terms": [
        "cam-push-in",
        "lt-soft-shadow",
        "rh-hold"
      ],
      "avoid": "严禁堆砌工具栏按钮、广告贴纸或高饱和渐变背景；当前句与上下失焦句须保持明确视觉对比但不刺眼；严禁出现 Ulysses 等第三方品牌商标。",
      "summary": "雪雾稿纸白 + 晴空钢笔蓝左竖线聚焦条 + 打字机居中失焦排版，为提词器带来原生写作软件级的宁静专业感。",
      "scenes": "提词器口播/录制/稿件编辑主投、屏幕控制安静阅读模式、创作者高效工具片",
      "imgDesc": "Vertical 9:16 serene minimalist native software key visual for a Teleprompter app on snow-white sheet (#F7F9FC). Layered crisp white paper sheet corners peek diagonally behind a flat-screen punch-hole Android phone. Screen shows thin cerulean progress bar (#2B83E2), centered ice-blue active highlight strip (#E8EFF7) with left blue accent bar reading Speak calmly and clearly. in graphite ink (#1C2530), dimmed slate lines (#8A99AB) One steady line at a time. above and below, bottom cerulean play button and 1.0x. Eyebrow TYPEWRITER · MODE, headline STAY STEADY. Zero logos.",
      "source": {
        "name": "Ulysses Distraction-Free Sheet & Typewriter Mode",
        "url": "https://ulysses.app/"
      },
      "preview": {
        "bg": "linear-gradient(180deg,#ECF4FD 0%,#F7F9FC 65%)",
        "ink": "#1C2530",
        "label": "TYPEWRITER · MODE",
        "title": "STAY STEADY",
        "sub": "雪雾稿笺 × 打字机居中聚焦",
        "ctaText": "1.0x",
        "cta": "background:#2B83E2;color:#FFFFFF;border-radius:999px",
        "phone": "background:#FFFFFF;border:1.5px solid #D3DFEC;border-radius:16px;color:#2B83E2;box-shadow:0 16px 34px rgba(28,37,48,.1)",
        "font": "display"
      },
      "prompts": {
        "overview": "极简白纸稿笺 · 柔灰打字机聚焦（sty-ulysses-sheet）｜适配提词器（主）、屏幕控制｜色板 #F7F9FC / #2B83E2 / #E8EFF7 / #8A99AB / #1C2530｜源自原生写作软件的打字机居中聚焦模式与极致留白美学，零视觉干扰。",
        "imagePrompt": "Vertical 9:16 serene minimalist editorial software key visual for a Teleprompter app. Snow-white sheet backdrop (#F7F9FC) with faint soft sky glow from top. Two minimal white paper sheet corners subtly layered diagonally behind a centered flat-screen Android punch-hole smartphone. Screen displays thin cerulean-blue top progress bar (#2B83E2), centered ice-blue rounded focus strip (#E8EFF7) with 3px cerulean left bar reading 'Speak calmly and clearly.' in bold graphite ink (#1C2530), dimmed slate lines (#8A99AB) reading 'One steady line at a time.' above and below, bottom cerulean play icon and '1.0x'. Eyebrow 'TYPEWRITER · MODE', headline 'STAY STEADY'. Zero logos.",
        "videoPrompt": "按「极简白纸稿笺 · 柔灰打字机聚焦（sty-ulysses-sheet）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #F7F9FC / #2B83E2 / #E8EFF7 / #8A99AB / #1C2530；9:16 居中直屏叠纸角；16:9 左卖点卡右稿笺滚动；1:1 聚焦居中高亮条；核心动效 mo-typewriter-scroll 逐句定格切换，严禁出现第三方商标。",
        "codeSnippet": ":root{--sheet:#F7F9FC;--blue:#2B83E2;--focus:#E8EFF7;--muted:#8A99AB;--ink:#1C2530}\n.ul-line{color:var(--muted);padding:12px 16px;border-radius:10px;border-left:3px solid transparent;transition:none}\n.ul-line.active{background:var(--focus);border-left-color:var(--blue);color:var(--ink);font-weight:700}"
      },
      "image": "assets/research_270103_11.jpg"
    },
    {
      "id": "sty-vifa-nordic",
      "name": "北欧羊毛织网 · 冰蓝沙黄声学",
      "en": "Nordic Wool Acoustic Aluminum",
      "category": "现代科技",
      "tier": "S",
      "date": "2027-01-03",
      "batch": 29,
      "products": [
        "cleaner",
        "screen"
      ],
      "palette": [
        {
          "hex": "#F2F0EA",
          "role": "卵石灰展馆底"
        },
        {
          "hex": "#3A7CA5",
          "role": "峡湾海蓝织网"
        },
        {
          "hex": "#E7C85B",
          "role": "北欧沙黄按键"
        },
        {
          "hex": "#CBD0D4",
          "role": "哑光拉丝铝框"
        },
        {
          "hex": "#22333B",
          "role": "松墨深灰主字"
        }
      ],
      "fonts": "克制现代北欧无衬线（Inter / Plus Jakarta Sans Bold 60–84px），声学频率数字 165 Hz 采用 tabular-nums 等宽对齐，按钮大写轻字距 0.08em",
      "texture": "明亮卵石灰展馆墙面背景与柔和北欧侧逆光，机身旁置入圆润哑光拉丝铝框搭配细密编织的峡湾蓝/沙黄混纺声学羊毛网布（lt-fabric-weave），手机底边飞溅清透晶莹的日光折射微水珠",
      "phone": "Android 居中挖孔直屏手机纯净正面展示：白底清爽声学界面，多层纤细峡湾蓝同心声波弧环绕大字 165 Hz / WATER EJECT，底部沙黄色圆角胶囊按钮 PLAY WAVE",
      "layout": {
        "v": "9:16 概念样图参考：顶部峡湾蓝眉标 + 松墨主标，左后方斜衬拉丝铝织网音箱角，居中直屏 + 底边透明水珠甩出",
        "h": "16:9 横版构图：左 42% 声波频率说明与 PLAY WAVE 交互卡，右 58% 织网音箱 × 直屏排水动效全景",
        "s": "1:1 方版：聚焦 165 Hz 同心声波弧、织网纹理与底边水珠细节"
      },
      "timeline": [
        [
          "0–2s",
          "卵石灰北欧日光柔和铺开，拉丝铝织网音箱微推显露纤维肌理（lt-fabric-weave）"
        ],
        [
          "2–5s",
          "直屏手机平稳落位，165 Hz 读数与多层峡湾蓝同心声波弧展开（mo-wave-array）"
        ],
        [
          "5–11s",
          "轻按沙黄色 PLAY WAVE 胶囊（mo-tap-ripple），声波弧由内向外脉冲震荡，底边清透水珠折射飞出（lt-caustic-rim）"
        ],
        [
          "11–13.5s",
          "微推至底边水珠与声波节奏细节（cam-push-in）"
        ],
        [
          "13.5–16s",
          "回归平静通透全景定格 ≥2s（rh-hold）"
        ]
      ],
      "motions": [
        "mo-wave-array",
        "mo-tap-ripple",
        "mo-number-roll",
        "mo-blur-in"
      ],
      "terms": [
        "lt-fabric-weave",
        "lt-caustic-rim",
        "cam-push-in",
        "rh-hold"
      ],
      "avoid": "严禁退回黑底霓虹声波或游戏电音感；水珠须呈现自然清透的物理飞溅而非夸大洪水特效；严禁出现 Vifa/Kvadrat 等第三方商标及「100% 瞬间排水」承诺。",
      "summary": "北欧卵石灰展馆 + 峡湾海蓝与沙黄混纺羊毛织网拉丝铝 + 清透日光水珠飞溅，为扬声器清洁打造博物馆级高端工业设计感。",
      "scenes": "扬声器清洁声波排水核心卖点片、高客单价地区品牌质感投放、屏幕控制白噪音扩展",
      "imgDesc": "Vertical 9:16 Scandinavian industrial design key visual for a Speaker Cleaner app on pebble off-white surface (#F2F0EA). Matte brushed aluminum frame (#CBD0D4) wrapped in fjord-blue (#3A7CA5) and sand-yellow (#E7C85B) woven wool acoustic fabric peeking behind a flat-screen punch-hole Android phone. Screen displays concentric fjord-blue wave arcs around 165 Hz, WATER EJECT, and sand-yellow pill PLAY WAVE. Crystal-clear glistening water droplets arc gently outward from bottom speaker edge. Eyebrow NORDIC · ACOUSTIC, headline CLEAR SOUND. Zero logos.",
      "source": {
        "name": "Vifa Copenhagen Nordic Wool Acoustic Design",
        "url": "https://vifa.dk/"
      },
      "preview": {
        "bg": "#F2F0EA",
        "ink": "#22333B",
        "label": "NORDIC · ACOUSTIC",
        "title": "CLEAR SOUND",
        "sub": "北欧羊毛织网 × 冰蓝沙黄声学",
        "ctaText": "PLAY WAVE",
        "cta": "background:#E7C85B;color:#22333B;border-radius:999px",
        "phone": "background:#FFFFFF;border:2px solid #CBD0D4;border-radius:16px;color:#3A7CA5;box-shadow:0 14px 28px rgba(34,51,59,.12)",
        "font": "display",
        "deco": "dots",
        "dc": "rgba(58,124,165,.1)"
      },
      "prompts": {
        "overview": "北欧羊毛织网 · 冰蓝沙黄声学（sty-vifa-nordic）｜适配扬声器清洁（主）、屏幕控制｜色板 #F2F0EA / #3A7CA5 / #E7C85B / #CBD0D4 / #22333B｜北欧工业设计拉丝铝与混纺羊毛声学织网肌理，明亮克制且质感出众。",
        "imagePrompt": "Vertical 9:16 Scandinavian industrial design product photography for a Speaker Cleaner water-eject app. Bright pebble off-white surface (#F2F0EA) with soft daylight. Softly rounded matte brushed aluminum speaker frame (#CBD0D4) covered in woven fjord-blue (#3A7CA5) and warm sand-yellow (#E7C85B) wool textile peeking behind a straight-on flat-screen Android punch-hole smartphone. Screen shows minimal light UI with concentric fjord-blue sound-wave arcs, '165 Hz', 'WATER EJECT', and rounded sand-yellow button 'PLAY WAVE'. Crystal-clear glistening micro water droplets arc gracefully from bottom edge. Eyebrow 'NORDIC · ACOUSTIC', headline 'CLEAR SOUND'. Zero logos.",
        "videoPrompt": "按「北欧羊毛织网 · 冰蓝沙黄声学（sty-vifa-nordic）」制作扬声器清洁投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：:root 锁定 #F2F0EA / #3A7CA5 / #E7C85B / #CBD0D4 / #22333B；9:16 顶标 + 织网音箱角 + 直屏飞溅水珠；16:9 左频谱参数右全景；1:1 聚焦 165 Hz 弧环与水珠；动效组合 mo-wave-array + mo-tap-ripple + mo-number-roll；严禁第三方商标及 100% 绝对化承诺。",
        "codeSnippet": ":root{--pebble:#F2F0EA;--fjord:#3A7CA5;--sand:#E7C85B;--alu:#CBD0D4;--pine:#22333B}\n.vf-mesh{background:repeating-linear-gradient(45deg,rgba(58,124,165,.22) 0 2px,rgba(231,200,91,.18) 2px 4px),#5686A4}\n.vf-btn{background:var(--sand);color:var(--pine);border-radius:999px;font-weight:800;letter-spacing:.08em}"
      },
      "image": "assets/research_270103_12.jpg"
    }
    
    ];
  styles.forEach(s => { s.prompts = Object.assign(buildStylePrompts(s), s.prompts || {}); });

  /* ------------------------------------------------------------------
   * 常用动效积木（CSS 实时预览；renderAt 用法见 AI_STYLE_GUIDE.md）
   * 每条：html（演示结构，类名以 id 为前缀）+ css（keyframes）+ gsap（逐帧写法）
   * ------------------------------------------------------------------ */
  const motions = [
    { id: "mo-stagger-up", name: "错峰上浮入场", category: "入场", date: TODAY_SEED,
      summary: "多行文字/卡片依次从下方 24px 上浮并淡入，间隔 80–120ms，最通用的高级入场。",
      params: "y: 24→0 · opacity 0→1 · 0.5s · power3.out · stagger 0.1s", use: "标题、卖点列表、卡片组",
      html: '<div class="mo-su"><span>Track every day</span><span>Never miss a date</span><span>Widgets included</span></div>',
      css: ".mo-su{display:flex;flex-direction:column;gap:8px;font-size:22px;font-weight:700}.mo-su span{opacity:0;animation:moSu 3s cubic-bezier(.22,1,.36,1) infinite}.mo-su span:nth-child(2){animation-delay:.1s}.mo-su span:nth-child(3){animation-delay:.2s}@keyframes moSu{0%{opacity:0;transform:translateY(24px)}18%,82%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}",
      gsap: "gsap.from('.line',{y:24,opacity:0,duration:.5,ease:'power3.out',stagger:.1})\n// renderAt: p=clamp((t-t0-i*0.1)/0.5); el.style.opacity=ease(p); el.style.transform=`translateY(${24*(1-ease(p))}px)`" },
    { id: "mo-spring-pop", name: "弹性回弹放大", category: "强调", date: TODAY_SEED,
      summary: "元素从 0.6 放大到 1.08 再回弹到 1，带过冲的 Q 弹感，适合按钮、贴纸、图标出场。",
      params: "scale 0.6→1.08→1 · 0.45s · cubic-bezier(.34,1.56,.64,1)", use: "CTA、图标、贴纸、Hook 大字",
      html: '<div class="mo-sp">Tap Once!</div>',
      css: ".mo-sp{background:#FDE047;color:#111;font-weight:900;font-size:26px;padding:14px 28px;border:3px solid #111;border-radius:12px;box-shadow:5px 5px 0 #111;animation:moSp 2.4s cubic-bezier(.34,1.56,.64,1) infinite}@keyframes moSp{0%{transform:scale(.6);opacity:0}20%{transform:scale(1);opacity:1}85%{transform:scale(1);opacity:1}100%{transform:scale(.9);opacity:0}}",
      gsap: "gsap.from(el,{scale:.6,opacity:0,duration:.45,ease:'back.out(2.2)'})" },
    { id: "mo-mask-wipe", name: "遮罩擦除揭示", category: "转场", date: TODAY_SEED,
      summary: "用 clip-path 从左到右擦出文字或画面，干净利落的编辑感揭示。",
      params: "clip-path inset(0 100% 0 0)→inset(0 0 0 0) · 0.6s · power4.inOut", use: "标题揭示、截图切换、瑞士风",
      html: '<div class="mo-mw">CLEAR STEPS</div>',
      css: ".mo-mw{font:900 38px/1 Arial Black,sans-serif;color:#fff;background:#E30613;padding:10px 18px;animation:moMw 2.6s cubic-bezier(.77,0,.18,1) infinite}@keyframes moMw{0%{clip-path:inset(0 100% 0 0)}25%,80%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 0 0 100%)}}",
      gsap: "gsap.fromTo(el,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.6,ease:'power4.inOut'})" },
    { id: "mo-number-roll", name: "数字滚动定格", category: "数据", date: TODAY_SEED,
      summary: "数字像老虎机一样逐位滚动后定格，强化数据卖点（天数、次数、分贝、时长）。",
      params: "每位 translateY 0→-90% · 1.2s · power2.out · 末位多滚一圈", use: "恋爱天数、点击次数、专注时长、坐标读数",
      html: '<div class="mo-nr">' + [1, 2, 3].map(() => '<span class="c"><i>' + [0,1,2,3,4,5,6,7,8,9].map(d => '<s>' + d + '</s>').join('') + '</i></span>').join('') + '<b>DAYS</b></div>',
      css: ".mo-nr{display:flex;align-items:flex-end;gap:2px;font:800 64px/1 'Segoe UI',sans-serif;font-variant-numeric:tabular-nums}.mo-nr .c{height:64px;overflow:hidden;display:inline-block}.mo-nr i{display:flex;flex-direction:column;font-style:normal;animation:moNr 3s cubic-bezier(.16,1,.3,1) infinite}.mo-nr .c:nth-child(1) i{--to:-192px}.mo-nr .c:nth-child(2) i{--to:-384px;animation-delay:.08s}.mo-nr .c:nth-child(3) i{--to:-320px;animation-delay:.16s}.mo-nr s{text-decoration:none;height:64px;line-height:64px;display:block}.mo-nr b{font-size:16px;margin:0 0 10px 8px;color:#F59E0B}@keyframes moNr{0%{transform:translateY(0)}45%,90%{transform:translateY(var(--to))}100%{transform:translateY(var(--to));opacity:.3}}",
      gsap: "// renderAt: val=Math.round(target*easeOutExpo(clamp((t-t0)/1.2))); el.textContent=val.toLocaleString()" },
    { id: "mo-tap-ripple", name: "点击涟漪 + 指尖按压", category: "交互", date: TODAY_SEED,
      summary: "手指/光标落点处扩散两圈涟漪，按钮同步按下 0.96，演示真实点击位置（落点必须按截图像素对齐）。",
      params: "ring scale 0→2.4 · opacity .6→0 · 0.6s · 两圈间隔 0.15s · 按钮 scale .96", use: "点击器、所有功能操作演示",
      html: '<div class="mo-tr"><div class="btn">Start</div><i></i><i></i></div>',
      css: ".mo-tr{position:relative}.mo-tr .btn{width:110px;height:110px;border-radius:50%;background:#2563EB;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;animation:moTrB 2s infinite}.mo-tr i{position:absolute;left:50%;top:50%;width:110px;height:110px;margin:-55px;border-radius:50%;border:3px solid #93C5FD;opacity:0;animation:moTr 2s ease-out infinite}.mo-tr i:nth-of-type(2){animation-delay:.15s}@keyframes moTr{0%,30%{transform:scale(.6);opacity:0}32%{opacity:.7}70%,100%{transform:scale(2.2);opacity:0}}@keyframes moTrB{0%,28%,40%,100%{transform:scale(1)}32%{transform:scale(.94)}}",
      gsap: "tl.to(btn,{scale:.94,duration:.08}).to(btn,{scale:1,duration:.2,ease:'back.out(3)'}).fromTo(ring,{scale:.6,opacity:.7},{scale:2.2,opacity:0,duration:.6},'<')" },
    { id: "mo-phone-float", name: "手机 3D 悬浮微倾", category: "产品展示", date: TODAY_SEED,
      summary: "手机在 perspective 下做 ±8° 的缓慢 Y 轴摆动与上下 6px 漂浮，保持正面可读的同时有空间感。",
      params: "perspective 1200px · rotateY ±8° · translateY ±6px · 4s · sine.inOut 循环", use: "产品主镜头、Hero 画面",
      html: '<div class="mo-pf"><div class="ph"><b>9:41</b><span></span><span></span><span></span></div></div>',
      css: ".mo-pf{perspective:1200px}.mo-pf .ph{width:110px;height:220px;border-radius:22px;background:linear-gradient(160deg,#1e293b,#0f172a);border:3px solid #334155;padding:14px 10px;display:flex;flex-direction:column;gap:8px;box-shadow:0 30px 50px -20px rgba(56,189,248,.5);animation:moPf 4s ease-in-out infinite}.mo-pf b{font-size:11px;color:#94A3B8}.mo-pf span{height:30px;border-radius:8px;background:rgba(56,189,248,.25)}@keyframes moPf{0%,100%{transform:rotateY(-8deg) translateY(0)}50%{transform:rotateY(8deg) translateY(-6px)}}",
      gsap: "// renderAt: phone.style.transform=`rotateY(${8*Math.sin(t*Math.PI/2)}deg) translateY(${-6*Math.sin(t*Math.PI)}px)`" },
    { id: "mo-shimmer-cta", name: "CTA 流光扫过", category: "强调", date: TODAY_SEED,
      summary: "一道斜向高光从按钮左侧扫到右侧，每 2s 一次，引导视线到下载按钮。",
      params: "伪元素 skewX(-20deg) · translateX -120%→220% · 0.8s · 间隔 1.6s", use: "结尾 CTA、价格标签、会员按钮",
      html: '<div class="mo-sh">Download Free</div>',
      css: ".mo-sh{position:relative;overflow:hidden;background:#2997FF;color:#fff;font-weight:800;font-size:22px;padding:14px 34px;border-radius:999px}.mo-sh::after{content:'';position:absolute;top:0;left:0;width:40%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent);transform:translateX(-120%) skewX(-20deg);animation:moSh 2.4s ease-in-out infinite}@keyframes moSh{0%,35%{transform:translateX(-120%) skewX(-20deg)}75%,100%{transform:translateX(320%) skewX(-20deg)}}",
      gsap: "gsap.to(shine,{x:'320%',duration:.8,ease:'power2.inOut',repeat:-1,repeatDelay:1.6})" },
    { id: "mo-kinetic-swap", name: "关键词轮换", category: "文字", date: TODAY_SEED,
      summary: "固定前半句，后半句关键词向上滚动替换（Focus → Sleep → Study），一句话讲多个场景。",
      params: "每词停留 0.9s · 切换 0.35s · translateY 100%→0→-100% · expo.out", use: "多场景卖点、Hook 标题",
      html: '<div class="mo-ks">Made for <span class="w"><i>Focus</i><i>Sleep</i><i>Study</i><i>Focus</i></span></div>',
      css: ".mo-ks{font:800 34px/1.2 'Segoe UI',sans-serif;display:flex;gap:10px}.mo-ks .w{height:41px;overflow:hidden;display:inline-block;color:#A78BFA}.mo-ks i{display:block;font-style:normal;animation:moKs 4s cubic-bezier(.16,1,.3,1) infinite}@keyframes moKs{0%,22%{transform:translateY(0)}30%,55%{transform:translateY(-100%)}63%,88%{transform:translateY(-200%)}96%,100%{transform:translateY(-300%)}}",
      gsap: "tl.to(list,{yPercent:-100,duration:.35,ease:'expo.out'},'+=0.9') // 每个词重复" },
    { id: "mo-typewriter", name: "打字机逐字输出", category: "文字", date: TODAY_SEED,
      summary: "文字按 steps() 逐字出现 + 光标闪烁，适合提词器、终端、搜索框输入。",
      params: "每字 40–60ms · steps(n) · 光标 1s 闪烁", use: "提词器文案滚动、终端日志、搜索输入",
      html: '<div class="mo-tw"><span>&gt; auto_tap --interval 100ms</span></div>',
      css: ".mo-tw{font:600 18px/1 Consolas,monospace;color:#22C55E}.mo-tw span{display:inline-block;overflow:hidden;white-space:nowrap;border-right:2px solid #22C55E;width:0;animation:moTw 3.5s steps(28) infinite,moTwC .8s steps(1) infinite}@keyframes moTw{0%{width:0}55%,90%{width:28ch}100%{width:28ch}}@keyframes moTwC{50%{border-color:transparent}}",
      gsap: "// renderAt: el.textContent=full.slice(0,Math.floor((t-t0)/0.05))" },
    { id: "mo-blur-in", name: "失焦到清晰", category: "入场", date: TODAY_SEED,
      summary: "元素从 blur(16px) + 1.06 倍逐渐清晰，电影感的柔和出现，比淡入更高级。",
      params: "filter blur 16px→0 · scale 1.06→1 · opacity 0→1 · 0.8s · power2.out", use: "发布会大字、开场、玻璃面板",
      html: '<div class="mo-bi">Just Focus.</div>',
      css: ".mo-bi{font:700 46px/1 'Segoe UI',sans-serif;letter-spacing:-.02em;animation:moBi 3s cubic-bezier(.22,1,.36,1) infinite}@keyframes moBi{0%{filter:blur(16px);opacity:0;transform:scale(1.06)}30%,85%{filter:blur(0);opacity:1;transform:scale(1)}100%{filter:blur(8px);opacity:0}}",
      gsap: "gsap.from(el,{filter:'blur(16px)',scale:1.06,opacity:0,duration:.8,ease:'power2.out'})" },
    { id: "mo-split-flap", name: "机械翻页牌", category: "数据", date: TODAY_SEED,
      summary: "每位字符像机场翻页牌一样上半片向下翻转，逐位级联（Wave），复古机械感。",
      params: "rotateX 0→-90° · 0.12s/片 · 级联 stagger 0.06s", use: "倒数日、纪念日数字、时间戳",
      html: '<div class="mo-sf"><b>3</b><b>6</b><b>5</b></div>',
      css: ".mo-sf{display:flex;gap:6px;perspective:400px}.mo-sf b{width:54px;height:72px;background:#1f1f1f;color:#f5f5f5;font:800 48px/72px monospace;text-align:center;border-radius:6px;position:relative;animation:moSf 2.6s infinite;transform-origin:50% 50%}.mo-sf b::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:#000}.mo-sf b:nth-child(2){animation-delay:.06s}.mo-sf b:nth-child(3){animation-delay:.12s}@keyframes moSf{0%{transform:rotateX(90deg)}8%{transform:rotateX(-20deg)}12%,100%{transform:rotateX(0)}}",
      gsap: "chars.forEach((c,i)=>tl.fromTo(c,{rotateX:90},{rotateX:0,duration:.25,ease:'back.out(2)'},i*.06))" },
    { id: "mo-progress-fill", name: "进度环 / 条填充", category: "数据", date: TODAY_SEED,
      summary: "SVG 圆环用 stroke-dashoffset 填充 + 中心百分比同步计数，表达完成度/清洁进度/专注时长。",
      params: "dashoffset 100%→0 · 1.6s · power1.inOut · 数字同步", use: "清洁进度、专注计时、步骤完成度",
      html: '<div class="mo-pr"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><b>100%</b></div>',
      css: ".mo-pr{position:relative;width:140px;height:140px}.mo-pr svg{transform:rotate(-90deg)}.mo-pr circle{fill:none;stroke-width:10}.mo-pr .bg{stroke:rgba(255,255,255,.12)}.mo-pr .fg{stroke:#38BDF8;stroke-linecap:round;stroke-dasharray:327;stroke-dashoffset:327;animation:moPr 3s ease-in-out infinite}.mo-pr b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 26px 'Segoe UI'}@keyframes moPr{0%{stroke-dashoffset:327}60%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:.4}}",
      gsap: "// renderAt: p=easeInOut(clamp((t-t0)/1.6)); fg.style.strokeDashoffset=327*(1-p); label.textContent=Math.round(p*100)+'%'" },
    { id: "mo-marquee", name: "无限跑马灯标签", category: "装饰", date: TODAY_SEED,
      summary: "卖点标签横向无缝循环滚动，做背景层或顶部条，增加画面动势。",
      params: "translateX 0→-50% · 匀速 linear · 8–12s 一圈 · 内容复制两份", use: "顶部卖点条、粗野主义装饰、背景层",
      html: '<div class="mo-mq"><div><span>NO ADS</span><span>★ 4.8</span><span>OFFLINE</span><span>WIDGETS</span><span>NO ADS</span><span>★ 4.8</span><span>OFFLINE</span><span>WIDGETS</span></div></div>',
      css: ".mo-mq{width:100%;overflow:hidden;background:#FDE047;border-block:3px solid #111;padding:10px 0}.mo-mq div{display:flex;gap:28px;width:max-content;animation:moMq 6s linear infinite}.mo-mq span{font:900 22px 'Arial Black';color:#111}@keyframes moMq{to{transform:translateX(-50%)}}",
      gsap: "// renderAt: track.style.transform=`translateX(${-((t*speed)%halfWidth)}px)`" },
    { id: "mo-glitch", name: "故障 RGB 抖动", category: "强调", date: TODAY_SEED,
      summary: "文字瞬间 RGB 分离 + 水平切片位移 2–3 帧，制造“出问题了”的痛点冲击（慎用，单次 ≤0.3s）。",
      params: "红/青 text-shadow ±3px · clip 切片位移 · 0.25s · 每次 Hook 最多 1 次", use: "痛点 Hook（手机卡顿/扬声器进水/刷屏失控）",
      html: '<div class="mo-gl" data-t="ERROR!">ERROR!</div>',
      css: ".mo-gl{font:900 50px 'Arial Black';color:#fff;position:relative;animation:moGl 2.4s steps(1) infinite}@keyframes moGl{0%,70%,100%{text-shadow:none;transform:none}72%{text-shadow:3px 0 #ff004c,-3px 0 #00e5ff;transform:translateX(-3px)}75%{text-shadow:-3px 0 #ff004c,3px 0 #00e5ff;transform:translateX(3px) skewX(-6deg)}78%{text-shadow:2px 0 #ff004c,-2px 0 #00e5ff;transform:none}}",
      gsap: "// renderAt: if(t in [t0,t0+.25]) 随机 ±3px 位移 + RGB text-shadow（用确定性伪随机，保证逐帧可复现）" },
    { id: "mo-card-stack", name: "卡片堆叠洗牌", category: "产品展示", date: TODAY_SEED,
      summary: "三张卡片错位堆叠，顶层卡片飞出到底层，循环展示多个卖点/照片。",
      params: "顶卡 translateY -30px + rotate 6° → 移到底层 · 0.6s · power2.inOut", use: "卖点卡轮播、照片回忆、多场景",
      html: '<div class="mo-cs"><i style="background:#FF7A59"></i><i style="background:#635BFF"></i><i style="background:#00D4FF"></i></div>',
      css: ".mo-cs{position:relative;width:150px;height:110px}.mo-cs i{position:absolute;inset:0;border-radius:14px;box-shadow:0 10px 24px rgba(0,0,0,.3);animation:moCs 4.5s ease-in-out infinite}.mo-cs i:nth-child(1){animation-delay:0s}.mo-cs i:nth-child(2){animation-delay:-1.5s}.mo-cs i:nth-child(3){animation-delay:-3s}@keyframes moCs{0%{transform:translate(0,0) scale(1);z-index:3}20%{transform:translate(0,-60px) rotate(8deg) scale(1);z-index:3}33%{transform:translate(0,16px) scale(.9);z-index:1}66%{transform:translate(0,8px) scale(.95);z-index:2}100%{transform:translate(0,0) scale(1);z-index:3}}",
      gsap: "tl.to(top,{y:-60,rotate:8,duration:.3}).set(top,{zIndex:0}).to(top,{y:16,rotate:0,scale:.9,duration:.3})" },
    { id: "mo-zoom-through", name: "穿屏推进转场", category: "转场", date: TODAY_SEED,
      summary: "镜头快速推进穿过当前画面（scale 1→6 + 淡出），下一场景从 0.8 放大进入，速度感极强。",
      params: "out: scale 1→6, opacity 1→0, 0.4s, expo.in · in: scale .8→1, 0.4s, expo.out", use: "场景切换、Bento 推近某格、Hook→功能",
      html: '<div class="mo-zt"><div class="a">SCENE A</div><div class="b">SCENE B</div></div>',
      css: ".mo-zt{position:relative;width:220px;height:130px}.mo-zt div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:14px;font:900 24px 'Segoe UI'}.mo-zt .a{background:#6366F1;animation:moZtA 3s cubic-bezier(.7,0,.84,0) infinite}.mo-zt .b{background:#F59E0B;color:#111;animation:moZtB 3s cubic-bezier(.16,1,.3,1) infinite}@keyframes moZtA{0%,30%{transform:scale(1);opacity:1}45%,100%{transform:scale(6);opacity:0}}@keyframes moZtB{0%,40%{transform:scale(.8);opacity:0}55%,90%{transform:scale(1);opacity:1}100%{opacity:0}}",
      gsap: "tl.to(a,{scale:6,opacity:0,duration:.4,ease:'expo.in'}).from(b,{scale:.8,opacity:0,duration:.4,ease:'expo.out'})" },
    { id: "mo-orbit", name: "环绕轨道徽章", category: "装饰", date: TODAY_SEED,
      summary: "小图标/徽章沿椭圆轨道绕产品旋转，配合定位脉冲环，适合 HUD 与黏土风。",
      params: "rotate 360° · 8s linear · 徽章反向自转保持正向 · 脉冲环 scale 1→2 1.6s", use: "功能图标环绕、雷达定位、3D 小物",
      html: '<div class="mo-ob"><span class="core"></span><span class="ring"></span><span class="rot"><i>★</i></span></div>',
      css: ".mo-ob{position:relative;width:160px;height:160px}.mo-ob .core{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;background:#F59E0B}.mo-ob .ring{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;border:2px solid #F59E0B;animation:moObP 1.6s ease-out infinite}.mo-ob .rot{position:absolute;inset:0;border:1px dashed rgba(56,189,248,.5);border-radius:50%;animation:moOb 6s linear infinite}.mo-ob i{position:absolute;left:50%;top:-12px;margin-left:-12px;width:24px;height:24px;border-radius:50%;background:#38BDF8;color:#050B14;font-style:normal;font-size:13px;display:flex;align-items:center;justify-content:center;animation:moOb 6s linear infinite reverse}@keyframes moOb{to{transform:rotate(360deg)}}@keyframes moObP{0%{transform:scale(1);opacity:1}100%{transform:scale(4);opacity:0}}",
      gsap: "// renderAt: angle=t/8*2*Math.PI; x=cx+r*Math.cos(angle); y=cy+r*0.6*Math.sin(angle)" },
    { id: "mo-highlight-box", name: "框选高亮描边绘制", category: "交互", date: TODAY_SEED,
      summary: "SVG 圆角框用 stroke-dashoffset 沿边描出来再轻脉冲，引导看真实 UI 关键区域（坐标必须按截图像素对齐）。",
      params: "dashoffset 全长→0 · 0.5s · power2.out · 之后 scale 1↔1.03 脉冲 2 次", use: "功能按钮/设置项高亮、教程步骤",
      html: '<div class="mo-hb"><div class="ui">Interval: 100 ms</div><svg viewBox="0 0 220 70"><rect x="3" y="3" width="214" height="64" rx="14"/></svg></div>',
      css: ".mo-hb{position:relative;width:220px;height:70px}.mo-hb .ui{position:absolute;inset:10px;background:#1E293B;border-radius:10px;display:flex;align-items:center;justify-content:center;font:600 16px 'Segoe UI';color:#E2E8F0}.mo-hb svg{position:absolute;inset:0;overflow:visible}.mo-hb rect{fill:none;stroke:#FACC15;stroke-width:3;stroke-dasharray:560;stroke-dashoffset:560;animation:moHb 3s ease-out infinite}@keyframes moHb{0%{stroke-dashoffset:560}25%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}",
      gsap: "gsap.fromTo(rect,{strokeDashoffset:len},{strokeDashoffset:0,duration:.5,ease:'power2.out'})" },
    /* ---------- 第 1 期定时调研（2026-12-28）新增 ---------- */
    { id: "mo-karaoke-fill", name: "歌词式逐词填充", category: "文字", date: "2026-12-28",
      summary: "激活行的每个词按口播时间戳从左到右被白色填满，过去行变暗模糊、未来行低透明度等待（Apple Music Sing 式），提词器“跟读”最直观的表达。",
      params: "每词 0.25–0.45s（按口播/TTS 时间戳）· background-position 100%→0 · linear · 激活行 100% 白 / 其他行 35% · 过去行 blur 1px", use: "提词器跟读演示、口播字幕、歌词式卖点",
      html: '<div class="mo-karaoke-fill"><p class="past">Take a deep breath</p><p class="on"><span>Hi</span> <span>everyone,</span> <span>welcome</span> <span>back</span></p><p class="next">Here is today\'s story</p></div>',
      css: ".mo-karaoke-fill{font:800 24px/1.25 'Segoe UI',sans-serif;color:#fff;background:linear-gradient(135deg,#2A1B3D,#C2417A 60%,#F2A65A);padding:16px 20px;border-radius:16px;width:300px}.mo-karaoke-fill p{margin:4px 0}.mo-karaoke-fill .past{opacity:.35;filter:blur(1px)}.mo-karaoke-fill .next{opacity:.35}.mo-karaoke-fill .on span{background:linear-gradient(90deg,#fff 50%,rgba(255,255,255,.35) 50%) 100% 0/200% 100% no-repeat;-webkit-background-clip:text;background-clip:text;color:transparent;animation:mo-karaoke-fill-kf 3.2s linear infinite}.mo-karaoke-fill .on span:nth-child(2){animation-delay:.35s}.mo-karaoke-fill .on span:nth-child(3){animation-delay:.8s}.mo-karaoke-fill .on span:nth-child(4){animation-delay:1.2s}@keyframes mo-karaoke-fill-kf{0%{background-position:100% 0}12%,88%{background-position:0 0}100%{background-position:0 0;opacity:.6}}",
      gsap: "words.forEach((w,i)=>tl.fromTo(w,{backgroundPosition:'100% 0'},{backgroundPosition:'0% 0',duration:dur[i],ease:'none'},start[i]))\n// renderAt（确定性）：p=clamp((t-start[i])/dur[i]); w.style.backgroundPosition=(100-100*p)+'% 0'  // start/dur 取自口播或 TTS 词级时间戳" },
    { id: "mo-eq-bars", name: "点阵声波柱", category: "数据", date: "2026-12-28",
      summary: "7 根点阵竖柱错相起伏，中柱信号红，表达声波/收音/音量；配合 Hz 读数即可讲清“声波排水”。",
      params: "7 根点阵柱 · scaleY .2↔1 · 1.2s ease-in-out · 错相 delay -0.1~-0.9s · 中柱信号红 #D71921", use: "扬声器清洁声波、音量增强、提词器声控收音指示",
      html: '<div class="mo-eq-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><b>165 Hz</b></div>',
      css: ".mo-eq-bars{position:relative;display:flex;align-items:center;gap:6px;width:220px;height:120px;padding:0 18px;background:#0A0A0A;border-radius:16px;box-sizing:border-box}.mo-eq-bars i{flex:1;height:84px;border-radius:5px;background:repeating-linear-gradient(#F2F2F0 0 6px,transparent 6px 10px);animation:mo-eq-bars-kf 1.2s ease-in-out infinite}.mo-eq-bars i:nth-child(1){animation-delay:-.1s}.mo-eq-bars i:nth-child(2){animation-delay:-.5s}.mo-eq-bars i:nth-child(3){animation-delay:-.2s}.mo-eq-bars i:nth-child(4){animation-delay:-.7s;background:repeating-linear-gradient(#D71921 0 6px,transparent 6px 10px)}.mo-eq-bars i:nth-child(5){animation-delay:-.3s}.mo-eq-bars i:nth-child(6){animation-delay:-.9s}.mo-eq-bars i:nth-child(7){animation-delay:-.4s}.mo-eq-bars b{position:absolute;right:12px;top:8px;font:700 12px Consolas,monospace;color:#D71921;letter-spacing:.08em}@keyframes mo-eq-bars-kf{0%,100%{transform:scaleY(.2)}50%{transform:scaleY(1)}}",
      gsap: "// renderAt（确定性，不用 Math.random）：bars.forEach((b,i)=>{const a=.2+.8*Math.abs(Math.sin(Math.PI*t*f+i*1.3)); b.style.transform='scaleY('+a+')'})  // f=起伏频率，与声波音效或 BGM 节拍对齐" },
    /* ---------- 第 2 期定时调研（2026-12-28）新增 ---------- */
    { id: "mo-breathe-ring", name: "呼吸同心光环", category: "入场", date: "2026-12-28",
      summary: "3 层半透明暖色同心光环按 4 秒呼吸节律错相扩张收缩（Headspace 式），低焦虑传递专注、睡眠或声波脉冲。",
      params: "3 层同心圆 · scale 0.88↔1.14 · 4s ease-in-out · 错相 delay 0 / 0.35s / 0.7s", use: "屏幕控制专注开场、睡眠/放松情绪引导、扬声器声波底纹",
      html: '<div class="mo-breathe-ring"><i class="r3"></i><i class="r2"></i><i class="r1"></i><b>25:00</b></div>',
      css: ".mo-breathe-ring{position:relative;width:180px;height:180px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#FB923C,#FDBA74);border-radius:18px;overflow:hidden}.mo-breathe-ring i{position:absolute;border-radius:50%;background:rgba(255,255,255,.26);animation:mo-breathe-ring-kf 4s ease-in-out infinite}.mo-breathe-ring .r3{width:150px;height:150px;animation-delay:.7s}.mo-breathe-ring .r2{width:116px;height:116px;animation-delay:.35s}.mo-breathe-ring .r1{width:84px;height:84px;background:#FACC15}.mo-breathe-ring b{position:relative;z-index:2;font:800 20px 'Segoe UI',sans-serif;color:#1E1B4B}@keyframes mo-breathe-ring-kf{0%,100%{transform:scale(.88);opacity:.65}50%{transform:scale(1.14);opacity:1}}",
      gsap: "// renderAt（确定性）：rings.forEach((r,i)=>{const ph=(t-i*0.35)/4*Math.PI*2; const s=1.01+0.13*Math.sin(ph); r.style.transform='scale('+s+')'})" },
    { id: "mo-lower-third", name: "广电条幅滑入（Lower Third）", category: "文字", date: "2026-12-28",
      summary: "左侧信号红竖线先自上而下展开，随后深色磨砂信息条从竖线右侧遮罩滑出，演播室口播与步骤字幕最利落的包装。",
      params: "红竖线 scaleY 0→1（0.25s）→ 条幅 clip-path inset(0 100% 0 0)→0（0.45s, power3.out）", use: "提词器口播包装、水印相机地点/时间条、教程步骤标题",
      html: '<div class="mo-lower-third"><span class="bar"></span><div class="box"><b>ON AIR · STUDIO</b><small>Look up. Speak naturally.</small></div></div>',
      css: ".mo-lower-third{display:flex;align-items:stretch;width:290px}.mo-lower-third .bar{width:6px;background:#EF4444;border-radius:2px;transform-origin:top;animation:mo-lower-third-bar 3.4s cubic-bezier(.22,1,.36,1) infinite}.mo-lower-third .box{flex:1;background:rgba(15,23,42,.92);border:1px solid rgba(255,255,255,.12);padding:10px 14px;display:flex;flex-direction:column;gap:2px;animation:mo-lower-third-box 3.4s cubic-bezier(.22,1,.36,1) infinite}.mo-lower-third b{font:800 12px 'Segoe UI',sans-serif;color:#F87171;letter-spacing:.12em}.mo-lower-third small{font:700 17px 'Segoe UI',sans-serif;color:#F8FAFC}@keyframes mo-lower-third-bar{0%{transform:scaleY(0)}12%,85%{transform:scaleY(1)}100%{transform:scaleY(0)}}@keyframes mo-lower-third-box{0%,10%{clip-path:inset(0 100% 0 0)}28%,82%{clip-path:inset(0 0 0 0)}96%,100%{clip-path:inset(0 100% 0 0)}}",
      gsap: "tl.from(bar,{scaleY:0,transformOrigin:'top',duration:.25,ease:'power2.out'}).fromTo(box,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.45,ease:'power3.out'},'-=0.05')" },
    /* ---------- 第 3 期定时调研（2026-12-28）新增 ---------- */
    { id: "mo-oscilloscope", name: "示波器正弦声波", category: "数据", date: "2026-12-28",
      summary: "荧光青 SVG 正弦声波在墨绿校准网格上持续相位推进，精密仪器级声波可视化，支持 renderAt 确定性频率/振幅驱动。",
      params: "SVG 双周期正弦 path 横向无缝平移 -50% · 1.4s linear · 外发光 drop-shadow(0 0 6px #22F3B8)", use: "扬声器清洁声波频率演示、收音实时波形、音量增强",
      html: '<div class="mo-oscilloscope"><svg viewBox="0 0 400 80" preserveAspectRatio="none"><path d="M0 40 Q25 10 50 40 T100 40 T150 40 T200 40 T250 40 T300 40 T350 40 T400 40"/></svg><b>165 Hz</b></div>',
      css: ".mo-oscilloscope{position:relative;width:260px;height:110px;background:#06110E;background-image:linear-gradient(rgba(34,243,184,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(34,243,184,.1) 1px,transparent 1px);background-size:18px 18px;border:1px solid rgba(34,243,184,.35);border-radius:14px;overflow:hidden;display:flex;align-items:center}.mo-oscilloscope svg{width:200%;height:70px;flex:none;animation:mo-oscilloscope-kf 1.4s linear infinite}.mo-oscilloscope path{fill:none;stroke:#22F3B8;stroke-width:3;filter:drop-shadow(0 0 6px rgba(34,243,184,.85))}.mo-oscilloscope b{position:absolute;right:10px;top:6px;font:700 12px Consolas,monospace;color:#22F3B8}@keyframes mo-oscilloscope-kf{to{transform:translateX(-50%)}}",
      gsap: "// renderAt（确定性）：动态生成点列 y = cy + amp * Math.sin(x * freq + t * speed * Math.PI * 2)，直接写入 path.setAttribute('d', ...)" },
    { id: "mo-ticket-tear", name: "票根齿孔撕开", category: "转场", date: "2026-12-28",
      summary: "复古票根沿虚线齿孔微倾弹开，副联轻落分离，露出纪念日或核心卖点，手工印刷触感极强。",
      params: "副联 translateY 0→14px + rotate 0→3.5deg · 0.55s cubic-bezier(.34,1.56,.64,1)", use: "情侣倒数日纪念票、优惠/活动揭晓、旅行打卡卡片",
      html: '<div class="mo-ticket-tear"><div class="top"><span>NO. 0520</span><b>520 DAYS</b></div><div class="stub">DEC 28 · FOREVER</div></div>',
      css: ".mo-ticket-tear{width:210px;font-family:Consolas,monospace}.mo-ticket-tear .top{background:#F5EFE2;color:#1B4332;padding:12px 14px;border-radius:10px 10px 4px 4px;border:2px solid #1B4332;border-bottom:2px dashed #1B4332;display:flex;justify-content:space-between;align-items:center}.mo-ticket-tear .top span{font-size:11px;color:#D64045;font-weight:700}.mo-ticket-tear .top b{font-size:18px}.mo-ticket-tear .stub{background:#FAF6ED;color:#D64045;font-size:12px;font-weight:800;text-align:center;padding:8px;border:2px solid #1B4332;border-top:0;border-radius:4px 4px 10px 10px;transform-origin:left top;animation:mo-ticket-tear-kf 3.2s cubic-bezier(.34,1.56,.64,1) infinite}@keyframes mo-ticket-tear-kf{0%,20%{transform:none}45%,82%{transform:translateY(12px) rotate(4deg)}100%{transform:none}}",
      gsap: "tl.to(stub,{y:12,rotation:4,duration:.55,ease:'back.out(1.8)'})" },
    /* ---------- 第 4 期定时调研（2026-12-28）新增 ---------- */
    { id: "mo-bezier-beam", name: "节点连线光束", category: "交互", date: "2026-12-28",
      summary: "一道高亮珊瑚橙/青色光束沿平滑三次贝塞尔曲线从起点节点流向终点节点（n8n / Magic UI Animated Beam 式），把自动化步骤关系一眼演活。",
      params: "底线静态低透明 + 顶层光束 stroke-dasharray: 46 220 · stroke-dashoffset 266→0 · 1.5s linear", use: "点击器自动化步骤连线、多节点流程、功能触发关系",
      html: '<div class="mo-bezier-beam"><span>Trigger</span><svg viewBox="0 0 140 60"><path class="base" d="M4 18 C60 18, 80 42, 136 42"/><path class="beam" d="M4 18 C60 18, 80 42, 136 42"/></svg><span class="end">Tap 1</span></div>',
      css: ".mo-bezier-beam{display:flex;align-items:center;gap:0;background:#0B0F19;padding:18px 20px;border-radius:14px;border:1px solid rgba(255,255,255,.08)}.mo-bezier-beam span{font:700 13px 'Segoe UI',sans-serif;color:#F8FAFC;background:#161D2F;border:1px solid #38BDF8;padding:8px 12px;border-radius:8px;white-space:nowrap}.mo-bezier-beam .end{border-color:#FF6D5A}.mo-bezier-beam svg{width:110px;height:54px;overflow:visible}.mo-bezier-beam path{fill:none;stroke-linecap:round}.mo-bezier-beam .base{stroke:rgba(255,255,255,.16);stroke-width:2.5}.mo-bezier-beam .beam{stroke:#FF6D5A;stroke-width:3.5;stroke-dasharray:42 180;filter:drop-shadow(0 0 6px #FF6D5A);animation:mo-bezier-beam-kf 1.5s linear infinite}@keyframes mo-bezier-beam-kf{from{stroke-dashoffset:222}to{stroke-dashoffset:0}}",
      gsap: "// renderAt（确定性）：const L=path.getTotalLength(); path.style.strokeDashoffset = L - ((t / 1.5) % 1) * (L + 42);" },
    { id: "mo-marker-highlight", name: "马克笔划过高亮", category: "文字", date: "2026-12-28",
      summary: "荧光黄/薄荷绿马克笔底色在当前朗读句背后从左到右刷出（scaleX 0→1），周围未读行柔和变灰，适合提词器与教学重点强调。",
      params: "伪元素 scaleX 0→1 · transform-origin: left · 0.55s cubic-bezier(.22,1,.36,1)", use: "提词器当前句高亮、知识口播重点词、稿纸编辑风",
      html: '<div class="mo-marker-highlight"><p class="dim">Write every word.</p><p class="act"><b>Speak with clarity.</b></p><p class="dim">Keep your pace.</p></div>',
      css: ".mo-marker-highlight{background:#FAF9F5;color:#1F2937;padding:16px 22px;border-radius:14px;font:700 20px/1.6 Georgia,serif}.mo-marker-highlight p{margin:2px 0}.mo-marker-highlight .dim{color:#9CA3AF;font-weight:500}.mo-marker-highlight b{position:relative;z-index:1;padding:0 4px}.mo-marker-highlight b::before{content:'';position:absolute;left:-2px;right:-2px;bottom:2px;height:78%;background:#FEF08A;z-index:-1;border-radius:3px;transform-origin:left;animation:mo-marker-highlight-kf 2.8s cubic-bezier(.22,1,.36,1) infinite}@keyframes mo-marker-highlight-kf{0%,10%{transform:scaleX(0)}35%,85%{transform:scaleX(1)}100%{transform:scaleX(0)}}",
      gsap: "gsap.fromTo(mark,{scaleX:0,transformOrigin:'left'},{scaleX:1,duration:.55,ease:'power3.out'})" },
    /* ---------- 第 5 期定时调研（2026-12-29）新增 ---------- */
    { id: "mo-cymatics-pulse", name: "克拉尼声波共振环", category: "数据", date: "2026-12-29", batch: 5,
      summary: "香槟金与冰蓝双层多瓣声波环以反向慢旋叠加共振缩放，直观呈现 165 Hz 驻波物理振动。",
      params: "内外双层星形/圆环反向 rotate ±180° + scale 0.92↔1.08 · 4s ease-in-out", use: "扬声器清洁声波频率可视化、声控收音、冥想呼吸",
      html: '<div class="mo-cymatics-pulse"><i class="g"></i><i class="c"></i><b>165 Hz</b></div>',
      css: ".mo-cymatics-pulse{position:relative;width:160px;height:160px;display:flex;align-items:center;justify-content:center;background:#070912;border-radius:18px;overflow:hidden}.mo-cymatics-pulse i{position:absolute;width:104px;height:104px;border-radius:38% 62% 55% 45% / 48% 42% 58% 52%;border:2px solid #F5D08A;box-shadow:0 0 16px rgba(245,208,138,.45);animation:mo-cymatics-pulse-a 4s ease-in-out infinite}.mo-cymatics-pulse .c{width:92px;height:92px;border-color:#38BDF8;box-shadow:0 0 18px rgba(56,189,248,.5);animation:mo-cymatics-pulse-b 4s ease-in-out infinite}.mo-cymatics-pulse b{position:relative;z-index:2;font:800 18px Consolas,monospace;color:#fff}@keyframes mo-cymatics-pulse-a{0%,100%{transform:rotate(0) scale(.92)}50%{transform:rotate(180deg) scale(1.08)}}@keyframes mo-cymatics-pulse-b{0%,100%{transform:rotate(0) scale(1.08)}50%{transform:rotate(-180deg) scale(.92)}}",
      gsap: "// renderAt（确定性）：g.style.transform=`rotate(${t*45}deg) scale(${1+0.08*Math.sin(t*Math.PI/2)})`; c.style.transform=`rotate(${-t*45}deg) scale(${1-0.08*Math.sin(t*Math.PI/2)})`" },
    { id: "mo-film-advance", name: "35mm 胶片过片步进", category: "转场", date: "2026-12-29", batch: 5,
      summary: "带齿孔的 35mm 胶片条横向做有机械顿挫感的步进过片，停顿后聚焦心仪一帧，胶片叙事感拉满。",
      params: "translateX 0→-33%→-66% · 每格停留 0.8s + 0.35s expo.inOut 过片", use: "情侣倒数日照片回忆、水印相机多场景串联、胶片印相表",
      html: '<div class="mo-film-advance"><div class="track"><span>12A</span><span class="hit">13A</span><span>14A</span><span>15A</span></div></div>',
      css: ".mo-film-advance{width:250px;height:110px;background:#0E0E10;border-block:10px dashed rgba(245,245,240,.28);overflow:hidden;display:flex;align-items:center;border-radius:10px}.mo-film-advance .track{display:flex;gap:12px;padding-left:14px;animation:mo-film-advance-kf 3.6s cubic-bezier(.77,0,.18,1) infinite}.mo-film-advance span{flex:none;width:104px;height:72px;border-radius:4px;background:#27272A;color:#D9A86C;font:700 13px Consolas,monospace;display:flex;align-items:flex-end;padding:6px 8px;border:1px solid #3F3F46}.mo-film-advance .hit{background:#3F2A2A;border:2px solid #EF4444;color:#fff}@keyframes mo-film-advance-kf{0%,22%{transform:translateX(0)}36%,66%{transform:translateX(-116px)}80%,100%{transform:translateX(-232px)}}",
      gsap: "tl.to(track,{x:-116,duration:.35,ease:'expo.inOut'},'+=0.8').to(track,{x:-232,duration:.35,ease:'expo.inOut'},'+=0.8')" },
    /* ---------- 第 6 期定时调研（2026-12-29 · 全亮彩专场）新增 ---------- */
    { id: "mo-color-wipe", name: "多色波浪色带切屏", category: "转场", date: "2026-12-29", batch: 6,
      summary: "钴蓝、珊瑚红、柠檬黄三道鲜明几何色带依次斜向扫过画布完成切屏，明亮高能、节奏感拉满。",
      params: "3 道斜切色带 skewX(-18deg) · translateX -130%→140% · 0.65s expo.inOut · 间隔 0.08s", use: "亮彩风格场景转场、包豪斯/多巴胺开场、卖点快切",
      html: '<div class="mo-color-wipe"><b>NEXT SCENE</b><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>',
      css: ".mo-color-wipe{position:relative;width:240px;height:120px;background:#FAFAFA;border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center}.mo-color-wipe b{font:900 22px 'Arial Black',sans-serif;color:#0F172A}.mo-color-wipe i{position:absolute;inset:-20px;transform:translateX(-135%) skewX(-18deg);animation:mo-color-wipe-kf 2.6s cubic-bezier(.77,0,.18,1) infinite}.mo-color-wipe .b1{background:#1D4ED8}.mo-color-wipe .b2{background:#F43F5E;animation-delay:.09s}.mo-color-wipe .b3{background:#FACC15;animation-delay:.18s}@keyframes mo-color-wipe-kf{0%{transform:translateX(-135%) skewX(-18deg)}42%,100%{transform:translateX(145%) skewX(-18deg)}}",
      gsap: "tl.fromTo('.band',{xPercent:-135,skewX:-18},{xPercent:145,duration:.65,ease:'expo.inOut',stagger:.08})" },
    { id: "mo-bubble-pop", name: "汽水气泡上升爆开", category: "装饰", date: "2026-12-29", batch: 6,
      summary: "透亮冰蓝与青柠高光气泡错峰上浮微晃并在顶端轻弹消散，赋予画面清爽夏日汽水活力。",
      params: "5 枚气泡 translateY 80px→-90px + scale .5→1.15→0 · 2.2s ease-out · 错相 delay", use: "扬声器清洁水泡排水、夏日清爽主题、年轻向背景动势",
      html: '<div class="mo-bubble-pop"><i></i><i></i><i></i><i></i><i></i><b>FIZZ!</b></div>',
      css: ".mo-bubble-pop{position:relative;width:230px;height:125px;background:linear-gradient(155deg,#67E8F9,#D9F99D);border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center}.mo-bubble-pop b{position:relative;z-index:2;font:900 24px 'Segoe UI',sans-serif;color:#0F172A}.mo-bubble-pop i{position:absolute;bottom:-20px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff 0 28%,rgba(255,255,255,.3) 70%,rgba(6,182,212,.45));border:1px solid rgba(255,255,255,.8);animation:mo-bubble-pop-kf 2.2s ease-out infinite}.mo-bubble-pop i:nth-child(1){left:18%;width:22px;height:22px}.mo-bubble-pop i:nth-child(2){left:38%;width:14px;height:14px;animation-delay:.4s}.mo-bubble-pop i:nth-child(3){left:58%;width:26px;height:26px;animation-delay:.85s}.mo-bubble-pop i:nth-child(4){left:76%;width:16px;height:16px;animation-delay:1.25s}.mo-bubble-pop i:nth-child(5){left:86%;width:20px;height:20px;animation-delay:1.7s}@keyframes mo-bubble-pop-kf{0%{transform:translateY(0) scale(.5);opacity:0}20%{opacity:1}85%{transform:translateY(-115px) scale(1.1);opacity:.9}100%{transform:translateY(-130px) scale(1.35);opacity:0}}",
      gsap: "// renderAt（确定性）：bubbles.forEach((b,i)=>{const p=((t+i*0.42)%2.2)/2.2; b.style.transform=`translateY(${-125*p}px) scale(${0.5+0.7*p})`; b.style.opacity=p>0.85?(1-p)/0.15:Math.min(1,p*5)})" },
    /* ---------- 第 7 期定时调研（2026-12-29 · 个人热点专场）新增 ---------- */
    { id: "mo-wifi-arcs", name: "Wi-Fi 信号弧逐层点亮", category: "交互", date: "2026-12-29", batch: 7,
      summary: "3 道同心 Wi-Fi 扇形信号弧从圆点自下而上依次点亮并脉冲微扩，个人热点开启瞬间最直观的视觉反馈。",
      params: "圆点 + 3 道弧线错相 opacity .2→1 · 1.8s ease-out 循环 · 间隔 0.2s", use: "个人热点开启状态、信号增强、网络连接成功反馈",
      html: '<div class="mo-wifi-arcs"><svg viewBox="0 0 120 100"><circle cx="60" cy="78" r="7"/><path class="a1" d="M42 62 A25 25 0 0 1 78 62"/><path class="a2" d="M27 47 A46 46 0 0 1 93 47"/><path class="a3" d="M12 32 A68 68 0 0 1 108 32"/></svg></div>',
      css: ".mo-wifi-arcs{width:180px;height:120px;background:#F7F1E5;border-radius:16px;display:flex;align-items:center;justify-content:center}.mo-wifi-arcs svg{width:110px;height:90px}.mo-wifi-arcs circle{fill:#10B981}.mo-wifi-arcs path{fill:none;stroke:#10B981;stroke-width:8;stroke-linecap:round;opacity:.2;animation:mo-wifi-arcs-kf 1.8s ease-out infinite}.mo-wifi-arcs .a2{animation-delay:.22s}.mo-wifi-arcs .a3{animation-delay:.44s}@keyframes mo-wifi-arcs-kf{0%,15%{opacity:.18}45%,75%{opacity:1}100%{opacity:.18}}",
      gsap: "tl.fromTo(['.a1','.a2','.a3'],{opacity:.18},{opacity:1,duration:.35,stagger:.2,repeat:-1,repeatDelay:.6})" },
    { id: "mo-device-link", name: "多设备连线打勾", category: "交互", date: "2026-12-29", batch: 7,
      summary: "手机向笔记本/平板卡片伸出虚线流光，到达后弹出翡翠绿已连接对勾，把“一机共享多设备”一眼演活。",
      params: "虚线 stroke-dashoffset 流动 1.2s linear + 设备卡绿勾弹性 scale 0→1.15→1", use: "个人热点多设备共享、扫码秒连反馈、跨设备同步",
      html: '<div class="mo-device-link"><b>Hotspot</b><svg viewBox="0 0 70 20"><line x1="2" y1="10" x2="68" y2="10"/></svg><span class="dev">Laptop <i>✓</i></span></div>',
      css: ".mo-device-link{display:flex;align-items:center;gap:4px;background:#ECFEFF;padding:16px 18px;border-radius:14px;font:700 13px 'Segoe UI',sans-serif}.mo-device-link b{background:#0EA5E9;color:#fff;padding:7px 11px;border-radius:8px}.mo-device-link svg{width:54px;height:18px}.mo-device-link line{stroke:#10B981;stroke-width:3;stroke-dasharray:6 6;animation:mo-device-link-l 1s linear infinite}.mo-device-link .dev{background:#fff;color:#0F172A;padding:7px 10px;border-radius:8px;box-shadow:0 4px 12px rgba(15,23,42,.08);display:flex;align-items:center;gap:5px}.mo-device-link i{font-style:normal;width:18px;height:18px;border-radius:50%;background:#10B981;color:#fff;font-size:11px;display:inline-flex;align-items:center;justify-content:center;animation:mo-device-link-ok 2.2s cubic-bezier(.34,1.56,.64,1) infinite}@keyframes mo-device-link-l{to{stroke-dashoffset:-24}}@keyframes mo-device-link-ok{0%,20%{transform:scale(0)}42%,88%{transform:scale(1)}100%{transform:scale(0)}}",
      gsap: "// renderAt（确定性）：line.style.strokeDashoffset = -(t * 24); check.style.transform = `scale(${easeBack(clamp((t-0.4)/0.35))})`" },
    /* ---------- 第 8 期定时调研（2026-12-29）新增 ---------- */
    { id: "mo-paper-parallax", name: "剪纸层叠视差", category: "产品展示", date: "2026-12-29", batch: 8,
      summary: "3 层柔色剪纸山峦以不同幅度错速轻移，伴柔和纸艺边缘投影，纯 CSS 营造治愈系 2.5D 景深。",
      params: "后山 ±6px / 中山 ±14px / 前山 ±22px · 5s sine.inOut 往复 · filter: drop-shadow", use: "屏幕控制剪纸风、温暖生活背景、多图层视差入场",
      html: '<div class="mo-paper-parallax"><i class="h1"></i><i class="h2"></i><i class="h3"></i><b>40:00</b></div>',
      css: ".mo-paper-parallax{position:relative;width:230px;height:130px;background:#E0F2FE;border-radius:14px;overflow:hidden;display:flex;align-items:flex-start;justify-content:center;padding-top:18px}.mo-paper-parallax b{position:relative;z-index:1;font:800 22px 'Segoe UI',sans-serif;color:#1E293B}.mo-paper-parallax i{position:absolute;left:-20%;width:140%;border-radius:50% 50% 0 0;filter:drop-shadow(0 -4px 8px rgba(30,41,59,.12))}.mo-paper-parallax .h1{height:76px;bottom:-12px;background:#A7F3D0;animation:mo-pp-1 5s ease-in-out infinite}.mo-paper-parallax .h2{height:60px;bottom:-16px;background:#6EE7B7;animation:mo-pp-2 5s ease-in-out infinite}.mo-paper-parallax .h3{height:44px;bottom:-16px;background:#FEF3C7;animation:mo-pp-3 5s ease-in-out infinite}@keyframes mo-pp-1{0%,100%{transform:translateX(-6px)}50%{transform:translateX(6px)}}@keyframes mo-pp-2{0%,100%{transform:translateX(12px)}50%{transform:translateX(-12px)}}@keyframes mo-pp-3{0%,100%{transform:translateX(-18px)}50%{transform:translateX(18px)}}",
      gsap: "// renderAt（确定性）：h1.x=6*Math.sin(t*1.2); h2.x=-12*Math.sin(t*1.2); h3.x=18*Math.sin(t*1.2)" },
    { id: "mo-yellow-frame", name: "黄框取景定格", category: "强调", date: "2026-12-29", batch: 8,
      summary: "经典纪实亮黄矩形画框从 1.25× 弹性缩紧锁住画面主体，伴 1 帧白闪快门感，瞬间聚焦视觉中心。",
      params: "scale 1.28→1.00 + opacity 0→1 · 0.45s back.out(1.6) · 边框 8px #FACC15", use: "水印相机纪实定格、核心卖点框选、高对比杂志封面开场",
      html: '<div class="mo-yellow-frame"><span>VERIFIED</span></div>',
      css: ".mo-yellow-frame{width:170px;height:110px;background:#FFFFFF;border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-yellow-frame span{width:116px;height:74px;border:7px solid #FACC15;color:#0F172A;font:900 16px 'Segoe UI',sans-serif;display:flex;align-items:center;justify-content:center;animation:mo-yellow-frame-kf 2.6s cubic-bezier(.34,1.56,.64,1) infinite}@keyframes mo-yellow-frame-kf{0%{transform:scale(1.35);opacity:0}24%,85%{transform:scale(1);opacity:1}100%{transform:scale(.95);opacity:0}}",
      gsap: "gsap.fromTo(frame,{scale:1.35,opacity:0},{scale:1,opacity:1,duration:.45,ease:'back.out(1.6)'})" },
    /* ---------- 第 12 期定时调研（2026-12-30）新增 ---------- */
    { id: "mo-metronome-swing", name: "机械节拍器摆针", category: "数据", date: "2026-12-30", batch: 12,
      summary: "瑞士机械朱红摆针沿半圆刻度精准左右摆动，端点瞬间轻微停顿卡点，点击器节拍可视化神器。",
      params: "transform-origin: bottom center · rotate -28deg↔28deg · 1.2s ease-in-out", use: "点击器定时节拍演示、提词器匀速语速、专注节奏",
      html: '<div class="mo-metronome-swing"><div class="arc"></div><i class="needle"></i><b>100ms</b></div>',
      css: ".mo-metronome-swing{position:relative;width:200px;height:120px;background:#FDFBF7;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;display:flex;align-items:flex-end;justify-content:center}.mo-metronome-swing .arc{position:absolute;bottom:14px;width:130px;height:65px;border:2px dashed #CBD5E1;border-bottom:0;border-radius:130px 130px 0 0}.mo-metronome-swing .needle{position:absolute;bottom:14px;width:4px;height:78px;background:#DC2626;border-radius:4px;transform-origin:50% 100%;animation:mo-metronome-swing-kf 1.2s ease-in-out infinite}.mo-metronome-swing .needle::after{content:'';position:absolute;top:16px;left:-5px;width:14px;height:14px;background:#1F2937;border-radius:3px}.mo-metronome-swing b{position:absolute;top:8px;right:10px;font:700 12px Consolas,monospace;color:#1F2937}@keyframes mo-metronome-swing-kf{0%,100%{transform:rotate(-28deg)}50%{transform:rotate(28deg)}}",
      gsap: "// renderAt（确定性）：needle.style.transform=`rotate(${28*Math.sin(t*Math.PI/0.6)}deg)`" },
    { id: "mo-speed-lines", name: "高速流线疾驰", category: "装饰", date: "2026-12-30", batch: 12,
      summary: "多层新干线银蓝水平细光束以不同速率高速横穿画布，瞬间注入极速移动与零延迟张力。",
      params: "4 条水平流线 translateX -120%→220% · 0.7–1.2s linear 错相循环", use: "个人热点高速移动不断网、点击器极速响应、开场速度感",
      html: '<div class="mo-speed-lines"><i></i><i></i><i></i><i></i><b>5G FAST</b></div>',
      css: ".mo-speed-lines{position:relative;width:240px;height:115px;background:#FFFFFF;border:1px solid #E0F2FE;border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center}.mo-speed-lines b{position:relative;z-index:2;font:900 22px 'Segoe UI',sans-serif;font-style:italic;color:#0369A1}.mo-speed-lines i{position:absolute;left:0;height:3px;border-radius:999px;background:linear-gradient(90deg,transparent,#0369A1,#BAE6FD);animation:mo-speed-lines-kf .9s linear infinite}.mo-speed-lines i:nth-child(1){top:20%;width:90px}.mo-speed-lines i:nth-child(2){top:42%;width:130px;animation-duration:.7s;animation-delay:-.2s}.mo-speed-lines i:nth-child(3){top:68%;width:110px;animation-duration:1.1s;animation-delay:-.5s}.mo-speed-lines i:nth-child(4){top:84%;width:80px;animation-duration:.8s;animation-delay:-.35s}@keyframes mo-speed-lines-kf{from{transform:translateX(-140px)}to{transform:translateX(260px)}}",
      gsap: "// renderAt（确定性）：lines.forEach((l,i)=>{const p=((t*(1.1+i*0.25))%1); l.style.transform=`translateX(${-140+400*p}px)`})" },
    /* ---------- 第 16 期定时调研（2027-01-02）新增 ---------- */
    { id: "mo-squishy-press", name: "立体厚边按压回弹", category: "交互", date: "2027-01-02", batch: 16,
      summary: "3D 厚底胶囊按钮周期性下压 5px，底部硬唇边阴影瞬间归零再 Q 弹回起，模拟极度解压的实体按键触感。",
      params: "translateY 0→5px + box-shadow 0 6px 0→0 0 0 · 1.6s cubic-bezier(.34,1.56,.64,1)", use: "点击器 START 按钮点击反馈、多邻国风参数块交互、CTA 按压定格",
      html: '<div class="mo-squishy-press"><button class="mo-squishy-press-btn" type="button">START</button></div>',
      css: ".mo-squishy-press{width:210px;height:115px;background:#FFFFFF;background-image:radial-gradient(#E5E7EB 1.5px,transparent 1.5px);background-size:14px 14px;border-radius:14px;display:flex;align-items:center;justify-content:center}.mo-squishy-press-btn{border:0;padding:14px 36px;border-radius:16px;background:#58CC02;color:#fff;font:900 18px 'Segoe UI',sans-serif;letter-spacing:.04em;box-shadow:0 6px 0 #46A302;animation:mo-squishy-press-kf 1.6s cubic-bezier(.34,1.56,.64,1) infinite}@keyframes mo-squishy-press-kf{0%,35%{transform:translateY(0);box-shadow:0 6px 0 #46A302}48%,56%{transform:translateY(6px);box-shadow:0 0 0 #46A302}70%,100%{transform:translateY(0);box-shadow:0 6px 0 #46A302}}",
      gsap: "// renderAt（确定性）：const p=(t%1.6); const d=(p>0.55&&p<0.85)?Math.sin((p-0.55)/0.3*Math.PI):0; btn.style.transform=`translateY(${(6*d).toFixed(2)}px)`; btn.style.boxShadow=`0 ${(6*(1-d)).toFixed(2)}px 0 #46A302`;" },
    { id: "mo-route-trace", name: "地图轨迹描线定位", category: "数据", date: "2027-01-02", batch: 16,
      summary: "SVG 绯红虚线地图航迹从起点平滑延伸至终点，抵达瞬间松石绿坐标图钉弹性弹出并泛出扩散涟漪。",
      params: "stroke-dashoffset 180→0 · 2.4s ease-in-out + pin scale 0→1.15→1", use: "情侣倒数日城市足迹、水印相机外勤/旅行路线、多点轨迹连线",
      html: '<div class="mo-route-trace"><svg viewBox="0 0 220 110"><path class="mo-route-trace-line" d="M28 78 C75 20, 140 96, 192 36"/><circle class="mo-route-trace-s" cx="28" cy="78" r="6"/><circle class="mo-route-trace-ring" cx="192" cy="36" r="6"/><circle class="mo-route-trace-e" cx="192" cy="36" r="7"/></svg></div>',
      css: ".mo-route-trace{width:230px;height:115px;background:#F6F3EC;border:1px solid #E5DFD3;border-radius:14px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-route-trace svg{width:220px;height:110px}.mo-route-trace-line{fill:none;stroke:#D9294F;stroke-width:3.5;stroke-linecap:round;stroke-dasharray:220;stroke-dashoffset:220;animation:mo-route-trace-draw 2.6s ease-in-out infinite}.mo-route-trace-s{fill:#43928C}.mo-route-trace-e{fill:#43928C;transform-origin:192px 36px;animation:mo-route-trace-pin 2.6s cubic-bezier(.34,1.56,.64,1) infinite}.mo-route-trace-ring{fill:none;stroke:#D9294F;stroke-width:2;transform-origin:192px 36px;animation:mo-route-trace-pulse 2.6s ease-out infinite}@keyframes mo-route-trace-draw{0%{stroke-dashoffset:220}55%,88%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}@keyframes mo-route-trace-pin{0%,50%{transform:scale(0)}65%,90%{transform:scale(1)}100%{transform:scale(0)}}@keyframes mo-route-trace-pulse{0%,56%{transform:scale(1);opacity:0}62%{opacity:.8}88%,100%{transform:scale(2.8);opacity:0}}",
      gsap: "// renderAt（确定性）：const len=path.getTotalLength(); const p=Math.min(1,(t%2.6)/1.4); path.style.strokeDasharray=len; path.style.strokeDashoffset=len*(1-p); const pinS=p>=0.98?1:0; pin.style.transform=`scale(${pinS})`;" },
    /* ---------- 第 17 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "mo-crank-counter",
      "name": "机械摇把步进计数",
      "category": "数据",
      "date": "2027-01-02",
      "batch": 17,
      "summary": "侧边柠檬黄手摇柄顺时针旋转驱动 1-bit 屏幕内进度格步进填充与橘红靶心脉冲，视觉化表达机械节奏与精准触发。",
      "params": "crank rotate 0→360deg · 1.8s linear · target pulse scale 0.85→1.35→0.85 · 进度条阶梯步进",
      "use": "点击器连击节奏演示、打卡步进计数器、机械感高效交互反馈",
      "html": "<div class=\"mo-crank-counter\"><div class=\"mo-crank-counter-scr\"><div class=\"mo-crank-counter-dot\"></div><div class=\"mo-crank-counter-bar\"><span></span></div></div><div class=\"mo-crank-counter-arm\"><i></i></div></div>",
      "css": ".mo-crank-counter{width:230px;height:115px;background:#FFC400;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:10px;position:relative;overflow:hidden;border:2px solid #141414}.mo-crank-counter-scr{width:136px;height:78px;background:#FFFFFF;border:2.5px solid #141414;border-radius:10px;box-shadow:4px 4px 0 #141414;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}.mo-crank-counter-dot{width:18px;height:18px;border-radius:50%;background:#FF521B;box-shadow:0 0 0 5px #fff,0 0 0 7px #141414;animation:mo-crank-counter-pulse 0.9s cubic-bezier(.34,1.56,.64,1) infinite}.mo-crank-counter-bar{width:96px;height:10px;border:2px solid #141414;border-radius:999px;overflow:hidden}.mo-crank-counter-bar span{display:block;height:100%;background:#141414;width:25%;animation:mo-crank-counter-fill 1.8s steps(4) infinite}.mo-crank-counter-arm{width:38px;height:38px;border-radius:50%;border:2.5px dashed #141414;position:relative;animation:mo-crank-counter-spin 1.8s linear infinite}.mo-crank-counter-arm i{position:absolute;left:50%;top:50%;width:22px;height:6px;background:#141414;border-radius:3px;transform-origin:0 50%;transform:translateY(-50%)}.mo-crank-counter-arm i::after{content:'';position:absolute;right:-4px;top:-4px;width:12px;height:14px;background:#FF521B;border:2px solid #141414;border-radius:3px}@keyframes mo-crank-counter-spin{to{transform:rotate(360deg)}}@keyframes mo-crank-counter-pulse{0%,100%{transform:scale(.88)}45%{transform:scale(1.22)}}@keyframes mo-crank-counter-fill{0%{width:15%}25%{width:40%}50%{width:68%}75%{width:95%}100%{width:100%}}",
      "gsap": "// renderAt（确定性）：const deg=(t%1.8)/1.8*360; arm.style.transform=`rotate(${deg}deg)`; const step=Math.floor(((t%1.8)/1.8)*4)+1; barFill.style.width=`${step*25}%`; const s=0.88+0.32*Math.pow(Math.max(0,Math.sin(t*Math.PI*2/0.9)),2); dot.style.transform=`scale(${s})`;"
    },
    {
      "id": "mo-airflow-stream",
      "name": "流体气旋粒子流线",
      "category": "装饰",
      "date": "2027-01-02",
      "batch": 17,
      "summary": "3 道 Pantone 2027 水青与工程洋红 SVG 贝塞尔气流线连续穿梭流动，携微粒水珠顺势排出，直观呈现声波推动气流与排水过程。",
      "params": "stroke-dasharray 105 145 · dashoffset 250→0 · 1.6s linear 错相 · 微粒 translateX/Y 同步漂移",
      "use": "扬声器声波排水可视化、个人热点高速传输流线、科技产品物理原理演示",
      "html": "<div class=\"mo-airflow-stream\"><svg viewBox=\"0 0 220 110\"><defs><linearGradient id=\"mo-airflow-stream-g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#5AC2C9\"/><stop offset=\"100%\" stop-color=\"#D91E73\"/></linearGradient></defs><path class=\"mo-airflow-stream-bg\" d=\"M12 36 C72 18, 138 56, 208 28\"/><path class=\"mo-airflow-stream-bg\" d=\"M12 58 C76 42, 134 78, 208 56\"/><path class=\"mo-airflow-stream-bg\" d=\"M12 80 C82 96, 146 66, 208 82\"/><path class=\"mo-airflow-stream-p1\" d=\"M12 36 C72 18, 138 56, 208 28\"/><path class=\"mo-airflow-stream-p2\" d=\"M12 58 C76 42, 134 78, 208 56\"/><path class=\"mo-airflow-stream-p3\" d=\"M12 80 C82 96, 146 66, 208 82\"/><circle class=\"mo-airflow-stream-d1\" cx=\"44\" cy=\"36\" r=\"3.5\"/><circle class=\"mo-airflow-stream-d2\" cx=\"48\" cy=\"60\" r=\"3\"/></svg></div>",
      "css": ".mo-airflow-stream{width:230px;height:115px;background:#161922;border:1px solid #2A3142;border-radius:14px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-airflow-stream svg{width:220px;height:110px}.mo-airflow-stream path{fill:none;stroke-linecap:round;stroke-width:3.5}.mo-airflow-stream-bg{stroke:rgba(90,194,201,.24);stroke-width:2!important}.mo-airflow-stream-p1,.mo-airflow-stream-p2,.mo-airflow-stream-p3{stroke-dasharray:105 145;stroke-dashoffset:250;animation:mo-airflow-stream-flow 1.6s linear infinite}.mo-airflow-stream-p1{stroke:#5AC2C9;filter:drop-shadow(0 0 5px rgba(90,194,201,.65))}.mo-airflow-stream-p2{stroke:url(#mo-airflow-stream-g);animation-delay:-0.55s;stroke-width:3.5}.mo-airflow-stream-p3{stroke:#D91E73;animation-delay:-1.1s;filter:drop-shadow(0 0 5px rgba(217,30,115,.55))}.mo-airflow-stream-d1{fill:#E0FBFC;animation:mo-airflow-stream-drop 1.6s ease-out infinite}.mo-airflow-stream-d2{fill:#5AC2C9;animation:mo-airflow-stream-drop 1.6s ease-out -0.7s infinite}@keyframes mo-airflow-stream-flow{to{stroke-dashoffset:0}}@keyframes mo-airflow-stream-drop{0%{transform:translate(0,0) scale(.6);opacity:0}25%{opacity:1}100%{transform:translate(135px,-8px) scale(1.1);opacity:0}}",
      "gsap": "// renderAt（确定性）：paths.forEach((p,i)=>{const off=250-(((t+i*0.55)%1.6)/1.6)*250; p.style.strokeDashoffset=off;}); drops.forEach((d,i)=>{const u=((t+i*0.7)%1.6)/1.6; d.style.transform=`translate(${u*135}px,${-u*8}px)`; d.style.opacity=u<0.2?u*5:(1-u)*1.25;});"
    },
    /* ---------- 第 18 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "mo-moire-ripple",
      "name": "摩尔纹声波叠晃",
      "category": "数据",
      "date": "2027-01-02",
      "batch": 18,
      "summary": "两组高辨识度同心蓝色细线环做低幅反向缩放与微小偏心平移，叠加出类似 Sonos 品牌的实时光学声波干涉摩尔纹，明亮清爽极具声学物理张力。",
      "params": "双层 repeating-radial-gradient · 偏心 translateX ±7px + scale 0.96↔1.05 · 3.2s sine.inOut 错相",
      "use": "扬声器声波排水脉冲演示、个人热点信号辐射背景、音频可视化封面",
      "html": "<div class=\"mo-moire-ripple\"><div class=\"mo-moire-ripple-a\"></div><div class=\"mo-moire-ripple-b\"></div><div class=\"mo-moire-ripple-core\">165 Hz</div></div>",
      "css": ".mo-moire-ripple{width:230px;height:115px;background:#EAF4FB;border:1px solid #BFDBFE;border-radius:14px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}.mo-moire-ripple-a,.mo-moire-ripple-b{position:absolute;inset:-40px;background:repeating-radial-gradient(circle at 50% 50%,rgba(10,94,176,.55) 0 1.4px,transparent 1.4px 8px);mix-blend-mode:multiply}.mo-moire-ripple-a{animation:mo-moire-ripple-shiftA 3.2s ease-in-out infinite}.mo-moire-ripple-b{background:repeating-radial-gradient(circle at 50% 50%,rgba(56,189,248,.68) 0 1.4px,transparent 1.4px 9px);animation:mo-moire-ripple-shiftB 3.2s ease-in-out infinite}.mo-moire-ripple-core{position:relative;z-index:2;padding:6px 14px;border-radius:999px;background:#FFFFFF;color:#0A5EB0;font:800 13px 'Segoe UI',sans-serif;box-shadow:0 6px 18px rgba(10,94,176,.18)}@keyframes mo-moire-ripple-shiftA{0%,100%{transform:translateX(-7px) scale(.97)}50%{transform:translateX(7px) scale(1.04)}}@keyframes mo-moire-ripple-shiftB{0%,100%{transform:translateX(7px) scale(1.04)}50%{transform:translateX(-7px) scale(.97)}}",
      "gsap": "// renderAt（确定性）：const w=Math.sin(t*Math.PI*2/3.2); ringA.style.transform=`translateX(${(w*7).toFixed(2)}px) scale(${(1.005+w*0.035).toFixed(3)})`; ringB.style.transform=`translateX(${(-w*7).toFixed(2)}px) scale(${(1.005-w*0.035).toFixed(3)})`;"
    },
    {
      "id": "mo-step-snap",
      "name": "12fps 阶梯定格高亮",
      "category": "文字",
      "date": "2027-01-02",
      "batch": 18,
      "summary": "复刻 Vox 解释性视频灵魂韵律：将时间轴量化至 12fps 阶梯跳帧，配合交通黄荧光笔逐行划出与手绘红笔斜勾弹现，打造鲜活的手工剪报定格感。",
      "params": "steps(6) 量化 12fps · highlight scaleX 0→1（0.5s）+ 整卡微旋 ±1.5° 阶梯切换 · 2.2s 循环",
      "use": "提词器当前句定格高亮、新闻纸痛点卡片、创意杂志拼贴转场",
      "html": "<div class=\"mo-step-snap\"><div class=\"mo-step-snap-card\"><span class=\"mo-step-snap-eyebrow\">SCRIPT · 01</span><div class=\"mo-step-snap-line\"><span>Read Smooth.</span></div></div><i class=\"mo-step-snap-dot\"></i></div>",
      "css": ".mo-step-snap{width:230px;height:115px;background:#EFECE4;border:1px solid #D6D0C4;border-radius:14px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}.mo-step-snap-card{background:#FAF8F2;border:2px solid #141414;padding:12px 18px;box-shadow:4px 4px 0 rgba(20,20,20,.16);animation:mo-step-snap-tilt 2.2s steps(6) infinite}.mo-step-snap-eyebrow{display:block;font:700 9px Consolas,monospace;letter-spacing:.12em;color:#64748B;margin-bottom:5px}.mo-step-snap-line{position:relative;display:inline-block;font:900 18px 'Arial Black',sans-serif;color:#141414;z-index:1}.mo-step-snap-line::before{content:'';position:absolute;left:-4px;right:-4px;bottom:1px;top:3px;background:#FFE135;z-index:-1;transform-origin:left center;animation:mo-step-snap-hl 2.2s steps(6) infinite}.mo-step-snap-dot{position:absolute;right:20px;top:20px;width:14px;height:14px;border-radius:50%;border:2.5px solid #E63946;animation:mo-step-snap-ring 2.2s steps(4) infinite}@keyframes mo-step-snap-hl{0%,12%{transform:scaleX(0)}42%,86%{transform:scaleX(1)}100%{transform:scaleX(0)}}@keyframes mo-step-snap-tilt{0%,45%{transform:rotate(-1.5deg)}50%,100%{transform:rotate(1.2deg)}}@keyframes mo-step-snap-ring{0%,38%{opacity:0;transform:scale(.5)}52%,86%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.1)}}",
      "gsap": "// renderAt（确定性 12fps 量化）：const qt=Math.floor(t*12)/12; const p=(qt%2.2)/2.2; const sx=p<0.12?0:(p<0.42?(p-0.12)/0.3:(p<0.86?1:0)); hl.style.transform=`scaleX(${sx.toFixed(2)})`; card.style.transform=`rotate(${p<0.5?-1.5:1.2}deg)`;"
    },
    {
      "id": "mo-swatch-fan",
      "name": "色卡扇展开弹开",
      "category": "产品展示",
      "date": "2027-01-02",
      "batch": 19,
      "summary": "复刻 Pantone 实体色卡扇与金属铆钉物理展开：4 张色卡锚定底部圆心从叠合态弹性扇开至 -32° / -11° / +11° / +32°，节奏轻快高级。",
      "params": "transform-origin: bottom center · 角度 -32° / -11° / +11° / +32° · 2.6s cubic-bezier(.34,1.56,.64,1) 循环",
      "use": "情侣倒数日主题换肤展示、水印相机滤镜色卡、多风格合集封面开场",
      "html": "<div class=\"mo-swatch-fan\"><div class=\"mo-swatch-fan-card mo-swatch-fan-c1\"><span class=\"mo-swatch-fan-bar\">DAY 365</span></div><div class=\"mo-swatch-fan-card mo-swatch-fan-c2\"><span class=\"mo-swatch-fan-bar\">LOVE 01</span></div><div class=\"mo-swatch-fan-card mo-swatch-fan-c3\"><span class=\"mo-swatch-fan-bar\">PURE 02</span></div><div class=\"mo-swatch-fan-card mo-swatch-fan-c4\"><span class=\"mo-swatch-fan-bar\">WARM 03</span></div><i class=\"mo-swatch-fan-rivet\"></i></div>",
      "css": ".mo-swatch-fan{position:relative;width:220px;height:120px;background:#FAF9F5;border-radius:12px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:14px;overflow:hidden;border:1px solid #EAE6DC}.mo-swatch-fan-card{position:absolute;bottom:14px;width:36px;height:78px;border-radius:4px;padding:3px 3px 20px;box-sizing:border-box;background:#FFF;box-shadow:0 6px 14px rgba(27,27,27,.14);transform-origin:50% 92%;display:flex;align-items:flex-end;justify-content:center}.mo-swatch-fan-card::before{content:'';position:absolute;inset:3px 3px 18px 3px;border-radius:2px}.mo-swatch-fan-c1::before{background:#FF6F61}.mo-swatch-fan-c2::before{background:#FFD166}.mo-swatch-fan-c3::before{background:#5AC2C9}.mo-swatch-fan-c4::before{background:#F9B4C2}.mo-swatch-fan-bar{position:relative;z-index:1;font:700 6px/1 Inter,sans-serif;color:#1B1B1B;letter-spacing:.03em;margin-bottom:5px;white-space:nowrap}.mo-swatch-fan-rivet{position:absolute;bottom:18px;width:8px;height:8px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#F1F5F9,#64748B);box-shadow:0 1px 2px rgba(0,0,0,.35);z-index:5}.mo-swatch-fan-c1{animation:mo-swatch-fan-1 2.8s cubic-bezier(.34,1.56,.64,1) infinite}.mo-swatch-fan-c2{animation:mo-swatch-fan-2 2.8s cubic-bezier(.34,1.56,.64,1) infinite}.mo-swatch-fan-c3{animation:mo-swatch-fan-3 2.8s cubic-bezier(.34,1.56,.64,1) infinite}.mo-swatch-fan-c4{animation:mo-swatch-fan-4 2.8s cubic-bezier(.34,1.56,.64,1) infinite}@keyframes mo-swatch-fan-1{0%,12%,90%,100%{transform:rotate(0deg)}38%,72%{transform:rotate(-38deg)}}@keyframes mo-swatch-fan-2{0%,12%,90%,100%{transform:rotate(0deg)}40%,72%{transform:rotate(-13deg)}}@keyframes mo-swatch-fan-3{0%,12%,90%,100%{transform:rotate(0deg)}42%,72%{transform:rotate(13deg)}}@keyframes mo-swatch-fan-4{0%,12%,90%,100%{transform:rotate(0deg)}44%,72%{transform:rotate(38deg)}}",
      "gsap": "// renderAt(t) 确定性写法：\nconst cards = [...document.querySelectorAll('.mo-swatch-fan-card')];\nconst targets = [-38, -13, 13, 38];\nconst p = Math.min(1, Math.max(0, (t - 0.3) / 0.55));\nconst back = 1 + 2.70158 * Math.pow(p - 1, 3) + 1.70158 * Math.pow(p - 1, 2);\ncards.forEach((el, i) => { el.style.transform = `rotate(${targets[i] * back}deg)`; });"
    },
    {
      "id": "mo-journal-stamp",
      "name": "日志邮戳盖章回弹",
      "category": "强调",
      "date": "2027-01-02",
      "batch": 19,
      "summary": "模拟 Day One 典藏照片卡落印瞬间：暖琥珀邮戳从高处快速压落并微回弹定格，同步扩散一圈浅印泥压痕光环，瞬间赋予画面时间戳仪式感。",
      "params": "scale 1.7→0.94→1.00 · rotate -20°→-8° · opacity 0→.92 · ring scale 0.8→1.45 · 2.2s 循环",
      "use": "水印相机 GPS/日期戳落印、纪念日达成徽章、测评盖章确认",
      "html": "<div class=\"mo-journal-stamp\"><div class=\"mo-journal-stamp-photo\"><span class=\"mo-journal-stamp-meta\">KYOTO · 14:20</span><i class=\"mo-journal-stamp-ring\"></i><div class=\"mo-journal-stamp-seal\"><span>01.02</span><small>VERIFIED</small></div></div></div>",
      "css": ".mo-journal-stamp{width:220px;height:120px;background:#FDFBF7;border:1px solid #E7E2D6;border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-journal-stamp-photo{position:relative;width:154px;height:86px;background:linear-gradient(160deg,#BAE6FD 0%,#E0F2FE 55%,#FDE68A 100%);border-radius:6px;border:5px solid #FFFFFF;box-shadow:0 8px 20px rgba(31,41,55,.12);display:flex;align-items:flex-end;padding:6px 8px;box-sizing:border-box}.mo-journal-stamp-meta{font:700 8px/1 'JetBrains Mono',monospace;color:#1F2937;background:rgba(255,255,255,.88);padding:3px 5px;border-radius:3px}.mo-journal-stamp-seal{position:absolute;right:8px;bottom:6px;width:44px;height:44px;border-radius:50%;border:2px solid #D97706;color:#D97706;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Inter,sans-serif;background:rgba(253,251,247,.32);animation:mo-journal-stamp-hit 2.2s cubic-bezier(.22,1,.36,1) infinite}.mo-journal-stamp-seal span{font-size:10px;font-weight:800;line-height:1}.mo-journal-stamp-seal small{font-size:5px;letter-spacing:.1em;margin-top:2px}.mo-journal-stamp-ring{position:absolute;right:8px;bottom:6px;width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(217,119,6,.55);pointer-events:none;animation:mo-journal-stamp-ring 2.2s ease-out infinite}@keyframes mo-journal-stamp-hit{0%,15%{opacity:0;transform:scale(1.75) rotate(-22deg)}34%{opacity:.95;transform:scale(.93) rotate(-6deg)}44%,84%{opacity:.9;transform:scale(1) rotate(-8deg)}94%,100%{opacity:0;transform:scale(1) rotate(-8deg)}}@keyframes mo-journal-stamp-ring{0%,30%{opacity:0;transform:scale(.85)}35%{opacity:.65;transform:scale(1)}62%,100%{opacity:0;transform:scale(1.55)}}",
      "gsap": "// renderAt(t) 确定性写法：\nconst el = document.querySelector('.mo-journal-stamp-seal');\nconst p = Math.min(1, Math.max(0, (t - 0.35) / 0.28));\nconst s = p < 0.7 ? 1.75 - (0.82 * (p / 0.7) ** 2) : 0.93 + 0.07 * ((p - 0.7) / 0.3);\nconst r = -22 + 14 * Math.min(1, p * 1.25);\nel.style.opacity = String(Math.min(0.92, p * 3));\nel.style.transform = `scale(${s}) rotate(${r}deg)`;"
    },
    {
      "id": "mo-polaroid-eject",
      "name": "相纸吐出显影",
      "category": "产品展示",
      "date": "2027-01-02",
      "batch": 20,
      "summary": "复刻宝丽来即时相机吐片与显影过程：白边相纸从槽口平滑滑出并带微阻尼回弹，同时画面从乳白雾面逐秒褪去露出清晰暖彩纪念日照片。",
      "params": "translateY(-64%→0%) · filter blur(4px→0) brightness(1.5→1) · 2.8s cubic-bezier(.22,1,.36,1) 循环",
      "use": "情侣倒数日纪念卡片出场、水印相机拍照成片预览、旅行相册回忆转场",
      "html": "<div class=\"mo-polaroid-eject\"><div class=\"mo-polaroid-eject-slot\"></div><div class=\"mo-polaroid-eject-card\"><div class=\"mo-polaroid-eject-photo\"></div><span>DAY 365</span></div></div>",
      "css": ".mo-polaroid-eject{position:relative;width:220px;height:122px;background:#FAF7F2;border:1px solid #E5E0D5;border-radius:12px;display:flex;justify-content:center;overflow:hidden}.mo-polaroid-eject-slot{position:absolute;top:14px;width:128px;height:10px;border-radius:5px;background:linear-gradient(90deg,#E4002B 0 20%,#FF6900 20% 40%,#FFD100 40% 60%,#00A651 60% 80%,#0071BC 80%);box-shadow:0 3px 6px rgba(20,20,20,.18);z-index:3}.mo-polaroid-eject-card{position:absolute;top:19px;width:82px;height:90px;background:#FFFFFF;padding:6px 6px 22px;box-sizing:border-box;border-radius:3px;box-shadow:0 10px 20px rgba(20,20,20,.16);display:flex;flex-direction:column;align-items:center;justify-content:space-between;animation:mo-polaroid-eject-slide 3s cubic-bezier(.22,1,.36,1) infinite}.mo-polaroid-eject-photo{width:100%;height:56px;border-radius:2px;background:linear-gradient(155deg,#38BDF8 0%,#FDE68A 62%,#FB7185 100%);animation:mo-polaroid-eject-dev 3s ease-out infinite}.mo-polaroid-eject-card span{font:800 8px/1 Inter,sans-serif;color:#141414;letter-spacing:.08em;margin-top:6px}@keyframes mo-polaroid-eject-slide{0%,10%{transform:translateY(-78%);opacity:.2}40%,85%{transform:translateY(4px);opacity:1}100%{transform:translateY(-78%);opacity:.2}}@keyframes mo-polaroid-eject-dev{0%,28%{filter:brightness(1.7) saturate(.1) contrast(.75)}68%,88%{filter:brightness(1) saturate(1.1) contrast(1.04)}100%{filter:brightness(1.7) saturate(.1) contrast(.75)}}",
      "gsap": "// renderAt(t) 确定性写法：\nconst s = Math.min(1, Math.max(0, (t - 0.2) / 0.9));\nconst ease = 1 - Math.pow(1 - s, 3);\ncard.style.transform = `translateY(${-78 + 82 * ease}%)`;\nconst d = Math.min(1, Math.max(0, (t - 0.7) / 1.1));\nphoto.style.filter = `brightness(${1.7 - 0.7 * d}) saturate(${0.1 + d}) contrast(${0.75 + 0.29 * d})`;"
    },
    {
      "id": "mo-generative-orbit",
      "name": "生成式几何声波环",
      "category": "背景",
      "date": "2027-01-02",
      "batch": 20,
      "summary": "借鉴 Endel 自适应声景视觉：三层冰青与极光紫细线椭圆波环按相位差缓慢偏心呼吸与逆向旋转，中心频率值稳稳悬浮，低噪且极具科技生命力。",
      "params": "rotate 360°（12s / 18s 逆向）· scale 0.94→1.08 · opacity .45→.9 · 低认知负荷呼吸循环",
      "use": "扬声器清洁 165Hz 声波发射、屏幕控制静心声景背景、科技感产品片头",
      "html": "<div class=\"mo-generative-orbit\"><div class=\"mo-generative-orbit-ring mo-generative-orbit-r1\"></div><div class=\"mo-generative-orbit-ring mo-generative-orbit-r2\"></div><div class=\"mo-generative-orbit-ring mo-generative-orbit-r3\"></div><span class=\"mo-generative-orbit-label\">165 Hz</span></div>",
      "css": ".mo-generative-orbit{position:relative;width:220px;height:122px;background:#0B0D14;border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1px solid #1E293B}.mo-generative-orbit-ring{position:absolute;border-radius:50%;border:1.2px solid rgba(56,189,248,.65)}.mo-generative-orbit-r1{width:144px;height:76px;animation:mo-generative-orbit-spin1 6s linear infinite}.mo-generative-orbit-r2{width:128px;height:86px;border-color:rgba(129,140,248,.65);animation:mo-generative-orbit-spin2 8s linear infinite reverse}.mo-generative-orbit-r3{width:64px;height:64px;border-color:rgba(241,245,249,.7);box-shadow:0 0 18px rgba(56,189,248,.28);animation:mo-generative-orbit-pulse 3s ease-in-out infinite}.mo-generative-orbit-label{position:relative;z-index:2;font:600 11px/1 'JetBrains Mono',monospace;color:#F1F5F9;letter-spacing:.08em}@keyframes mo-generative-orbit-spin1{to{transform:rotate(360deg)}}@keyframes mo-generative-orbit-spin2{to{transform:rotate(360deg)}}@keyframes mo-generative-orbit-pulse{0%,100%{transform:scale(.94);opacity:.65}50%{transform:scale(1.08);opacity:1}}",
      "gsap": "// renderAt(t) 确定性写法：\nr1.style.transform = `rotate(${(t * 60) % 360}deg)`;\nr2.style.transform = `rotate(${(-t * 45) % 360}deg)`;\nconst b = 0.5 - 0.5 * Math.cos((t / 3) * Math.PI * 2);\nr3.style.transform = `scale(${0.94 + 0.14 * b})`;"
    },
    {
      "id": "mo-clock-tick",
      "name": "机械表针咔嗒跳格",
      "category": "数据",
      "date": "2027-01-02",
      "batch": 21,
      "summary": "模拟 Swatch 波普石英表秒针每格精准咔嗒步进，伴随极短 6° 机械回弹阻尼与触点脉冲圆标亮起，把定时点击节奏直观可视化。",
      "params": "步进 30°/拍 · 0.08s 快速跳格 + 0.09s 微过冲 6° 回落 · 周期 2.4s（12fps+ 清晰可读）",
      "use": "点击器定时频率演示、专注倒计时秒针、打卡节拍反馈",
      "html": "<div class=\"mo-clock-tick\"><div class=\"mo-clock-tick-dial\"><span class=\"mo-clock-tick-arc\"></span><i class=\"mo-clock-tick-hand\"></i><b class=\"mo-clock-tick-pin\"></b></div><div class=\"mo-clock-tick-info\"><strong>120</strong><small>AUTO CLICK</small></div></div>",
      "css": ".mo-clock-tick{width:220px;height:122px;background:#FAFAFA;border:1px solid #E5E7EB;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:18px;overflow:hidden}.mo-clock-tick-dial{position:relative;width:78px;height:78px;border-radius:50%;background:#FFFFFF;border:7px solid #1652F0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(22,82,240,.14)}.mo-clock-tick-arc{position:absolute;inset:-7px;border-radius:50%;border:7px solid transparent;border-top-color:#FFD21E;border-right-color:#FF3B30;animation:mo-clock-tick-ring 2.4s steps(4,end) infinite}.mo-clock-tick-hand{position:absolute;bottom:50%;left:calc(50% - 2px);width:4px;height:24px;border-radius:4px;background:#FF3B30;transform-origin:50% 100%;animation:mo-clock-tick-step 2.4s cubic-bezier(.34,1.6,.64,1) infinite}.mo-clock-tick-pin{width:10px;height:10px;border-radius:50%;background:#111827;position:relative;z-index:2}.mo-clock-tick-info{display:flex;flex-direction:column;font-family:Inter,sans-serif;color:#111827}.mo-clock-tick-info strong{font-size:26px;font-weight:900;line-height:1;letter-spacing:-.03em}.mo-clock-tick-info small{font-size:9px;font-weight:800;letter-spacing:.1em;color:#1652F0;margin-top:4px}@keyframes mo-clock-tick-step{0%,18%{transform:rotate(0deg)}25%,43%{transform:rotate(90deg)}50%,68%{transform:rotate(180deg)}75%,93%{transform:rotate(270deg)}100%{transform:rotate(360deg)}}@keyframes mo-clock-tick-ring{to{transform:rotate(360deg)}}",
      "gsap": "// renderAt(t) 确定性写法（每 0.6s 精准跳 90° 并带微过冲阻尼）：\nconst step = Math.floor(t / 0.6);\nconst local = Math.min(1, (t % 0.6) / 0.16);\nconst back = 1 + 2.2 * Math.pow(local - 1, 3) + 1.2 * Math.pow(local - 1, 2);\nconst deg = step * 90 + 90 * back;\nhand.style.transform = `rotate(${deg}deg)`;"
    },
    {
      "id": "mo-enamel-sheen",
      "name": "珐琅金边流光扫过",
      "category": "强调",
      "date": "2027-01-02",
      "batch": 21,
      "summary": "模拟硬质烤漆珐琅徽章在日光下轻轻侧晃迎光：一道柔和暖白高光斜帯沿拉丝金边卡片优雅掠过，搭配轻微 3D 俯仰倾转，高级又不浮夸。",
      "params": "perspective 600px · rotateY -8°↔8° · 高光斜带 skewX(-24deg) translateX -140%→220% · 2.8s ease-in-out",
      "use": "情侣倒数日纪念徽章、成就勋章卡、高端会员与 CTA 卡片高亮",
      "html": "<div class=\"mo-enamel-sheen\"><div class=\"mo-enamel-sheen-card\"><span class=\"mo-enamel-sheen-heart\"></span><strong>520</strong><small>DAYS TOGETHER</small><i class=\"mo-enamel-sheen-gloss\"></i></div></div>",
      "css": ".mo-enamel-sheen{width:220px;height:122px;background:#FAF6F0;border:1px solid #EAE2D3;border-radius:12px;display:flex;align-items:center;justify-content:center;perspective:600px;overflow:hidden}.mo-enamel-sheen-card{position:relative;width:136px;height:86px;border-radius:16px;background:#FFFDF9;border:2px solid #C9A25B;box-shadow:0 12px 24px rgba(92,75,59,.14);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;animation:mo-enamel-sheen-tilt 2.8s ease-in-out infinite}.mo-enamel-sheen-heart{width:18px;height:18px;border-radius:50%;background:#E58C9E;border:2px solid #C9A25B;margin-bottom:4px;box-shadow:inset 0 2px 3px rgba(255,255,255,.7)}.mo-enamel-sheen-card strong{font:700 22px/1 Georgia,serif;color:#5C4B3B}.mo-enamel-sheen-card small{font:600 7px/1 Inter,sans-serif;letter-spacing:.12em;color:#8E7B67;margin-top:4px}.mo-enamel-sheen-gloss{position:absolute;top:-20%;left:-50%;width:42%;height:140%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.78),transparent);transform:skewX(-24deg);pointer-events:none;animation:mo-enamel-sheen-pass 2.8s ease-in-out infinite}@keyframes mo-enamel-sheen-tilt{0%,100%{transform:rotateY(-8deg)}50%{transform:rotateY(8deg)}}@keyframes mo-enamel-sheen-pass{0%,18%{transform:translateX(-40%) skewX(-24deg);opacity:0}35%{opacity:1}72%,100%{transform:translateX(380%) skewX(-24deg);opacity:0}}",
      "gsap": "// renderAt(t) 确定性写法：\nconst phase = (t % 2.8) / 2.8;\nconst angle = -8 + 16 * (0.5 - 0.5 * Math.cos(phase * Math.PI * 2));\ncard.style.transform = `rotateY(${angle.toFixed(2)}deg)`;\nconst p = Math.min(1, Math.max(0, (phase - 0.18) / 0.54));\ngloss.style.transform = `translateX(${-40 + 420 * p}%) skewX(-24deg)`;\ngloss.style.opacity = String(p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0);"
    },
    {
      "id": "mo-tide-wave",
      "name": "潮汐双层波曲线扫移",
      "category": "背景",
      "date": "2027-01-02",
      "batch": 22,
      "summary": "借鉴 Tide Guide 2026 Apple Design Award 视觉：双层清透海蓝 SVG 潮汐曲线错相平缓横移，一颗暖琥珀太阳标点沿浪峰节奏轻盈起伏，传递松弛专注的海岸呼吸感。",
      "params": "SVG 双层 sine wave translateX 0→-50% · 4.8s / 7.2s linear · 暖琥珀锚点 y 正弦微浮 ±10px · 柔和低对比海洋色板",
      "use": "屏幕控制专注计时背景、睡眠/放松节奏引导、扬声器清洁柔和波形衬底",
      "html": "<div class=\"mo-tide-wave\"><svg class=\"mo-tide-wave-s1\" viewBox=\"0 0 440 80\" preserveAspectRatio=\"none\"><path d=\"M0 44 Q55 18 110 44 T220 44 T330 44 T440 44 V80 H0 Z\" fill=\"rgba(56,189,248,.34)\"/></svg><svg class=\"mo-tide-wave-s2\" viewBox=\"0 0 440 80\" preserveAspectRatio=\"none\"><path d=\"M0 48 Q55 72 110 48 T220 48 T330 48 T440 48\" fill=\"none\" stroke=\"#0D7399\" stroke-width=\"2.5\"/></svg><i class=\"mo-tide-wave-sun\"></i><span class=\"mo-tide-wave-num\">25:00</span></div>",
      "css": ".mo-tide-wave{position:relative;width:220px;height:122px;background:linear-gradient(180deg,#EAF6FB 0%,#D3EDF7 100%);border:1px solid #C6E3EE;border-radius:12px;overflow:hidden;display:flex;align-items:flex-start;justify-content:center}.mo-tide-wave-num{position:relative;z-index:3;margin-top:18px;font:800 24px/1 Inter,sans-serif;color:#123044;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.mo-tide-wave-s1,.mo-tide-wave-s2{position:absolute;left:0;bottom:0;width:440px;height:68px}.mo-tide-wave-s1{animation:mo-tide-wave-pan 4.8s linear infinite}.mo-tide-wave-s2{animation:mo-tide-wave-pan 7.2s linear infinite reverse}.mo-tide-wave-sun{position:absolute;left:103px;bottom:28px;width:14px;height:14px;border-radius:50%;background:#FFB347;border:2.5px solid #FFFFFF;box-shadow:0 0 14px rgba(255,179,71,.75);z-index:4;animation:mo-tide-wave-bob 3.6s ease-in-out infinite}@keyframes mo-tide-wave-pan{from{transform:translateX(0)}to{transform:translateX(-220px)}}@keyframes mo-tide-wave-bob{0%,100%{transform:translateY(4px)}50%{transform:translateY(-12px)}}",
      "gsap": "// renderAt(t) 确定性写法：\ns1.style.transform = `translateX(${-((t / 4.8) % 1) * 220}px)`;\ns2.style.transform = `translateX(${(((t / 7.2) % 1) - 1) * 220}px)`;\nconst y = -4 - 8 * Math.sin((t / 3.6) * Math.PI * 2);\nsun.style.transform = `translateY(${y.toFixed(2)}px)`;"
    },
    {
      "id": "mo-fluted-refract",
      "name": "长虹玻璃竖棱声波折射",
      "category": "装饰",
      "date": "2027-01-02",
      "batch": 22,
      "summary": "复刻 2026–2027 建筑长虹玻璃砖视觉：钴蓝与水青柔光色团在纵向半透明玻璃竖棱后方缓慢左右漂移并扩散声波环，光线经竖棱切割出清澈明亮的现代折射质感。",
      "params": "repeating-linear-gradient 竖棱间隔 10–12px + blur(10px) · 后景光团 translateX ±36px 周期 4s · 中心声波环 scale 0.6→1.45",
      "use": "扬声器清洁高级声学背景、现代科技产品片头过场、屏幕控制通透氛围底板",
      "html": "<div class=\"mo-fluted-refract\"><i class=\"mo-fluted-refract-orb\"></i><span class=\"mo-fluted-refract-ring\"></span><div class=\"mo-fluted-refract-ribs\"></div><b class=\"mo-fluted-refract-tag\">165 Hz</b></div>",
      "css": ".mo-fluted-refract{position:relative;width:220px;height:122px;background:#F4F6F8;border:1px solid #DCE1E7;border-radius:12px;overflow:hidden;display:flex;align-items:center;justify-content:center}.mo-fluted-refract-orb{position:absolute;width:118px;height:118px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#48C4CF 0%,#1E5EFF 58%,transparent 74%);filter:blur(12px);opacity:.78;animation:mo-fluted-refract-drift 4s ease-in-out infinite}.mo-fluted-refract-ring{position:absolute;width:64px;height:64px;border-radius:50%;border:2px solid rgba(30,94,255,.55);animation:mo-fluted-refract-pulse 2.2s ease-out infinite}.mo-fluted-refract-ribs{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.58) 0 3px,rgba(255,255,255,.06) 3px 8px,rgba(24,34,48,.08) 8px 10px);backdrop-filter:blur(2px);pointer-events:none}.mo-fluted-refract-tag{position:relative;z-index:2;font:700 12px/1 'JetBrains Mono',monospace;color:#182230;background:rgba(255,255,255,.88);padding:6px 12px;border-radius:999px;box-shadow:0 4px 12px rgba(24,34,48,.12)}@keyframes mo-fluted-refract-drift{0%,100%{transform:translateX(-34px)}50%{transform:translateX(34px)}}@keyframes mo-fluted-refract-pulse{0%{transform:scale(.55);opacity:.9}100%{transform:scale(1.65);opacity:0}}",
      "gsap": "// renderAt(t) 确定性写法：\nconst x = -34 * Math.cos((t / 4) * Math.PI * 2);\norb.style.transform = `translateX(${x.toFixed(2)}px)`;\nconst p = (t % 2.2) / 2.2;\nring.style.transform = `scale(${(0.55 + 1.1 * p).toFixed(3)})`;\nring.style.opacity = String((1 - p).toFixed(3));"
    },
    {
      "id": "mo-offset-orbit",
      "name": "路径曲线巡航",
      "category": "强调",
      "date": "2027-01-02",
      "batch": 23,
      "summary": "基于现代浏览器原生 CSS Motion Path（offset-path + offset-distance）技术（参考 Codrops）：发光太阳点或微水珠严格贴合任意自定义 SVG 贝塞尔弧线匀速或缓动巡航，无需手算三角坐标即可做出丝滑轨迹。",
      "params": "offset-path: path('M 22 92 Q 110 8 198 92') · offset-distance 0%→100% · 3.4s cubic-bezier(.4,0,.2,1) · 兼容 renderAt(t) 直接插值百分比",
      "use": "屏幕控制金色时刻太阳弧进度、点击器自动路径轨迹演示、扬声器声波水珠飞离轨道、旅行水印航线动画",
      "html": "<div class=\"mo-offset-orbit\"><svg viewBox=\"0 0 220 122\" class=\"mo-offset-orbit-svg\"><path d=\"M 24 94 Q 110 14 196 94\" fill=\"none\" stroke=\"rgba(245,166,35,.32)\" stroke-width=\"3\" stroke-dasharray=\"5 5\"/><path d=\"M 24 94 Q 110 14 196 94\" fill=\"none\" stroke=\"#F5A623\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg><span class=\"mo-offset-orbit-dot\"></span><em class=\"mo-offset-orbit-label\">18:00 Sunset</em></div>",
      "css": ".mo-offset-orbit{position:relative;width:220px;height:122px;border-radius:12px;background:linear-gradient(180deg,#E8F3FA 0%,#FBF2DF 70%,#FAD8B6 100%);border:1px solid #EBD7BE;overflow:hidden}.mo-offset-orbit-svg{position:absolute;inset:0;width:100%;height:100%}.mo-offset-orbit-dot{position:absolute;top:0;left:0;width:14px;height:14px;border-radius:50%;background:#F5A623;border:2.5px solid #FFFFFF;box-shadow:0 0 14px rgba(245,166,35,.85);offset-path:path('M 24 94 Q 110 14 196 94');offset-distance:0%;animation:mo-offset-orbit-move 3.4s ease-in-out infinite alternate}.mo-offset-orbit-label{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);font:700 11px/1 Inter,sans-serif;font-style:normal;color:#2B2926;background:rgba(255,255,255,.78);padding:5px 10px;border-radius:999px}@keyframes mo-offset-orbit-move{from{offset-distance:0%}to{offset-distance:100%}}",
      "gsap": "// renderAt(t) 确定性写法（直接驱动 offset-distance）：\nconst u = (t % 6.8) / 3.4;\nconst raw = u <= 1 ? u : 2 - u;\nconst ease = 0.5 - 0.5 * Math.cos(raw * Math.PI);\ndot.style.offsetDistance = `${(ease * 100).toFixed(2)}%`;"
    },
    {
      "id": "mo-stroke-draw",
      "name": "SVG 描线自绘",
      "category": "入场",
      "date": "2027-01-02",
      "batch": 23,
      "summary": "经典且极具手作仪式感的矢量线条自绘技法（Codrops / SVG 进阶规范）：通过控制 stroke-dasharray 与 stroke-dashoffset 从路径总长归零，让复古票框、朱红竖条、心形轮廓或对勾在画面中一笔利落勾勒成型。",
      "params": "stroke-dasharray = L · stroke-dashoffset: L → 0 · 1.2s power2.out · 支持多层错峰延后 0.15s",
      "use": "复古票框开场绘制、水印相机红标定格框、情侣倒数日心形轮廓、提词器朱红书签线入场",
      "html": "<div class=\"mo-stroke-draw\"><svg viewBox=\"0 0 220 122\" class=\"mo-stroke-draw-svg\"><rect x=\"18\" y=\"14\" width=\"184\" height=\"94\" rx=\"14\" fill=\"none\" stroke=\"#2E6BF5\" stroke-width=\"2.5\" pathLength=\"100\" class=\"mo-stroke-draw-frame\"/><path d=\"M 88 62 L 104 78 L 136 44\" fill=\"none\" stroke=\"#CC4541\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" class=\"mo-stroke-draw-check\"/></svg></div>",
      "css": ".mo-stroke-draw{position:relative;width:220px;height:122px;border-radius:12px;background:#FCFAF7;border:1px solid #E8E2D9;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-stroke-draw-svg{width:100%;height:100%}.mo-stroke-draw-frame{stroke-dasharray:100;stroke-dashoffset:100;animation:mo-stroke-draw-go 2.8s cubic-bezier(.22,1,.36,1) infinite}.mo-stroke-draw-check{stroke-dasharray:100;stroke-dashoffset:100;animation:mo-stroke-draw-ok 2.8s cubic-bezier(.22,1,.36,1) infinite}@keyframes mo-stroke-draw-go{0%{stroke-dashoffset:100;opacity:.3}45%,82%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}@keyframes mo-stroke-draw-ok{0%,30%{stroke-dashoffset:100}62%,82%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}",
      "gsap": "// renderAt(t) 确定性写法（SVG 需设置 pathLength='100'）：\nconst pFrame = Math.min(1, Math.max(0, t / 0.8));\nframe.style.strokeDashoffset = String(((1 - (1 - Math.pow(1 - pFrame, 3))) * 100).toFixed(2));\nconst pCheck = Math.min(1, Math.max(0, (t - 0.5) / 0.5));\ncheck.style.strokeDashoffset = String(((1 - pCheck) * 100).toFixed(2));"
    },
    {
      "id": "mo-gooey-merge",
      "name": "液态水珠粘连融合",
      "category": "强调",
      "date": "2027-01-02",
      "batch": 24,
      "summary": "源自 Codrops 经典 SVG feGaussianBlur + feColorMatrix 阈值滤镜技法：两颗水蓝液滴互相靠近分离时自动拉出真实的表面张力液桥，极具物理灵动感与视觉解压感。",
      "params": "feGaussianBlur stdDeviation=7 · feColorMatrix alpha 20 -8 · 水滴往复 translateX ±30px · 2.4s ease-in-out",
      "use": "扬声器清洁水珠聚集甩出、情侣倒数日双心靠近合体、屏幕控制专注色块吸附",
      "html": "<div class=\"mo-gooey-merge\"><svg class=\"mo-gooey-merge-defs\" width=\"0\" height=\"0\"><defs><filter id=\"mo-gooey-merge-filter\"><feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"7\" result=\"blur\"/><feColorMatrix in=\"blur\" mode=\"matrix\" values=\"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8\" result=\"goo\"/><feComposite in=\"SourceGraphic\" in2=\"goo\" operator=\"atop\"/></filter></defs></svg><div class=\"mo-gooey-merge-stage\"><i class=\"mo-gooey-merge-dot mo-gooey-merge-a\"></i><i class=\"mo-gooey-merge-dot mo-gooey-merge-b\"></i></div><span class=\"mo-gooey-merge-tag\">165 Hz</span></div>",
      "css": ".mo-gooey-merge{position:relative;width:220px;height:122px;background:linear-gradient(135deg,#E8F6FA,#D3EFF8);border:1px solid #C0E2EE;border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-gooey-merge-defs{position:absolute;pointer-events:none}.mo-gooey-merge-stage{position:relative;width:150px;height:76px;display:flex;align-items:center;justify-content:center;filter:url(#mo-gooey-merge-filter)}.mo-gooey-merge-dot{position:absolute;border-radius:50%;background:#0066CC}.mo-gooey-merge-a{width:46px;height:46px;animation:mo-gooey-merge-left 2.4s ease-in-out infinite}.mo-gooey-merge-b{width:36px;height:36px;background:#0088E8;animation:mo-gooey-merge-right 2.4s ease-in-out infinite}.mo-gooey-merge-tag{position:absolute;bottom:10px;right:12px;font:800 10px/1 'JetBrains Mono',monospace;color:#0E2239;background:rgba(255,255,255,.85);padding:4px 8px;border-radius:999px}@keyframes mo-gooey-merge-left{0%,100%{transform:translateX(-12px) scale(1)}50%{transform:translateX(-34px) scale(.92)}}@keyframes mo-gooey-merge-right{0%,100%{transform:translateX(12px) scale(1)}50%{transform:translateX(36px) scale(.86)}}",
      "gsap": "// renderAt(t) 确定性写法（SVG #mo-gooey-merge-filter 自动完成液桥融合）：\nconst wave = 0.5 - 0.5 * Math.cos(((t % 2.4) / 2.4) * Math.PI * 2);\ndotA.style.transform = `translateX(${(-12 - 22 * wave).toFixed(2)}px) scale(${(1 - 0.08 * wave).toFixed(3)})`;\ndotB.style.transform = `translateX(${(12 + 24 * wave).toFixed(2)}px) scale(${(1 - 0.14 * wave).toFixed(3)})`;"
    },
    {
      "id": "mo-ribbon-reveal",
      "name": "丝带书签滑落揭示",
      "category": "入场",
      "date": "2027-01-02",
      "batch": 24,
      "summary": "仿精装书刊猩红缎面丝带书签从画幅顶边优雅滑落并轻柔回弹落定，同步擦亮当前横格台词的黄油色高亮带，极具出版级仪式感与柔和叙事气质。",
      "params": "ribbon clip-path inset(0 0 100%→0% 0) 0.7s cubic-bezier(.22,1,.36,1) · 高亮条 scaleX 0→1 延后 0.35s",
      "use": "提词器开场与章节切换、情侣倒数日年度纪念章、屏幕控制阅读专注页",
      "html": "<div class=\"mo-ribbon-reveal\"><div class=\"mo-ribbon-reveal-lines\"><span>Welcome back,</span><mark>Keep your eyes</mark><span>and speak calm.</span></div><i class=\"mo-ribbon-reveal-tape\"></i></div>",
      "css": ".mo-ribbon-reveal{position:relative;width:220px;height:122px;background:repeating-linear-gradient(180deg,transparent 0 19px,#E2DDD2 20px),#F6F2E8;border:1px solid #DDD6C8;border-left:8px solid #181818;border-radius:12px;overflow:hidden;display:flex;align-items:center;padding:0 18px;box-sizing:border-box}.mo-ribbon-reveal-lines{display:flex;flex-direction:column;gap:8px;font:600 13px/1.2 Georgia,serif;color:#181818;z-index:1}.mo-ribbon-reveal-lines span{opacity:.55}.mo-ribbon-reveal-lines mark{position:relative;background:transparent;color:#181818;padding:2px 6px;margin-left:-6px;overflow:hidden;width:fit-content}.mo-ribbon-reveal-lines mark::before{content:'';position:absolute;inset:0;background:#FFF1A8;z-index:-1;transform-origin:left center;animation:mo-ribbon-reveal-mark 2.8s cubic-bezier(.22,1,.36,1) infinite}.mo-ribbon-reveal-tape{position:absolute;top:0;right:20px;width:16px;height:86px;background:linear-gradient(90deg,#B01E21,#D93336 55%,#A31B1E);clip-path:polygon(0 0,100% 0,100% 100%,50% 84%,0 100%);transform-origin:top center;box-shadow:2px 4px 10px rgba(24,24,24,.18);animation:mo-ribbon-reveal-drop 2.8s cubic-bezier(.22,1,.36,1) infinite}@keyframes mo-ribbon-reveal-drop{0%{transform:translateY(-92px)}28%,82%{transform:translateY(0)}100%{transform:translateY(-92px)}}@keyframes mo-ribbon-reveal-mark{0%,22%{transform:scaleX(0)}52%,82%{transform:scaleX(1)}100%{transform:scaleX(0)}}",
      "gsap": "// renderAt(t) 确定性写法：\nconst drop = Math.min(1, Math.max(0, t / 0.72));\nconst easeOut = 1 - Math.pow(1 - drop, 3);\ntape.style.transform = `translateY(${(-92 * (1 - easeOut)).toFixed(2)}px)`;\nconst mk = Math.min(1, Math.max(0, (t - 0.45) / 0.5));\nmarkBg.style.transform = `scaleX(${(1 - Math.pow(1 - mk, 3)).toFixed(3)})`;"
    },
    {
      "id": "mo-magnetic-snap",
      "name": "磁吸靶心吸附",
      "category": "交互",
      "date": "2027-01-02",
      "batch": 25,
      "summary": "借鉴 Motion.dev 弹簧磁吸微交互：指针光标在接近节点时产生轻微弹性牵引并精准吸附到靶心，同时触发外环高亮涟漪锁定，动作干脆有手感。",
      "params": "弹性曲线 cubic-bezier(.22,1.32,.36,1) · 吸附位移 translate(38px, 16px) · 脉冲环 scale 1→1.45 · 周期 2.4s",
      "use": "点击器多点位路径演示、按钮焦点牵引、水印相机靶心对焦提示",
      "html": "<div class=\"mo-magnetic-snap\"><div class=\"mo-magnetic-snap-node\">01<span class=\"mo-magnetic-snap-ring\"></span></div><svg class=\"mo-magnetic-snap-cursor\" viewBox=\"0 0 24 24\" width=\"26\" height=\"26\"><path d=\"M4 3l15 9-7 1.8L8.5 21z\" fill=\"#1E1E1E\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg></div>",
      "css": ".mo-magnetic-snap{position:relative;width:220px;height:122px;background:#F7F7F5;background-image:radial-gradient(rgba(30,30,30,.12) 1.2px,transparent 1.2px);background-size:16px 16px;border:1px solid #E5E5E0;border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-magnetic-snap-node{position:relative;width:44px;height:44px;border-radius:50%;background:#9747FF;color:#fff;font:800 14px/44px 'Inter',sans-serif;text-align:center;box-shadow:0 8px 16px rgba(151,71,255,.3);animation:mo-magnetic-snap-btn 2.4s cubic-bezier(.22,1.32,.36,1) infinite}.mo-magnetic-snap-ring{position:absolute;inset:-4px;border-radius:50%;border:2px solid #9747FF;opacity:0;animation:mo-magnetic-snap-pulse 2.4s ease-out infinite}.mo-magnetic-snap-cursor{position:absolute;left:50%;top:50%;transform:translate(-52px,26px);animation:mo-magnetic-snap-cur 2.4s cubic-bezier(.22,1.32,.36,1) infinite}@keyframes mo-magnetic-snap-cur{0%,15%{transform:translate(-52px,26px)}42%,68%{transform:translate(2px,4px)}85%,100%{transform:translate(-52px,26px)}}@keyframes mo-magnetic-snap-btn{0%,28%{transform:translate(0,0) scale(1)}42%,62%{transform:translate(4px,-2px) scale(.94)}68%,100%{transform:translate(0,0) scale(1)}}@keyframes mo-magnetic-snap-pulse{0%,40%{opacity:0;transform:scale(.95)}50%{opacity:.75;transform:scale(1.1)}78%,100%{opacity:0;transform:scale(1.65)}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.4s）\nconst p = (t % 2.4) / 2.4;\nconst easeBack = x => 1 + 2.1 * Math.pow(x - 1, 3) + 1.1 * Math.pow(x - 1, 2);\nconst k = p < 0.42 ? Math.max(0, easeBack(Math.min(1, (p - 0.15) / 0.27))) : (p > 0.68 ? 1 - Math.min(1, (p - 0.68) / 0.18) : 1);\ncursor.style.transform = `translate(${(-52 + 54 * k).toFixed(1)}px, ${(26 - 22 * k).toFixed(1)}px)`;\nnode.style.transform = `translate(${(4 * k).toFixed(1)}px, ${(-2 * k).toFixed(1)}px) scale(${(1 - 0.06 * k).toFixed(3)})`;"
    },
    {
      "id": "mo-liquid-displace",
      "name": "水波折射抖动",
      "category": "氛围",
      "date": "2027-01-02",
      "batch": 25,
      "summary": "借鉴 Codrops SVG feTurbulence + feDisplacementMap 流体折射技巧：给声波圆环或透明玻璃层施加柔和正弦波纹畸变，无需 WebGL 即可做出真实水光与声波穿透感。",
      "params": "feTurbulence baseFrequency=0.02–0.035 · feDisplacementMap scale=6–10 · 呼吸缩放 0.96→1.06 · 周期 3.6s",
      "use": "扬声器清洁声波水纹折射、屏幕控制玻璃呼吸光环、情侣倒数日水面倒影氛围",
      "html": "<div class=\"mo-liquid-displace\"><svg class=\"mo-liquid-displace-defs\" width=\"0\" height=\"0\"><defs><filter id=\"mo-liquid-displace-f\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.028 0.04\" numOctaves=\"2\" seed=\"3\" result=\"noise\"><animate attributeName=\"baseFrequency\" dur=\"3.6s\" values=\"0.022 0.034;0.036 0.052;0.022 0.034\" repeatCount=\"indefinite\"/></feTurbulence><feDisplacementMap in=\"SourceGraphic\" in2=\"noise\" scale=\"7\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter></defs></svg><div class=\"mo-liquid-displace-ring\"></div><span class=\"mo-liquid-displace-txt\">165 Hz</span></div>",
      "css": ".mo-liquid-displace{position:relative;width:220px;height:122px;background:linear-gradient(180deg,#EEF6FA,#DCEEF7);border:1px solid #CBE4F1;border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-liquid-displace-defs{position:absolute;pointer-events:none}.mo-liquid-displace-ring{width:78px;height:78px;border-radius:50%;border:10px solid transparent;background:linear-gradient(135deg,#2DD4BF,#0EA5E9) border-box;-webkit-mask:linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;filter:url(#mo-liquid-displace-f);animation:mo-liquid-displace-wave 3.6s ease-in-out infinite}.mo-liquid-displace-txt{position:absolute;font:800 12px/1 'JetBrains Mono',monospace;color:#1E293B;letter-spacing:.08em}@keyframes mo-liquid-displace-wave{0%,100%{transform:scale(.95)}50%{transform:scale(1.08)}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，避免依赖 SMIL 实时钟）\nconst w = 0.5 - 0.5 * Math.cos(t * Math.PI * 2 / 3.6);\nturbulence.setAttribute('baseFrequency', `${(0.022 + 0.014 * w).toFixed(4)} ${(0.034 + 0.018 * w).toFixed(4)}`);\nring.style.transform = `scale(${(0.95 + 0.13 * w).toFixed(4)})`;"
    },
    {
      "id": "mo-conic-sweep",
      "name": "锥形渐变光环扫边",
      "category": "强调",
      "date": "2027-01-02",
      "batch": 26,
      "summary": "借鉴 Codrops 2026 CSS @property + conic-gradient 技巧：注册可插值角度变量 --mo-conic-sweep-ang，让亮彩渐层描边绕圆环/圆角卡片平滑高速旋转，零 WebGL 即可做出高质感进度环与焦点流光框。",
      "params": "@property <angle> 0deg→360deg · 周期 2.4s linear（或 renderAt 直接写角度）· 渐变绕环扫掠",
      "use": "Streaks 风专注习惯进度环、CTA 按钮描边扫光、点击器节拍环、扬声器声波环",
      "html": "<div class=\"mo-conic-sweep\"><div class=\"mo-conic-sweep-ring\"><div class=\"mo-conic-sweep-inner\">DAY 14</div></div></div>",
      "css": "@property --mo-conic-sweep-ang{syntax:'<angle>';initial-value:0deg;inherits:false}.mo-conic-sweep{width:220px;height:122px;background:#F5F7FA;border:1px solid #E5E7EB;border-radius:12px;display:flex;align-items:center;justify-content:center}.mo-conic-sweep-ring{width:88px;height:88px;border-radius:22px;padding:4px;background:conic-gradient(from var(--mo-conic-sweep-ang),#FF5E3A 0deg,#F59E0B 90deg,#16A34A 180deg,#2563EB 270deg,#FF5E3A 360deg);display:flex;align-items:center;justify-content:center;animation:mo-conic-sweep-rot 2.4s linear infinite;box-shadow:0 10px 22px rgba(37,99,235,.14)}.mo-conic-sweep-inner{width:100%;height:100%;border-radius:18px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;font:800 13px/1 'Inter',sans-serif;color:#18181B;letter-spacing:.04em}@keyframes mo-conic-sweep-rot{to{--mo-conic-sweep-ang:360deg}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.4s，兼容无 @property 插值环境）\nconst deg = ((t % 2.4) / 2.4) * 360;\nringEl.style.background = `conic-gradient(from ${deg.toFixed(1)}deg, #FF5E3A 0deg, #F59E0B 90deg, #16A34A 180deg, #2563EB 270deg, #FF5E3A 360deg)`;"
    },
    {
      "id": "mo-stop2go-hand",
      "name": "Stop2go 机械停顿秒针",
      "category": "数据",
      "date": "2027-01-02",
      "batch": 26,
      "summary": "复刻瑞士联邦铁路（SBB）车站钟经典 Stop2go 运动规律：红圆盘指针在前 78% 周期内匀速扫满一圈，到 12 点位干脆停顿蓄力并触发微弹性过冲回正，极具精密秩序感与记忆点。",
      "params": "扫动 0–78%（0deg→360deg）· 停顿 78–100%（12 点位 360deg 蓄力脉冲）· 演示周期 2.6s",
      "use": "点击器精准节拍表盘、专注计时器、提词器节奏引导、打卡完成瞬间",
      "html": "<div class=\"mo-stop2go-hand\"><div class=\"mo-stop2go-hand-dial\"><span class=\"mo-stop2go-hand-t mo-stop2go-hand-t12\"></span><span class=\"mo-stop2go-hand-t mo-stop2go-hand-t3\"></span><span class=\"mo-stop2go-hand-t mo-stop2go-hand-t6\"></span><span class=\"mo-stop2go-hand-t mo-stop2go-hand-t9\"></span><div class=\"mo-stop2go-hand-needle\"></div><div class=\"mo-stop2go-hand-dot\"></div></div></div>",
      "css": ".mo-stop2go-hand{width:220px;height:122px;background:#EAECEF;border:1px solid #D5D9DF;border-radius:12px;display:flex;align-items:center;justify-content:center}.mo-stop2go-hand-dial{position:relative;width:88px;height:88px;border-radius:50%;background:#FAFAFA;border:2px solid #D5D9DF;box-shadow:0 8px 18px rgba(20,20,20,.12)}.mo-stop2go-hand-t{position:absolute;background:#141414}.mo-stop2go-hand-t12{width:3px;height:10px;left:50%;top:5px;transform:translateX(-50%)}.mo-stop2go-hand-t6{width:3px;height:10px;left:50%;bottom:5px;transform:translateX(-50%)}.mo-stop2go-hand-t3{width:10px;height:3px;right:5px;top:50%;transform:translateY(-50%)}.mo-stop2go-hand-t9{width:10px;height:3px;left:5px;top:50%;transform:translateY(-50%)}.mo-stop2go-hand-needle{position:absolute;left:50%;bottom:50%;width:2.5px;height:30px;margin-left:-1.25px;background:#E30613;transform-origin:50% 100%;animation:mo-stop2go-hand-spin 2.6s linear infinite}.mo-stop2go-hand-needle::before{content:'';position:absolute;top:-5px;left:-4.25px;width:11px;height:11px;border-radius:50%;background:#E30613}.mo-stop2go-hand-dot{position:absolute;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:#E30613;transform:translate(-50%,-50%)}@keyframes mo-stop2go-hand-spin{0%{transform:rotate(0deg)}78%{transform:rotate(360deg)}86%{transform:rotate(363deg)}92%,100%{transform:rotate(360deg)}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.6s：0–78% 匀速扫圆，78–100% 停顿蓄力）\nconst p = (t % 2.6) / 2.6;\nlet deg = 0;\nif (p <= 0.78) deg = (p / 0.78) * 360;\nelse if (p <= 0.86) deg = 360 + 3 * Math.sin(((p - 0.78) / 0.08) * Math.PI);\nelse deg = 360;\nneedleEl.style.transform = `rotate(${deg.toFixed(1)}deg)`;"
    },
    {
      "id": "mo-var-stretch",
      "name": "可变字宽弹性拉伸",
      "category": "强调",
      "date": "2027-01-02",
      "batch": 27,
      "summary": "借鉴 2026–2027 可变字体（Variable Font）动态排版潮流：在静止居中位置让字体沿横向宽度与字距同步做弹性呼吸拉伸（同时兼容 font-variation-settings 与 scaleX 双轨降级），在任意系统字体下都能呈现鲜明的张力律动。",
      "params": "font-variation-settings 'wdth' 82→138 · 兼容 scaleX 0.86→1.18 + letter-spacing -0.04em→0.12em · 周期 2.6s cubic-bezier(.22,1,.36,1)",
      "use": "点击器 TAP. REPEAT. 主标强入场、提词器口播关键词强调、高燃排版 Hook 帧",
      "html": "<div class=\"mo-var-stretch\"><span class=\"mo-var-stretch-eyebrow\">VARIABLE KINETIC</span><div class=\"mo-var-stretch-word\">FOCUS</div></div>",
      "css": ".mo-var-stretch{width:220px;height:122px;background:#F7F5EE;border:1px solid #E5DFCE;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden}.mo-var-stretch-eyebrow{font:700 9px/1 'JetBrains Mono',monospace;letter-spacing:.2em;color:#FF6B4A}.mo-var-stretch-word{font:900 34px/1 'Inter','Segoe UI',sans-serif;color:#1E242B;font-variation-settings:'wdth' 100,'wght' 800;display:inline-block;transform-origin:center center;animation:mo-var-stretch-anim 2.6s cubic-bezier(.22,1,.36,1) infinite}@keyframes mo-var-stretch-anim{0%,100%{transform:scaleX(.86) scaleY(1.06);letter-spacing:-.04em;font-variation-settings:'wdth' 82,'wght' 700}45%,58%{transform:scaleX(1.22) scaleY(.95);letter-spacing:.12em;font-variation-settings:'wdth' 138,'wght' 900}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.6s，兼容无可变字体环境）\nconst p = (t % 2.6) / 2.6;\nconst k = Math.sin(p * Math.PI);\nconst e = Math.pow(k, 1.35);\nconst sx = 0.86 + 0.36 * e;\nconst sy = 1.06 - 0.11 * e;\nconst ls = (-0.04 + 0.16 * e).toFixed(3);\nwordEl.style.transform = `scaleX(${sx.toFixed(3)}) scaleY(${sy.toFixed(3)})`;\nwordEl.style.letterSpacing = `${ls}em`;\nwordEl.style.fontVariationSettings = `'wdth' ${(82 + 56 * e).toFixed(0)}, 'wght' ${(700 + 200 * e).toFixed(0)}`;"
    },
    {
      "id": "mo-iris-reveal",
      "name": "圆形虹膜遮罩揭示",
      "category": "转场",
      "date": "2027-01-02",
      "batch": 27,
      "summary": "借鉴现代 View Transitions API 与 CSS clip-path: circle() 几何擦除转场：从画面正中点或按钮坐标以清晰锐利的圆形光圈向外丝滑炸开揭示新场景，收放干脆利落且零额外遮罩 DOM。",
      "params": "clip-path: circle(14%→130% at 50% 50%) · 周期 2.8s cubic-bezier(.77,0,.175,1) · 可绑定点击坐标 (cx, cy)",
      "use": "水印相机快门光圈切镜、屏幕控制日出光晕展开、扬声器声波中心揭示成片",
      "html": "<div class=\"mo-iris-reveal\"><div class=\"mo-iris-reveal-base\">TAP</div><div class=\"mo-iris-reveal-top\">CLEAR</div></div>",
      "css": ".mo-iris-reveal{position:relative;width:220px;height:122px;border-radius:12px;overflow:hidden;border:1px solid #D5E0EC;font:900 26px/1 'Inter','Segoe UI',sans-serif;letter-spacing:.08em}.mo-iris-reveal-base{position:absolute;inset:0;background:#1A73E8;color:#FFFFFF;display:flex;align-items:center;justify-content:center}.mo-iris-reveal-top{position:absolute;inset:0;background:linear-gradient(135deg,#F6DF4C,#FF6B4A);color:#1E242B;display:flex;align-items:center;justify-content:center;clip-path:circle(0% at 50% 50%);animation:mo-iris-reveal-open 2.8s cubic-bezier(.77,0,.175,1) infinite}@keyframes mo-iris-reveal-open{0%,12%{clip-path:circle(0% at 50% 50%)}45%,72%{clip-path:circle(85% at 50% 50%)}92%,100%{clip-path:circle(0% at 50% 50%)}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.8s，可动态替换 50% 50% 为点击点坐标）\nconst p = (t % 2.8) / 2.8;\nconst easeIO = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;\nlet r = 0;\nif (p >= 0.12 && p <= 0.45) r = 85 * easeIO((p - 0.12) / 0.33);\nelse if (p > 0.45 && p <= 0.72) r = 85;\nelse if (p > 0.72 && p <= 0.92) r = 85 * (1 - easeIO((p - 0.72) / 0.20));\ntopLayer.style.clipPath = `circle(${r.toFixed(2)}% at 50% 50%)`;"
    },
    {
      "id": "mo-slat-blinds",
      "name": "百叶遮罩错峰揭示",
      "category": "转场",
      "date": "2027-01-03",
      "batch": 28,
      "summary": "借鉴 Codrops 滚动驱动 SVG/CSS 百叶遮罩技巧：将画面切分为 6 道平行窄条，配合微重叠（scaleX 1.03）消除亚像素裂缝，按交错延迟展开揭示底层新色块或主标题，极富编辑出版节奏感。",
      "params": "6 条竖向百叶 · scaleX(0→1.03) 错峰延迟 0.07s · 周期 2.8s cubic-bezier(.77,0,.175,1)",
      "use": "点击器格纸切屏、丹麦彩格卡片切换、提词器多张幻灯稿转场、Before/After 揭示",
      "html": "<div class=\"mo-slat-blinds\"><div class=\"mo-slat-blinds-under\">READY</div><div class=\"mo-slat-blinds-slats\"><span class=\"mo-slat-blinds-s mo-slat-blinds-s1\"></span><span class=\"mo-slat-blinds-s mo-slat-blinds-s2\"></span><span class=\"mo-slat-blinds-s mo-slat-blinds-s3\"></span><span class=\"mo-slat-blinds-s mo-slat-blinds-s4\"></span><span class=\"mo-slat-blinds-s mo-slat-blinds-s5\"></span><span class=\"mo-slat-blinds-s mo-slat-blinds-s6\"></span></div></div>",
      "css": ".mo-slat-blinds{position:relative;width:220px;height:122px;border-radius:12px;overflow:hidden;border:1px solid #D8DCE2;background:#F7F6F2;font:900 26px/1 'Inter','Segoe UI',sans-serif;letter-spacing:.1em}.mo-slat-blinds-under{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#1C1F24}.mo-slat-blinds-slats{position:absolute;inset:0;display:grid;grid-template-columns:repeat(6,1fr)}.mo-slat-blinds-s{background:#D92B2B;transform-origin:left center;animation:mo-slat-blinds-wipe 2.8s cubic-bezier(.77,0,.175,1) infinite}.mo-slat-blinds-s2{animation-delay:.07s;background:#E03A3A}.mo-slat-blinds-s3{animation-delay:.14s;background:#D92B2B}.mo-slat-blinds-s4{animation-delay:.21s;background:#C82323}.mo-slat-blinds-s5{animation-delay:.28s;background:#D92B2B}.mo-slat-blinds-s6{animation-delay:.35s;background:#B91E1E}@keyframes mo-slat-blinds-wipe{0%,12%{transform:scaleX(1.03)}48%,70%{transform:scaleX(0)}92%,100%{transform:scaleX(1.03)}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.8s；slats 为 6 个百叶元素数组）\nconst p = (t % 2.8) / 2.8;\nconst easeIO = x => x < 0.5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3)/2;\nslats.forEach((el, i) => {\n  const d = i * 0.025;\n  let sx = 1.03;\n  if (p >= 0.12 + d && p <= 0.48 + d) sx = 1.03 * (1 - easeIO((p - 0.12 - d) / 0.36));\n  else if (p > 0.48 + d && p <= 0.70 + d) sx = 0;\n  else if (p > 0.70 + d && p <= 0.92 + d) sx = 1.03 * easeIO(Math.min(1, (p - 0.70 - d) / 0.22));\n  el.style.transform = `scaleX(${sx.toFixed(3)})`;\n});"
    },
    {
      "id": "mo-wave-array",
      "name": "多轨声波线阵共振",
      "category": "数据",
      "date": "2027-01-03",
      "batch": 28,
      "summary": "用 5 条相位错开的精密 SVG 正弦曲线呈现优雅的声学共振波场，无需 Canvas 也能在 Playwright 逐帧截屏下保持超锐矢量线条与丝滑确定性起伏，自带精致水珠微浮。",
      "params": "5 条矢量正弦路径 · 相位差 0.55 rad · 振幅 8–22px · 周期 2.4s 确定性公式",
      "use": "扬声器声波排水频谱可视化、提词器声控音量反馈、屏幕控制白噪音氛围",
      "html": "<div class=\"mo-wave-array\"><svg class=\"mo-wave-array-svg\" viewBox=\"0 0 220 122\" fill=\"none\"><path class=\"mo-wave-array-p mo-wave-array-p1\" d=\"M0,61 Q55,31 110,61 T220,61\" stroke=\"#037CC2\" stroke-width=\"1.4\"/><path class=\"mo-wave-array-p mo-wave-array-p2\" d=\"M0,61 Q55,39 110,61 T220,61\" stroke=\"#2D9CE0\" stroke-width=\"1.4\"/><path class=\"mo-wave-array-p mo-wave-array-p3\" d=\"M0,61 Q55,47 110,61 T220,61\" stroke=\"#58C7FF\" stroke-width=\"1.6\"/><path class=\"mo-wave-array-p mo-wave-array-p4\" d=\"M0,61 Q55,75 110,61 T220,61\" stroke=\"#2D9CE0\" stroke-width=\"1.2\" opacity=\".7\"/><path class=\"mo-wave-array-p mo-wave-array-p5\" d=\"M0,61 Q55,88 110,61 T220,61\" stroke=\"#037CC2\" stroke-width=\"1.2\" opacity=\".55\"/></svg><span class=\"mo-wave-array-hz\">165 Hz</span></div>",
      "css": ".mo-wave-array{position:relative;width:220px;height:122px;border-radius:12px;overflow:hidden;background:radial-gradient(60% 70% at 50% 50%,rgba(3,124,194,.35),transparent 72%),#0B121D;border:1px solid rgba(88,199,255,.22);display:flex;align-items:center;justify-content:center}.mo-wave-array-svg{position:absolute;inset:0;width:100%;height:100%}.mo-wave-array-p{transform-origin:50% 50%;animation:mo-wave-array-osc 2.4s ease-in-out infinite}.mo-wave-array-p2{animation-delay:-.35s}.mo-wave-array-p3{animation-delay:-.7s}.mo-wave-array-p4{animation-delay:-1.05s}.mo-wave-array-p5{animation-delay:-1.4s}.mo-wave-array-hz{position:relative;padding:4px 10px;border-radius:999px;background:rgba(11,18,29,.78);border:1px solid rgba(88,199,255,.45);color:#EEF4F9;font:700 11px/1 'JetBrains Mono',monospace;letter-spacing:.08em}@keyframes mo-wave-array-osc{0%,100%{transform:scaleY(.45) translateY(-2px)}50%{transform:scaleY(1.35) translateY(2px)}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.4s，实时重算 5 条精密正弦路径）\nconst W = 220, H = 122, mid = H / 2;\npaths.forEach((p, idx) => {\n  const phase = t * Math.PI * 2 / 2.4 + idx * 0.55;\n  const amp = 10 + idx * 3.5;\n  let d = '';\n  for (let x = 0; x <= W; x += 5) {\n    const env = Math.sin((x / W) * Math.PI);\n    const y = mid + Math.sin(x * 0.045 + phase) * amp * env;\n    d += (x === 0 ? 'M' : 'L') + x + ',' + y.toFixed(1);\n  }\n  p.setAttribute('d', d);\n});"
    },
    {
      "id": "mo-confetti-burst",
      "name": "彩纸粒子轻爆庆祝",
      "category": "反馈",
      "date": "2027-01-03",
      "batch": 29,
      "summary": "借鉴专注工具 Llama Life 的低压力正向反馈：任务完成瞬间从卡片右上角轻量炸开 8 枚固定轨道的几何彩纸，带柔和重力下落与微旋转，全部由确定性数学公式驱动，零随机闪烁。",
      "params": "8 枚几何彩纸（方/圆/菱）· 固定方向角扩散 · 抛物线重力落回 · 周期 2.6s 确定性公式",
      "use": "屏幕控制专注倒计时完成、情侣倒数日里程碑解锁、点击器任务循环完成轻反馈",
      "html": "<div class=\"mo-confetti-burst\"><div class=\"mo-confetti-burst-card\">Done ✓</div><span class=\"mo-confetti-burst-p mo-confetti-burst-p1\"></span><span class=\"mo-confetti-burst-p mo-confetti-burst-p2\"></span><span class=\"mo-confetti-burst-p mo-confetti-burst-p3\"></span><span class=\"mo-confetti-burst-p mo-confetti-burst-p4\"></span><span class=\"mo-confetti-burst-p mo-confetti-burst-p5\"></span><span class=\"mo-confetti-burst-p mo-confetti-burst-p6\"></span><span class=\"mo-confetti-burst-p mo-confetti-burst-p7\"></span><span class=\"mo-confetti-burst-p mo-confetti-burst-p8\"></span></div>",
      "css": ".mo-confetti-burst{position:relative;width:220px;height:122px;border-radius:12px;background:#FFF9EC;border:1px solid #F0E4CC;display:flex;align-items:center;justify-content:center;overflow:hidden}.mo-confetti-burst-card{position:relative;z-index:2;padding:10px 20px;border-radius:999px;background:#45C49E;color:#fff;font:800 14px/1 'Inter','Segoe UI',sans-serif;box-shadow:0 8px 18px rgba(69,196,158,.28);animation:mo-confetti-burst-pop 2.6s cubic-bezier(.22,1,.36,1) infinite}.mo-confetti-burst-p{position:absolute;left:50%;top:50%;width:9px;height:5px;border-radius:2px;opacity:0;animation:mo-confetti-burst-fly 2.6s cubic-bezier(.16,1,.3,1) infinite}.mo-confetti-burst-p1{background:#FFD166;--dx:-68px;--dy:-38px;--rot:160deg}.mo-confetti-burst-p2{background:#FF7B6B;--dx:-44px;--dy:-48px;--rot:-140deg;width:7px;height:7px;border-radius:50%}.mo-confetti-burst-p3{background:#8C7BFF;--dx:46px;--dy:-44px;--rot:190deg}.mo-confetti-burst-p4{background:#45C49E;--dx:72px;--dy:-30px;--rot:-120deg;width:8px;height:8px}.mo-confetti-burst-p5{background:#FF7B6B;--dx:-64px;--dy:28px;--rot:110deg}.mo-confetti-burst-p6{background:#FFD166;--dx:62px;--dy:32px;--rot:-165deg;width:7px;height:7px;border-radius:50%}.mo-confetti-burst-p7{background:#8C7BFF;--dx:-16px;--dy:-52px;--rot:210deg}.mo-confetti-burst-p8{background:#45C49E;--dx:20px;--dy:-48px;--rot:-195deg}@keyframes mo-confetti-burst-pop{0%,10%{transform:scale(.92)}20%{transform:scale(1.08)}32%,100%{transform:scale(1)}}@keyframes mo-confetti-burst-fly{0%,12%{opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(0deg)}24%{opacity:1}78%{opacity:1;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy) + 18px)) scale(1) rotate(var(--rot))}100%{opacity:0;transform:translate(calc(-50% + var(--dx)*1.08),calc(-50% + var(--dy) + 34px)) scale(.8) rotate(var(--rot))}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，周期 2.6s；零随机、逐帧可复现）\nconst SEEDS = [[-68,-38,160],[-44,-48,-140],[46,-44,190],[72,-30,-120],[-64,28,110],[62,32,-165],[-16,-52,210],[20,-48,-195]];\nconst p = (t % 2.6) / 2.6;\nparticles.forEach((el, i) => {\n  const [dx, dy, rot] = SEEDS[i];\n  const u = Math.max(0, Math.min(1, (p - 0.12) / 0.78));\n  const ease = 1 - Math.pow(1 - u, 3);\n  const x = dx * ease;\n  const y = dy * ease + 34 * u * u;\n  const op = p < 0.12 ? 0 : (u < 0.2 ? u / 0.2 : Math.max(0, 1 - (u - 0.65) / 0.35));\n  el.style.opacity = op.toFixed(2);\n  el.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) rotate(${(rot * u).toFixed(1)}deg)`;\n});"
    },
    {
      "id": "mo-typewriter-scroll",
      "name": "打字机居中逐行聚焦",
      "category": "排版",
      "date": "2027-01-03",
      "batch": 29,
      "summary": "借鉴原生写作应用 Ulysses 的 Typewriter Mode：口播文稿垂直平缓上推，始终把当前朗读句锁在画面正中的浅冰蓝聚焦带内，上下邻句自动退灰失焦，兼顾专业感与低眼压阅读。",
      "params": "步进位移 34px/行 · 聚焦带 #E8EFF7 + 3px 左蓝标 · 周期 3.6s 平滑定格缓动",
      "use": "提词器逐句朗读滚动、专注清单步骤推进、教学文案步骤高亮",
      "html": "<div class=\"mo-typewriter-scroll\"><div class=\"mo-typewriter-scroll-band\"></div><div class=\"mo-typewriter-scroll-list\"><div class=\"mo-typewriter-scroll-line mo-typewriter-scroll-l1\">Take a slow breath.</div><div class=\"mo-typewriter-scroll-line mo-typewriter-scroll-l2\">Speak calmly now.</div><div class=\"mo-typewriter-scroll-line mo-typewriter-scroll-l3\">Keep your rhythm.</div></div></div>",
      "css": ".mo-typewriter-scroll{position:relative;width:220px;height:122px;border-radius:12px;background:#F7F9FC;border:1px solid #D8E2EE;overflow:hidden;display:flex;align-items:center;justify-content:center;font:600 13px/34px 'Inter','Segoe UI',sans-serif}.mo-typewriter-scroll-band{position:absolute;left:14px;right:14px;top:50%;height:34px;transform:translateY(-50%);background:#E8EFF7;border-left:3px solid #2B83E2;border-radius:8px;z-index:1}.mo-typewriter-scroll-list{position:relative;z-index:2;width:100%;padding:0 24px;text-align:left;animation:mo-typewriter-scroll-move 3.6s cubic-bezier(.22,1,.36,1) infinite}.mo-typewriter-scroll-line{height:34px;color:#8A99AB;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mo-typewriter-scroll-l1{animation:mo-typewriter-scroll-c1 3.6s steps(1) infinite}.mo-typewriter-scroll-l2{animation:mo-typewriter-scroll-c2 3.6s steps(1) infinite}.mo-typewriter-scroll-l3{animation:mo-typewriter-scroll-c3 3.6s steps(1) infinite}@keyframes mo-typewriter-scroll-move{0%,28%{transform:translateY(34px)}34%,62%{transform:translateY(0)}68%,96%{transform:translateY(-34px)}100%{transform:translateY(34px)}}@keyframes mo-typewriter-scroll-c1{0%,32%{color:#1C2530;font-weight:700}33%,100%{color:#8A99AB;font-weight:500}}@keyframes mo-typewriter-scroll-c2{0%,32%{color:#8A99AB;font-weight:500}33%,66%{color:#1C2530;font-weight:700}67%,100%{color:#8A99AB;font-weight:500}}@keyframes mo-typewriter-scroll-c3{0%,66%{color:#8A99AB;font-weight:500}67%,99%{color:#1C2530;font-weight:700}100%{color:#8A99AB;font-weight:500}}",
      "gsap": "// 确定性 renderAt(t)（t 为秒，3 行循环周期 3.6s，当前行自动锁中）\nconst p = (t % 3.6) / 3.6;\nconst step = p < 0.33 ? 0 : (p < 0.67 ? 1 : 2);\nconst local = (p * 3) % 1;\nconst ease = local > 0.85 ? 1 - Math.pow(1 - (local - 0.85) / 0.15, 3) : 0;\nconst next = (step + 1) % 3;\nconst y = (1 - step) * 34 + ((1 - next) * 34 - (1 - step) * 34) * ease;\nlistEl.style.transform = `translateY(${y.toFixed(1)}px)`;\nlines.forEach((el, i) => {\n  const on = i === step;\n  el.style.color = on ? '#1C2530' : '#8A99AB';\n  el.style.fontWeight = on ? '700' : '500';\n});"
    }
    
    ];

  /* ------------------------------------------------------------------
   * 运镜 / 光影 / 节奏术语
   * ------------------------------------------------------------------ */
  const terms = [
    { id: "cam-push-in", name: "推镜（缓推）", en: "Push In / Dolly In", category: "运镜", date: TODAY_SEED, summary: "画面整体缓慢放大靠近主体，制造聚焦与重要感。", prompt: "slow push-in towards the phone, camera gently dollies forward", params: "scale 1.00→1.12，3–5s，sine.inOut；快推可 0.4s 1→1.35", use: "Hero 镜头、强调卖点" },
    { id: "cam-pull-out", name: "拉镜（揭示全貌）", en: "Pull Out / Reveal", category: "运镜", date: TODAY_SEED, summary: "从局部特写拉远露出完整画面，先给细节再给全貌。", prompt: "camera pulls back from a close-up detail to reveal the full device", params: "scale 2.2→1，1.2s，power3.inOut", use: "局部→全机、Bento 全景" },
    { id: "cam-snap-zoom", name: "急推（甩焦放大）", en: "Snap Zoom / Crash Zoom", category: "运镜", date: TODAY_SEED, summary: "0.2–0.3s 内快速放大到关键处，配合 whoosh 音效，有冲击力。", prompt: "fast crash zoom into the highlighted button with motion blur", params: "scale 1→1.8，0.25s，expo.out，加 2–3 帧运动模糊", use: "Hook、痛点、关键按钮" },
    { id: "cam-whip-pan", name: "甩镜转场", en: "Whip Pan", category: "运镜", date: TODAY_SEED, summary: "画面快速横向甩出并带方向模糊，下一场景从另一侧甩入。", prompt: "whip pan transition with horizontal motion blur", params: "translateX 0→-120%，0.3s，expo.in + blur 0→20px；入场反向", use: "场景快切、高能节奏" },
    { id: "cam-parallax", name: "视差分层", en: "Parallax Layers", category: "运镜", date: TODAY_SEED, summary: "前中后景以不同速度移动（前快后慢），平面素材也有景深。", prompt: "multi-layer parallax, foreground cards move faster than background", params: "背景 0.3×、手机 0.6×、前景卡 1.0× 位移", use: "悬浮卡片、Mesh 渐变、玻璃组件" },
    { id: "cam-orbit", name: "环绕运镜", en: "Orbit", category: "运镜", date: TODAY_SEED, summary: "镜头绕产品做小角度环绕，展示立体感（保持屏幕可读，≤15°）。", prompt: "subtle orbit around the phone, 15 degrees, keeping the screen readable", params: "rotateY -15°→15°，4s，sine.inOut", use: "产品展示、3D 黏土" },
    { id: "cam-rack-focus", name: "移焦", en: "Rack Focus", category: "运镜", date: TODAY_SEED, summary: "焦点从前景转到后景（前景变模糊、后景变清晰），引导视线转移。", prompt: "rack focus from foreground text to the phone screen", params: "前景 blur 0→10px，后景 10→0px，0.6s 交叉", use: "文字→产品、层级切换" },
    { id: "cam-match-cut", name: "匹配剪辑", en: "Match Cut", category: "运镜", date: TODAY_SEED, summary: "前后两镜通过相同形状/位置/动作衔接（圆形按钮→圆形表盘）。", prompt: "match cut: the round button morphs into the round progress ring", params: "形状对齐中心点，0.2s 交叉或 morph", use: "转场、卖点衔接" },
    { id: "cam-slow-drift", name: "缓慢漂移", en: "Slow Drift", category: "运镜", date: TODAY_SEED, summary: "整个画面以极慢速度平移或旋转，营造呼吸感，适合舒缓风格。", prompt: "very slow cinematic drift, calm and airy", params: "translate 0→20px / rotate 0→1°，全段线性", use: "治愈、杂志风、睡眠" },
    { id: "cam-static-lock", name: "锁定机位", en: "Locked-off Shot", category: "运镜", date: TODAY_SEED, summary: "画面完全不动，只有元素在动，适合理性/教程/终端风。", prompt: "locked-off static frame, only UI elements animate", params: "无整体位移", use: "瑞士风、终端风、步骤说明" },
    { id: "lt-rim", name: "轮廓光", en: "Rim Light", category: "光影", date: TODAY_SEED, summary: "主体边缘一道细亮光，把产品从暗背景中勾勒出来。", prompt: "thin cool-white rim light outlining the phone edges against a dark background", params: "box-shadow: 0 0 0 1px rgba(255,255,255,.15), 0 0 40px rgba(255,255,255,.08)", use: "暗场发布会、Linear 风" },
    { id: "lt-spotlight", name: "顶部聚光", en: "Top Spotlight", category: "光影", date: TODAY_SEED, summary: "上方一束锥形柔光照在主体上，舞台感。", prompt: "soft conical spotlight from above, stage lighting, deep shadows", params: "radial-gradient(50% 60% at 50% 0%, rgba(255,255,255,.16), transparent 70%)", use: "发布会、产品揭示" },
    { id: "lt-glow", name: "外发光", en: "Neon Glow", category: "光影", date: TODAY_SEED, summary: "强调色元素周围柔和外发光，暗底上的科技感。", prompt: "subtle neon glow around the accent elements", params: "box-shadow: 0 0 24px <accent 40%>; filter: drop-shadow(0 0 8px)", use: "暗场科技、HUD、终端" },
    { id: "lt-soft-shadow", name: "大柔阴影", en: "Soft Ambient Shadow", category: "光影", date: TODAY_SEED, summary: "大范围低不透明度的柔和阴影，让白卡“浮”起来。", prompt: "large soft ambient shadows, floating white cards", params: "box-shadow: 0 30px 60px -20px rgba(10,37,64,.35)", use: "Mesh 白卡、Bento、黏土" },
    { id: "lt-refraction", name: "玻璃折射高光", en: "Glass Refraction", category: "光影", date: TODAY_SEED, summary: "玻璃面板边缘有一道高光与轻微折射，背后色彩被模糊。", prompt: "frosted glass with bright edge highlight and refraction of colorful blobs behind", params: "backdrop-filter: blur(24px) saturate(180%); inset 0 1px 1px rgba(255,255,255,.9)", use: "液态玻璃、iOS 组件" },
    { id: "lt-film-grain", name: "胶片颗粒", en: "Film Grain", category: "光影", date: TODAY_SEED, summary: "全画面叠加细腻噪点颗粒（每帧变化），增加质感与温度。", prompt: "subtle 35mm film grain overlay", params: "SVG feTurbulence 噪点，opacity .06–.12，每帧偏移 seed", use: "杂志风、复古、生活方式" },
    { id: "lt-golden-hour", name: "黄金时刻暖光", en: "Golden Hour", category: "光影", date: TODAY_SEED, summary: "低角度暖橙色侧逆光，浪漫温暖。", prompt: "warm golden hour backlight, soft lens flare", params: "叠加 linear-gradient(暖橙→透明) + screen 混合", use: "情侣、旅行、回忆" },
    { id: "lt-dappled", name: "叶影光斑", en: "Dappled Light", category: "光影", date: TODAY_SEED, summary: "树叶/窗格的阴影投射在画面上缓慢移动，安静治愈。", prompt: "soft dappled leaf shadows slowly moving across the scene", params: "叶影 PNG multiply 叠加 opacity .15–.2，12s 缓慢平移", use: "治愈、睡眠、日系" },
    { id: "rh-beat-sync", name: "卡点节奏", en: "Beat Sync", category: "节奏", date: TODAY_SEED, summary: "画面切换、文字砸入、换色严格落在 BGM 鼓点上。", prompt: "cuts and text hits synced to the music beat", params: "先用 librosa/ffmpeg 取 BGM 节拍时间点，再把关键帧对齐", use: "高燃、动态大字、多巴胺" },
    { id: "rh-hold", name: "定格停留", en: "Hold Frame", category: "节奏", date: TODAY_SEED, summary: "关键信息出现后保持 ≥1.5–2s 不动，确保看清（结尾 CTA ≥2s）。", prompt: "hold the final frame for 2 seconds", params: "关键读数 ≥1.5s，结尾 CTA ≥2s", use: "所有视频的卖点与结尾" },
    { id: "rh-hook-3s", name: "3 秒钩子", en: "3-Second Hook", category: "节奏", date: TODAY_SEED, summary: "前 3s 必须给出痛点或结果（反问/对比/夸张数字），不放 Logo 开场。", prompt: "open with a strong pain-point hook in the first 3 seconds", params: "0–3s：痛点画面 + 大字问句；禁止黑场/Logo 开场", use: "所有投放视频" },
    /* ---------- 第 1 期定时调研（2026-12-28）新增 ---------- */
    { id: "lt-halation", name: "胶片红晕（Halation）", en: "Film Halation", category: "光影", date: "2026-12-28", summary: "高光与暗部交界处出现紧贴边缘的红橙色光晕（无防光晕层胶片如 CineStill 800T 的特征），比普通白色辉光更有胶片温度。", prompt: "subtle film halation, warm red-orange glow bleeding tightly around bright highlights, CineStill 800T look", params: "只作用于高光阈值以上区域：复制高光层 → 仅保留红橙 #FF5A36 → blur 6–14px → screen 混合 opacity .35–.6；CSS 近似：filter: drop-shadow(0 0 6px rgba(255,90,54,.55)) drop-shadow(0 0 16px rgba(255,90,54,.25))", use: "水印相机快门/成片定格、夜景霓虹、复古胶片风；避免作用在肤色中间调" },
    { id: "lt-caustics", name: "水波焦散光", en: "Water Caustics", category: "光影", date: "2026-12-28", summary: "光穿过波动水面后在物体表面形成网状流动亮纹，是表达“水”的最直观光影。", prompt: "shimmering water caustics light pattern dancing across the surface, refracted sunlight through moving water", params: "SVG feTurbulence(fractalNoise, baseFrequency .015 .03, numOctaves 3) → feColorMatrix 提高对比成亮纹 → screen 混合 opacity .3–.5；renderAt 里用 t 驱动 baseFrequency 正弦变化（周期 ≥8s），不要用 SMIL 实时动画", use: "扬声器清洁（水滴/排水）、夏日泳池场景、清新科技背景" },
    /* ---------- 第 2 期定时调研（2026-12-28）新增 ---------- */
    { id: "lt-light-leak", name: "胶片漏光（Light Leak）", en: "Film Light Leak", category: "光影", date: "2026-12-28", summary: "暖橙/赤红柔光从画面边角渗入或快速掠过，兼具胶片氛围与自然转场遮挡作用。", prompt: "warm amber-orange 35mm film light leak glowing from the top-right corner, soft organic flare", params: "radial-gradient(60% 60% at 100% 0%, rgba(255,107,44,.48), transparent 68%) + mix-blend-mode: screen；转场时 0.35s 横扫过屏 opacity 0→.85→0", use: "水印相机直闪夜拍、情侣回忆转场、复古生活风" },
    { id: "cam-dolly-zoom", name: "希区柯克变焦（滑动变焦）", en: "Dolly Zoom / Vertigo", category: "运镜", date: "2026-12-28", summary: "主体手机大小几乎不变，而背景网格/环境同步反向大幅缩放，制造强烈视觉吸力与空间纵深。", prompt: "dramatic dolly zoom vertigo effect, smartphone stays constant size while the background rapidly expands", params: "前景主体 scale 1.00→1.03，背景层反向 scale 1.35→0.95（或 0.9→1.45），0.8–1.2s power3.inOut", use: "前 3 秒痛点 Hook、扬声器声波冲击、专注模式瞬间屏蔽干扰" },
    /* ---------- 第 3 期定时调研（2026-12-28）新增 ---------- */
    { id: "cam-tilt-shift", name: "移轴微缩景深", en: "Tilt-Shift Focus", category: "运镜", date: "2026-12-28", summary: "画面上下边缘渐进虚化，仅保留中部一条清晰焦点带，强力把视线锁死在手机核心 UI 或单行文字上。", prompt: "shallow tilt-shift selective focus band keeping the center razor sharp while top and bottom softly blur", params: "遮罩层 backdrop-filter: blur(8px) + mask-image: linear-gradient(180deg,#000 0%,transparent 28%,transparent 72%,#000 100%)", use: "提词器聚焦当前句、长列表 UI 突出单行开关、微缩模型感" },
    { id: "lt-anamorphic-flare", name: "变形宽银幕拉丝光斑", en: "Anamorphic Lens Flare", category: "光影", date: "2026-12-28", summary: "高光点拉出一道极细的水平青蓝/琥珀色镜头光丝，瞬间营造电影监视器与高级硬件发布的宽银幕质感。", prompt: "subtle horizontal cyan anamorphic lens flare streak across the top highlight, cinema lens look", params: "height 2–4px 水平线性渐变（transparent → #38BDF8 → #fff → #38BDF8 → transparent）+ blur 3px + screen 混合 opacity .45–.75", use: "提词器电影监视器、暗场发布会、科技硬件转场高光" },
    /* ---------- 第 4 期定时调研（2026-12-28）新增 ---------- */
    { id: "cam-isometric", name: "2.5D 等距俯视", en: "Isometric 2.5D View", category: "运镜", date: "2026-12-28", summary: "无透视畸变的 30° 等距轴测视角，让微缩共振台、悬浮卡片与手机呈现出精致玩具/实验室模型感。", prompt: "clean 2.5D isometric architectural view, subtle geometric grid, tactile miniature lab feel", params: "底座 transform: rotateX(55deg) rotateZ(-45deg)（手机本身保持正面可读或 ≤12° 微倾，不随底座大角度躺平）", use: "扬声器清洁声学台、多组件展示、Bento 立体化" },
    { id: "lt-caustic-rim", name: "水珠折射高光", en: "Specular Water Droplet", category: "光影", date: "2026-12-28", summary: "给透明水珠叠加左上冷白点状高光 + 右下内折射亮弧，让 2D/HTML 水滴瞬间具备晶莹立体通透感。", prompt: "crystal-clear water droplets with sharp bright specular highlights and soft cyan internal refraction", params: "radial-gradient(circle at 32% 30%, #fff 0 18%, rgba(56,189,248,.35) 55%, rgba(14,165,233,.6) 100%) + inset -2px -3px 6px rgba(255,255,255,.85)", use: "扬声器清洁水珠排水、液态玻璃按钮、清新水感视觉" },
    /* ---------- 第 5 期定时调研（2026-12-29）新增 ---------- */
    { id: "lt-architectural-shadow", name: "建筑百叶窗斜影", en: "Architectural Blind Shadow", category: "光影", date: "2026-12-29", batch: 5, summary: "45° 斜向柔边窗格/百叶窗阴影横跨墙面缓慢移动，零成本营造午后自然光与高级建筑空间感。", prompt: "soft diagonal sunlit window-blind shadows cast gently across a matte plaster wall, calm afternoon light", params: "repeating-linear-gradient(135deg, rgba(45,36,30,.12) 0 42px, transparent 42px 96px) + filter: blur(10px)，12s 缓慢平移 30px", use: "屏幕控制陶土静心风、极简纸感、温暖家居/生活类" },
    { id: "cam-overhead-flatlay", name: "90° 俯拍平铺", en: "Overhead Flatlay", category: "运镜", date: "2026-12-29", batch: 5, summary: "垂直 90° 俯视桌面平铺构图，所有元素（胶片、票根、硬件面板、手机）在同一平面整齐排布，画面干净有序。", prompt: "crisp 90-degree top-down overhead flatlay composition, balanced geometric arrangement on a textured surface", params: "零透视畸变，元素仅做平面 translate / ±4° 微旋 + 统一方向柔和投影", use: "35mm 胶片印相表、复古车票、手账拼贴、博朗硬件面板" },
    /* ---------- 第 6 期定时调研（2026-12-29 · 全亮彩专场）新增 ---------- */
    { id: "lt-sunbeam-prism", name: "日光棱镜彩虹光晕", en: "Sunbeam Prism Refraction", category: "光影", date: "2026-12-29", batch: 6, summary: "明亮日光穿过玻璃折射出一道极淡柔和的七彩棱镜光丝，让亮白或浅蓝画面瞬间多一层通透空气感。", prompt: "delicate sunlit rainbow prism light refraction streaking softly across a bright airy sky scene", params: "linear-gradient(125deg, transparent 35%, rgba(255,100,150,.18) 45%, rgba(255,220,100,.18) 50%, rgba(100,220,255,.22) 55%, transparent 65%) + blur(14px) + mix-blend-mode: screen", use: "晴空治愈风、亮白极简背景、液态玻璃" },
    { id: "lt-soft-pastel-bloom", name: "马卡龙柔光晕染", en: "Pastel Soft Bloom", category: "光影", date: "2026-12-29", batch: 6, summary: "多层高明度低对比马卡龙色团（粉/杏/薄荷/天蓝）柔和漫射融合，营造轻盈甜美无压迫的亮色氛围。", prompt: "luminous high-key pastel color bloom softly blending strawberry pink, peach sorbet, and vanilla cream", params: "3 枚大半径 radial-gradient 色团（明度 >85%）+ filter: blur(60px)，6–10s 缓慢漂移", use: "情侣倒数日马卡龙风、薄荷清新提词器、屏幕控制晴空风" },
    /* ---------- 第 7 期定时调研（2026-12-29 · 个人热点专场）新增 ---------- */
    { id: "lt-signal-ripple", name: "信号同心扩散光环", en: "Signal Coverage Ripple", category: "光影", date: "2026-12-29", batch: 7, summary: "从手机中心向外平滑扩散的半透明青绿/天蓝同心光环，柔和直观表达无线信号覆盖范围与稳定性。", prompt: "clean concentric translucent turquoise signal coverage rings expanding smoothly outward behind the smartphone", params: "3–4 层同心圆 border: 2px solid rgba(14,165,233,.28) + 柔和渐隐阴影，scale 0.85→1.45 周期 2.4s 错相", use: "个人热点信号覆盖、Eero 纯净风、咖啡馆办公共享" },
    { id: "cam-split-screen", name: "分屏痛点对比", en: "Split-Screen Compare", category: "运镜", date: "2026-12-29", batch: 7, summary: "左右或上下 50/50 硬切分屏，一侧展示断网/公共 Wi-Fi 卡顿转圈，另一侧开启热点秒加载，3 秒立住强转化痛点。", prompt: "crisp 50/50 split-screen comparison showing buffering slow public wifi on one side versus instant smooth personal hotspot on the other", params: "前 3s 分屏对比 → 第 3.2s 用分隔线横扫（clip-path 50%→100%）切入全屏正面解决方案", use: "个人热点机场/咖啡馆断网救星、扬声器清洁前后对比、提词器忘词对比" },
    /* ---------- 第 8 期定时调研（2026-12-29）新增 ---------- */
    { id: "lt-paper-drop", name: "多层剪纸投影", en: "Layered Paper Shadow", category: "光影", date: "2026-12-29", batch: 8, summary: "给叠放的矢量/剪纸图层加上统一光源方向的柔和短投影，纯 2D 图形立刻拥有手工纸艺立体厚度。", prompt: "delicate multi-layered matte paper craft with soft directional drop shadows between each cut paper layer", params: "filter: drop-shadow(0 -6px 12px rgba(30,41,59,.12))，各层阴影透明度由浅到深递增", use: "屏幕控制剪纸山峦、手账拼贴、马卡龙卡片堆叠" },
    { id: "cam-frame-in-frame", name: "画中画框景", en: "Frame-in-Frame", category: "运镜", date: "2026-12-29", batch: 8, summary: "用亮黄矩形画框、建筑拱门或胶片齿孔二次框住核心主体，制造极强视觉纵深与杂志封面焦点。", prompt: "iconic frame-in-frame composition centering the smartphone cleanly inside a bold yellow gallery border", params: "外框先于主体 0.2s 落位（scale 1.2→1），主体在其内缓推 1.00→1.06", use: "水印相机黄框纪实档案、屏幕控制陶土拱门、胶片印相表" },
    /* ---------- 第 12 期定时调研（2026-12-30）新增 ---------- */
    { id: "lt-prism-spectrum", name: "三棱镜彩虹光谱", en: "Prism Spectrum Beam", category: "光影", date: "2026-12-30", batch: 12, summary: "丝绒暗场中一道纯白光束穿透玻璃三棱镜色散成锐利彩虹光扇，极具物理美学与焦点引导力。", prompt: "razor-sharp white light beam refracting through a triangular glass prism into a crisp rainbow spectrum fan against velvet black", params: "conic-gradient 或线性 5 色光谱带（#F43F5E→#FACC15→#22C55E→#38BDF8→#818CF8）+ mix-blend-mode: screen + 柔和边缘羽化", use: "扬声器清洁声波色散、暗场高端发布、音频频段可视化" },
    { id: "cam-whip-zoom", name: "急推回弹", en: "Whip Zoom Bounce", category: "运镜", date: "2026-12-30", batch: 12, summary: "镜头在 0.3s 内急推至 1.26× 后带轻微弹性回落至 1.12×，比普通匀速推进更有卡点冲击与 Q 弹节奏。", prompt: "fast energetic whip zoom in with a subtle spring settle bounce onto the smartphone screen", params: "scale 1.00→1.26（0.25s expo.out）→1.12（0.2s back.out(2)），配合短促 whoosh 音效", use: "个人热点极速切换、点击器高燃转场、痛点 Hook 切功能" },
    /* ---------- 第 16 期定时调研（2027-01-02）新增 ---------- */
    { id: "lt-cyanotype-expose", name: "蓝晒日光渐影", en: "Cyanotype Sun Exposure", category: "光影", date: "2027-01-02", batch: 16, summary: "植物剪影与档案印章在暖白棉纸上从浅雾蓝逐渐日光显影成普鲁士蓝，边缘带柔和纸纤维渗色质感。", prompt: "delicate Prussian blue cyanotype sunprint developing gently on sunlit cotton watercolor paper, soft botanical leaf silhouettes along the margins", params: "opacity 0.12→0.82 + filter: contrast(1.06) saturate(0.95→1.15) · mix-blend-mode: multiply · 1.2s ease-out 显影", use: "水印相机日光蓝晒档案、情侣植物书签回忆、自然文艺风开场" },
    { id: "cam-map-glide", name: "地图滑翔跟随", en: "Map Track Glide", category: "运镜", date: "2027-01-02", batch: 16, summary: "镜头沿正在描绘的轨迹平滑平移与轻度缩放，依次掠过途经坐标点并稳稳停靠在当前目的地卡片上。", prompt: "smooth editorial map glide panning along a curved crimson travel route, gently settling onto the destination photo pin", params: "translate(-x,-y) + scale 1.18→1.00 · 1.4–2.0s power2.inOut，同步耦合 path stroke-dashoffset", use: "情侣倒数日城市足迹、水印相机外勤/徒步路线、旅行回忆合集" },
    /* ---------- 第 17 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "cam-macro-to-wide",
      "name": "微距拉远揭示",
      "en": "Macro-to-Wide Reveal",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 17,
      "summary": "借鉴戴森工业大片：开场贴近扬声器网孔、水珠或实体按键的微距特写制造物理悬念，随后丝滑拉远揭示整台手机全貌与界面读数。",
      "prompt": "dramatic macro-to-wide camera pull-back starting close on speaker grille water droplets and smoothly revealing the full titanium smartphone",
      "params": "scale 2.8→1.00 + translateY(180px→0) · 1.2–1.6s power3.inOut，前 0.3s 轻带浅景深 blur 4px→0",
      "use": "扬声器清洁开场钩子、水印相机镜头细节揭示、点击器微距键感开场"
    },
    {
      "id": "lt-fluid-splash",
      "name": "水润波光青晕",
      "en": "Aqua Fluid Caustic Glow",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 17,
      "summary": "呼应 Pantone 2027 年度色 Aqua Splash：通透清爽的水青色流体柔光叠加微小镜面高光，为科技与清洁类画面注入轻盈洁净的空气感。",
      "prompt": "luminous Pantone 2027 Aqua Splash translucent fluid rim glow with crisp specular water-droplet highlights across a clean studio backdrop",
      "params": "radial-gradient(rgba(90,194,201,.34), transparent 62%) + screen 混合 + inset 0 1px 1px rgba(255,255,255,.75)",
      "use": "扬声器排水洁净氛围、屏幕控制清透呼吸页、亮色科技产品底光"
    },
    /* ---------- 第 18 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "rh-posterize-12fps",
      "name": "定格帧率感（12fps）",
      "en": "Posterized 12fps Motion",
      "category": "节奏",
      "date": "2027-01-02",
      "batch": 18,
      "summary": "在 30fps 成片时间轴里故意将贴纸、纸片或高亮笔的运动时间量化为 12fps（或 8fps），赋予数字动效手工定格动画与解释性杂志剪报的生命力，有效摆脱廉价塑料平滑感。",
      "prompt": "posterized 12fps stop-motion editorial collage cadence inside a smooth 30fps timeline, tactile stepped paper reveals",
      "params": "renderAt(t) 中使用 const qt = Math.floor(t * 12) / 12 驱动贴纸位移与旋转（主屏内真实录屏仍保持 30fps 流畅）",
      "use": "提词器新闻纸拼贴、情侣手账贴纸、高燃科普痛点开场"
    },
    {
      "id": "lt-moire-interference",
      "name": "光学摩尔纹波场",
      "en": "Acoustic Moiré Interference",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 18,
      "summary": "通过两组间距微差（如 8px vs 9px）的同心圆或平行细线层叠微移，生成肉眼可见的光学干涉明暗韵律，天然适合可视化声波频率、信号辐射与高频能量流动。",
      "prompt": "crisp sunlit optical acoustic moiré interference pattern formed by overlapping concentric blue wave lines radiating outward from a smartphone",
      "params": "CSS repeating-radial-gradient 双层（线宽 1.4–2px，间距 ≥7px 避开 H.264 压缩伪影），mix-blend-mode: multiply",
      "use": "扬声器清洁声波背景、个人热点覆盖波场、高端音频品牌视觉"
    },
    {
      "id": "lt-brushed-metal",
      "name": "拉丝阳极氧化金属高光",
      "en": "Brushed Anodized Aluminum Sheen",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 19,
      "summary": "源自 Bang & Olufsen 等北欧奢华声学硬件的细腻同心圆/横向拉丝银铝质感，叠加柔和斜向扫光带，高级冷静且零廉价塑料感。",
      "prompt": "refined brushed anodized silver aluminum disc with fine concentric machined grooves catching a soft diffused diagonal studio sheen",
      "params": "repeating-radial-gradient(circle,#D4D8DD 0 1.8px,#C5CBD2 1.8px 3.6px) + conic-gradient 柔和高光扇（opacity .28），避免高对比硬镜面反光",
      "use": "扬声器清洁高端声学盘、硬件风工具背景、极简科技片头材质"
    },
    {
      "id": "cam-desk-slide",
      "name": "桌面微倾俯滑",
      "en": "Editorial Desk Gliding Top-Down",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 19,
      "summary": "介于 90° 纯俯拍平铺与 45° 强透视之间的 18°–25° 编辑桌面斜俯滑移镜头，既保留手机界面极高可读性，又能带出色卡、拍立得与纸品的立体厚度。",
      "prompt": "gentle 20-degree tilted editorial desk camera gliding smoothly across tactile paper cards and a front-readable flat smartphone",
      "params": "perspective: 1200px · rotateX(16deg→8deg) + translateY(24px→-12px) · 2.4–3.6s power2.inOut（确保屏内文字始终清晰可读）",
      "use": "情侣倒数日色卡扇、水印相机拍立得日志卡、屏幕控制多日程卡展示"
    },
    {
      "id": "lt-instant-develop",
      "name": "即时显影渐明",
      "en": "Instant Film Develop Fade",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 20,
      "summary": "模拟宝丽来相纸从乳白低对比迷雾中逐秒浮现真实色彩与层次的化学显影过程，赋予照片揭示极强的回忆仪式感。",
      "prompt": "instant Polaroid photograph slowly developing from milky low-contrast haze into warm rich sunlit colors with soft white border frame",
      "params": "filter: brightness(1.7→1.0) saturate(0.1→1.1) contrast(0.75→1.04) · 1.0–1.6s ease-out；可叠加 2px→0px 微模糊",
      "use": "情侣倒数日纪念合照揭示、水印相机快门出片瞬间、品牌故事转场"
    },
    {
      "id": "rh-breath-cadence",
      "name": "呼吸节拍律动",
      "en": "4-4-6 Breathing Cadence",
      "category": "节奏",
      "date": "2027-01-02",
      "batch": 20,
      "summary": "源自 How We Feel 与 Endel 的生理舒缓律动：4s 平滑膨胀、2s 轻悬停、6s 缓慢回落，用低认知负荷节奏取代急促快闪，提升专注/声景类完播率。",
      "prompt": "calm meditative motion rhythm following a slow breathing cadence, gently expanding and settling with zero jarring cuts or flicker",
      "params": "12s 周期：吸气 0–33% (sine.out) · 屏息 33–50% · 呼气 50–100% (sine.inOut)；幅度 scale ±0.06–0.12",
      "use": "屏幕控制专注计时、扬声器清洁低频波环、舒缓生活类工具投放"
    },
    {
      "id": "lt-pool-caustics",
      "name": "泳池焦散波光网",
      "en": "Poolside Tile Caustics",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 21,
      "summary": "源自加州烈日马赛克泳池与 David Hockney 画作的高明度折光纹理：白格方砖之上跳跃着清澈明亮的绿松石日光焦散亮纹，瞬间营造夏日排水清透爽感。",
      "prompt": "crisp sunlit turquoise swimming pool mosaic tile background with bright sparkling geometric sunlight caustic light ripples reflecting sharply across clear water",
      "params": "SVG feTurbulence(baseFrequency 0.022 0.032, numOctaves 2) + 高亮阈值滤镜 screen 混合 opacity .35–.55；renderAt 里用正弦缓慢漂移（周期 ≥8s）",
      "use": "扬声器清洁夏日清爽主题、排水水花背景、泳池度假风情侣回忆卡片"
    },
    {
      "id": "cam-tilt-card",
      "name": "卡片微倾迎光转",
      "en": "Specular Tilt Turn",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 21,
      "summary": "模拟手持珐琅纪念卡、实体票根或精品金属饰卡在阳光下轻轻左右晃动 8°–12°，让高光带与倾角反向同步漂移，一眼凸显烤漆、金边与凹凸工艺。",
      "prompt": "subtle handheld product tilt rotating a brushed-gold keepsake card ±10 degrees toward warm sunlight while a soft specular reflection glides smoothly across the glossy enamel rim",
      "params": "perspective: 900–1200px · rotateY(-10deg↔10deg) · 周期 2.8–4.0s sine.inOut · 高光斜带同步 translateX -40%→380%",
      "use": "情侣倒数日纪念徽章、水印相机拍立得/邮戳成片、会员权益与礼品卡特写"
    },
    {
      "id": "lt-fluted-glass",
      "name": "长虹玻璃竖棱折射",
      "en": "Fluted Ribbed Glass Refraction",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 22,
      "summary": "源自 2026–2027 室内建筑压花玻璃砖趋势：纵向排列的半透明玻璃竖棱把后方的钴蓝、水青或柔彩色光团折射成律动竖向光带，兼顾明亮度、私密呼吸感与高级工业质感。",
      "prompt": "sunlit architectural vertical fluted ribbed glass block panels softly refracting luminous cobalt blue and aqua cyan gradients with delicate crisp specular vertical ridges",
      "params": "repeating-linear-gradient(90deg, rgba(255,255,255,.58) 0 3px, rgba(255,255,255,.06) 3px 8px, rgba(24,34,48,.08) 8px 10px) · 叠加 backdrop-filter: blur(2px–6px)；避免置于核心正文正后方干扰清晰度",
      "use": "扬声器清洁高级声学背景、现代科技产品过渡幕布、明亮清爽工具类主视觉"
    },
    {
      "id": "cam-horizon-glide",
      "name": "海岸地平线横移",
      "en": "Horizon Curve Glide",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 22,
      "summary": "如海面观测镜般沿水平曲线匀速轻柔横滑，同步让暖色进度锚点在波峰上缓缓爬升，营造开阔、低认知负荷且充满生命节奏感的叙事运镜。",
      "prompt": "calm horizontal horizon tracking glide following a smooth ocean-blue sine curve while a glowing amber sun anchor dot travels serenely along the crest line",
      "params": "translateX(0→-180px) 线性平滑横移 + 锚点按正弦高度随动；周期 4.5–7.2s，禁止急停急拉",
      "use": "屏幕控制专注时长推进、情绪/睡眠曲线演示、旅行水印轨迹开篇"
    },
    {
      "id": "lt-golden-arc",
      "name": "太阳弧晨昏渐变",
      "en": "Solar Arc Ambient Shift",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 23,
      "summary": "借鉴自然日光追踪应用 Lumy 的环境光色哲学：背景与主光晕随时间进度从晨雾浅金、晴空蔚蓝柔和流转至金色时刻琥珀与暮光珊瑚橙，赋予效率工具呼吸感与时间流逝的诗意。",
      "prompt": "serene golden-hour atmospheric sky gradient transitioning softly from airy dawn cream (#FBF2DF) and pale sky blue (#7FB3D5) into glowing sunlit amber (#F5A623) and peach coral (#F07C54) halo behind a translucent solar arc curve",
      "params": "径向太阳光晕 radial-gradient 半径 55–75% · 色温在 3200K–6500K 间平滑插值 · 叠加极低透明度模糊光斑避免生硬色阶断层",
      "use": "屏幕控制专注/睡眠时段切换、情侣倒数日晨昏纪念日情绪底板、水印相机日出日落标签视觉"
    },
    {
      "id": "cam-aperture-pull",
      "name": "画廊白边拉镜",
      "en": "Gallery Frame Pull-Out",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 23,
      "summary": "如翻开欧洲摄影画册般极具克制感的揭示运镜：首帧满幅呈现高清实拍微距照片，随后平滑缩小拉远至 78–82%，四周同步收束出 museum-white 纯白宽边与底部等宽 EXIF 参数栏及唯一红点。",
      "prompt": "refined slow pull-out camera reveal starting from a full-bleed sunlit architectural photograph and smoothly receding to unveil wide warm museum-white gallery matting borders with crisp monospace EXIF metadata and a single crimson dot accent below",
      "params": "scale: 1.18 → 0.80 · 0.9–1.3s cubic-bezier(.22,1,.36,1) · 外白边 opacity 与 padding 同步展开，收尾留 ≥1.2s 静止观赏",
      "use": "水印相机画廊级 EXIF 样张揭示、情侣倒数日年度纪念照收束、高端极简品牌片转场"
    },
    {
      "id": "cam-step-callout",
      "name": "图解放大泡转场",
      "en": "Exploded Zoom Callout",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 24,
      "summary": "借鉴北欧无字装配说明书经典的 2× 圆形放大泡视觉语法：主画面与手机保持静止清晰，一条弧形虚线自操作靶心拉出圆形 2× 放大细节泡，无需多写解释文字就能一秒看懂点击位置或水印信息。",
      "prompt": "clean editorial vector exploded 2x circular magnification callout bubble emerging smoothly along a curved dashed leader line from a tapped point on a crisp front-facing smartphone UI, Scandinavian instruction manual precision",
      "params": "虚线 stroke-dashoffset L→0（0.45s power2.out）→ 放大泡 scale 0.3→1.06→1.00（0.35s back.out(1.7)）· 圆形直径占画宽 18–24%",
      "use": "点击器多点触控靶心图解、水印相机 GPS/时间戳细节放大、扬声器排水孔特写引导"
    },
    {
      "id": "lt-fabric-weave",
      "name": "声学编织网布漫反射",
      "en": "Acoustic Woven Mesh Sheen",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 24,
      "summary": "模拟户外防水蓝牙音箱高密度编织防泼水织网的日光触感：斜向交错十字经纬纹理承载一道缓慢掠过的柔和漫反射暖白高光，使亮彩科技背景摆脱塑料平涂感，更具真实物理声学份量。",
      "prompt": "directional crisp daylight raking softly across a high-density woven cobalt-blue waterproof speaker fabric mesh texture, highlighting fine braided cross-hatch threads and glistening specular water droplets",
      "params": "双层 ±45° repeating-linear-gradient 间距 6px 模拟编织纹 + 叠加斜向 rgba(255,255,255,.22) 漫射高光扫过（周期 4.2s）",
      "use": "扬声器清洁亮彩工业风背景、户外防水设备场景、个人热点信号装备纹理衬底"
    },
    {
      "id": "lt-glass-caustic-dome",
      "name": "玻璃穹顶折射光",
      "en": "Clear Glass Dome Refraction",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 25,
      "summary": "模拟明亮摄影棚日光穿透吹制厚壁透明玻璃穹顶的光学质感：外沿一道清晰洁白的镜面弧光，内壁形成多层湖蓝/冰青柔和折射涟漪，通透轻盈且极富高端工业份量。",
      "prompt": "bright studio daylight refracting smoothly through a clear blown-glass acoustic dome, crisp curved white specular rim highlight along the outer shell and layered aqua-blue concentric caustics inside, clean airy industrial photography",
      "params": "outer border 1px rgba(255,255,255,.85) + inset specular glow 18px + 双色径向渐变（#2DD4BF / #0EA5E9 透明度 0.12–0.22）+ SVG feDisplacementMap scale=5–8",
      "use": "扬声器清洁透明声学穹顶、屏幕控制磨砂玻璃呼吸环、iOS 高级通透产品片"
    },
    {
      "id": "cam-bezier-follow",
      "name": "节点路径滑翔跟随",
      "en": "Curved Node Path Tracking",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 25,
      "summary": "虚拟镜头沿预设的弯曲贝塞尔连线平滑平移，依次扫过画布上的 01 → 02 → 03 关键节点，每到一节点短暂停顿 0.35s 呈现放大焦点，最后拉远收束全局。",
      "prompt": "smooth camera glide tracking along a curved dashed Bezier flow path connecting numbered UI nodes 01, 02, and 03 on a bright dot-grid whiteboard canvas, gentle micro-pause at each node before pulling back to reveal the complete workflow",
      "params": "关键帧节点间位移 0.65s power2.inOut + 节点停顿 hold 0.35s + 末尾拉远 scale 1.35→1.00（0.8s power3.out）",
      "use": "点击器 16:9 横版自动化路径演示、提词器多段落脚本导览、多功能步骤拆解"
    },
    {
      "id": "cam-ordinary-parallax",
      "name": "多层 Z 轴预备视差",
      "en": "Anticipated Multi-Plane Parallax",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 26,
      "summary": "借鉴顶级动效工作室 Ordinary Folk 核心运镜法则：将画面拆成前/中/远 3 个非等距 Z 轴景深平面，每次推进前先做 10% 反向微蓄力，再以强初速度冲出并接长尾指数衰减缓停，带来手工动画般的呼吸与重量感。",
      "prompt": "editorial multi-plane 3D parallax camera move with subtle anticipation wind-up, foreground shapes racing past while a centered smartphone stays crisp, smooth exponential deceleration settle, Ordinary Folk motion style",
      "params": "背景 0.25× / 手机主体 0.55× / 前景浮块 1.0× 位移；蓄力 0.14s 反向回缩 4–6% → 主位移 0.65s cubic-bezier(.16,1,.3,1)；停稳后叠加 ±3px 低频微漂移",
      "use": "全产品高质量片头与功能转场、Bento 卡片错层揭示、Streaks 彩盘空间感展示"
    },
    {
      "id": "lt-aero-glass-bubble",
      "name": "高光水润玻璃球",
      "en": "Frutiger Aero Glossy Orb",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 26,
      "summary": "2026–2027 Frutiger Aero 复兴标志性光影质感：高通透玻璃球体表面带锐利白色新月高光弧，内部叠加天蓝与青绿双色径向焦散折射，传递阳光、清澈、毫无浊感的乐观未来质感。",
      "prompt": "luminous crystal-clear Frutiger Aero glossy glass bubble sphere floating in bright sunny sky blue air, sharp curved white specular crescent highlight on top-left, soft aqua and meadow-green internal caustic glow, ultra-clean refraction",
      "params": "radial-gradient(circle at 30% 26%, rgba(255,255,255,.95) 0 14%, rgba(125,211,252,.35) 42%, rgba(14,165,233,.52) 82%, rgba(74,222,128,.32) 100%) + inset 0 2px 4px rgba(255,255,255,.9) + border 1px solid rgba(255,255,255,.75)",
      "use": "扬声器清洁排水清澈氛围、屏幕控制晴透呼吸球、年轻化亮彩品牌片背景装饰"
    },
    {
      "id": "lt-sunrise-horizon",
      "name": "晨曦地平线暖光渐变",
      "en": "Circadian Sunrise Horizon Glow",
      "category": "光影",
      "date": "2027-01-02",
      "batch": 27,
      "summary": "模拟实体日出唤醒灯的物理昼夜色温演进：自画面低位地平线沿半圆磨砂晕开，从深珊瑚桃（#F58B73）自然过渡到破晓橘金（#F2994A）与柔亮日光黄（#FFD166），传递温暖治愈、毫无刺眼焦虑的清晨呼吸感。",
      "prompt": "soft frosted semicircle circadian sunrise glow rising behind a smartphone on warm cloud-white matte backdrop, seamless diffused transition from coral-peach to apricot-amber and gentle golden daylight yellow, calm atmospheric morning light",
      "params": "radial-gradient(circle at 50% 100%, #FFD166 0%, #F2994A 42%, #F58B73 72%, transparent 100%) + filter: blur(18–26px) + 伴随 Y 轴缓升 20–32px（3.6s sine.inOut）",
      "use": "屏幕控制睡前断网/晨间唤醒片、情侣倒数日暖阳纪念氛围、温柔生活类开场"
    },
    {
      "id": "cam-bottom-sheet-snap",
      "name": "底栏卡片上滑聚焦",
      "en": "Bottom Sheet Focus Reveal",
      "category": "运镜",
      "date": "2027-01-02",
      "batch": 27,
      "summary": "现代移动端最具实操真实感的取景运镜：半透明磨砂底栏卡片（Bottom Sheet）从手机底缘弹性上滑覆盖下 1/3 区域的同时，上方背景取景画面同步做 6%–10% 的反向微上移补偿（Camera Pan Compensation），确保主体峰顶/人物不被遮挡。",
      "prompt": "sleek translucent frosted bottom-sheet UI card sliding smoothly upward into frame while the upper camera viewfinder subtly pans upward to keep the mountain horizon centered, crisp modern mobile app motion",
      "params": "Bottom Sheet: translateY(100%→0%) 0.5s cubic-bezier(.22,1,.36,1)；主体补偿 Pan: translateY(0→-24px) 同步曲线；配合 blur(14px) 磨砂玻璃透底",
      "use": "水印相机实况坐标与海拔条弹出、屏幕控制时段设置展开、工具类 App 核心信息揭示"
    },
    {
      "id": "lt-ambient-sky",
      "name": "天色氛围渐变",
      "en": "Contextual Daylight Sky Gradient",
      "category": "光影",
      "date": "2027-01-03",
      "batch": 28,
      "summary": "用环境背景色温直接传达时间、天气与情绪：例如从晴空蔚蓝（#4E9BE8）平滑过渡到暖阳雾白（#DCEBFA）与晨曦杏橙（#F6A66D），让用户在读文字之前就感知到当前时刻的户外光线氛围。",
      "prompt": "luminous contextual daylight sky gradient backdrop transitioning smoothly from clear azure blue (#4E9BE8) through misty cloud white (#DCEBFA) to soft warm apricot horizon blush (#F6A66D), airy atmospheric commercial lighting",
      "params": "linear-gradient(180deg, #4E9BE8 0%, #DCEBFA 54%, #F6A66D 100%)；随时间 t 做 ±8% 色相/停点平滑偏移（3–6s 慢节奏），避免高饱和断层",
      "use": "水印相机实况天气与时段水印、屏幕控制晨昏专注氛围、情侣倒数日天气情绪卡"
    },
    {
      "id": "cam-slat-wipe",
      "name": "百叶分条切屏",
      "en": "Geometric Slat Mask Wipe",
      "category": "运镜",
      "date": "2027-01-03",
      "batch": 28,
      "summary": "替代平庸淡入淡出的高阶几何转场：将镜头切换拆解为 5–8 道平行竖条或横条遮罩，以错峰节奏利落展开/合拢露出下一场景，既有平面杂志感又便于与卡点音效同步。",
      "prompt": "clean editorial geometric slat mask wipe transition, 6 parallel vertical blinds opening sequentially with crisp staggered timing and zero subpixel seams to reveal the next bright scene",
      "params": "5–8 道平行分条 · 单条微重叠 scaleX(1.03) 防裂缝 · stagger 0.05–0.08s · 缓动 cubic-bezier(.77,0,.175,1) · 配合清脆纸张/快门轻音效",
      "use": "多卡片功能总览转场、点击器格纸开场、提词器台词卡换页、Before/After 对比揭示"
    },
    {
      "id": "lt-film-border-warm",
      "name": "暖日光胶片边框柔晕",
      "en": "Warm Daylight Film Frame Glow",
      "category": "光影",
      "date": "2027-01-03",
      "batch": 29,
      "summary": "借鉴 Portra 式暖日光彩色负片扫描质感：奶油米白相纸留边配合柔和琥珀高光滚落（highlight rolloff）、细腻胶片颗粒与底栏等宽日期印记，赋予实拍图温润怀旧的杂志纪实感。",
      "prompt": "warm daylight analog color-negative film aesthetic with creamy highlight rolloff, subtle fine organic grain, sunlit amber warmth (#E8A848), olive-teal shadows (#4B7F78), framed inside a clean matte ivory film border (#FDF8EE) with crisp dark tabular date stamp",
      "params": "纸边留白 4–6%（#FDF8EE）· 胶片颗粒 opacity 0.06 · 高光暖调 #E8A848 · 阴影青橄榄 #4B7F78 · 底栏等宽 tabular-nums 日期印",
      "use": "水印相机旅行与日常日光实况水印、情侣倒数日纪念照片框、温暖纪实品牌开篇"
    },
    {
      "id": "lt-bookcloth-emboss",
      "name": "亚麻布纹烫金压凹",
      "en": "Bookcloth Linen Foil Emboss",
      "category": "光影",
      "date": "2027-01-03",
      "batch": 29,
      "summary": "用斜射自然晨光勾勒天然燕麦亚麻棉布的经纬织纹，搭配微凹的哑光黄铜烫金字体与轻微白色下沿高光，呈现精装纪念册般触手可及的静谧高级感。",
      "prompt": "macro natural oatmeal woven linen bookcloth texture (#F5EFE6) illuminated by soft raking morning window light, crisp debossed antique brass foil-stamped typography (#C29B48) catching delicate metallic sheen, museum-grade tactile editorial stationery lighting",
      "params": "斜射晨光 30° · 经纬织纹 opacity 0.03 · 烫金字 #C29B48 配 0 1px 0 rgba(255,255,255,.55) 内沿高光 · 极浅接触投影",
      "use": "情侣倒数日精装纪念页、提词器优雅书稿封面、高净值地区礼赠氛围视觉"
    }
    
    ];

  /* ------------------------------------------------------------------
   * 参考灵感库（定时调研写入，S 级附结合本品的概念样图）
   * ------------------------------------------------------------------ */
  const refs = [
    { id: "ref-aceternity", title: "Aceternity UI · 动效组件库", category: "方法论与工具", tier: "常驻工具库", date: TODAY_SEED, products: ["all"], url: "https://ui.aceternity.com/components", cover: "linear-gradient(135deg,#0B1120,#312E81)", coverTitle: "Aceternity UI",
      summary: "大量可直接复刻的高级动效组件：Wavy Background、3D Pin、Multi Step Loader、Spotlight、Lamp、Text Generate 等，是 HTML5 视频页面动效的高质量来源。",
      prompts: { overview: "【参考对象】Aceternity UI 组件库\n【怎么用】调研时挑选与本品卖点契合的组件，拆出核心参数（时长、缓动、层级）写成 refs 条目，并在 videoPrompt 里说明如何改写成 renderAt(t) 逐帧版本。\n【优先关注】Spotlight / Lamp（暗场揭示）、3D Card / 3D Pin（透视卡片）、Text Generate Effect（逐词显现）、Wavy Background（声波）、Multi Step Loader（步骤序列）" } },
    { id: "ref-magicui", title: "Magic UI · 营销页动效组件", category: "方法论与工具", tier: "常驻工具库", date: TODAY_SEED, products: ["all"], url: "https://magicui.design/docs/components", cover: "linear-gradient(135deg,#111827,#7C3AED)", coverTitle: "Magic UI",
      summary: "Globe、Marquee、Number Ticker、Animated Beam、Bento Grid、Shimmer Button 等营销型组件，适合数据与卖点展示。",
      prompts: { overview: "【参考对象】Magic UI\n【优先关注】Number Ticker（数字滚动）、Animated Beam（连接光束）、Globe（点阵地球）、Bento Grid、Shimmer Button、Orbiting Circles（环绕）\n【转化方法】把组件的 spring/ease 参数改写为确定性 renderAt(t)，不要依赖 requestAnimationFrame 实时时间。" } },
    { id: "ref-godly", title: "Godly · 顶级网页设计合集", category: "全球大厂库", tier: "灵感源", date: TODAY_SEED, products: ["all"], url: "https://godly.website/", cover: "linear-gradient(135deg,#000,#3F3F46)", coverTitle: "godly.website",
      summary: "收录全球最具设计感的落地页，适合提炼配色、排版骨架与滚动动效，转成视频风格。",
      prompts: { overview: "【怎么用】每期浏览最新收录，挑 1–2 个视觉语言鲜明的站点，提炼：主色 3 个、字体气质、版式骨架、标志性动效，写成新的 styles 条目（不要照搬具体内容与排版）。" } },
    { id: "ref-mobbin", title: "Mobbin · 真实 App 界面库", category: "App 爆款反推", tier: "灵感源", date: TODAY_SEED, products: ["all"], url: "https://mobbin.com/", cover: "linear-gradient(135deg,#0F172A,#0EA5E9)", coverTitle: "Mobbin",
      summary: "海量真实 App 截图与流程，可参考同类工具 App（专注、相机、倒数日）的界面与引导呈现方式。",
      prompts: { overview: "【怎么用】查同类竞品的 onboarding 与付费墙页面，提炼它们如何用视觉讲清卖点，作为分镜参考。" } },
    { id: "ref-apple-ads", title: "Apple · App Store 产品页与广告片", category: "全球大厂库", tier: "灵感源", date: TODAY_SEED, products: ["all"], url: "https://www.apple.com/", cover: "linear-gradient(135deg,#000,#1D1D1F)", coverTitle: "Apple",
      summary: "单句大字 + 产品特写 + 极简节奏的教科书，暗场与亮场两套语言都值得拆。",
      prompts: { overview: "【怎么用】拆每个新品页的：开场句式、字号层级、镜头推近节奏、数字展示方式。对应 sty-apple-keynote / sty-bento。" } },
    { id: "ref-stripe", title: "Stripe · 品牌与渐变系统", category: "全球大厂库", tier: "灵感源", date: TODAY_SEED, products: ["all"], url: "https://stripe.com/", cover: "linear-gradient(125deg,#635BFF,#FF7A59,#00D4FF)", coverTitle: "Stripe",
      summary: "Mesh 渐变、斜切色带、白卡悬浮与精致数据可视化的标杆。",
      prompts: { overview: "【怎么用】对应 sty-stripe-mesh。关注其 WebGL 渐变的色彩过渡节奏与卡片层级阴影。" } },
    { id: "ref-linear", title: "Linear · 暗色产品叙事", category: "全球大厂库", tier: "灵感源", date: TODAY_SEED, products: ["all"], url: "https://linear.app/", cover: "radial-gradient(70% 60% at 50% 0%,#5E6AD2,#08090A)", coverTitle: "Linear",
      summary: "近黑底、细描边、柔和顶光、渐变文字，暗色 UI 叙事的标杆。",
      prompts: { overview: "【怎么用】对应 sty-linear-glow。关注 1px 描边与光的使用克制度。" } },
    { id: "ref-motion-dev", title: "Motion（原 Framer Motion）· 动效范例", category: "方法论与工具", tier: "常驻工具库", date: TODAY_SEED, products: ["all"], url: "https://motion.dev/examples", cover: "linear-gradient(135deg,#1E1B4B,#DB2777)", coverTitle: "motion.dev",
      summary: "大量 spring、布局动画、滚动驱动动效范例，可提炼缓动参数写入「常用动效」。",
      prompts: { overview: "【怎么用】提炼 spring 的 stiffness/damping 对应的视觉感受，转成 cubic-bezier 或逐帧公式写入 motions。" } },
    { id: "ref-gsap", title: "GSAP · 官方 Showcase 与缓动可视化", category: "方法论与工具", tier: "常驻工具库", date: TODAY_SEED, products: ["all"], url: "https://gsap.com/showcase/", cover: "linear-gradient(135deg,#0E100F,#0AE448)", coverTitle: "GSAP",
      summary: "专业动效站点合集 + Ease Visualizer，挑缓动曲线的最佳工具。",
      prompts: { overview: "【怎么用】用 https://gsap.com/docs/v3/Eases 可视化挑缓动；Showcase 里提炼分镜节奏。" } },
    { id: "ref-ordinary-folk", title: "Ordinary Folk · 品牌动效工作室", category: "Ordinary Folk", tier: "灵感源", date: TODAY_SEED, products: ["all"], url: "https://ordinaryfolk.co/", cover: "linear-gradient(135deg,#FAFAF9,#D6D3D1)", coverTitle: "Ordinary Folk",
      summary: "顶级品牌动效工作室（Webflow、Twilio 等），擅长 UI 动效叙事与手势插画，适合拆分镜节奏。",
      prompts: { overview: "【怎么用】拆其 UI 动效作品的：镜头推近节奏、UI 局部放大方式、手势插画与真实 UI 的结合。" } },
    /* ---------- 第 1 期定时调研（2026-12-28）新增 · S 级生产级深拆 ---------- */
    { id: "ref-opal-261228", title: "Opal · 单色宝石里程碑（屏幕控制深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["screen"], url: "https://www.opal.so/", image: "assets/research_261228_02.jpg", cover: "radial-gradient(40% 40% at 50% 40%,#7B5CFF,#000 70%)", coverTitle: "Opal",
      summary: "屏幕时间 App Opal 的品牌语言：纯黑白单色基底，渐变只在“里程碑时刻”出现（3D 多面宝石），标题银灰→白文字渐变。把“少用手机”包装成珍贵成就，适合屏幕控制做高级克制向投放。",
      prompts: {
        overview: `【参考对象】Opal（opal.so）屏幕时间 / 专注 App 的品牌与 UI 语言：纯黑 #000 + 纯白基底；渐变只在里程碑时刻出现（宝石 / 成就）；标题银灰→白文字渐变（#BCBBC0→#FFFFFF）。
【适用产品】屏幕控制（专注 / 戒刷屏 / 睡眠）。Android 投放用挖孔直屏机型 + Material 圆角；iOS 投放换灵动岛机型（遵循 Google视频 技能系统隔离）。

一、Design & Motion Tokens
- 色彩：底 #000000｜主字 #FFFFFF｜辅字 #8E8E93｜标题渐变 #BCBBC0→#FFFFFF｜宝石渐变（仅里程碑）#7B5CFF → #3EE6D0 → #FF9AC8
- 字体：Inter / 系统无衬线 600，主标题 72px 字距 -0.02em；数据 tabular-nums 96px Light
- 质感：OLED 纯黑 + 极淡胶片颗粒（opacity .05）；宝石外发光 0 0 80px rgba(123,92,255,.45)
- 动效：文字 blur-in 0.8s power2.out；宝石 scale .6→1 + rotateY 0→25° 1.2s back.out(1.6)；进度环 1.6s power1.inOut；全片无快切，最快转场 0.4s

二、帧级分镜（18s · 30fps）
- 0.0–2.5s（f0–75）黑场，银白渐变大字逐词 blur-in：“Opened 96 times today?”（痛点 Hook，数字为示意）
- 2.5–5.0s（f75–150）大字缩小上移，手机从黑暗中缓推（cam-push-in 1→1.08），屏幕显示今日屏幕时间柱状图
- 5.0–11.0s（f150–330）真实功能演示：选择要限制的 App → 设定专注时长 1:30:00 → 开启专注模式；每次点击 mo-tap-ripple，关键设置 mo-highlight-box
- 11.0–14.0s（f330–420）专注完成：全片唯一一次出现色彩——宝石从屏幕上方升起旋转发光（里程碑时刻），下方 “Focus streak · 7 days”
- 14.0–16.0s（f420–480）三条卖点灰白小字错峰上浮（mo-stagger-up）
- 16.0–18.0s（f480–540）图标 + 产品名 + 白底黑字 CTA，停稳 ≥2s（rh-hold）

三、三尺寸独立构图
- 9:16：上 30% 渐变大字，中下手机占高 55%，宝石悬于手机上沿
- 16:9：左 40% 大字与数据，右 60% 手机，宝石位于两者之间作视觉桥
- 1:1：手机居中占 60%，宝石压在右上角

四、素材槽位与音效卡点
- 槽位：S1 今日屏幕时间页｜S2 选择 App 页｜S3 专注计时页｜S4 完成/连续天数页｜G1 宝石 3D 渲染透明 PNG（AI 生成后抠图）
- 音效：0s 低频环境音铺底；每次点击柔和 tick；11.0s 宝石出现玻璃风铃 shimmer；16.0s 收尾单音钢琴

五、投放合规红线
- 不使用 Opal 名称、宝石 IP 与截图，只借鉴“单色 + 里程碑彩色”的节奏；宝石为本品自有视觉
- 不暗示治疗成瘾 / 医疗效果；数字为示意时用真实功能可得数据；不写“免费 / 最快 / 100%”
- 机型严格匹配投放系统（Android 挖孔直屏 / iOS 灵动岛）`,
        imagePrompt: "Vertical 9:16 mobile app ad key visual, 'Monochrome Gem Milestone' style. Pure black OLED background, premium and calm, subtle film grain. Center: an Android smartphone (flat screen, small centered punch-hole camera, thin bezels, not an iPhone), front-facing, showing a minimal black-and-white focus timer UI: a thin ring timer '01:30:00', a small pill 'Focus Mode On', a grey daily screen-time bar chart. Above the phone floats one luminous faceted 3D gemstone with a jewel-tone gradient (violet #7B5CFF to aqua #3EE6D0 to pink #FF9AC8), the only color in the frame. Headline in silver-to-white gradient sans-serif: 'Time well kept.' Lots of negative space, no watermark, no store badges, no gibberish text.",
        videoPrompt: `用 Playwright + HTML5/CSS/SVG 制作「屏幕控制」投放视频（window.renderAt(t) 逐帧 30fps，18s），参考 ref-opal-261228：
1. :root 写入 --bg:#000; --ink:#fff; --sub:#8E8E93; --g1:#7B5CFF; --g2:#3EE6D0; --g3:#FF9AC8。全片黑白，只有 11–14s 宝石出现彩色。
2. 三尺寸独立构图（9:16 1080×1920 / 16:9 1920×1080 / 1:1 1080×1080），按 overview 第三节分别排版，禁止同一版等比缩放。
3. 标题使用 .op-title（银灰→白文字渐变），逐词 blur-in；所有数据 tabular-nums。
4. 手机样机：Android 挖孔直屏（投 iOS 时换灵动岛），真实截图放入 S1–S4 槽位，正面可读，最大倾角 ≤8°。
5. 宝石用 AI 生成的透明 PNG：renderAt 中 p=clamp((t-11)/1.2)，scale=.6+.4*backOut(p)，rotateY=25*p，外发光随 p 增强。
6. 所有 CSS 动画在 renderAt 中统一 document.getAnimations() 暂停并设 currentTime=t*1000，不依赖实时时钟。
7. BGM：舒缓 Ambient / Lo-fi 钢琴，按 Google视频 技能国家分类商用曲库选择，音效按 overview 第四节卡点。
8. 文案本地化后检查长词语种换行；结尾 CTA 停稳 ≥2s。`,
        codeSnippet: `<div class="op-stage">
  <h1 class="op-title">Time well kept.</h1>
  <div class="op-gem"></div>
  <div class="op-phone"><img src="S3_focus.png" alt=""></div>
</div>
<style>
.op-stage{background:#000;color:#fff;font-family:Inter,'Segoe UI',sans-serif}
.op-title{font-weight:600;font-size:72px;letter-spacing:-.02em;background:linear-gradient(180deg,#FFFFFF,#BCBBC0);-webkit-background-clip:text;color:transparent}
.op-gem{width:160px;height:200px;clip-path:polygon(50% 0,100% 30%,100% 70%,50% 100%,0 70%,0 30%);background:conic-gradient(from 200deg,#7B5CFF,#3EE6D0,#FF9AC8,#7B5CFF);filter:drop-shadow(0 0 40px rgba(123,92,255,.6));opacity:0}
</style>
<script>
const clamp = x => Math.min(Math.max(x, 0), 1);
const backOut = x => 1 + 2.6 * Math.pow(x - 1, 3) + 1.6 * Math.pow(x - 1, 2);
window.renderAt = t => {
  const p = clamp((t - 11) / 1.2);
  const gem = document.querySelector('.op-gem');
  gem.style.opacity = p;
  gem.style.transform = 'scale(' + (0.6 + 0.4 * backOut(p)) + ') rotateY(' + (25 * p) + 'deg)';
  document.getAnimations().forEach(a => { a.pause(); a.currentTime = t * 1000; });
};
</script>`
      } },
    { id: "ref-halide-261228", title: "Halide · 模拟仪器相机（水印相机深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["watermark"], url: "https://halide.cam/", image: "assets/research_261228_04.jpg", cover: "linear-gradient(135deg,#1B1C1E,#3a3b3e)", coverTitle: "Halide",
      summary: "专业相机 App Halide 的设计语言：雕刻感大写字体（致敬机身铭文）、拨盘/刻度尺式手势控制、胶片红晕与颗粒。把“时间/GPS 水印”包装成精密仪器读数，适合水印相机做专业可信向投放。",
      prompts: {
        overview: `【参考对象】Halide（halide.cam，Lux Optics）专业相机 App：定制雕刻感字体 Halide Router（致敬徕卡/蔡司机身与镜头铭文）、把物理拨盘转译为滑动手势、胶片模拟（颗粒 / 红晕 halation）、复古说明书式细节。
【适用产品】水印相机（时间 / 日期 / GPS 水印，外勤、工程、旅行记录）。默认 Android 挖孔直屏；投 iOS 时换灵动岛机型。

一、Design & Motion Tokens
- 色彩：石墨底 #1B1C1E（拉丝金属纹理 opacity .15）｜象牙白主字 #EDEAE4｜信号黄 #FFC53D（刻度指针、水印强调条、CTA）｜红晕 #FF5A36（仅快门/定格瞬间）｜辅字 #7D7F84
- 字体：雕刻感大写窄体（可商用替代 Barlow Condensed 600 / Oswald）字距 0.14em；所有读数 JetBrains Mono tabular-nums
- 质感：拉丝金属 + 刻度尺 / 曝光拨盘（每格 6°，主刻度带数字）+ 取景框四角线；快门瞬间白闪 2 帧 + lt-halation
- 动效：拨盘转动用分段 steps（每格 0.06s，模拟咔哒阻尼）+ 末段 power3.out；水印块从左下滑入 0.4s expo.out；GPS 数字滚动 1.0s

二、帧级分镜（18s · 30fps）
- 0.0–2.0s（f0–60）石墨金属底，曝光拨盘从右滑入并“咔哒”逐格转到 09:30；雕刻大写标题 PROOF IN EVERY SHOT 逐字母遮罩揭示
- 2.0–5.0s（f60–150）手机正面推入，取景器显示施工现场；快门键按下 → 白闪 2 帧 + 红晕光
- 5.0–12.0s（f150–360）真实功能演示：水印模板切换（时间 / 日期 / GPS / 项目名）→ 拍摄 → 水印块从左下角滑入；GPS 坐标数字滚动锁定；拨盘随模板切换逐格转动
- 12.0–15.0s（f360–450）照片定格为冲印照片，三条卖点刻度标签（Time / GPS / Project）沿刻度尺依次亮起信号黄
- 15.0–18.0s（f450–540）图标 + 产品名 + 信号黄 CTA，停稳 ≥2s

三、三尺寸独立构图
- 9:16：上标题，中手机占高 55%，下方拨盘只露上半圆横贯底部
- 16:9：左手机，右侧竖向刻度尺 + 三条卖点刻度标签
- 1:1：手机居中占 60%，拨盘作底边弧形

四、素材槽位与音效卡点
- 槽位：S1 取景器实拍（工地 / 外勤 / 旅行）｜S2 水印模板选择页｜S3 带水印成片｜S4 相册/导出页
- 音效：拨盘每格机械咔哒（30ms）；快门机械声 + 2 帧白闪；水印滑入轻纸张摩擦声；15s 收尾低频 hit

五、投放合规红线
- 不使用 Halide 名称、界面截图与字体文件，只借鉴“仪器感 + 雕刻字 + 拨盘”的视觉语言
- 水印时间 / 坐标格式按目标地区本地化；不暗示可伪造时间或位置；“防篡改”须为本品真实功能才可写；不写“100% 防伪 / 最快 / 免费”
- 机型严格匹配投放系统`,
        imagePrompt: "Vertical 9:16 mobile app ad key visual, 'Analog Instrument Camera' style. Dark graphite brushed-metal background with a soft warm halation glow. Center: an Android smartphone (flat screen, small centered punch-hole camera, thin bezels, not an iPhone), front-facing, showing a camera viewfinder of a construction site at golden hour with a clean watermark block at lower-left: '2026-12-28  09:30' and '37.7749° N, 122.4194° W' in white monospace on a translucent dark strip with a yellow accent bar. Below the phone, a large engraved analog exposure dial with tick marks in off-white and signal yellow #FFC53D. Engraved uppercase headline: 'PROOF IN EVERY SHOT'. No watermark logos, no store badges, no gibberish text.",
        videoPrompt: `用 Playwright + HTML5/CSS/SVG 制作「水印相机」投放视频（window.renderAt(t) 逐帧 30fps，18s），参考 ref-halide-261228：
1. :root 写入 --bg:#1B1C1E; --ink:#EDEAE4; --signal:#FFC53D; --halo:#FF5A36; --sub:#7D7F84。信号黄只给指针、水印强调条与 CTA。
2. 三尺寸独立构图（9:16 / 16:9 / 1:1），按 overview 第三节分别排版，禁止同一版等比缩放。
3. 拨盘用 SVG 绘制（每 6° 一格，主刻度带数字），renderAt 中 angle = 6*Math.floor(steps*p) 产生逐格咔哒，末段 power3.out 收住。
4. 手机样机：Android 挖孔直屏（投 iOS 换灵动岛），S1–S4 真实截图正面可读；水印块是截图上的独立 DOM 层，便于本地化日期与坐标格式。
5. 快门帧：白色全屏层 opacity 1→0 用 2 帧，同时给取景器高光加 lt-halation（drop-shadow 红橙）。
6. 所有 CSS 动画在 renderAt 中统一 document.getAnimations() 暂停并设 currentTime=t*1000。
7. BGM：克制的 Lo-fi / Cinematic Minimal，按 Google视频 技能国家分类商用曲库选择；音效按 overview 第四节卡点。`,
        codeSnippet: `<svg class="hd-dial" viewBox="-200 -200 400 400"><g class="hd-ticks"></g><line class="hd-needle" x1="0" y1="-190" x2="0" y2="-150"/></svg>
<div class="hd-wm"><i></i><span>2026-12-28  09:30</span><span class="hd-gps">37.7749° N, 122.4194° W</span></div>
<style>
.hd-dial{width:520px;background:radial-gradient(circle,#2a2b2e,#1B1C1E)}
.hd-ticks line{stroke:#EDEAE4;stroke-width:2}.hd-ticks line.major{stroke-width:3}
.hd-needle{stroke:#FFC53D;stroke-width:4}
.hd-wm{font:500 22px 'JetBrains Mono',monospace;font-variant-numeric:tabular-nums;color:#fff;background:rgba(0,0,0,.45);padding:8px 14px 8px 18px;position:relative}
.hd-wm i{position:absolute;left:0;top:0;bottom:0;width:4px;background:#FFC53D}
</style>
<script>
const g = document.querySelector('.hd-ticks');
for (let a = 0; a < 360; a += 6) {
  const r1 = a % 30 === 0 ? 150 : 165;
  const rad = a * Math.PI / 180;
  const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  l.setAttribute('x1', r1 * Math.sin(rad)); l.setAttribute('y1', -r1 * Math.cos(rad));
  l.setAttribute('x2', 180 * Math.sin(rad)); l.setAttribute('y2', -180 * Math.cos(rad));
  if (a % 30 === 0) l.setAttribute('class', 'major');
  g.appendChild(l);
}
window.renderAt = t => {
  const p = Math.min(Math.max(t / 1.8, 0), 1);
  const steps = 15;
  g.style.transform = 'rotate(' + (-6 * Math.floor(steps * p)) + 'deg)';
  document.getAnimations().forEach(a => { a.pause(); a.currentTime = t * 1000; });
};
</script>`
      } },
    /* ---------- 第 2 期定时调研（2026-12-28）新增 ---------- */
    { id: "ref-headspace-261228", title: "Headspace · 暖橙呼吸光环（屏幕控制深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["screen"], url: "https://www.headspace.com/", image: "assets/research_261228_08.jpg",
      summary: "用 Headspace 标志性的暖杏橙天空 + 同心呼吸太阳光环，先安抚焦虑再切入深靛蓝专注倒计时屏，把“戒刷屏”从说教变成温柔的心理松绑。",
      prompts: {
        overview:
`【参考对象】Headspace 暖橙呼吸插画系统（生产级 S 级深拆 · 概念样图 assets/research_261228_08.jpg）
【适用产品】屏幕控制（Screen Control · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：暖杏橙顶 #FB923C → 柔桃底 #FED7AA | 太阳明黄 #FACC15 | 呼吸光环 rgba(255,255,255,.28) | 屏内深靛蓝 #23256B | 锁屏胶囊白 #F8FAFC
- 字体排版：圆润现代无衬线 Bold 70px（Breathe. Then focus.），行高 1.15，居中留足呼吸感；倒计时数字用等宽居中 84px（tabular-nums）
- 动效参数：太阳同心光环 3 层按 4.0s 正弦呼吸（scale 0.88↔1.14，错相 0.35s）；云朵以 12px/s 缓慢水平漂移；锁屏状态切换 0.45s back.out(1.6)

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.60s｜情绪钩子：暖杏橙背景展开，太阳同心光环缓缓呼气扩张，白色圆润大字「Breathe. Then focus.」错峰浮现
- 2.60–5.50s｜真机登场：Android 挖孔直屏从下方柔和滑入（y +80px→0, power3.out），深靛蓝屏面与暖橙背景形成冷暖焦点对比
- 5.50–12.50s｜真实功能演示：点击开启「Focus mode on」，底部 3 枚应用锁图标依次落锁（scale 0.8→1.08→1），25:00 专注圆环平滑推进
- 12.50–15.80s｜静心收益：背景暖橙微微变柔和，呈现每日节省刷屏时长真实截图卡片，停稳 1.6s
- 15.80–18.00s｜干净定版：产品图标 + 柔和白底深靛蓝 CTA 胶囊，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上 38% 呼吸太阳与云朵 + 中标题 + 下 52% 真机
- 16:9 横版：左 46% 呼吸太阳插画与两行大字，右 54% 真机与 3 枚锁屏状态卡片（严禁小手机缩中间）
- 1:1 方版：左上方太阳光环探入，右下方真机与标题平衡

四、素材槽位与音效卡点
- 槽位 A：本品真实专注计时/锁屏拦截录屏（剪净黑屏启动空帧与系统相册底栏）
- 音效：0.00s 柔和呼气风铃 → 5.60s 轻脆落锁“咔哒” → 温暖低频 Lo-fi / 钢琴 BGM（口播时压低 -60%）

五、投放合规红线
- 严格区分 Android / iOS 机型与商店标识，零跨系统穿帮
- 不承诺医疗/治失眠功效，不写“100% 戒掉手机”等绝对化用语
- 非英语版本 100% 本地化，零英文假卡片残留`,
        imagePrompt:
`Vertical 9:16 mobile app advertising key visual inspired by Headspace mindfulness illustration style. Warm apricot-orange gradient sky (#FB923C to #FED7AA) with a friendly minimalist smiling sun surrounded by concentric translucent breathing halo rings and soft flat clouds. Clean bold rounded white headline "Breathe. Then focus." in the middle. Below, a sleek modern Android punch-hole smartphone front-facing, showing a calm deep indigo (#23256B) focus timer screen with a white circular progress ring reading "25:00", a pill badge "Focus mode on", and three lock icons. Calm, warm, therapeutic, clean vector polish, no watermark, no store badges.`,
        videoPrompt:
`按「Headspace · 暖橙呼吸光环（ref-headspace-261228）」制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩变量锁定：--sky-top:#FB923C; --sky-bot:#FED7AA; --sun:#FACC15; --ui-indigo:#23256B; --ink:#FFFFFF。
2. 开场 0–2.6s 用 mo-breathe-ring 渲染 3 层呼吸同心光环（确定性 sin(t) 驱动），标题用 mo-stagger-up 柔和上浮。
3. 2.6–12.5s 切入本品真实屏幕控制/锁屏专注录屏，落锁按钮配 mo-tap-ripple 与 mo-progress-fill 倒计时圆环。
4. 9:16/16:9/1:1 三尺寸独立重构排版；严格执行 Google视频 技能的 iOS/Android 机型隔离与多语种本地化字体。`,
        codeSnippet:
`<div class="sky">
  <div class="sun"><i class="h3"></i><i class="h2"></i><i class="h1"></i></div>
</div>
<style>
.sky{position:relative;width:1080px;height:1920px;background:linear-gradient(180deg,#FB923C 0%,#FED7AA 100%);overflow:hidden}
.sun{position:absolute;left:50%;top:320px;transform:translate(-50%,-50%)}
.sun i{position:absolute;left:50%;top:50%;border-radius:50%;background:rgba(255,255,255,.26);transform:translate(-50%,-50%)}
.sun .h3{width:460px;height:460px}.sun .h2{width:350px;height:350px}.sun .h1{width:240px;height:240px;background:#FACC15}
</style>
<script>
window.renderAt = t => {
  ['.h1','.h2','.h3'].forEach((sel, i) => {
    const s = 1 + 0.1 * Math.sin((t - i * 0.35) / 4 * Math.PI * 2);
    document.querySelector(sel).style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  });
};
</script>`
      } },
    { id: "ref-broadcast-261228", title: "Broadcast Studio · ON AIR 口播间（提词器深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["prompter"], url: "https://www.descript.com/", image: "assets/research_261228_11.jpg",
      summary: "暗调创作者桌面演播室 + 发光 ON AIR 红灯箱 + 前景横屏提词手机与底部广电红线 Lower Third，直观打爆“看稿不卡壳、直视镜头一条过”痛点。",
      prompts: {
        overview:
`【参考对象】Broadcast Studio ON AIR 创作者口播间视觉范式（生产级 S 级深拆 · 概念样图 assets/research_261228_11.jpg）
【适用产品】提词器（Teleprompter · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：演播室炭灰 #181B22 | 暖钨丝背光 #F59E0B | ON AIR / REC 信号红 #EF4444 | 提词高亮白 #FFFFFF | 未读台词灰 rgba(255,255,255,.42) | 字幕条深底 rgba(15,23,42,.92)
- 字体排版：提词屏内大号清晰无衬线 44–54px（行距 1.35，最多 3 行）；底部 Lower Third 左侧 6px 红竖线 + 粗体白字 58px
- 动效参数：ON AIR 红灯轻微呼吸（opacity .85↔1, 2s）；REC 红点 1s 闪烁；提词文字用 mo-karaoke-fill 逐词点亮向上平滑滚动；Lower Third 用 mo-lower-third 0.45s 滑入

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.50s｜开拍仪式感：ON AIR 灯箱亮起 + 提示音「哔」，博主抬头直视镜头开讲，底部红线 Lower Third 滑出「Look up. Speak naturally.」
- 2.50–6.00s｜前景提词特写：前景脚架上的手机屏幕清晰滚动台词，当前句纯白点亮、前后句柔灰，右侧 ● REC 闪烁
- 6.00–13.00s｜真实功能演示：切入本品真实提词录制界面，展示语速滑块调节、字号/透明度设置与跟读滚动效果
- 13.00–15.80s｜一条过成果：切回博主自信收尾表情，叠加简短核心卖点条幅
- 15.80–18.00s｜干净定版：产品图标 + 信号红点 CTA，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上 ON AIR 灯箱 + 中博主半身 + 下前景横置提词手机 + 底部 Lower Third
- 16:9 横版：左 52% 博主口播实拍与 ON AIR 灯箱，右 48% 放大提词器真机 UI 与速度控制面板
- 1:1 方版：博主居中偏上，前景横屏提词手机压在胸前下方，Lower Third 贴底

四、素材槽位与音效卡点
- 槽位 A：真人或高清生成创作者演播室口播素材（眼神直视镜头，光线温暖自然）
- 槽位 B：本品真实提词器滚动与速度调节录屏
- 音效：0.10s 演播室提示音 → 自然人声口播（清晰无回声）→ 轻快节拍背景乐压低至 -62%

五、投放合规红线
- 手机外观严格按目标系统匹配 Android 挖孔直屏或 iPhone 机型
- 提词屏幕与底部 Lower Third 文案必须 100% 本地化为目标语言，严禁非英语版残留英文台词`,
        imagePrompt:
`Vertical 9:16 creator studio advertising key visual for a teleprompter app. Warm dark acoustic-paneled studio with a glowing red "ON AIR" lightbox on the back wall, soft warm tungsten practical lamps and a boom mic. A friendly presenter sits at a wooden desk smiling directly into the camera. In the foreground on a mini tripod sits a landscape Android smartphone displaying clean teleprompter text ("Welcome back everyone. / Today I'm sharing my / favorite studio setup.") with the middle line bright white, a red "REC" dot, and a speed slider. At the bottom, a broadcast lower-third bar with a red vertical accent stripe reads "Look up. Speak naturally." Cinematic studio lighting, sharp focus, no watermark.`,
        videoPrompt:
`按「Broadcast Studio · ON AIR 口播间（ref-broadcast-261228）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--studio:#181B22; --amber:#F59E0B; --rec:#EF4444; --ink:#FFFFFF。
2. 底部标题与卖点统一使用 mo-lower-third 广电红竖线滑入；提词文字滚动使用 mo-karaoke-fill 逐词点亮，确保节奏对齐口播。
3. 9:16/16:9/1:1 三尺寸独立重构构图；严格执行 Google视频 技能的系统隔离与多语种本地化（台词与 Lower Third 均 100% 本地化）。`,
        codeSnippet:
`<div class="lt"><span class="stripe"></span><div class="panel">Look up. Speak naturally.</div></div>
<style>
.lt{display:flex;align-items:stretch;height:110px}
.stripe{width:12px;background:#EF4444;transform-origin:top}
.panel{flex:1;background:rgba(15,23,42,.92);color:#F8FAFC;font:800 44px/110px 'Segoe UI',sans-serif;padding:0 32px}
</style>
<script>
const clamp = (v,a=0,b=1) => Math.max(a, Math.min(b, v));
window.renderAt = t => {
  const s = clamp(t / 0.25);
  const p = 1 - Math.pow(1 - clamp((t - 0.15) / 0.45), 3);
  document.querySelector('.stripe').style.transform = 'scaleY(' + s + ')';
  document.querySelector('.panel').style.clipPath = 'inset(0 ' + (100 * (1 - p)) + '% 0 0)';
};
</script>`
      } },
    /* ---------- 第 3 期定时调研（2026-12-28）新增 ---------- */
    { id: "ref-arc-frame-261228", title: "Arc · 噪点渐变风景画框（屏幕控制深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["screen"], url: "https://arc.net/", cover: "radial-gradient(circle at 28% 28%,#8B7CF6,transparent 55%),radial-gradient(circle at 75% 75%,#FBCFE8,transparent 55%),#FAF6F0", coverTitle: "Arc Frame",
      summary: "暖米白纸感外框套住柔雾噪点渐变画布（丁香紫→暖桃粉），把“减少刷屏”包装成给自己留一块安静的风景画框，极度耐看且无说教感。",
      prompts: {
        overview:
`【参考对象】Arc Browser 噪点渐变画框设计系统（生产级 S 级深拆 · 样图待补生）
【适用产品】屏幕控制（Screen Control · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：纸感外框 #FAF6F0 | 渐变色团 丁香紫 #8B7CF6 / 柔粉 #FBCFE8 / 暖杏 #FDE68A | 磨砂面板 rgba(255,255,255,.65) | 深炭主字 #1F2937
- 纹理质感：全画布叠加 SVG feTurbulence 细腻胶片噪点（opacity .06），消除渐变色带，赋予纸张打印触感
- 几何圆角：内画框 28px，悬浮玻璃卡 16px，状态胶囊 999px
- 动效参数：背景两团柔光 8s 缓慢漂移；磨砂卡片 0.55s power3.out 错峰浮入；噪点每 2 帧微移

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.50s｜画框呼吸开场：米白外框内缩显出噪点渐变画布，眉标「QUIET SPACE」与主标题「Calm your screen.」失焦渐清（mo-blur-in）
- 2.50–5.50s｜真机与玻璃卡登场：正面真机柔和浮入，两侧弹出 2 张磨砂半透明状态卡（Social Apps Paused / 1h 45m saved today）
- 5.50–12.50s｜真实功能演示：演示本品一键开启专注时段、屏蔽分心应用与定时解锁真实录屏
- 12.50–15.80s｜安静收益定格：画布渐变色调柔和变暖，展示今日节省刷屏时长汇总
- 15.80–18.00s｜干净定版：磨砂玻璃 CTA 胶囊 + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：四周留 36px 暖米白画框，上标题、中真机、下两张磨砂状态卡
- 16:9 横版：暖米白画框内左 45% 标题与两张错层磨砂卡，右 55% 真机演示
- 1:1 方版：画框居中，真机靠右，左侧堆叠标题与单张磨砂卡

四、素材槽位与音效卡点
- 槽位 A：本品真实专注时段与拦截开关录屏（剪净空帧与系统相册底栏）
- 音效：0.00s 柔和白噪音/纸张轻翻 → 5.60s 轻柔开关滴答声 → 舒缓环境电子乐（人声时压低 -62%）

五、投放合规红线
- 严格区分 Android 挖孔直屏与 iPhone 机型及对应商店标识
- 非英语版本 100% 本地化，磨砂状态卡严禁残留英文`,
        imagePrompt:
`Vertical 9:16 mobile app advertising key visual inspired by Arc Browser's grainy gradient frame aesthetic. Warm paper off-white outer border (#FAF6F0) framing an inner rounded atmospheric canvas filled with a soft periwinkle-violet to warm peach gradient bloom (#8B7CF6, #C4B5FD, #FBCFE8, #FDE68A) overlaid with fine 35mm film grain. Clean dark charcoal sans-serif headline "Calm your screen." at top. Below, a front-facing modern Android punch-hole smartphone showing a serene Screen Control focus timer UI, flanked by two translucent frosted-glass cards ("Social Apps Paused", "1h 45m saved today"). Airy, calm, no watermark, no store badges.`,
        videoPrompt:
`按「Arc · 噪点渐变风景画框（ref-arc-frame-261228）」制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 外层留白画框 #FAF6F0，内层 .arc-canvas 放柔光渐变 + SVG 噪点叠加层。
2. 标题用 mo-blur-in，两张磨砂状态卡用 mo-stagger-up + cam-parallax 视差浮动。
3. 9:16/16:9/1:1 独立重构布局；严格执行 Google视频 技能的机型隔离与本地化字体。`,
        codeSnippet:
`<div class="frame"><div class="canvas"><div class="bloom"></div><div class="panel">Social Apps Paused</div></div></div>
<style>
.frame{background:#FAF6F0;padding:36px;width:1080px;height:1920px;box-sizing:border-box}
.canvas{position:relative;width:100%;height:100%;border-radius:32px;overflow:hidden;background:#F3E8FF}
.bloom{position:absolute;inset:-30%;background:radial-gradient(circle at 30% 30%,rgba(139,124,246,.55),transparent 45%),radial-gradient(circle at 75% 75%,rgba(251,207,232,.75),transparent 50%);filter:blur(70px)}
.panel{position:relative;z-index:2;background:rgba(255,255,255,.65);backdrop-filter:blur(22px);border:1px solid rgba(255,255,255,.7);border-radius:20px;padding:24px 32px;color:#1F2937}
</style>`
      } },
    { id: "ref-alltrails-topo-261228", title: "AllTrails · 等高线地形图鉴（水印相机深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["watermark"], url: "https://www.alltrails.com/", cover: "linear-gradient(150deg,#2D4F3E,#1B3B2B)", coverTitle: "Topo Field",
      summary: "羊皮纸等高线地形底图 + 醒目户外橙路线（白边描线）+ 海拔剖面小卡，把水印相机的 GPS 经纬度与海拔时间戳做成硬核户外/外勤地图实证。",
      prompts: {
        overview:
`【参考对象】AllTrails 等高线地形地图与户外 UI 设计语言（生产级 S 级深拆 · 样图待补生）
【适用产品】水印相机（Timestamp Camera · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：羊皮纸沙底 #F3EDE2 | 细等高线陶褐 rgba(139,94,60,.28) | 深松林绿主字 #1B3B2B | 户外安全橙路线 #E4572E（外包 3px 白边） | 悬浮白卡 #FBF9F1
- 字体排版：粗体窄无衬线主标题（PROOF ON EVERY TRAIL.），海拔/坐标/时间采用等宽数字（ELEV 1,420M · 37.8651°N）
- 动效参数：户外橙路线用 SVG stroke-dashoffset 沿地形轨迹绘制（1.2s, power2.out）；坐标锚点弹出（mo-spring-pop）；右下角海拔剖面图同步高亮当前落点

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.60s｜路线绘制开场：羊皮纸等高线底图缓慢推移，一道带白边的户外橙轨迹线穿过地形，终点弹出定位图钉与标题「PROOF ON EVERY TRAIL.」
- 2.60–5.50s｜真机切入：正面真机浮现，满屏展示高清白天户外/外勤实拍照片 + 左下角清晰时间/GPS/海拔水印
- 5.50–12.50s｜真实功能演示：切入本品真实拍照与水印模板切换录屏（日期、经纬度、地图小窗、海拔），右下角悬浮海拔剖面小卡同步联动
- 12.50–15.80s｜水印防伪特写：局部推近 1.8× 展示时间与 GPS 坐标读数，停稳 1.6s
- 15.80–18.00s｜干净定版：户外安全橙 CTA 胶囊 + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：等高线全屏底，上主标题与海拔徽章，下真机 + 右下角海拔剖面悬浮卡
- 16:9 横版：左 48% 等高线轨迹动态绘制与标题/海拔剖面卡，右 52% 真机实拍水印演示
- 1:1 方版：轨迹线绕过真机外侧，左上标题、右下海拔小卡

四、素材槽位与音效卡点
- 槽位 A：白天户外徒步/工程巡检/外勤打卡高清实拍（无第三方水印）
- 槽位 B：本品真实拍照落印时间与 GPS 地图水印录屏
- 音效：0.40s 地图定位轻脆提示音 → 5.80s 真实机械快门喀嚓声 → 轻快明朗民谣/吉他商用 BGM

五、投放合规红线
- 严禁跨系统穿帮（Android / iOS 机型与商店标识严格隔离）
- 经纬度、日期格式与文案 100% 本地化匹配目标投放地区`,
        imagePrompt:
`Vertical 9:16 mobile app advertising key visual inspired by AllTrails topographic contour map and outdoor field guide aesthetic. Warm parchment sand (#F3EDE2) background with delicate terracotta topographic contour lines, subtle sage-green hill shading, and a vivid outdoor orange (#E4572E) trail line with white casing. Bold condensed dark pine-green (#1B3B2B) headline "PROOF ON EVERY TRAIL." and monospace badge "ELEV 1,420M · GPS VERIFIED". Below, a front-facing Android punch-hole phone showing a crisp daytime mountain trail photo with bottom-left timestamp and GPS coordinates watermark, plus a floating off-white rounded elevation profile mini-card. Clean, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「AllTrails · 等高线地形图鉴（ref-alltrails-topo-261228）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩变量锁定：--sand:#F3EDE2; --pine:#1B3B2B; --trail:#E4572E; --card:#FBF9F1。
2. 背景放 SVG 等高线 + 双层轨迹 path（底层 10px 纯白、上层 5px #E4572E），在 renderAt(t) 用 strokeDashoffset 绘制轨迹。
3. 坐标与海拔数字使用 mo-number-roll，局部水印特写用 cam-push-in。
4. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<svg viewBox="0 0 1080 1920" style="background:#F3EDE2">
  <path id="casing" d="M120 1500 C320 1200, 760 1100, 880 620" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
  <path id="trail"  d="M120 1500 C320 1200, 760 1100, 880 620" fill="none" stroke="#E4572E" stroke-width="7" stroke-linecap="round"/>
</svg>
<script>
const L = document.getElementById('trail').getTotalLength();
['casing','trail'].forEach(id => { const p = document.getElementById(id); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
window.renderAt = t => {
  const k = Math.max(0, Math.min(1, t / 1.2));
  const off = L * (1 - (1 - Math.pow(1 - k, 3)));
  ['casing','trail'].forEach(id => document.getElementById(id).style.strokeDashoffset = off);
};
</script>`
      } },
    /* ---------- 第 4 期定时调研（2026-12-28）新增 ---------- */
    { id: "ref-locket-widget-261228", title: "Locket · 桌面小组件墙（情侣倒数日深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["couple"], url: "https://locket.camera/", image: "assets/research_261228_15.jpg",
      summary: "复刻 Locket Widget 爆款买量心法：柔光黄昏虚化壁纸 + 真实解锁主屏大尺寸合照倒数日小组件 + 纪念日胶囊与爱心气泡，直击“每天解锁手机第一眼就看见彼此”。",
      prompts: {
        overview:
`【参考对象】Locket Widget 桌面实拍小组件爆款视觉范式（生产级 S 级深拆 · 概念样图 assets/research_261228_15.jpg）
【适用产品】情侣倒数日（Couple Countdown · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：黄昏暖粉→奶油杏虚化背景 #E6A999 → #FBE7C6 | 标题纯白 #FFFFFF（配柔阴影） | 磨砂胶囊 rgba(255,255,255,.35) | 爱心红 #EF4444
- 字体排版：圆润亲和无衬线 Bold 68px（Right on your home screen.）；小组件内天数用大号等宽粗体 52px（520 Days Together）
- 几何圆角：大合照小组件 28px，纪念日胶囊 16px，爱心徽章 999px
- 动效参数：手机解锁瞬间小组件弹性弹出（mo-spring-pop, back.out(1.8)）；右上角爱心气泡 0.25s 延迟弹出并轻幅呼吸；天数滚动定格（mo-number-roll）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜解锁钩子：柔暖黄昏壁纸展开，标题「Right on your home screen.」轻盈上浮，手机亮屏
- 2.40–5.50s｜小组件落位：桌面大号情侣合照倒数日小组件弹性落位，右上角弹出爱心表情徽章，下方浮出「Anniversary · 12d」磨砂胶囊
- 5.50–12.50s｜真实功能演示：切入本品真实小组件添加、照片更换与纪念日提醒录屏，天数从 515 滚动定格到 520
- 12.50–15.80s｜多样式小组件叠放：展示 2–3 种不同尺寸/配色桌面小组件预览（mo-card-stack）
- 15.80–18.00s｜温暖定版：产品图标 + 奶油白底暖棕字 CTA 胶囊，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上居中大标题，下大尺寸真机主屏 + 跨机框悬浮爱心徽章
- 16:9 横版：左 46% 标题与 2 枚放大独立小组件样卡，右 54% 真机主屏实演
- 1:1 方版：真机略靠下居中，标题跨顶，爱心徽章贴右上角

四、素材槽位与音效卡点
- 槽位 A：自然生活感双人合照（避免过度精修影楼风，越像日常自拍转化越高）
- 槽位 B：本品真实添加桌面小组件与纪念日设置录屏
- 音效：2.45s 轻脆气泡弹出“啵”一声 → 温暖原声吉他/轻流行商用 BGM（人声口播时压低 -62%）

五、投放合规红线
- 严格区分 Android 主屏/挖孔直屏与 iPhone 主屏/灵动岛样式，严禁跨系统图标穿帮
- 所有小组件文字、天数单位与胶囊文案 100% 本地化为目标语种`,
        imagePrompt:
`Vertical 9:16 mobile app advertising key visual inspired by Locket Widget home screen photo widget aesthetic. Softly blurred warm golden-hour pastel bokeh background, friendly rounded white headline "Right on your home screen." at top. Below, a front-facing modern Android punch-hole smartphone showing a clean home screen featuring a large rounded Couple Countdown photo widget with a candid smiling couple selfie reading "520 Days Together", a translucent frosted pill widget "Anniversary · 12d" underneath, and a floating rounded heart reaction badge overlapping the top-right corner of the phone. Warm, authentic, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「Locket · 桌面小组件墙（ref-locket-widget-261228）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 背景采用暖粉→暖杏柔和渐变 + 轻微缓慢漂移光斑（cam-slow-drift）。
2. 主屏小组件入场用 mo-spring-pop，天数计数用 mo-number-roll，多款小组件展示用 mo-card-stack。
3. 9:16/16:9/1:1 三尺寸独立排版；严格遵守 Google视频 技能的 iOS/Android 机型隔离与多语种本地化。`,
        codeSnippet:
`<div class="widget"><img src="couple.jpg"><div class="cap"><b>520</b> Days Together</div></div>
<style>
.widget{position:relative;width:420px;height:420px;border-radius:36px;overflow:hidden;box-shadow:0 24px 48px rgba(120,53,15,.22)}
.widget img{width:100%;height:100%;object-fit:cover}
.widget .cap{position:absolute;left:20px;bottom:20px;color:#fff;font:700 26px 'Segoe UI',sans-serif;text-shadow:0 2px 12px rgba(0,0,0,.45)}
.widget b{font-size:44px;font-variant-numeric:tabular-nums}
</style>`
      } },
    { id: "ref-notion-script-261228", title: "iA Writer × Notion · 奶油稿纸马克笔（提词器深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-28", products: ["prompter"], url: "https://ia.net/writer", image: "assets/research_261228_17.jpg",
      summary: "把 iA Writer 专注模式与 Notion 奶油稿纸美学搬进提词器：未读行柔灰退让、当前朗读句被柔和荧光黄马克笔划过高亮，打造知识博主最爱的亮色极简口播质感。",
      prompts: {
        overview:
`【参考对象】iA Writer Focus Mode × Notion 奶油稿纸极简排版（生产级 S 级深拆 · 概念样图 assets/research_261228_17.jpg）
【适用产品】提词器（Teleprompter · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：奶油稿纸底 #FAF9F5 | 稿纸横线 rgba(31,41,55,.08) | 激活句墨黑 #1F2937 | 马克笔荧光黄 #FEF08A | 上下未读灰 #9CA3AF
- 字体排版：经典人文衬线（Georgia / 思源宋体）用于台词与主标题（54px，行高 1.45），底部倍速滑块（1.0x）与进度时长（00:42）用简洁无衬线
- 动效参数：当前句背后马克笔从左到右刷出（mo-marker-highlight, 0.55s power3.out）；换句时整段稿纸平滑上推 1 行（0.4s power2.inOut），上一句渐淡至 #9CA3AF

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.60s｜稿纸聚焦钩子：奶油横线稿纸铺满画面，三行文字浮现，中行「Speak with total clarity.」背后刷出荧光黄马克笔高亮（mo-marker-highlight）
- 2.60–5.50s｜真机轻盈落位：哑光黑 Android 挖孔直屏居中上浮，屏内亮色提词器与背景稿纸视觉统一，当前句高亮清晰可读
- 5.50–12.50s｜真实功能演示：切入本品真实提词滚动、1.0x→1.4x 语速滑块调节与悬浮窗录制录屏
- 12.50–15.80s｜自然节奏定格：屏幕外呼应亮起一句简短痛点解决金句（马克笔划过）停稳 1.6s
- 15.80–18.00s｜干净定版：墨黑胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上三行专注模式大字（中行马克笔高亮），下居中真机亮色提词 UI
- 16:9 横版：左 48% 奶油横线稿纸与三行专注高亮大字，右 52% 真机与语速控制条放大卡
- 1:1 方版：上两行聚焦大字，下真机居中

四、素材槽位与音效卡点
- 槽位 A：本品真实浅色/常规提词器滚动与速度滑块调节录屏
- 音效：0.45s 轻柔马克笔沙沙划纸声 → 自然从容人声口播 → 轻快知性钢琴/Lo-fi 商用 BGM（压低 -62%）

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识
- 稿纸三行标题与手机屏内提词文本 100% 本地化为目标语种，严禁非英语版残留英文台词`,
        imagePrompt:
`Vertical 9:16 editorial mobile app advertising key visual inspired by iA Writer and Notion Focus Mode on warm cream ruled manuscript paper (#FAF9F5). Top area shows three lines of serif typography: the top and bottom lines softly dimmed in light grey, while the middle active line "Speak with total clarity." is highlighted behind by a pastel yellow marker stroke (#FEF08A) in dark charcoal ink. Below sits a front-facing matte-black Android punch-hole smartphone displaying a clean light-mode Teleprompter UI with yellow-highlighted active script text and a minimalist 1.0x speed slider at bottom. Crisp readable text, no watermark, no store badges.`,
        videoPrompt:
`按「iA Writer × Notion · 奶油稿纸马克笔（ref-notion-script-261228）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 背景锁定奶油纸底 #FAF9F5 + 水平 1px 淡灰横线；高亮色固定荧光黄 #FEF08A。
2. 核心动效使用 mo-marker-highlight（从左到右刷出荧光黄底色），上下未读句透明度降至 0.42。
3. 9:16/16:9/1:1 三尺寸独立排版；严格遵守 Google视频 技能的机型隔离与多语种本地化字体规范。`,
        codeSnippet:
`<div class="paper"><p class="dim">Every pause shapes the story.</p><p class="act"><span>Stay present with every word.</span></p><p class="dim">The audience listens to your rhythm.</p></div>
<style>
.paper{background:#FAF9F5;background-image:repeating-linear-gradient(180deg,transparent 0 71px,rgba(31,41,55,.07) 71px 72px);font:700 44px/72px Georgia,serif;padding:60px}
.dim{color:#9CA3AF}.act span{position:relative;color:#1F2937;padding:4px 8px}
.act span::before{content:'';position:absolute;inset:4px 0;background:#FEF08A;z-index:-1;transform-origin:left;transform:scaleX(var(--p,1))}
</style>`
      } },
    /* ---------- 第 5 期定时调研（2026-12-29）新增 ---------- */
    { id: "ref-mapbox-sat-261229", title: "Mapbox · 卫星遥感定位图（水印相机深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 5, products: ["watermark"], url: "https://www.mapbox.com/", cover: "radial-gradient(circle at 60% 45%,rgba(34,211,238,.25),transparent 50%),linear-gradient(150deg,#0C1A2A,#102A3A)", coverTitle: "SAT-LOCK GPS",
      summary: "高空俯瞰卫星遥感底图 + 细白经纬网格 + 电光青 GPS 十字准星锁定，把水印相机的定位与时间戳做出卫星级防伪可信度。",
      prompts: {
        overview:
`【参考对象】Mapbox 高空卫星遥感地图与 GPS 落点锁定 UI（生产级 S 级深拆 · 样图待补生）
【适用产品】水印相机（Timestamp Camera · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：深海卫星暗底 #0C1A2A | 细经纬白线 rgba(255,255,255,.16) | 锁定准星电光青 #22D3EE | 主字纯白 #FFFFFF | 校验绿标 #10B981
- 字体排版：锐利粗体大写主标题（EXACT PLACE. EXACT TIME.）+ 等宽青色坐标眉标（SAT-LOCK // 31.2304°N 121.4737°E）
- 动效参数：高空卫星图从 1.35× 缓推锁定目标点（cam-push-in, 1.4s power3.out）；电光青十字准星缩紧脉冲 2 次；右下角真实水印照片滑入定格

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.60s｜卫星锁点开场：俯瞰卫星底图与经纬网格推进，电光青准星锁定坐标点，主标题「EXACT PLACE. EXACT TIME.」亮起
- 2.60–5.50s｜真机叠落：Android 居中挖孔直屏居中浮现，展示清晰白天户外/外勤实拍与左下角卫星小地图+时间戳水印
- 5.50–12.50s｜真实功能演示：切入本品真实拍照落印时间、经纬度、地址与地图小窗录屏
- 12.50–15.80s｜水印局部核验：推近 1.8× 展示经纬度与 Verified GPS 时间戳停稳 1.6s
- 15.80–18.00s｜干净定版：电光青描边 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：全屏卫星经纬网格底，上标题与坐标眉标，下真机居中
- 16:9 横版：左 50% 卫星地图坐标锁定与标题，右 50% 真机拍照水印演示
- 1:1 方版：准星位于左上，真机居中偏右

四、素材槽位与音效卡点
- 槽位 A：高清卫星/航拍俯瞰底图（无第三方地图 Logo）
- 槽位 B：本品真实拍照落印时间与地图水印录屏
- 音效：0.40s 清脆雷达/GPS 锁定滴答声 → 5.80s 机械快门声 → 科技感明快节奏商用 BGM

五、投放合规红线
- 严格区分 Android / iOS 机型与商店标识，零跨系统穿帮
- 坐标、时间格式与文案 100% 本地化匹配目标地区`,
        imagePrompt:
`Vertical 9:16 mobile app advertising key visual inspired by Mapbox high-altitude satellite reconnaissance map aesthetic. Crisp top-down aerial satellite terrain photography overlaid with a fine white latitude/longitude coordinate grid and a glowing electric-cyan (#22D3EE) GPS crosshair pin. Bold white headline "EXACT PLACE. EXACT TIME." with monospace cyan eyebrow "SAT-LOCK // 31.2304°N 121.4737°E". Below, a front-facing Android punch-hole smartphone hovering over the map displaying a crisp daytime outdoor photo with a bottom-left mini satellite map + timestamp and GPS watermark. Sharp, trustworthy, no watermark, no store badges.`,
        videoPrompt:
`按「Mapbox · 卫星遥感定位图（ref-mapbox-sat-261229）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--sat:#0C1A2A; --cyan:#22D3EE; --ink:#FFFFFF。
2. 背景卫星图配合经纬网格做 cam-push-in 缓推锁点，准星用 mo-orbit 脉冲环，坐标数字用 mo-number-roll。
3. 9:16/16:9/1:1 独立重构布局；严格执行 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="sat"><div class="grid"></div><div class="pin"></div></div>
<style>
.sat{position:relative;width:1080px;height:1920px;background:#0C1A2A;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px);background-size:90px 90px}
.pin{position:absolute;left:50%;top:42%;width:24px;height:24px;margin:-12px;border-radius:50%;background:#22D3EE;box-shadow:0 0 0 12px rgba(34,211,238,.25),0 0 32px #22D3EE}
</style>`
      } },
    { id: "ref-teleprompter-cue-261229", title: "Keynote · 演讲台洁白手卡（提词器深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 5, products: ["prompter"], url: "https://www.ted.com/", cover: "radial-gradient(60% 50% at 50% 0%,rgba(56,189,248,.22),transparent 70%),#0B1528", coverTitle: "KEYNOTE CUE",
      summary: "深海午夜蓝舞台底 + 悬浮高对比洁白演讲手卡 + 顶部阅读细进度条，沉稳权威的商业/职场/知识口播范式。",
      prompts: {
        overview:
`【参考对象】Keynote / TED 演讲台手卡视觉范式（生产级 S 级深拆 · 样图待补生）
【适用产品】提词器（Teleprompter · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：午夜舞台蓝 #0B1528 | 顶部聚光 rgba(56,189,248,.22) | 洁白演讲手卡 #FFFFFF | 墨黑超大台词 #0F172A | 进度高亮蓝 #2563EB
- 字体排版：大号易读无衬线台词 46–56px（行距 1.4，高对比）；眉标「KEYNOTE CUE CARD」大写字距 0.14em
- 动效参数：洁白手卡如翻页般从下方轻柔上浮（mo-card-stack, 0.55s power3.out）；顶部细进度条平滑推进；当前句逐词平滑加深

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜舞台聚光开场：午夜蓝舞台顶部柔光亮起，主标题「Deliver like a pro.」利落上浮
- 2.40–5.50s｜手卡与真机联袂：洁白演讲手卡在背后微倾托底，前景真机展示高对比白底提词界面与 1.0x 语速条
- 5.50–12.50s｜真实功能演示：演示本品真实台词导入、倍速调节与清晰滚动提词录屏
- 12.50–15.80s｜专业从容成果：三张手卡优雅堆叠展示多场景（汇报/课程/口播）
- 15.80–18.00s｜稳重定版：皇家蓝胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上舞台标题，中洁白手卡与真机前后错层
- 16:9 横版：左 46% 标题与两张错层演讲手卡，右 54% 真机大屏提词演示
- 1:1 方版：标题贴顶，手卡与真机居中错层

四、素材槽位与音效卡点
- 槽位 A：本品真实提词滚动与语速设置录屏
- 音效：柔和翻卡纸张声 → 沉稳清晰人声口播 → 现代商业轻电子商用 BGM（压低 -62%）

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识
- 手卡台词与界面文案 100% 本地化为目标语种`,
        imagePrompt:
`Vertical 9:16 executive Keynote stage cue-card mobile app advertising key visual on deep midnight navy blue (#0B1528) with a soft top stage spotlight. Crisp white headline "Deliver like a pro." with sky-blue eyebrow "KEYNOTE CUE CARD". Center features a floating pure-white speaker cue card layered cleanly behind a front-facing Android punch-hole smartphone displaying a high-contrast clean white Teleprompter UI with large readable text, slim blue reading progress bar, and "1.0x" pace indicator. Authoritative, clean, no watermark, no store badges.`,
        videoPrompt:
`按「Keynote · 演讲台洁白手卡（ref-teleprompter-cue-261229）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 背景锁定午夜蓝 #0B1528 + 顶部聚光（lt-spotlight）；手卡锁定纯白 #FFFFFF + 大柔阴影（lt-soft-shadow）。
2. 手卡切换用 mo-card-stack，台词进度用 mo-progress-fill 与 mo-karaoke-fill。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="cue"><div class="bar"><i style="width:62%"></i></div><p>Welcome everyone, today we launch our biggest update.</p></div>
<style>
.cue{background:#fff;color:#0F172A;border-radius:28px;padding:44px;box-shadow:0 30px 60px rgba(0,0,0,.45);font:700 42px/1.4 'Segoe UI',sans-serif}
.bar{height:8px;background:#E2E8F0;border-radius:999px;overflow:hidden;margin-bottom:28px}.bar i{display:block;height:100%;background:#2563EB}
</style>`
      } },
    /* ---------- 第 6 期定时调研（2026-12-29 · 全亮彩专场）新增 ---------- */
    { id: "ref-coastal-postcard-261229", title: "夏日海岸明信片 · 航空邮戳（水印相机深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 6, products: ["watermark"], url: "https://dribbble.com/tags/postcard-design", image: "assets/research_261229_10.jpg",
      summary: "阳光象牙白航空明信片底 + 地中海蔚蓝航空条纹边框 + 暖橘波浪邮戳，把水印相机的时间/地点戳做出明亮治愈的旅行打卡明信片质感。",
      prompts: {
        overview:
`【参考对象】夏日海岸航空明信片与邮戳视觉范式（生产级 S 级深拆 · 概念样图 assets/research_261229_10.jpg）
【适用产品】水印相机（Timestamp Camera · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：阳光象牙纸 #FFFBF0 | 地中海蔚蓝 #0284C7 | 深海蓝主字 #0369A1 | 活力橘邮戳 #F97316 | 棕榈叶影 rgba(3,105,161,.08)
- 字体排版：明朗粗体海蓝主标题（STAMP EVERY JOURNEY.）+ 暖橘眉标（LIVE TIME & PLACE）+ 邮戳等宽日期（DEC 29 · GPS）
- 动效参数：暖橘邮戳从 1.4× 盖章落定（mo-spring-pop, 0.35s）；棕榈叶影缓慢轻摆；照片水印随快门清脆落印

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜邮戳盖章开场：象牙白航空明信片展开，暖橘波浪邮戳「咚」一声盖下，海蓝大字浮现
- 2.40–5.50s｜真机旅行实拍：银色 Android 挖孔直屏升起，满屏展示明媚海岸/户外旅行实拍 + 清爽白橘时间戳与地点水印
- 5.50–12.50s｜真实功能演示：切入本品真实拍照落印时间、地点名称与经纬度水印模板切换录屏
- 12.50–15.80s｜明信片水印特写：推近 1.8× 展示时间与地点水印细节停稳 1.6s
- 15.80–18.00s｜阳光定版：海蓝底白字 CTA 胶囊 + 邮戳装饰，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：四周蔚蓝航空边框，上标题与橘色邮戳，下真机实拍居中
- 16:9 横版：左 46% 明信片大字、邮戳与棕榈叶影，右 54% 真机旅行拍照演示
- 1:1 方版：航空边框包边，上字下机紧凑平衡

四、素材槽位与音效卡点
- 槽位 A：阳光明媚的海岸/城市/户外旅行高清实拍（无第三方水印）
- 槽位 B：本品真实拍照落印时间与地点水印录屏
- 音效：0.35s 实体邮戳盖章声 → 5.60s 清脆快门声 → 轻快夏日吉他/热带流行商用 BGM

五、投放合规红线
- 严格区分 Android / iOS 机型与商店标识
- 邮戳文字、日期格式与地点水印 100% 本地化匹配目标投放国家`,
        imagePrompt:
`Vertical 9:16 bright sunlit coastal summer postcard mobile app ad on ivory postcard paper (#FFFBF0) with Mediterranean azure-blue airmail border stripes, palm shadows, a cheerful tangerine-orange wavy postmark "DEC 29 · GPS", ocean-blue headline "STAMP EVERY JOURNEY.", and a silver Android punch-hole phone displaying a sunlit coastal travel photo with clean white-and-orange timestamp & GPS watermark. Sunny, fresh, no watermark, no store badges.`,
        videoPrompt:
`按「夏日海岸明信片 · 航空邮戳（ref-coastal-postcard-261229）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--paper:#FFFBF0; --azure:#0284C7; --deep:#0369A1; --orange:#F97316。
2. 邮戳入场用 mo-spring-pop 模拟盖章，棕榈叶影用 lt-dappled 慢摆，水印特写用 cam-push-in。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="postcard"><span class="postmark">DEC 29 · GPS</span></div>
<style>
.postcard{background:#FFFBF0;border:14px solid transparent;border-image:repeating-linear-gradient(135deg,#0284C7 0 18px,#FFFBF0 18px 30px,#F97316 30px 48px,#FFFBF0 48px 60px) 14}
.postmark{display:inline-block;border:2.5px solid #F97316;color:#F97316;border-radius:999px;padding:6px 16px;font:800 18px monospace;transform:rotate(-8deg)}
</style>`
      } },
    { id: "ref-mint-studio-261229", title: "薄荷清爽效率 · 柑橘橙口播间（提词器深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 6, products: ["prompter"], url: "https://dribbble.com/tags/mint-ui", image: "assets/research_261229_11.jpg",
      summary: "打破提词器全是暗黑演播室的刻板印象：清新薄荷绿画布 + 纯白悬浮状态卡 + 柑橘橙高亮当前词，阳光自然的生活/美妆/知识博主口播爆款视觉。",
      prompts: {
        overview:
`【参考对象】薄荷绿 × 柑橘橙亮色创作者工作室 UI 范式（生产级 S 级深拆 · 概念样图 assets/research_261229_11.jpg）
【适用产品】提词器（Teleprompter · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：清爽薄荷绿底 #D1FAE5 | 纯白悬浮卡 #FFFFFF | 深森青主字 #064E3B | 活力柑橘橙高亮 #F97316
- 字体排版：饱满现代无衬线深森青大字（Speak effortlessly.）+ 柑橘橙圆角胶囊眉标（SMART TELEPROMPTER）；屏内白底黑字提词卡 + 橙色逐词高亮
- 动效参数：纯白状态卡（Audio Level / Script #1）错峰弹性弹出（mo-spring-pop）；屏内台词用橙色进度条平滑逐词点亮（mo-karaoke-fill）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜清新亮场开拍：薄荷绿画布展开，柑橘橙胶囊与深森青标题「Speak effortlessly.」轻快弹出
- 2.40–5.50s｜真机与悬浮卡登场：浅银 Android 挖孔直屏浮现，周围弹出「Audio Level: Optimal」「Script: Video Tips #1」两张纯白悬浮卡
- 5.50–12.50s｜真实功能演示：阳光房间内微笑博主直视镜头录制，顶部半透明白卡清晰滚动台词，柑橘橙逐词高亮，底部演示 1.2x 倍速滑块与字号调节
- 12.50–15.80s｜顺滑一条过：成果数据小标签轻弹呼应，停稳 1.6s
- 15.80–18.00s｜元气定版：柑橘橙胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上胶囊眉标与双行大字，中下真机 + 两侧微倾纯白状态卡
- 16:9 横版：左 46% 标题与 3 张纯白特性卡，右 54% 阳光博主真机提词录制演示
- 1:1 方版：标题贴顶，真机居中，两枚白卡分列左右

四、素材槽位与音效卡点
- 槽位 A：明亮自然光室内微笑创作者口播素材（眼神直视镜头）
- 槽位 B：本品真实浅色提词卡片与速度/字号调节录屏
- 音效：轻快清脆 UI 点击声 → 清晰自然人声口播 → 阳光轻快流行/乌克丽丽商用 BGM（压低 -62%）

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识
- 悬浮白卡与提词台词 100% 本地化为目标语种，严禁非英语版残留英文`,
        imagePrompt:
`Vertical 9:16 fresh mint-green and citrus-orange modern creator studio mobile app ad on pastel mint canvas (#D1FAE5) with floating white UI cards and energetic tangerine-orange (#F97316) pills, forest-teal headline "Speak effortlessly." and orange pill "SMART TELEPROMPTER", centered light-silver Android punch-hole phone showing a bright light-mode teleprompter UI with a smiling creator in a sunlit room, white script card with orange active-word highlight and speed bar. Fresh, bright, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「薄荷清爽效率 · 柑橘橙口播间（ref-mint-studio-261229）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--mint:#D1FAE5; --forest:#064E3B; --citrus:#F97316; --card:#FFFFFF。
2. 悬浮状态卡用 mo-spring-pop + cam-parallax，提词高亮用 mo-karaoke-fill（填充色改为 #F97316）。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="mint-stage"><div class="float-card">Script: <b>Video Tips #1</b></div></div>
<style>
.mint-stage{background:#D1FAE5;color:#064E3B;padding:40px}
.float-card{background:#fff;border-radius:18px;padding:18px 24px;box-shadow:0 16px 32px rgba(6,78,59,.1);display:inline-block}
.float-card b{color:#F97316}
</style>`
      } },
    /* ---------- 第 7 期定时调研（2026-12-29 · 个人热点专场）新增 ---------- */
    { id: "ref-eero-mesh-261229", title: "Eero · 纯净信号覆盖球（个人热点深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 7, products: ["hotspot"], url: "https://eero.com/", image: "assets/research_261229_16.jpg",
      summary: "借鉴 Eero / Google Nest Wi-Fi 旗舰硬件纯净美学：纯白到柔冰蓝渐变 + 柔和青蓝同心信号覆盖环 + 极简圆形信号表盘与流量条，传递零掉线的大厂稳定信任感。",
      prompts: {
        overview:
`【参考对象】Eero / Google Nest Wi-Fi 纯净硬件信号美学（生产级 S 级深拆 · 概念样图 assets/research_261229_16.jpg）
【适用产品】个人热点（Personal Hotspot · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：纯净亮白 #FFFFFF → 柔冰蓝 #E0F2FE | 稳定青蓝 #14B8A6 | 主字深海墨 #0F172A | 眉标柔和蓝 #64748B
- 字体排版：克制大气的无衬线主标题（Steady connection. Zero drops.）+ 居中大写眉标（PORTABLE HOTSPOT）；流量读数用清晰无衬线（1.2 GB of 10 GB used）
- 动效参数：背后 4 层青蓝同心覆盖环平滑向外呼吸扩散（lt-signal-ripple, 3.0s sine.inOut）；屏内圆形信号进度弧平滑闭合（mo-progress-fill）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.50s｜纯净开场：纯白到冰蓝画布展开，主标题「Steady connection. Zero drops.」柔和失焦渐清（mo-blur-in）
- 2.50–5.50s｜真机与信号环登场：珍珠白 Android 居中挖孔直屏浮现，背后 4 层青蓝同心信号环依次扩散开来
- 5.50–12.50s｜真实功能演示：切入本品真实一键开启个人热点、稳定连接状态与流量使用条录屏
- 12.50–15.80s｜可控流量定格：局部轻推展示流量条与开关状态，停稳 1.6s
- 15.80–18.00s｜旗舰定版：青蓝胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上居中眉标与双行标题，下真机居中叠在青蓝同心信号环中心
- 16:9 横版：左 45% 纯净标题与 2 条核心卖点标签，右 55% 同心信号环托起真机实演
- 1:1 方版：标题置顶，信号环居中托起真机

四、素材槽位与音效卡点
- 槽位 A：本品真实个人热点开启、状态监控与流量设置录屏（剪净空帧与系统相册底栏）
- 音效：2.60s 柔和清透连接提示音 → 温暖极简科技钢琴/电子商用 BGM（口播压低 -62%）

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识
- 不编造虚假测速数据或免费流量承诺；非英语版本 100% 本地化`,
        imagePrompt:
`Vertical 9:16 minimalist flagship home-tech Personal Hotspot ad inspired by Eero and Google Nest Wi-Fi on luminous pure white to soft ice-blue gradient with smooth concentric translucent turquoise signal coverage rings, charcoal-navy headline "Steady connection. Zero drops.", pearl-white Android punch-hole smartphone displaying a clean white-and-teal circular signal gauge ("Connected · Stable") and data usage bar. Airy, trustworthy, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「Eero · 纯净信号覆盖球（ref-eero-mesh-261229）」制作个人热点投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 背景锁定纯白→柔冰蓝线性渐变，背后 4 层同心信号环用 lt-signal-ripple 柔和扩散。
2. 屏内信号圆环用 mo-progress-fill，标题用 mo-blur-in，整体保持极简克制大厂气质。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="eero"><div class="r r1"></div><div class="r r2"></div><div class="r r3"></div></div>
<style>
.eero{position:relative;width:1080px;height:1920px;background:linear-gradient(180deg,#fff,#E0F2FE);overflow:hidden}
.r{position:absolute;left:50%;top:62%;border-radius:50%;border:2px solid rgba(20,184,166,.28);background:radial-gradient(circle,rgba(56,189,248,.08),transparent 70%);transform:translate(-50%,-50%)}
.r1{width:560px;height:560px}.r2{width:820px;height:820px}.r3{width:1080px;height:1080px}
</style>`
      } },
    { id: "ref-qr-instant-261229", title: "扫码秒连 · 多设备共享卡（个人热点深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 7, products: ["hotspot"], url: "https://dribbble.com/tags/qr-code-ui", image: "assets/research_261229_17.jpg",
      summary: "清透薄荷冰蓝画布 + 手机屏内超大二维码连接卡 + 周围 3 枚绿色已连接设备徽章（Laptop ✓ / Tablet ✓ / Phone ✓），打爆“免输复杂密码、扫码 1 秒共享热点”高转化卖点。",
      prompts: {
        overview:
`【参考对象】扫码秒连多设备共享卡片 UI 范式（生产级 S 级深拆 · 概念样图 assets/research_261229_17.jpg）
【适用产品】个人热点（Personal Hotspot · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：清透冰蓝薄荷 #ECFEFF | 纯白卡片 #FFFFFF | 行动亮蓝 #0EA5E9 | 成功翡翠绿 #10B981 | 主字深靛青 #0F172A
- 字体排版：醒目直白无衬线主标题（Scan once. Share Wi-Fi.）+ 亮蓝胶囊眉标（NO PASSWORD TYPING）；设备徽章采用简洁图标+设备名+绿色对勾
- 动效参数：手机内二维码卡片 0.45s 弹性弹出（mo-spring-pop）；随后 Laptop ✓ / Tablet ✓ / Phone ✓ 3 枚白卡以 0.18s 错峰弹出并触发绿勾（mo-device-link）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜痛点直击：冰蓝薄荷画布展开，亮蓝胶囊「NO PASSWORD TYPING」与标题「Scan once. Share Wi-Fi.」利落浮现
- 2.40–5.50s｜二维码核心展示：浅银 Android 挖孔直屏升起，居中突出大尺寸二维码卡片「Scan to Connect」，周围 3 枚设备徽章依次亮起绿色 ✓
- 5.50–12.50s｜真实功能演示：切入本品真实生成热点二维码、好友/电脑扫码秒连与已连接设备列表录屏
- 12.50–15.80s｜已连接成果定格：「03 Devices Connected」与二维码分享卡停稳 1.6s
- 15.80–18.00s｜清爽定版：亮蓝胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上胶囊与双行大字，中下真机居中突出二维码，3 枚设备徽章错落贴于手机左右边缘
- 16:9 横版：左 46% 标题 + 放大的二维码卡片与 3 枚绿勾设备卡，右 54% 真机分享操作演示
- 1:1 方版：标题置顶，真机居中，左右两侧分列设备徽章

四、素材槽位与音效卡点
- 槽位 A：本品真实二维码共享热点与多设备连接管理录屏（若本品无二维码功能，可改为一键复制密码/快速分享卡片）
- 音效：2.80s 扫码“嘀”声 → 连续 3 声清脆连接成功气泡音 → 明快现代轻电子商用 BGM（口播压低 -62%）

五、投放合规红线
- 严禁编造本品未具备的二维码功能（务必先核对真实 App 截图）
- 严格区分 Android / iOS 机型外观与商店标识；非英语版 100% 本地化所有设备标签`,
        imagePrompt:
`Vertical 9:16 fresh aqua-mint Personal Hotspot QR-sharing mobile app ad on pale aqua-mint (#ECFEFF) with crisp floating white cards, blue pill "NO PASSWORD TYPING", bold headline "Scan once. Share Wi-Fi.", light-silver Android punch-hole phone displaying a prominent "Scan to Connect" QR code card, and three floating green-checked device badges ("Laptop ✓", "Tablet ✓", "Phone ✓"). Bright, intuitive, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「扫码秒连 · 多设备共享卡（ref-qr-instant-261229）」制作个人热点投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--aqua:#ECFEFF; --blue:#0EA5E9; --green:#10B981; --ink:#0F172A。
2. 核心动效使用 mo-device-link（连线+绿勾）与 mo-spring-pop（二维码卡弹性弹出）。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的真实功能核对、机型隔离与本地化规范。`,
        codeSnippet:
`<div class="badge"><span class="ic">💻</span>Laptop<i class="ok">✓</i></div>
<style>
.badge{display:inline-flex;align-items:center;gap:10px;background:#fff;padding:12px 18px;border-radius:999px;box-shadow:0 12px 28px rgba(15,23,42,.1);font:700 20px 'Segoe UI',sans-serif;color:#0F172A}
.ok{font-style:normal;color:#10B981;font-weight:900}
</style>`
      } },
    /* ---------- 第 8 期定时调研（2026-12-29）新增 ---------- */
    { id: "ref-japanese-summer-261229", title: "日系夏日海风 · 胶片蓝白（情侣倒数日深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 8, products: ["couple"], url: "https://dribbble.com/tags/japanese-editorial", cover: "linear-gradient(180deg,#BAE6FD 0%,#F0F9FF 55%,#FFFFFF 100%)", coverTitle: "SUMMER FILM",
      summary: "岩井俊二式日系海盐蓝白高明度电影色调 + 纯白拍立得细框 + 柔光海边情侣合照倒数日，极度清澈浪漫，直击东亚及全球年轻情侣审美。",
      prompts: {
        overview:
`【参考对象】日系夏日胶片海风编辑视觉范式（生产级 S 级深拆 · 样图待补生）
【适用产品】情侣倒数日（Couple Countdown · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：海盐天蓝 #BAE6FD → 浪花纯白 #FFFFFF | 深海墨蓝字 #0C4A6E | 柔光胶片高光 rgba(255,255,255,.85)
- 字体排版：细腻诗意衬线/纤细无衬线深海蓝主标题（Every summer with you.）+ 极细大写眉标（OUR MEMORIES）
- 动效参数：画面带极轻柔光晕与海风微摆（cam-slow-drift）；拍立得白框照片柔和浮入（mo-blur-in）；天数数字平稳滚动定格（mo-number-roll）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.60s｜海风胶片开场：海盐蓝白背景柔光铺开，眉标与标题「Every summer with you.」如电影字幕般渐显
- 2.60–5.50s｜真机与拍立得照：珍珠白真机轻盈升起，屏内纯白细框海边情侣合照展示「520 Days Together」
- 5.50–12.50s｜真实功能演示：切入本品真实恋爱天数、下次旅行倒计时（Next Trip · 14 Days）与桌面小组件录屏
- 12.50–15.80s｜夏日回忆定格：多张蓝白胶片合照轻柔洗牌（mo-card-stack），停稳 1.6s
- 15.80–18.00s｜清澈定版：深海蓝胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上留白海盐天空与诗意标题，下珍珠白真机居中
- 16:9 横版：左 46% 标题与两张蓝白胶片相片，右 54% 真机倒数日演示
- 1:1 方版：标题置顶，真机居中偏下

四、素材槽位与音效卡点
- 槽位 A：高明度白天海边/晴空情侣自然合照（无第三方水印）
- 槽位 B：本品真实倒数日与小组件设置录屏
- 音效：柔和海浪微风起势 → 清澈日系钢琴/吉他商用 BGM（口播压低 -62%）

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识；全案 100% 本地化`,
        imagePrompt:
`Vertical 9:16 breezy Japanese summer cinema film & sea-salt blue Couple Countdown mobile app ad on luminous sea-salt sky blue (#BAE6FD) blending into pure white, deep-ocean-blue editorial headline "Every summer with you.", pearl-white Android punch-hole smartphone displaying a sunlit seaside candid couple photo inside a clean white film-bordered Couple Countdown UI reading "520 Days Together" and "Next Trip · 14 Days". Pure high-key freshness, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「日系夏日海风 · 胶片蓝白（ref-japanese-summer-261229）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--sea:#BAE6FD; --white:#FFFFFF; --ocean:#0C4A6E。
2. 标题用 mo-blur-in，照片用 mo-card-stack，天数计数用 mo-number-roll，全片配 lt-sunbeam-prism 柔光。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="sea-bg"><div class="polaroid"><img src="summer.jpg"><p>520 Days Together</p></div></div>
<style>
.sea-bg{background:linear-gradient(180deg,#BAE6FD 0%,#FFFFFF 100%);color:#0C4A6E}
.polaroid{background:#fff;padding:18px 18px 46px;box-shadow:0 20px 44px rgba(12,74,110,.14);border-radius:6px}
</style>`
      } },
    { id: "ref-natgeo-frame-261229", title: "黄框纪实档案 · 画廊实拍（水印相机深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-29", batch: 8, products: ["watermark"], url: "https://www.nationalgeographic.com/", cover: "linear-gradient(180deg,#FFFFFF,#F8FAFC)", coverTitle: "YELLOW FRAME",
      summary: "极简纯白画廊留白 + 标志性明黄矩形纪实画框锁住真机实拍，把水印相机的日期与 GPS 坐标打造成极具公信力的杂志级实证档案。",
      prompts: {
        overview:
`【参考对象】纪实杂志亮黄矩形画框画廊美学（生产级 S 级深拆 · 样图待补生）
【适用产品】水印相机（Timestamp Camera · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：画廊纯白底 #FFFFFF | 纪实明黄画框 #FACC15（边框 12–16px） | 杂志墨黑字 #0F172A | 档案编号灰 #64748B
- 字体排版：锐利粗体墨黑主标题（CAPTURE REALITY. TIMESTAMPED.）+ 等宽档案眉标（ARCHIVE // 2026-12-29）
- 动效参数：标志性亮黄矩形画框从外向内弹性缩紧锁住真机（mo-yellow-frame + cam-frame-in-frame, 0.45s back.out(1.6)）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜黄框定格开场：纯白画廊底上明黄矩形画框弹性缩紧锁定中心（mo-yellow-frame），墨黑标题落定
- 2.40–5.50s｜真机纪实实拍：真机在黄框内清晰呈现白天高清户外/现场实拍 + 底部清晰时间戳与经纬度水印
- 5.50–12.50s｜真实功能演示：切入本品真实拍照落印时间、经纬度与地点水印录屏
- 12.50–15.80s｜水印档案放大：局部推近 1.8× 核验时间与经纬度读数停稳 1.6s
- 15.80–18.00s｜画廊定版：明黄底黑字 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：纯白留白画布，上标题与档案编号，下明黄画框套住真机
- 16:9 横版：左 46% 杂志大字与档案说明，右 54% 明黄画框锁住真机实拍
- 1:1 方版：明黄画框居中包边，上字下机

四、素材槽位与音效卡点
- 槽位 A：高清白天户外/建筑/外勤实拍（无第三方水印）
- 槽位 B：本品真实水印相机拍照落印录屏
- 音效：0.40s 清脆机械单反快门声 → 明朗纪实弦乐/轻节奏商用 BGM（口播压低 -62%）

五、投放合规红线
- 不使用 National Geographic 商标文字，仅借鉴经典黄框画廊视觉语言
- 严格区分 Android / iOS 机型外观与商店标识；全案 100% 本地化`,
        imagePrompt:
`Vertical 9:16 iconic documentary yellow-border magazine gallery mobile app ad for a Timestamp Camera app on pure gallery white (#FFFFFF) with a bold vivid sunshine-yellow (#FACC15) rectangular frame centering a front-facing Android punch-hole phone displaying a crisp daytime outdoor photo with clean timestamp & GPS watermark, sharp black editorial headline "CAPTURE REALITY. TIMESTAMPED." above. Clean gallery polish, no trademark logos, no watermark, no store badges.`,
        videoPrompt:
`按「黄框纪实档案 · 画廊实拍（ref-natgeo-frame-261229）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--bg:#FFFFFF; --frame:#FACC15; --ink:#0F172A。
2. 开场核心动效使用 mo-yellow-frame + cam-frame-in-frame 锁定真机，水印特写用 cam-push-in。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="gallery"><div class="yframe"><div class="phone-slot"></div></div></div>
<style>
.gallery{background:#fff;display:flex;align-items:center;justify-content:center}
.yframe{border:16px solid #FACC15;padding:36px;box-shadow:0 24px 56px rgba(15,23,42,.08)}
</style>`
      } },
    /* ---------- 第 12 期定时调研（2026-12-30）新增 ---------- */
    { id: "ref-stamp-book-261230", title: "纪念日邮票册 · 锯齿邮票墙（情侣倒数日深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-30", batch: 12, products: ["couple"], url: "https://dribbble.com/tags/postage-stamp", image: "assets/research_261230_04.jpg",
      summary: "复古米白集邮册页 + 珊瑚红与天蓝两枚锯齿花边纪念邮票 + 波浪邮戳，把情侣恋爱天数与每个重要纪念日变成可珍藏的专属邮票。",
      prompts: {
        overview:
`【参考对象】复古集邮册与锯齿纪念邮票视觉范式（生产级 S 级深拆 · 概念样图 assets/research_261230_04.jpg）
【适用产品】情侣倒数日（Couple Countdown · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：集邮册暖白 #FAF6EE | 细线格框 #D6CFC0 | 珊瑚红邮票 #E8645A | 复古天蓝邮票 #6899B8 | 深墨蓝衬线字 #1E293B
- 字体排版：经典优雅衬线主标题（Collect every milestone.）+ 珊瑚红胶囊眉标（LOVE STAMPS）；邮票内清晰标注「520 Days Together」
- 动效参数：左右两枚锯齿邮票先后轻落贴在册页上（mo-spring-pop），随后波浪邮戳轻盖；真机内锯齿邮票框合照与天数滚定（mo-number-roll）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜集邮开场：暖白集邮册展开，珊瑚红与天蓝两枚锯齿邮票贴落，波浪邮戳盖下，衬线大字浮现
- 2.40–5.50s｜真机邮票框：珍珠白 Android 居中挖孔直屏升起，屏内锯齿花边邮票相框呈现情侣合照与「520 Days Together」
- 5.50–12.50s｜真实功能演示：切入本品真实恋爱天数统计、纪念日时间线与桌面小组件录屏
- 12.50–15.80s｜珍藏纪念定格：多枚不同纪念日邮票卡优雅展示，停稳 1.6s
- 15.80–18.00s｜温暖定版：珊瑚红胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上两枚倾斜锯齿邮票夹住标题，下居中珍珠白真机
- 16:9 横版：左 46% 集邮册标题与 3 枚纪念邮票，右 54% 真机倒数日实演
- 1:1 方版：邮票点缀左上/右上角，真机居中

四、素材槽位与音效卡点
- 槽位 A：温暖自然光双人合照（无第三方水印）
- 槽位 B：本品真实纪念日与时间线录屏
- 音效：0.40s 邮票轻贴/邮戳盖章声 → 温暖浪漫原声吉他/钢琴商用 BGM（口播压低 -62%）

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识；全案 100% 本地化`,
        imagePrompt:
`Vertical 9:16 vintage philatelic postage stamp album Couple Countdown ad on warm cream stamp-album page with flanking coral-red and sky-blue perforated love stamps and wavy postmarks, serif headline "Collect every milestone.", pearl-white Android punch-hole phone displaying a perforated stamp frame couple photo and "520 Days Together". Tactile vintage print charm, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「纪念日邮票册 · 锯齿邮票墙（ref-stamp-book-261230）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 背景锁定集邮册暖白 #FAF6EE + 细线画框；核心邮票使用 CSS radial-gradient 锯齿边。
2. 邮票入场用 mo-spring-pop，天数计数用 mo-number-roll，时间线用 mo-stagger-up。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<div class="stamp"><img src="couple.jpg"><p>520 Days Together</p></div>
<style>
.stamp{background:#FFFDF9;padding:18px;filter:drop-shadow(0 8px 18px rgba(30,41,59,.12));
  background-image:radial-gradient(circle at 0 50%,transparent 6px,#FFFDF9 6.5px);background-size:18px 18px}
</style>`
      } },
    { id: "ref-weather-field-261230", title: "气象站实况 · 天气坐标卡（水印相机深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2026-12-30", batch: 12, products: ["watermark"], url: "https://dribbble.com/tags/weather-ui", image: "assets/research_261230_05.jpg",
      summary: "清透晴空冰蓝气象观测网格 + 温度/海拔/指南针实况栏 + 高清白天实拍自动落印时间、天气与经纬度，精准命中外勤、徒步与旅行实证场景。",
      prompts: {
        overview:
`【参考对象】气象观测站与天气坐标实况卡片范式（生产级 S 级深拆 · 概念样图 assets/research_261230_05.jpg）
【适用产品】水印相机（Timestamp Camera · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：气象冰蓝白 #EFF6FF | 细观测刻度线 rgba(2,132,199,.14) | 观测天蓝 #0284C7 | 晴日暖琥珀 #F59E0B | 深海蓝主字 #0F172A
- 字体排版：三行利落大写主标题（TIME. PLACE. WEATHER.）+ 等宽实况数据条（22°C · CLEAR · ALT 420M）
- 动效参数：实况数据条内温度与海拔数字滚动锁定（mo-number-roll）；真机拍照闪光 2 帧后底部天气+时间+经纬度水印清晰落印

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜气象观测开场：冰蓝细刻度网格展开，三行大字「TIME. PLACE. WEATHER.」与实况数据条依次浮现
- 2.40–5.50s｜真机实拍落印：银色 Android 居中挖孔直屏升起，满屏展示晴朗户外实拍 + 左下角时间、22°C Sunny 与经纬度水印
- 5.50–12.50s｜真实功能演示：切入本品真实拍照自动获取天气、温度、海拔、时间与 GPS 坐标水印录屏
- 12.50–15.80s｜水印局部核验：局部推近 1.8× 展示时间/天气/坐标细节停稳 1.6s
- 15.80–18.00s｜清澈定版：观测天蓝胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上胶囊、三行大字与等宽气象条，下居中真机实拍
- 16:9 横版：左 46% 标题与气象观测实况条，右 54% 真机户外水印实演
- 1:1 方版：标题与气象条置顶，真机居中

四、素材槽位与音效卡点
- 槽位 A：高清晴朗白天户外/外勤实拍（无第三方水印）
- 槽位 B：本品真实带天气/时间/GPS 水印拍照录屏（若本品不含天气字段，则改为时间+地址+经纬度）
- 音效：0.40s 仪器滴答锁定声 → 5.60s 机械快门声 → 明朗轻快原声/电子商用 BGM

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识；温度单位（°C / °F）与文案 100% 适配目标地区`,
        imagePrompt:
`Vertical 9:16 meteorological weather-station field card Timestamp Camera ad on airy sky-ice blue (#EFF6FF) with technical grid ticks, sky-blue compass and sun-amber thermometer bar "22°C · CLEAR · ALT 420M", bold navy headline "TIME. PLACE. WEATHER.", silver Android punch-hole phone displaying a sunlit trail photo with "2026-12-30 09:30 · 22°C Sunny · 31.23°N" watermark. Bright, clean, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「气象站实况 · 天气坐标卡（ref-weather-field-261230）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 色彩锁定：--ice:#EFF6FF; --sky:#0284C7; --sun:#F59E0B; --ink:#0F172A。
2. 实况条数字用 mo-number-roll，标题用 mo-stagger-up，水印特写用 cam-whip-zoom。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的真实功能核对、机型隔离与本地化规范。`,
        codeSnippet:
`<div class="wx-bar">🧭 🌡️ <b>22°C</b> · CLEAR · ALT <b>420M</b></div>
<style>
.wx-bar{display:inline-flex;gap:12px;border:1.5px solid #93C5FD;background:rgba(255,255,255,.85);padding:10px 20px;border-radius:10px;font:700 20px 'JetBrains Mono',monospace;color:#0F172A}
</style>`
      } },
    /* ---------- 第 16 期定时调研（2027-01-02）新增 ---------- */
    { id: "ref-polarsteps-270102", title: "Polarsteps · 地图轨迹恋爱志（情侣倒数日深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2027-01-02", batch: 16, products: ["couple"], url: "https://www.polarsteps.com/", image: "assets/research_270102_03.jpg",
      summary: "米白海岸简图 + 浅湖蓝海域 + 绯红虚线轨迹串联松石绿图钉与拍立得照片卡，把恋爱天数与共同去过的城市做成一张会动的地图杂志。",
      prompts: {
        overview:
`【参考对象】Polarsteps 地图旅行日记 UI 范式（生产级 S 级深拆 · 概念样图 assets/research_270102_03.jpg）
【适用产品】情侣倒数日（Couple Countdown · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：海图米白底 #F6F3EC | 浅湖蓝海域 #CBE2E8 | 绯红珊瑚轨迹 #D9294F | 松石绿图钉 #43928C | 深炭墨字 #1E242B
- 字体排版：友好的粗体无衬线标题（Our Story.）+ 绯红胶囊眉标（365 DAYS）；真机内「365 Days Together」与「6 Cities」清晰可读
- 动效参数：背景绯红虚线轨迹沿海岸线逐步描出（mo-route-trace），镜头轻度滑翔跟随（cam-map-glide），抵达松石绿图钉时拍立得缩略卡微弹落定（mo-spring-pop）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.40s｜地图开场：米白海图与浅湖蓝水域淡入，绯红虚线滑出连接第一枚松石绿图钉，365 DAYS 胶囊与 Our Story. 标题弹出
- 2.40–5.60s｜真机与拍立得：珍珠白 Android 居中挖孔直屏升起，屏幕内呈现双人阳光海边合照、「365 Days Together」与「6 Cities」地图卡；左右两侧咖啡杯/日落灯塔拍立得随轨迹落位
- 5.60–12.80s｜真实功能演示：切入本品真实恋爱天数统计、纪念日卡片与桌面小组件录屏
- 12.80–15.80s｜城市足迹汇总：多枚里程碑卡片按时间线错峰亮起，停稳 1.6s
- 15.80–18.00s｜温暖定版：绯红胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上胶囊与大字，中下真机居中，左右各一张微倾拍立得挂靠绯红轨迹
- 16:9 横版：左 46% 海岸轨迹标题与 2–3 张拍立得足迹卡，右 54% 真机倒数日实演
- 1:1 方版：绯红轨迹对角穿过画面，真机居中压住交点

四、素材槽位与音效卡点
- 槽位 A：阳光自然光双人背影或日常合影（高清无第三方水印）
- 槽位 B：2 张氛围感城市风景/咖啡/灯塔小图（无版权争议）
- 槽位 C：本品真实恋爱天数与小组件录屏
- 音效：0.40s 地图铅笔轻划声 → 1.80s 图钉轻落“叮”声 → 温暖轻快原声吉他商用 BGM

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识；不出现婚恋交友暗示；文案与日期格式 100% 本地化`,
        imagePrompt:
`Vertical 9:16 Couple Countdown app ad inspired by minimalist cartographic travel-journal UI on warm parchment cream land (#F6F3EC) and pale lake-blue water (#CBE2E8), sweeping crimson dashed route (#D9294F) with teal pins (#43928C), header pill "365 DAYS" and bold headline "Our Story.", centered pearl-white Android punch-hole phone displaying a sunlit couple beach silhouette, "365 Days Together", mini map arc, and "6 Cities" pill, flanked by two small polaroid cards (coffee cup and sunset lighthouse). Bright joyful print aesthetic, crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「Polarsteps · 地图轨迹恋爱志（ref-polarsteps-270102）」制作情侣倒数日投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 锁定色板：--land:#F6F3EC; --water:#CBE2E8; --route:#D9294F; --pin:#43928C; --ink:#1E242B。
2. 轨迹采用 mo-route-trace 确定性 SVG strokeDashoffset 描线，结合 cam-map-glide 与拍立得 mo-spring-pop。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`<svg class="map-route" viewBox="0 0 320 120"><path d="M24 90 C100 20, 220 100, 296 32" stroke="#D9294F" stroke-width="4" stroke-dasharray="10 8" fill="none"/></svg>
<style>
.pin-badge{background:#D9294F;color:#fff;padding:8px 18px;border-radius:999px;font-weight:800}
</style>`
      } },
    { id: "ref-superlist-270102", title: "Superlist · 午夜靛紫高燃清单（提词器深拆）", category: "生产级深拆", tier: "生产级深拆", date: "2027-01-02", batch: 16, products: ["prompter"], url: "https://www.superlist.com/", image: "assets/research_270102_05.jpg",
      summary: "紫调午夜靛底 + 白/番茄红双色堆叠超大标题 + 柠檬黄提词关键词高亮 + 亮紫粉清单对勾卡，彻底告别沉闷纯黑提词间（本期唯一暗色方向）。",
      prompts: {
        overview:
`【参考对象】Superlist 暗夜靛紫高饱和撞色 UI 范式（生产级 S 级深拆 · 概念样图 assets/research_270102_05.jpg）
【适用产品】提词器（Teleprompter · Android / iOS 双端隔离）

一、Design & Motion Tokens
- 色彩层级：午夜靛紫底 #181824 | 番茄信号红 #FF4A36 | 霓虹亮紫粉 #F866DB | 柠檬黄高亮 #FBE74E | 纯白主字 #FFFFFF
- 字体排版：超粗紧凑 grotesque 双行分色标题（白「SPEAK」+ 番茄红「CLEAR.」）；屏内高对比白字提词，当前关键词柠檬黄高亮突出
- 动效参数：双行大字错峰砸入（mo-stagger-up），提词句跟随阅读导轨匀速上滚并逐词高亮（mo-karaoke-fill），左下「Auto Scroll」亮紫粉打勾弹性弹出（mo-spring-pop）

二、帧级分镜时间轴（0.00s – 18.00s，30fps）
- 0.00–2.20s｜双色标题开场：午夜靛紫画布点亮，亮紫粉与柠檬黄漂浮小胶囊掠过，白「SPEAK」与番茄红「CLEAR.」紧扣鼓点砸入
- 2.20–5.40s｜演播真机切入：哑光黑 Android 居中挖孔直屏升起，阅读导轨锁定「lens.」柠檬黄高亮，底部番茄红 REC 键轻脉动
- 5.40–12.80s｜真实功能演示：切入本品真实提词滚动、语速调节、字号切换（AT）与录制录屏，左下弹出「Auto Scroll ✓」
- 12.80–15.80s｜痛点结果定格：聚焦口播不卡壳/盯镜头高亮态，停稳 1.6s
- 15.80–18.00s｜高能定版：番茄红胶囊 CTA + 产品图标，停稳 ≥2.2s

三、三尺寸独立构图
- 9:16 竖版：上双色巨字标题，中下哑光黑真机（底沿微出画增强张力），左下浮「Auto Scroll」清单卡
- 16:9 横版：左 45% 双色巨字与 3 条勾选功能卡，右 55% 真机提词录制实演
- 1:1 方版：双色标题紧压顶部，真机居中

四、素材槽位与音效卡点
- 槽位 A：本品真实口播提词滚动与录制画面录屏
- 槽位 B：口播节奏文案（若含“声控滚动”须核实为本品真实功能后方可展示）
- 音效：0.30s 低频利落鼓点 → 2.40s 清单打勾“嗒”声 → 现代节奏感电子轻快商用 BGM

五、投放合规红线
- 严格区分 Android / iOS 机型外观与商店标识；REC 呼吸闪烁频率 ≤1Hz；非拉丁语种动态缩放超粗标题字号`,
        imagePrompt:
`Vertical 9:16 dark-mode Teleprompter app poster inspired by deep midnight-indigo (#181824) dramatic list design with tomato-red (#FF4A36), hot-magenta (#F866DB), and citrine-yellow (#FBE74E) accents. Stacked giant bold headline: white "SPEAK" above tomato-red "CLEAR.", matte-black flat-screen Android punch-hole phone displaying high-contrast white script "Keep your eyes on the lens. Never miss a line." with yellow-highlighted "lens.", subtle reading bar, and circular red REC button. Small floating magenta-checked "Auto Scroll" pill card at lower left. Crisp text, no watermark, no store badges.`,
        videoPrompt:
`按「Superlist · 午夜靛紫高燃清单（ref-superlist-270102）」制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 锁定色板：--indigo-bg:#181824; --tomato:#FF4A36; --magenta:#F866DB; --citrine:#FBE74E; --white:#FFFFFF。
2. 标题用 mo-stagger-up，提词高亮用 mo-karaoke-fill，清单打勾用 mo-spring-pop。
3. 9:16/16:9/1:1 独立排版；严格遵守 Google视频 技能的机型隔离与本地化规范。`,
        codeSnippet:
`:root{--bg:#181824;--red:#FF4A36;--pink:#F866DB;--yellow:#FBE74E}
.hero{font:900 96px/.95 Inter,sans-serif;letter-spacing:-.04em;color:#fff}
.hero span{color:var(--red)}.guide mark{background:none;color:var(--yellow)}`
      } },
    /* ---------- 第 17 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "ref-gentler-streak-270102",
      "title": "Gentler Streak · 柔和心弧专注路径（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 17,
      "products": [
        "screen"
      ],
      "url": "https://gentler.app/",
      "image": "assets/research_270102_08.jpg",
      "summary": "Apple 设计奖共情式极简范式：暖燕麦白底 + 珊瑚杏/鼠尾草绿/晴空蓝有机彩带与专注心弧仪表，用温柔鼓励替代焦虑式红圈惩罚。",
      "prompts": {
        "overview": "【参考对象】Gentler Streak 共情式有机弧形健康 UI（Apple Design Award 范式 · 概念样图 assets/research_270102_08.jpg）\n【适用产品】屏幕控制（Screen Control · Android / iOS 双端严格隔离）\n\n一、Design & Motion Tokens\n- 色彩层级：暖燕麦白底 #FAF7F2 | 鼠尾草绿 #5FB488 | 柔珊瑚杏 #F48C5A | 晴空蓝弧 #4A90D9 | 暖炭黑主字 #23272A\n- 字体排版：温润圆润几何无衬线（Plus Jakarta Sans / Inter 600–700），主标题「Rest Your Eyes.」克制亲切，屏内「2h 15m」tabular-nums 清晰居中\n- 动效参数：背景三色有机彩带沿 SVG 路径缓慢呼吸舒展（周期 4.5s ease-in-out），屏内渐变专注弧以 mo-progress-fill 柔和填充（1.6s power1.inOut），两侧月亮/叶片软贴块轻微漂浮（±6px sine）\n\n二、帧级分镜时间轴（0.00s – 18.00s，30fps）\n- 0.00–2.40s｜温柔开场：暖燕麦画布上三道珊瑚/青绿/晴蓝彩带自左下向右舒展铺开，「Rest Your Eyes.」柔焦浮现（mo-blur-in）\n- 2.40–5.40s｜真机落位：银白边 Android 居中挖孔直屏轻浮居中，柔和 Focus Path 半圆弧从鼠尾草绿过渡填充至珊瑚杏，读数稳定「2h 15m」\n- 5.40–12.60s｜真实功能演示：展示本品真实屏幕时长统计、应用限额/专注模式开启与「Pause Apps」一键休息流程，左右弹出软萌月亮与叶片提示块\n- 12.60–15.60s｜平静结果定格：呈现专注完成与安心护眼状态 ≥1.6s\n- 15.60–18.00s｜柔和定版：鼠尾草绿「Pause Apps」胶囊 CTA + 产品图标停稳 ≥2.2s\n\n三、三尺寸独立构图\n- 9:16 竖版：上燕麦留白眉标与大字，中银边直屏真机叠加三色斜弧彩带，左右点缀月亮与叶片软贴块\n- 16:9 横版：左 46% 暖燕麦标题与 3 条温和护眼卖点卡，右 54% 斜弧彩带环抱真机专注路径实演\n- 1:1 方版：三色弧带对角贯穿，真机居中压出呼吸留白\n\n四、素材槽位与音效卡点\n- 槽位 A：本品真实屏幕时长界面与专注锁定录屏\n- 槽位 B：柔和护眼文案（用鼓励语气，勿用焦虑恐吓词）\n- 音效：0.40s 柔和木琴/水滴泛音 → 2.60s 温润弧线展开轻响 → 舒缓原声吉他/轻盈治愈商用 BGM\n\n五、投放合规红线\n- 严格区分 Android / iOS 机身外观与商店徽章；严禁夸大宣称“治疗失眠/视力恢复/戒瘾 100%”",
        "imagePrompt": "Vertical 9:16 mobile app advertising key visual inspired by Gentler Streak empathetic wellbeing design. Soft warm oat-cream background (#FAF7F2) with delicate sweeping organic curved ribbon bands in soft coral-apricot (#F48C5A), gentle sage-teal (#5FB488), and calm sky-blue (#4A90D9). Bold rounded charcoal headline 'Rest Your Eyes.' and small 'SCREEN CONTROL' eyebrow. Centered silver-white bezel Android punch-hole phone displaying a clean curved gradient gauge arc, '2h 15m' / 'Today', and rounded sage-green 'Pause Apps' pill button. Floating soft pastel square cards with minimalist crescent-moon and leaf icons. Crisp legible text, no watermark, no store badges.",
        "videoPrompt": "按「Gentler Streak · 柔和心弧专注路径（ref-gentler-streak-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. 写入色板变量：--bg:#FAF7F2; --sage:#5FB488; --coral:#F48C5A; --sky:#4A90D9; --ink:#23272A。\n2. 背景三道有机彩带使用 SVG bezier 平滑描边并在 renderAt 里做低幅正弦舒展。\n3. 标题用 mo-blur-in，圆弧仪表用 mo-progress-fill，月亮/叶片提示卡用 mo-stagger-up 与轻柔悬浮。\n4. 三尺寸 9:16/16:9/1:1 独立排版；严守 Google视频 技能的 iOS/Android 隔离与本地化规范。",
        "codeSnippet": ":root{--bg:#FAF7F2;--sage:#5FB488;--coral:#F48C5A;--sky:#4A90D9;--ink:#23272A}\n.gs-arc{fill:none;stroke:url(#gsGrad);stroke-width:16;stroke-linecap:round}\n.gs-cta{background:var(--sage);color:#fff;border-radius:999px;font-weight:700}"
      }
    },
    {
      "id": "ref-loom-thread-270102",
      "title": "Loom · 悬浮气泡口播工作台（提词器深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 17,
      "products": [
        "prompter"
      ],
      "url": "https://www.loom.com/",
      "image": "assets/research_270102_11.jpg",
      "summary": "云白亮彩创作者风格：活力靛紫与珊瑚粉同心气泡弧 + 轻盈圆形录屏浮窗隐喻 + 磨砂声波与播放胶囊，打造零压感的轻松口播提词体验。",
      "prompts": {
        "overview": "【参考对象】Loom 异步视频创作者品牌 UI 范式（生产级 S 级深拆 · 概念样图 assets/research_270102_11.jpg）\n【适用产品】提词器（Teleprompter · Android / iOS 双端严格隔离）\n\n一、Design & Motion Tokens\n- 色彩层级：轻盈云白底 #F7F7FC | 活力靛紫 #625DF5 | 柔雾薰衣草 #E5E3FF | 珊瑚粉录制键 #FF5B79 | 深靛海军字 #1A1A2E\n- 字体排版：友好的现代无衬线粗体（Plus Jakarta Sans / Inter 700–800），主标题「Speak Easy.」轻松利落；屏内台词高对比深靛字，当前朗读行叠加柔雾薰衣草胶囊高亮条\n- 动效参数：背景紫粉同心胶囊弧做缓慢反向微旋（±12° sine 6s），当前台词高亮底条顺滑滑动切换，两侧磨砂玻璃麦克风/播放胶囊弹性轻弹入场（mo-spring-pop）\n\n二、帧级分镜时间轴（0.00s – 18.00s，30fps）\n- 0.00–2.20s｜亮彩开场：云白画布上紫粉同心弧轻柔展开，「Speak Easy.」随轻快音符弹出\n- 2.20–5.20s｜真机与胶囊入位：白框 Android 居中挖孔直屏稳稳浮入，左右滑入磨砂麦克风声波胶囊与播放胶囊\n- 5.20–12.60s｜真实功能演示：演示本品真实台词导入、匀速上滚、当前行高亮与边看边录，左下显示圆形人像气泡取景示意，底部珊瑚粉 REC 键稳健脉动（≤1Hz）\n- 12.60–15.60s｜口播流畅结果态：自然盯镜头完成录制定格 ≥1.6s\n- 15.60–18.00s｜清爽定版：活力靛紫/珊瑚粉胶囊 CTA + 产品图标停稳 ≥2.2s\n\n三、三尺寸独立构图\n- 9:16 竖版：上云白眉标与 Speak Easy.，中白框直屏真机置于紫粉同心弧中心，两侧对称悬浮磨砂胶囊\n- 16:9 横版：左 45% 云白标题与 3 枚轻盈卖点胶囊（提词/调速/边录），右 55% 真机叠加紫粉同心弧实演\n- 1:1 方版：紫粉同心弧铺满中心衬底，真机居中留足清晰边距\n\n四、素材槽位与音效卡点\n- 槽位 A：本品真实提词滚动与前置录制界面录屏\n- 槽位 B：口播脚本示例（自然简短，注意多语种字号适配）\n- 音效：0.25s 清脆 UI 气泡“波”声 → 2.40s 柔和录制提示音 → 轻快明朗电子流行商用 BGM\n\n五、投放合规红线\n- 严格区分 Android / iOS 机身外观与商店徽章；严禁宣称“100% 一条过”“自动写爆款稿”等未核实承诺；REC 闪烁 ≤1Hz",
        "imagePrompt": "Vertical 9:16 bright Loom-inspired Teleprompter app key visual on airy cloud-white (#F7F7FC) layered with concentric geometric pill arcs in vibrant indigo-violet (#625DF5), soft lavender (#E5E3FF), and coral-pink (#FF5B79). Headline 'Speak Easy.' and eyebrow 'TELEPROMPTER'. Centered sleek white-bezel Android punch-hole phone displaying dark-navy script 'Focus on the camera. Speak naturally.' with soft lavender highlight pill behind the active line, small circular creator-bubble outline lower left, coral-pink round record button at bottom, flanked by frosted microphone-waveform and play-icon pills. Crisp legible text, no watermark, no store badges.",
        "videoPrompt": "按「Loom · 悬浮气泡口播工作台（ref-loom-thread-270102）」风格制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. 写入色板变量：--cloud:#F7F7FC; --indigo:#625DF5; --lav:#E5E3FF; --coral:#FF5B79; --navy:#1A1A2E。\n2. 同心圆弧使用 SVG circle stroke-dasharray 并在 renderAt 里做确定性慢旋；左右磨砂胶囊用 backdrop-filter: blur(12px) 与 mo-spring-pop。\n3. 提词句跟随朗读高亮胶囊平滑移动，配合 mo-karaoke-fill 逐行推进。\n4. 三尺寸 9:16/16:9/1:1 独立排版；严守 Google视频 技能的机型隔离与本地化规范。",
        "codeSnippet": ":root{--cloud:#F7F7FC;--indigo:#625DF5;--lav:#E5E3FF;--coral:#FF5B79;--navy:#1A1A2E}\n.loom-line.active{background:var(--lav);border-radius:999px;padding:6px 18px}\n.loom-pill{background:rgba(255,255,255,.72);backdrop-filter:blur(12px);border:1px solid #fff;border-radius:999px}"
      }
    },
    /* ---------- 第 18 期定时调研（2027-01-02）新增 ---------- */
    {
      "id": "ref-tiimo-timeline-270102",
      "title": "Tiimo · 彩块可视化日程轴（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 18,
      "products": [
        "screen"
      ],
      "url": "https://www.tiimoapp.com/",
      "image": "assets/research_270102_14.jpg",
      "summary": "Apple 2024 设计奖入围 / 2025 年度 App 包容性范式：柔薰衣草白底 + 紫/蜜桃/薄荷圆角时间块可视化 + 渐缩环形倒计时，让「戒刷屏与专注规划」变得直观、温柔、零焦虑。",
      "prompts": {
        "overview": "【参考对象】Tiimo 包容性可视化日程轴 UI 设计系统（Apple Design Award 2024 Inclusivity 入围 · 概念样图 assets/research_270102_14.jpg）\n【适用产品】屏幕控制（Screen Control · Android / iOS 双端严格隔离）\n\n一、Design & Motion Tokens\n- 色彩层级：柔薰衣草白底 #F6F2FF | 柔和靛紫块 #7B61FF | 暖蜜桃休息块 #FFB4A2 | 薄荷绿放松块 #84D2C5 | 深梅紫主字 #242038\n- 字体排版：温润圆润几何无衬线（Plus Jakarta Sans / Nunito / Inter 600–800），主标题「See Your Day.」亲和清晰，倒计时「24:15 remaining」等宽数字稳定不抖动\n- 动效参数：外围粉彩漂浮块低幅正弦缓动（±8px, 5s sine.inOut），屏内时间块错峰柔落（mo-stagger-up），顶部圆环倒计时平滑回缩（mo-progress-fill）\n\n二、帧级分镜时间轴（0.00s – 18.00s，30fps）\n- 0.00–2.40s｜温柔开场：柔薰衣草白底上浮现圆润大字「See Your Day.」（mo-blur-in），四角半透明紫/桃/薄荷圆角块轻柔入画\n- 2.40–5.40s｜真机落位：白框 Android 居中挖孔直屏稳稳浮入，顶部 24:15 圆环进度条点亮\n- 5.40–12.60s｜真实功能演示：展示本品真实专注时段规划、应用时长限额与「Deep Work 45m / Break 15m / Wind Down 30m」色块日程切换\n- 12.60–15.60s｜平静完成态：时间块柔和收缩、呈现清晰当日平衡概览定格 ≥1.6s\n- 15.60–18.00s｜专注收口：靛紫 Focus 胶囊 CTA + 产品图标稳停 ≥2.2s\n\n三、三尺寸独立构图\n- 9:16 竖版：上柔薰衣草眉标与大字，中白框直屏真机居中，左右四角点缀半透明粉彩时间块\n- 16:9 横版：左 45% 标题与三色彩块卖点图示，右 55% 白框真机实演时间环与块状日程\n- 1:1 方版：真机居正中，粉彩圆角块对角均衡排布\n\n四、素材槽位与音效卡点\n- 槽位 A：本品真实专注计时与时段限制界面录屏\n- 槽位 B：简短温和时段文案（按语种本地化自适应长度）\n- 音效：0.30s 柔和毛毡钢琴和弦 → 2.60s 圆润木质切换轻响 → 轻盈舒缓无鼓点商用 BGM\n\n五、投放合规红线\n- 严格区分 Android / iOS 机身外观与商店徽章；严禁宣称「治疗多动症 / 治愈焦虑 / 100% 戒瘾」等医疗或绝对化承诺",
        "imagePrompt": "Vertical 9:16 mobile app advertising key visual inspired by Tiimo's inclusive visual timeline planner UI design. Bright airy soft lavender-white background (#F6F2FF) with calm negative space and subtle translucent pastel rounded time-block shapes. Bold rounded dark-plum headline 'See Your Day.' and eyebrow 'SCREEN CONTROL'. Centered white-bezel flat-screen Android punch-hole phone displaying circular focus timer '24:15 remaining', lavender block 'Deep Work 45m', warm peach block 'Break 15m', mint green block 'Wind Down 30m', and lavender pill button 'Focus'. Crisp legible English text only, no watermark, no store badges.",
        "videoPrompt": "按「Tiimo · 彩块可视化日程轴（ref-tiimo-timeline-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. 写入色板变量：--bg:#F6F2FF; --lavender:#7B61FF; --peach:#FFB4A2; --mint:#84D2C5; --ink:#242038。\n2. 三枚圆角任务块用 mo-stagger-up 错峰落位，顶部圆环用 SVG stroke-dashoffset 在 renderAt 里平滑递减。\n3. 四角悬浮色块低幅正弦缓慢漂浮，整体节奏轻柔克制、不刺眼。\n4. 三尺寸 9:16/16:9/1:1 独立排版；严守 Google视频 技能的 iOS/Android 隔离与本地化规范。",
        "codeSnippet": ":root{--bg:#F6F2FF;--lavender:#7B61FF;--peach:#FFB4A2;--mint:#84D2C5;--ink:#242038}\n.tiimo-block{border-radius:18px;padding:12px 16px;font-weight:700;color:var(--ink)}\n.tiimo-cta{background:var(--lavender);color:#fff;border-radius:999px;font-weight:700}"
      }
    },
    {
      "id": "ref-flighty-telemetry-270102",
      "title": "Flighty · 航显级坐标实况卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 18,
      "products": [
        "watermark"
      ],
      "url": "https://flighty.com/",
      "image": "assets/research_270102_16.jpg",
      "summary": "Apple 设计奖互动标杆航显系统：深空炭黑精密准星底衬托纯白缺口登机牌式实况水印卡（等宽时间/经纬度 + 准点绿 GPS 状态 + 琥珀时区胶囊），信任感与清晰度双拉满（本期唯一暗色方向）。",
      "prompts": {
        "overview": "【参考对象】Flighty 航显板级实时遥测卡片 UI 系统（Apple Design Award Interaction · 概念样图 assets/research_270102_16.jpg）\n【适用产品】水印相机（Timestamp Camera · Android / iOS 双端严格隔离；注：样图为 Android 居中挖孔直屏，投 iOS 时须切换对应 iOS 机型与原生状态栏）\n\n一、Design & Motion Tokens\n- 色彩层级：深空炭黑航显底 #0E1117 | 纯白实况卡 #FFFFFF | 准点信号绿 #16A34A | 时区琥珀标 #F59E0B | 辅助刻度灰 #64748B\n- 字体排版：强对比无衬线大标题「Proof in Time.」+ 等宽数字/坐标（JetBrains Mono / SF Mono tabular-nums），确保时间与经纬度跳动时不发生横向抖动\n- 动效参数：背景十字准星航显网格低对比静态锁定（cam-static-lock），实况照片下方的纯白缺口水印卡上滑贴合（mo-stagger-up），GPS 绿点稳健呼吸（≤1Hz）与数字翻牌锁定（mo-split-flap）\n\n二、帧级分镜时间轴（0.00s – 18.00s，30fps）\n- 0.00–2.40s｜暗场定标：深空炭黑航显十字准星底浮现等宽眉标「TIMESTAMP CAMERA」与纯白大字「Proof in Time.」\n- 2.40–5.40s｜真机与实景入画：钛灰边框 Android 居中挖孔直屏滑入，屏内展示日光建筑街景实拍\n- 5.40–12.60s｜真实功能演示：底部纯白内凹半圆缺口登机牌式水印卡弹出，展示可切换时间/日期/真实 GPS 经纬度/时区胶囊（注意投放成片中经纬度与时区须保持地理一致）\n- 12.60–15.60s｜清晰局部放大：镜头缓推至纯白水印卡微距特写 ≥1.6s\n- 15.60–18.00s｜高信噪定版：绿点 GPS OK 状态与白色简洁 CTA 稳停 ≥2.2s\n\n三、三尺寸独立构图\n- 9:16 竖版：上航显网格大字标题，居中钛灰直屏占主体，屏底高对比白卡收口\n- 16:9 横版：左 42% 深炭黑航显标题与纯白数据摘要条，右 58% 直屏外拍全景 + 水印卡放大对照\n- 1:1 方版：十字准星满幅铺底，直屏居中截出高清建筑与纯白水印卡\n\n四、素材槽位与音效卡点\n- 槽位 A：本品真实拍摄取景界面与多款水印模板录屏\n- 槽位 B：目标投放国家对应的真实本地坐标、日期格式与时区（严禁错配）\n- 音效：0.35s 精密快门轻咔声 → 2.60s 机械翻牌锁定短响 → 冷静利落电子脉冲商用 BGM\n\n五、投放合规红线\n- 严格核对样片中经纬度与 UTC 时区一致（概念样图仅为版式占位示意）；禁止宣称「100% 不可篡改/法律级认证」等绝对化承诺；严格区分 iOS/Android 机型外观",
        "imagePrompt": "Vertical 9:16 mobile app advertising key visual inspired by Flighty airport departure board telemetry UI system. Deep slate-charcoal matte background (#0E1117) with ultra-fine faint aviation crosshair grid lines (#64748B). Bold crisp pure-white headline 'Proof in Time.' and monospace eyebrow 'TIMESTAMP CAMERA'. Centered titanium-gray flat-screen Android punch-hole phone displaying a sunlit architectural street photo overlaid cleanly at bottom with a sharp pure-white notched boarding-pass timestamp card reading '2027.01.02  14:32', matching local coordinates, green dot 'GPS OK' (#16A34A), and amber timezone pill (#F59E0B). Crisp legible English text only, no watermark, no store badges.",
        "videoPrompt": "按「Flighty · 航显级坐标实况卡（ref-flighty-telemetry-270102）」风格制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. 写入色板变量：--bg:#0E1117; --card:#FFFFFF; --ok:#16A34A; --amber:#F59E0B; --grid:#64748B。\n2. 水印卡两侧用 radial-gradient 切出精致内凹半圆缺口；时间与坐标强制 font-variant-numeric: tabular-nums。\n3. 标题用 mo-blur-in，坐标读数用 mo-split-flap 或 mo-number-roll 锁定，关键帧保持 ≥1.6s。\n4. 成片坐标与时区必须按投放国家真实匹配；三尺寸 9:16/16:9/1:1 独立排版，严守 iOS/Android 隔离规范。",
        "codeSnippet": ":root{--bg:#0E1117;--card:#FFFFFF;--ok:#16A34A;--amber:#F59E0B;--grid:#64748B}\n.fl-card{background:var(--card);color:#0E1117;border-radius:14px;font-variant-numeric:tabular-nums}\n.fl-pill{background:var(--amber);color:#0E1117;border-radius:999px;font-weight:700}"
      }
    },
    {
      "id": "ref-amie-joyful-270102",
      "title": "Amie · 愉悦日历柔彩时间块（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 19,
      "products": [
        "screen"
      ],
      "url": "https://amie.so/",
      "image": "assets/research_270102_20.jpg",
      "summary": "以「愉悦生产力」破除戒刷屏焦虑感：日光暖象牙底上悬浮鼠尾草绿/淡薰衣草/暖蜜桃圆角日程块，搭配物理弹簧微动与极简专注圆环，温暖轻盈又有秩序。",
      "prompts": {
        "overview": "【参考对象】Amie 愉悦生产力日历 App 视觉与动效系统（概念样图 assets/research_270102_20.jpg）\n【适用产品】屏幕控制（Screen Control）——专注时段、应用限额、健康作息节奏\n\n一、Design & Motion Tokens\n- 色彩体系：日光暖象牙底 #F9F8F6 | 纯白卡片 #FFFFFF | 炭墨主字 #1C1917 | 鼠尾草绿块 #D1FAE5（文字 #065F46）| 淡薰衣草块 #EDE9FE（文字 #5B21B6）| 暖蜜桃块 #FFEDD5（文字 #9A3412）\n- 字体层级：主标题 Inter Bold 64px（-0.03em 紧凑字距）| 胶囊徽章 18px Medium | 卡片时间 tabular-nums 20px | 说明文字 Noto Sans SC Regular\n- 圆角与投影：日程块 border-radius 20px | 柔和日光漫射影 0 18px 38px -12px rgba(28,25,23,.10)\n- 动效曲线：弹簧入场 cubic-bezier(.34,1.56,.64,1) 0.48s；错峰 stagger 0.09s；悬浮漂移 sine.inOut 5s\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.4s｜Hook 切入：暖象牙画布上晨光斜影缓移，三块混乱叠压的红灰提醒卡被轻轻拂开，标题「Focus Time」+「25 MIN」鼠尾草绿胶囊弹性弹出\n- 2.4–5.8s｜主屏揭示：银白居中挖孔直屏 Android 手机稳稳落位，屏内 25:00 圆环计时器顺滑加载（mo-progress-fill）\n- 5.8–10.5s｜核心价值：Read（鼠尾草绿）/ Study（薰衣草）/ Rest（蜜桃橙）三枚时间块从手机外围错落轻浮归位，屏内专注状态切换并勾出小对勾（mo-stagger-up + cam-desk-slide）\n- 10.5–13.0s｜情绪收束：屏外浮起简洁勾选图标与「25m」标签，展现一天轻松有序而非高压管控的体感\n- 13.0–15.0s｜结尾定格：手机轻退 4%，下方柔和 CTA 按钮定格 2 秒\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实专注计时器截图）、Slot-B（应用拦截/日程安排列表截图）、Slot-C（多语种标题与 25 MIN 徽章文案）\n- 音效：明亮轻量马林巴琴/原声木吉他 BGM（96 BPM），时间块归位配极轻纸片「轻弹 pop」拟音\n\n四、投放合规红线\n- 严格区分 iOS/Android 外观（概念样图为 Android 居中挖孔直屏，投 iOS 须改为对应灵动岛机型）\n- 不承诺医学治疗拖延症或“100%戒断手机成瘾”，仅展示时间规划与专注辅助体验\n- 真实屏幕画面保持正面清晰可读，禁止过斜透视或遮挡状态栏",
        "imagePrompt": "Vertical 9:16 joyful minimalist mobile app poster inspired by Amie calendar app aesthetic. Crisp sunlit off-white canvas (#F9F8F6) framed with delicate pastel rounded time-block cards gently floating in soft depth: sage green (#D1FAE5), soft lavender (#EDE9FE), and warm peach (#FFEDD5), casting diffused daylight shadows. Clean bold charcoal sans-serif headline 'Focus Time' with a small sage-green pill badge '25 MIN'. Centered sleek white-silver Android smartphone with flat straight screen, thin bezels, and tiny centered punch-hole front camera displaying a minimal 25:00 focus ring timer and colorful pastel schedule blocks (Read, Study, Rest). Bright morning daylight, crisp legible typography, zero gibberish, no watermark, no 'free' or '100%' promises.",
        "videoPrompt": "按「Amie · 愉悦日历柔彩时间块（ref-amie-joyful-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 严格锁定 #F9F8F6 / #FFFFFF / #1C1917 / #D1FAE5 / #EDE9FE / #FFEDD5 色板，不得混入暗黑底色。\n2. 搭配动效：mo-stagger-up、mo-progress-fill、mo-spring-pop；镜头：cam-desk-slide、lt-soft-shadow、lt-architectural-shadow。\n3. 三尺寸独立构图：9:16 上标题下居中手机与左右浮卡；16:9 左 48% 粉彩时间块阵与卖点标题 + 右 52% 清晰直屏；1:1 紧凑双栏卡片与计时圆环。\n4. 严禁实时时钟，所有弹簧位姿与进度环 dashoffset 必须由 renderAt(t) 按时间 t 确定性计算。\n5. 手机外观严格匹配当前投放系统（Android 直屏挖孔 / iOS 灵动岛）。",
        "codeSnippet": ":root{--bg:#F9F8F6;--card:#FFFFFF;--ink:#1C1917;--sage:#D1FAE5;--lav:#EDE9FE;--peach:#FFEDD5}\n.am-block{border-radius:20px;padding:16px 20px;box-shadow:0 18px 38px -12px rgba(28,25,23,.10);color:var(--ink)}\n.am-sage{background:var(--sage)}.am-lav{background:var(--lav)}.am-peach{background:var(--peach)}\n/* renderAt(t) */\nconst p = Math.min(1, Math.max(0, (t - 0.6) / 1.4));\nring.style.strokeDashoffset = String(circumference * (1 - p));"
      }
    },
    {
      "id": "ref-dayone-exif-270102",
      "title": "Day One · 记忆日志 EXIF 邮戳卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 19,
      "products": [
        "watermark"
      ],
      "url": "https://dayoneapp.com/",
      "image": "assets/research_270102_22.jpg",
      "summary": "借用 Day One 经典「照片自动读取 EXIF 元数据」手账哲学：典藏纸白 + 窗边阳光斜影 + 晴空蓝圆标 + 暖琥珀太阳海浪邮戳，把冷冰冰的时间戳拍出值得收藏的旅行档案感。",
      "prompts": {
        "overview": "【参考对象】Day One Journal 记忆卡片与 EXIF 地点/时间/天气邮戳系统（概念样图 assets/research_270102_22.jpg）\n【适用产品】水印相机（Timestamp Camera）——旅行打卡、生活记录、外勤/探店真实留档\n\n一、Design & Motion Tokens\n- 色彩体系：典藏纸白底 #FDFBF7 | 晴空标志蓝 #3AA6E8 | 浅麻衬底 #F2EFE9 | 暖琥珀邮戳 #D97706 | 墨蓝灰主字 #1F2937\n- 字体层级：海报标题 Inter SemiBold 54px（微宽字距 +0.04em）| 日期蓝圆章 26px Medium | 屏内水印卡 JetBrains Mono 15px tabular-nums\n- 材质与装饰：细腻亚麻棉纸纹理 + 45° 柔焦窗边日光斜影 + 拍立得白边相片与 SVG 极细线条琥珀邮戳\n- 动效参数：邮戳落印 mo-journal-stamp（scale 1.75→0.93→1.00，0.28s 急压回弹）；快门闪白 0.12s opacity .85→0\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.2s｜Hook 开场：暖白棉纸上窗影轻移，大字「MEMORY STAMP」与晴空蓝「01.02」圆标干净浮现\n- 2.2–5.5s｜取景拍摄：炭灰居中挖孔直屏 Android 手机入镜，取景器显示明亮海边咖啡馆，左下角实时挂载白色圆角水印卡（地点/时间/气温）\n- 5.5–8.5s｜落印定格：轻点白色快门键，微快门闪白后右下角滑出一张拍立得实体照片卡，暖琥珀太阳海浪圆章「咔」地盖下（mo-journal-stamp）\n- 8.5–12.5s｜模板切换：桌面微倾俯滑（cam-desk-slide），演示日期、坐标、天气多版式水印快速切换，信息清晰无遮挡\n- 12.5–15.0s｜结尾收束：相片卡与手机优雅并排停稳，CTA 按钮定格 2 秒\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（实拍风景/外勤场景原图）、Slot-B（真实水印相机 UI 截图）、Slot-C（按目标投放地区真实匹配的地名/时间/温度）\n- 音效：清脆温暖独立原声 BGM（100 BPM），快门配真实相机「咔嚓」，邮戳落下配低沉柔和木质印章「咚」声\n\n四、投放合规红线\n- 概念样图中的 KYOTO / 14:20 / 22°C 仅作版式占位，正式投放必须按目标国家/语种真实匹配当地城市、时区与气候\n- 不使用“100%防篡改/法院绝对采信/永久免费”等夸大承诺\n- 严格遵守 iOS/Android 机型外观隔离",
        "imagePrompt": "Vertical 9:16 bright daylight editorial poster inspired by Day One journal memory cards and archival EXIF photo stamps. Warm archival cream cotton paper (#FDFBF7) with subtle linen texture and soft sunlit window shadows. Clean dark ink-charcoal headline 'MEMORY STAMP' with a sky-blue circular date badge (#3AA6E8) reading '01.02'. Centered sleek graphite Android smartphone with flat straight screen, thin bezels, and tiny centered punch-hole front camera showing a sunny coastal cafe camera viewfinder stamped with a crisp white bottom-left card 'KYOTO / 14:20 / 22°C'. Beside the bottom right, a printed Polaroid coffee photo card with a delicate warm amber sun-and-wave circular stamp seal (#D97706). Bright warm archival craftsmanship, legible minimal text, zero gibberish, no watermark.",
        "videoPrompt": "按「Day One · 记忆日志 EXIF 邮戳卡（ref-dayone-exif-270102）」风格制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #FDFBF7 / #3AA6E8 / #F2EFE9 / #D97706 / #1F2937 色板。\n2. 搭配动效：mo-journal-stamp、mo-blur-in、mo-stagger-up；镜头：cam-desk-slide、lt-architectural-shadow、lt-soft-shadow。\n3. 三尺寸独立构图：9:16 上标题+居中取景手机+右下拍立得叠放；16:9 左 52% 清晰直屏取景器 + 右 48% 滑出 2 张拍立得邮戳卡与卖点标题；1:1 居中并排手机与拍立得。\n4. 正式投放文案与城市/时间水印必须按目标国家真实本地化。\n5. 全部动画通过 renderAt(t) 确定性驱动。",
        "codeSnippet": ":root{--paper:#FDFBF7;--sky:#3AA6E8;--linen:#F2EFE9;--amber:#D97706;--ink:#1F2937}\n.do-stamp{width:76px;height:76px;border-radius:50%;border:2.5px solid var(--amber);color:var(--amber);display:grid;place-items:center;font-family:'JetBrains Mono',monospace}\n.do-meta{background:rgba(255,255,255,.92);border-radius:10px;padding:8px 12px;color:var(--ink);font-family:'JetBrains Mono',monospace;font-size:13px}"
      }
    },
    {
      "id": "ref-howwefeel-270102",
      "title": "How We Feel · 四色情绪气泡专注象限（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 20,
      "products": [
        "screen"
      ],
      "url": "https://howwefeel.org/",
      "image": "assets/research_270102_26.jpg",
      "summary": "拆解耶鲁情绪智能中心 × Metalab 联合打造的 How We Feel 视觉系统：以日光暖奶油底托起晴朗黄/治愈薄荷绿/静谧天蓝三色柔雾气泡与虚线呼吸环，用「柔和觉察」替代焦虑管控，极具治愈停留力。",
      "prompts": {
        "overview": "【参考对象】How We Feel 情绪觉察与呼吸调节 App 视觉动效系统（概念样图 assets/research_270102_26.jpg）\n【适用产品】屏幕控制（Screen Control）——专注计时、柔和戒刷屏、睡眠与情绪放松时段\n\n一、Design & Motion Tokens\n- 色彩体系：日光暖米白底 #FAF8F4 | 晴朗高能黄 #FCD34D | 治愈薄荷绿 #86EFAC | 静谧天蓝 #93C5FD | 深炭墨字 #1C1917 | 柔和描边 #E7E5E0\n- 字体层级：主标题 Inter Medium/SemiBold 64px（字距 -0.02em）| 眉标胶囊 16px Medium 全大写 | 倒计时 25:00 tabular-nums 56px | 按钮 18px\n- 质感与几何：大直径 radial-gradient 柔边气泡（blur 8–24px + mix-blend-mode:multiply 轻微叠色）+ 1px 细白虚线同心呼吸环\n- 动效参数：采用 4-4-6 呼吸节拍（rh-breath-cadence），气泡缓慢缩放 0.96→1.08 与微幅漂移 ±12px，无急促弹跳\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.4s｜Hook 切入：暖米白画面中三枚柔雾彩球缓缓散开，大字「Breathe. Focus.」与薄荷绿「SCREEN CONTROL」胶囊平稳浮现\n- 2.4–5.6s｜主屏揭示：银白居中挖孔直屏 Android 手机入镜，屏内绿蓝融合光球随虚线圆环缓慢呼吸膨胀，25:00 计时器清晰就位\n- 5.6–10.5s｜核心演示：轻触切换专注/休息模式，背景色团由明亮黄平滑过渡为治愈绿蓝，虚线呼吸环同步节奏收缩（mo-breathe-ring + rh-breath-cadence）\n- 10.5–13.0s｜情绪收益：屏外浮起简短标签「Less Scroll / Calm Mind / Better Sleep」，克制留白不拥挤\n- 13.0–15.0s｜结尾定格：手机柔和居中微收，简洁胶囊 CTA 按钮停稳 2 秒\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实专注计时器截图）、Slot-B（应用拦截或白名单截图）、Slot-C（本地化主标题与计时文案）\n- 音效：极轻环境钢琴与柔风白噪 BGM（72–84 BPM），模式切换配温润玻璃轻叩拟音\n\n四、投放合规红线\n- 不承诺医学治疗焦虑、抑郁或“100%戒除手机成瘾”，仅表达专注时段规划与舒缓辅助体验\n- 概念样图为 Android 居中挖孔直屏，投 iOS 须替换为灵动岛对应机型\n- 保持所有文字高对比可读，避免彩球过于透明导致屏幕边缘发虚",
        "imagePrompt": "Vertical 9:16 bright airy modern wellness mobile app poster inspired by How We Feel aesthetic. Warm cream daylight background (#FAF8F4) with smooth translucent floating gradient mood orbs drifting calmly: sunny yellow (#FCD34D), soft mint green (#86EFAC), and serene sky blue (#93C5FD), paired with delicate white dashed breathing rings. Clean charcoal sans-serif headline 'Breathe. Focus.' and soft-green pill badge 'SCREEN CONTROL'. Centered sleek silver-white flat punch-hole Android smartphone showing a Screen Control focus timer UI with a glowing green-blue orb, 'CALM FOCUS', '25:00', and 'Pause' capsule button. High negative space, tranquil diffused lighting, crisp typography, zero gibberish, no watermark.",
        "videoPrompt": "按「How We Feel · 四色情绪气泡专注象限（ref-howwefeel-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #FAF8F4 / #FCD34D / #86EFAC / #93C5FD / #1C1917 柔和日光色板，绝不混入暗黑底色。\n2. 动效组合：mo-breathe-ring、mo-blur-in、mo-progress-fill；术语：rh-breath-cadence、lt-soft-pastel-bloom、cam-slow-drift。\n3. 三尺寸独立构图：9:16 上标题+三色光球环绕居中手机；16:9 左 45% 标题与呼吸环视觉锚点 + 右 55% 直屏演示；1:1 居中光球与手机双层构图。\n4. 所有气泡位移、缩放与计时环 Dashoffset 必须由 renderAt(t) 依据 Math.sin 确定性计算，禁止实时定时器。\n5. 手机外观严格匹配当前投放系统（Android 居中挖孔直屏 / iOS 灵动岛）。",
        "codeSnippet": ":root{--bg:#FAF8F4;--y:#FCD34D;--g:#86EFAC;--b:#93C5FD;--ink:#1C1917}\n.hwf-orb{position:absolute;border-radius:50%;filter:blur(18px);opacity:.72}\n.hwf-ring{fill:none;stroke:rgba(255,255,255,.85);stroke-dasharray:4 6;stroke-width:1.4}\n/* renderAt(t) 4-4-6 呼吸节奏 */\nconst phase = (t % 12) / 12;\nconst breath = phase < 0.333 ? phase/0.333 : phase < 0.5 ? 1 : 1 - (phase-0.5)/0.5;\norb.style.transform = `scale(${0.95 + 0.12 * breath})`;"
      }
    },
    {
      "id": "ref-strava-overlay-270102",
      "title": "Strava · 活力橙轨迹实拍叠层卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 20,
      "products": [
        "watermark"
      ],
      "url": "https://www.strava.com/",
      "image": "assets/research_270102_28.jpg",
      "summary": "借鉴 Strava 标志性的半透明实拍数据分享卡：在明亮日光户外山野背景上嵌入极细等高线与活力橙 #FC4C02 轨迹线，直屏取景器底部挂载高对比毛玻璃时间戳卡，信息硬核通透、一眼截停。",
      "prompts": {
        "overview": "【参考对象】Strava 运动实拍透明数据叠层卡片与 GPS 轨迹线视觉系统（概念样图 assets/research_270102_28.jpg）\n【适用产品】水印相机（Timestamp Camera）——徒步旅行、外勤巡检、户外打卡与实时时间地点留档\n\n一、Design & Motion Tokens\n- 色彩体系：晨光山谷灰蓝背景 #EDF2F7 | 活力标志橙 #FC4C02 | 纯白高对比数据字 #FFFFFF | 石板炭灰标题 #1F2937 | 半透深磨砂底 rgba(15,23,42,.48)\n- 字体层级：主标题 Inter ExtraBold 64px 全大写紧凑排版 | 叠卡大时刻 JetBrains Mono 44px tabular-nums | 日期与位置标识 16px Medium\n- 质感与构图：实拍景观 + 极细白色等高线叠加 + 贯穿背景的 3px 活力橙矢量轨迹弧线；屏内底部挂载 backdrop-filter:blur(14px) 透明数据卡\n- 动效参数：轨迹描线 stroke-dashoffset 1.2s power2.out；时间/日期数字快闪落定 0.35s；快门白闪 0.10s\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.2s｜Hook 切入：明亮高山晨光中细等高线淡入，活力橙轨迹线快速横穿画面勾出锚点，大字「PROOF ON PHOTO.」与橙色「GPS STAMP」胶囊弹出\n- 2.2–5.5s｜取景器揭示：石墨灰居中挖孔直屏 Android 手机入镜，取景器实拍阳光山道，底部自动挂载透明磨砂时间戳卡片（14:32 / 2027-01-02 / TRAIL VIEW）\n- 5.5–9.5s｜快门落印：点击白色快门键，微快门闪白后橙色小轨迹动画描线落定，呈现时间与路线同步记录\n- 9.5–12.8s｜模板对比：快速横滑切换「徒步坐标 / 工程留档 / 极简时间」3 套高清透明叠层模板\n- 12.8–15.0s｜结尾定格：手机稳居中心，活力橙 CTA 按钮与产品图标停稳 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标市场户外/工程高清实拍图）、Slot-B（真实水印相机 UI 截图）、Slot-C（按国家/地区真实本地化的时间格式、海拔单位与地名）\n- 音效：明快干净的户外独立鼓点 BGM（112 BPM），轨迹划过配轻风 whoosh，快门配真实单反咔嚓\n\n四、投放合规红线\n- 概念样图中的 TRAIL VIEW / 14:32 / 2027-01-02 与占位横线仅作版式示意，正式投放必须按目标地区真实填充当地日期格式与合理坐标\n- 不承诺“100%防篡改/法院绝对采信/永久免费”等绝对化用语\n- 严格隔离 iOS/Android 机型外观（当前概念样图为 Android 居中挖孔直屏）",
        "imagePrompt": "Vertical 9:16 bright sunlit outdoor editorial mobile app poster inspired by Strava transparent GPS share cards. Crisp morning sky-blue alpine mountain trail background (#EDF2F7) with subtle white contour hairlines and a dynamic glowing vibrant orange (#FC4C02) vector route curve sweeping behind the lower edge. Bold slate-charcoal headline 'PROOF ON PHOTO.' with orange pill badge 'GPS STAMP'. Centered matte graphite flat punch-hole Android smartphone showing a Timestamp Camera viewfinder with a frosted translucent bottom watermark card reading '14:32', '2027-01-02', 'TRAIL VIEW', and a tiny orange route icon. Crisp daylight, razor-sharp typography, zero gibberish, no watermark.",
        "videoPrompt": "按「Strava · 活力橙轨迹实拍叠层卡（ref-strava-overlay-270102）」风格制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #EDF2F7 / #FC4C02 / #FFFFFF / #1F2937 色板，确保户外亮光主调与橙色高辨识度。\n2. 动效组合：mo-route-trace、mo-number-roll、mo-stagger-up；术语：cam-push-in、lt-soft-shadow、rh-beat-sync。\n3. 三尺寸独立构图：9:16 上标题+居中取景直屏+横穿橙轨迹；16:9 左 42% 巨字与等高线轨迹卡 + 右 58% 清晰直屏；1:1 取景框与叠卡放大居中。\n4. 正式投放需按地区替换真实日期格式与当地风景/工程素材，禁止虚构夸大防伪承诺。\n5. 轨迹 stroke-dashoffset 与快门闪光全部由 renderAt(t) 确定性驱动。",
        "codeSnippet": ":root{--sky:#EDF2F7;--orange:#FC4C02;--ink:#1F2937;--glass:rgba(15,23,42,.50)}\n.stv-overlay{background:var(--glass);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:16px 20px;color:#fff}\n.stv-route{fill:none;stroke:var(--orange);stroke-width:3.5;stroke-linecap:round}\n/* renderAt(t) */\nconst p = Math.min(1, Math.max(0, (t - 0.5) / 1.1));\nroute.style.strokeDashoffset = String(pathLen * (1 - p));"
      }
    },
    {
      "id": "ref-forest-focus-270102",
      "title": "Forest · 日光森林专注成长（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 21,
      "products": [
        "screen"
      ],
      "url": "https://forestapp.cc/",
      "image": "assets/research_270102_32.jpg",
      "summary": "拆解经典专注标杆 Forest 的自然日光视觉与正向反馈闭环：暖米原木桌面 + 晨光叶影 + 翠绿环形计时器包裹发芽小树苗，搭配简洁透明的「45m / DAY 7」成长微卡，用温润生命感替代惩罚性管控焦虑。",
      "prompts": {
        "overview": "【参考对象】Forest 专注计时与数字健康 App 视觉与反馈系统（概念样图 assets/research_270102_32.jpg）\n【适用产品】屏幕控制（Screen Control）——番茄专注、应用限额、每日健康屏幕时间打卡\n\n一、Design & Motion Tokens\n- 色彩体系：暖米木纹底 #F7F4EB | 晨光嫩白屏底 #F9FBF7 | 翠绿进度弧 #4FA36B | 深松绿主字 #235D3A | 暖陶土丘 #C49A6C | 半透白微卡 rgba(255,255,255,.78)\n- 字体层级：主标题 Inter Bold 60px（-0.02em）| 计时器读数 tabular-nums 56px Bold | 微卡数值 20px SemiBold | 胶囊 CTA 18px Medium\n- 材质与光影：自然原木暖桌面 + 左上 35° 晨光斑驳叶影（lt-dappled）+ 真实发芽陶瓷小盆栽前景柔焦衬托\n- 动效参数：进度环 stroke-dashoffset 匀速平滑推进（mo-progress-fill）；树苗按成长阶段轻微缩放弹萌 0.6→1.06→1.00（cubic-bezier(.34,1.56,.64,1)）；叶影 12s 缓慢平移\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.2s｜Hook 切入：暖阳木桌上叶影轻晃，弹出简短痛点问句「总忍不住刷手机？」随后自然淡出切入清晨阳光\n- 2.2–5.8s｜主屏揭示：炭黑居中挖孔直屏 Android 手机稳稳落位，屏内 25:00 翠绿进度圆环与小树苗干净就位\n- 5.8–10.2s｜成长反馈：点击「PLANT」胶囊键，圆环顺滑推进，中央小树苗由嫩芽轻柔舒展成挺拔枝叶；右侧依次滑出「45m」「DAY 7」两枚磨砂透明微卡（mo-stagger-up）\n- 10.2–13.0s｜场景收束：简短展示本周专注森林/屏幕限额看板，传递「轻松坚持、看得见积累」的正向情绪\n- 13.0–15.0s｜结尾定格：手机柔和居中微收，翠绿 PLANT / 立即体验胶囊按钮停留 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实专注计时器截图）、Slot-B（应用限额/专注统计周报截图）、Slot-C（本地化主标题、时长标签与按钮文案）\n- 音效：明亮温暖的木吉他/轻快尤克里里 BGM（88 BPM），种下树苗配柔和雨林水滴「叮」与泥土沙沙微拟音\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（概念样图为 Android 居中挖孔直屏，投 iOS 须改为对应灵动岛外观）\n- 严禁承诺「治疗手机成瘾/医学专注改善/100%自律/永久免费」等夸大用语，仅表达时间管理与专注辅助工具体验\n- 真实录屏保持正面清晰可读，叶影不可遮挡核心计时数字",
        "imagePrompt": "Vertical 9:16 bright natural daylight flat-lay poster inspired by Forest focus app visual identity. Sunlit warm cream wooden desk (#F7F4EB) with delicate dappled green leaf shadows, small ceramic pot with a tiny real sprout softly blurred in the upper left corner. Centered sleek modern flat punch-hole Android smartphone displaying a serene cream focus timer UI (#F9FBF7): sage-to-emerald circular progress ring (#4FA36B / #235D3A) framing a minimal flat-illustrated green growing sapling on a small soil mound (#C49A6C), bold numeral '25:00', caption 'FOCUS', and emerald pill button 'PLANT'. Two clean translucent glass micro-cards beside the phone reading '45m' and 'DAY 7'. Airy calm editorial photography, zero gibberish, no watermark.",
        "videoPrompt": "按「Forest · 日光森林专注成长（ref-forest-focus-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 严格锁定 #F7F4EB / #F9FBF7 / #4FA36B / #235D3A / #C49A6C 色板，禁止混入暗黑科技底色。\n2. 动效组合：mo-progress-fill、mo-spring-pop、mo-stagger-up；术语：lt-dappled、lt-soft-shadow、cam-slow-drift、rh-hold。\n3. 三尺寸独立构图：9:16 上方盆栽叶影留白 + 居中直屏 + 右侧双微卡；16:9 左 46% 大字卖点与微卡矩阵 + 右 54% 高清直屏；1:1 居中直屏与盆栽叶影对角平衡。\n4. 进度环 dashoffset、叶影偏移与小树苗生长比例必须全部由 renderAt(t) 确定性计算，禁止实时时钟。\n5. 手机外观严格匹配当前投放系统（Android 居中挖孔直屏 / iOS 灵动岛）。",
        "codeSnippet": ":root{--desk:#F7F4EB;--screen:#F9FBF7;--green:#4FA36B;--pine:#235D3A;--soil:#C49A6C}\n.fr-ring{fill:none;stroke:var(--green);stroke-width:10;stroke-linecap:round}\n.fr-chip{background:rgba(255,255,255,.78);backdrop-filter:blur(10px);border:1px solid rgba(35,93,58,.12);border-radius:12px;padding:8px 14px;color:var(--pine)}\n/* renderAt(t) */\nconst p = Math.min(1, Math.max(0, (t - 0.5) / 4.0));\nring.style.strokeDashoffset = String(circumference * (1 - p));\nsprout.style.transform = `scale(${0.65 + 0.35 * (1 - Math.pow(1 - p, 3))})`;"
      }
    },
    {
      "id": "ref-komoot-trail-270102",
      "title": "Komoot · 户外观测海拔水印图（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 21,
      "products": [
        "watermark"
      ],
      "url": "https://www.komoot.com/",
      "image": "assets/research_270102_34.jpg",
      "summary": "拆解欧洲顶流户外路线规划平台 Komoot 的通透实景信息卡体系：晴空高山草甸作为全画幅无界背景，直屏取景器无缝透出实景山道，底部挂载白透圆角海拔剖面线水印卡与红橙 Highlight 锚点，明快户外、专业可信。",
      "prompts": {
        "overview": "【参考对象】Komoot 户外路线规划 App 的海拔剖面线、Highlight 红点与亮绿户外 UI 系统（概念样图 assets/research_270102_34.jpg）\n【适用产品】水印相机（Timestamp Camera）——徒步打卡、户外旅行、工程勘察与实时海拔/时间/地点留档\n\n一、Design & Motion Tokens\n- 色彩体系：晴空背景雾白 #EBF4FB | Komoot 徒步亮绿 #4D8A0C | 深松文字墨绿 #1F3510 | 实景点红橙 #E04F26 | 半透白水印卡 rgba(255,255,255,.88)\n- 字体层级：海报标题 Inter ExtraBold 58px | 水印大时刻/海拔 JetBrains Mono 24px tabular-nums | 小标牌 13px SemiBold 全大写\n- 质感与构图：通透浅景深户外实景直通屏内取景框（画幅一体化窗口感）；底部 16px 大圆角白透卡片内置 SVG 绿色平滑海拔曲线 + 红橙定位针（Highlight Marker）\n- 动效参数：海拔曲线 stroke-dashoffset 1.2s ease-out；定位针弹性落定 scale 0→1.18→1.00；快门白闪 0.10s opacity .82→0\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.2s｜Hook 切入：阳光高山草甸微推（cam-push-in），大字提出户外拍照/巡检缺少时间与海拔记录的真实痛点\n- 2.2–5.5s｜窗口揭示：银白居中挖孔直屏 Android 手机入镜，取景器完美对接背景实景山道，顶部显示 0.5x/1x/2x 清晰变焦标\n- 5.5–9.5s｜水印落印：快门轻响闪白，底部白透圆角水印卡弹出（TRAIL CAM / 14:20 / 1,280 m / 2027-01-02），绿色海拔曲线自左向右顺滑描线并弹出红橙定位针（mo-route-trace + mo-journal-stamp）\n- 9.5–12.8s｜模板快切：左右滑切「徒步海拔 / 工程留档 / 日常时间」3 套高清水印样式，信息始终清晰不遮主体风景\n- 12.8–15.0s｜结尾定格：手机稳居中央，亮绿拍照/立即体验胶囊 CTA 定格 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标投放地区真实户外/工地高清实拍图）、Slot-B（真实水印相机 UI 截图）、Slot-C（按国家/地区真实本地化的时间格式、英制/公制海拔单位与地名）\n- 音效：明亮自由的户外独立民谣/轻快打击乐 BGM（110 BPM），快门配真实相机「咔嚓」，曲线描完配清脆定位「嘀」声\n\n四、投放合规红线\n- 概念样图中的 TRAIL CAM / 14:20 / 1,280 m / 2027-01-02 仅作版式占位，正式投放必须按目标市场真实本地化城市、日期制式与合理海拔数值\n- 严禁出现「100%防伪造/法院绝对采信/永久免费」等夸大承诺\n- 严格隔离 iOS/Android 机型外观（当前概念样图为 Android 居中挖孔直屏）",
        "imagePrompt": "Vertical 9:16 crisp bright outdoor alpine daylight poster inspired by Komoot trail app UI. Softly blurred sunlit green mountain meadow and clear blue limestone ridge background seamlessly aligned with the live camera viewfinder inside a centered sleek modern flat punch-hole Android smartphone. Bottom third of the viewfinder overlays a crisp translucent white rounded watermark card featuring a trail-green (#4D8A0C) elevation sparkline curve, bright red-orange (#E04F26) highlight pin dot, and razor-sharp dark forest metadata 'TRAIL CAM', '14:20', '1,280 m', '2027-01-02'. Clean 0.5x/1x/2x pill above card and white shutter button below. Vibrant fresh outdoor daylight, zero gibberish, no watermark.",
        "videoPrompt": "按「Komoot · 户外观测海拔水印图（ref-komoot-trail-270102）」风格制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #EBF4FB / #4D8A0C / #1F3510 / #E04F26 色板，保持户外日光清透明亮感。\n2. 动效组合：mo-route-trace、mo-number-roll、mo-stagger-up；术语：cam-push-in、lt-soft-shadow、rh-beat-sync、rh-hold。\n3. 三尺寸独立构图：9:16 全屏山野背景贯穿居中直屏与底部海拔水印卡；16:9 左 44% 清晰大字与放大海拔曲线徽章 + 右 56% 高清直屏取景；1:1 居中直屏叠加微缩海拔卡片。\n4. 正式投放须按地区本地化日期格式与公/英制海拔单位，严禁夸大防伪承诺。\n5. 曲线 stroke-dashoffset、定位针弹性缩放与快门闪光全部由 renderAt(t) 确定性驱动。",
        "codeSnippet": ":root{--trail:#4D8A0C;--forest:#1F3510;--pin:#E04F26;--card:rgba(255,255,255,.90)}\n.km-wm{background:var(--card);backdrop-filter:blur(12px);border-radius:16px;padding:14px 18px;color:var(--forest);box-shadow:0 10px 24px rgba(31,53,16,.12)}\n.km-elev{fill:none;stroke:var(--trail);stroke-width:3;stroke-linecap:round}\n/* renderAt(t) */\nconst p = Math.min(1, Math.max(0, (t - 0.8) / 1.2));\nelevPath.style.strokeDashoffset = String(len * (1 - p));"
      }
    },
    {
      "id": "ref-tideguide-270102",
      "title": "Tide Guide · 随天光渐变的潮汐专注曲线（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 22,
      "products": [
        "screen"
      ],
      "url": "https://tideguide.com/",
      "image": "assets/research_270102_38.jpg",
      "summary": "拆解 2026 Apple Design Award（Visuals & Graphics）获奖应用 Tide Guide（Condor Digital）的海岸光色设计系统：晨雾海天蓝渐变底 + 丝滑双层潮汐曲线 + 暖琥珀太阳时间锚点，把屏幕控制做出通透舒缓、零焦虑感的自然节律体验。",
      "prompts": {
        "overview": "【参考对象】Tide Guide: Charts & Tables（2026 Apple Design Award Visuals & Graphics 获奖应用，Condor Digital）（概念样图 assets/research_270102_38.jpg）\n【适用产品】屏幕控制（Screen Control）——番茄专注计时、每日屏幕时段规划、舒缓戒刷屏提醒\n\n一、Design & Motion Tokens\n- 色彩体系：晨雾天蓝底 #EAF6FB | 海沫浅青浪 #CBEBF5 | 深海潮汐线 #0D7399 | 晴空水蓝面 #38BDF8 | 破晓琥珀太阳锚点 #FFB347 | 航海深蓝主字 #123044\n- 字体层级：主标题 Inter Bold 62px（-0.025em）| 眉标胶囊 14px SemiBold 全大写 | 倒计时 25:00 tabular-nums 60px Bold | 悬浮微卡 18px Medium | 主按钮 18px\n- 质感与构图：极简通透晨雾渐变底 + 细如海图经纬的水平曲线线条 + 屏内右下方伸出半透磨砂白卡「TODAY · 2h」\n- 动效参数：双层波浪曲线平滑横移 4.8s/7.2s（mo-tide-wave）；琥珀锚点随波峰正弦起伏；无突兀跳变\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.2s｜Hook 切入：晨雾海天渐变轻轻展开，两条纤细潮汐线横向 glide（cam-horizon-glide），「SCREEN CONTROL / Calm Rhythm.」平静浮现\n- 2.2–5.5s｜主屏揭示：银白居中挖孔直屏 Android 手机平稳入镜，屏内大字 25:00 与海蓝潮汐曲线清晰就位\n- 5.5–10.5s｜核心演示：轻触「Start Focus」，琥珀太阳标点沿潮汐线向前缓缓滑行，右侧同步浮出半透玻璃微卡「TODAY · 2h」（mo-stagger-up），直观传达温柔积累的专注进度\n- 10.5–13.0s｜天光演变：简短展示清晨/午后/傍晚三种柔和天光色温主题预览，绝不插入压抑暗黑弹窗\n- 13.0–15.0s｜结尾定格：手机柔和居中微收，深青蓝胶囊按钮停留 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实专注计时器截图）、Slot-B（应用限额/今日屏幕统计截图）、Slot-C（本地化主标题与时长标签）\n- 音效：舒缓清透的钢琴与极轻海风环境白噪 BGM（72–80 BPM），开始专注配温润木琴轻敲\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（当前概念样图为 Android 居中挖孔直屏，投 iOS 须改为对应灵动岛外观）\n- 严禁承诺「治疗手机成瘾/100%戒掉刷屏/永久免费」等夸大用语，仅表达柔和时间管理与专注辅助体验\n- 确保曲线不穿过核心倒计时数字，保持极高对比可读",
        "imagePrompt": "Vertical 9:16 bright airy coastal daylight poster inspired by Tide Guide (2026 Apple Design Award Visuals & Graphics winner). Soft gradient from morning mist sky blue (#EAF6FB) to translucent seafoam aqua (#CBEBF5) with delicate horizontal nautical tide curves and glowing warm amber sun dots (#FFB347). Deep navy badge 'SCREEN CONTROL' and headline 'Calm Rhythm.'. Centered pale-silver flat punch-hole Android smartphone showing a calm focus timer UI ('CALM FOCUS', '25:00', flowing ocean-blue wave curve with glowing amber dot, deep-teal 'Start Focus' pill). Frosted white glass chip 'TODAY · 2h' peeking on right edge. Serene diffused daylight, razor-sharp typography, zero gibberish.",
        "videoPrompt": "按「Tide Guide · 随天光渐变的潮汐专注曲线（ref-tideguide-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #EAF6FB / #CBEBF5 / #0D7399 / #38BDF8 / #FFB347 / #123044 海岸天光色板。\n2. 动效组合：mo-tide-wave、mo-blur-in、mo-stagger-up；术语：cam-horizon-glide、lt-soft-shadow、rh-breath-cadence、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+潮汐横贯居中直屏+右侧悬浮微卡；16:9 左 44% 清晰大字与天光潮汐锚点 + 右 56% 高清直屏；1:1 居中直屏与水平波纹对称平衡。\n4. 潮汐曲线平移、太阳标点起伏与倒计时数值全部由 renderAt(t) 确定性驱动，严禁实时定时器。\n5. 手机外观严格匹配投放系统（Android 居中挖孔直屏 / iOS 灵动岛）。",
        "codeSnippet": ":root{--sky:#EAF6FB;--sea:#CBEBF5;--tide:#0D7399;--wave:#38BDF8;--sun:#FFB347;--ink:#123044}\n.tg-chip{background:rgba(255,255,255,.78);backdrop-filter:blur(12px);border:1px solid rgba(18,48,68,.08);border-radius:12px;padding:8px 14px;color:var(--ink)}\n/* renderAt(t) */\nwaveLayer.style.transform = `translateX(${-((t / 6) % 1) * 360}px)`;\nsunDot.style.transform = `translateY(${(-8 * Math.sin(t * 1.4)).toFixed(2)}px)`;"
      }
    },
    {
      "id": "ref-riverside-studio-270102",
      "title": "Riverside · 紫光柔雾声控提词间（提词器深拆·本期唯一暗色）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 22,
      "products": [
        "prompter"
      ],
      "url": "https://www.riverside.com/",
      "image": "assets/research_270102_41.jpg",
      "summary": "本期唯一暗色方向：拆解创作者录制标杆 Riverside 的现代演播室美学——深靛黑背景 + 柔和电光紫径向棚光 + 翡翠绿录制状态灯 + 紫雾高亮当前口播句 + 细长紫色实时声波，直观讲清「跟着读、不卡顿、稳稳录完一条」的创作者专业感。",
      "prompts": {
        "overview": "【参考对象】Riverside 播客与短视频云演播室视觉系统（概念样图 assets/research_270102_41.jpg）\n【适用产品】提词器（Teleprompter）——口播录屏、声控跟读自动滚动、创作者一镜到底脚本录制\n\n一、Design & Motion Tokens\n- 色彩体系：深靛演播室底 #0F111A | 柔和电光紫光晕 #8B5CF6 | 在线录制绿指示灯 #22C55E | 纯白主提词字 #F8FAFC | 柔灰后续脚本 #94A3B8 | 录制红圈键 #EF4444\n- 字体层级：主标题 Inter Bold 62px（-0.02em）| 顶部胶囊 14px Medium | 提词器正文 34–38px SemiBold 行高 1.42 | 状态提示 13px 大写等宽\n- 质感与构图：深靛背景中心柔和径向紫光（严控低不透明度防脏噪）+ 两侧极细竖向电平刻线 + 屏内紫雾圆角胶囊包裹正在朗读的当前句\n- 动效参数：紫雾高亮条随音频节拍逐行推进（mo-karaoke-fill）；声波条随音量起伏（mo-eq-bars）；绿色 REC 点 1.6s 柔和呼吸\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜Hook 切入：深靛演播室中翡翠绿点微亮「REC · TELEPROMPTER」，大字「Speak With Flow.」清晰利落淡入（mo-blur-in）\n- 2.0–5.2s｜主屏揭示：哑光石墨灰居中挖孔直屏 Android 手机入镜，屏内顶部绿色「AUTO SCROLL」指示灯点亮\n- 5.2–10.5s｜声控演示：紫雾胶囊稳稳锁定当前句「Ready to record」，随口播推进顺滑切换至下一句「clear audio every take.」，底部紫色细波纹同步跳跃响应声音节奏\n- 10.5–13.0s｜核心收益：简短展示语速/字号调节与镜前倒计时，强调一镜到底顺畅体验\n- 13.0–15.0s｜结尾定格：手机稳居中央，紫色轮廓光微收，CTA 按钮停留 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标语种真实口播台词，每行短促易读）、Slot-B（真实提词器录屏截图）、Slot-C（本地化卖点短标题与按钮）\n- 音效：干脆现代的低频电子节奏 BGM（98 BPM），切换录制键配真实广播室清脆「嘀」声，脚本滚动段落可配极轻人声气口\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（当前概念样图为 Android 居中挖孔直屏，投 iOS 须改为对应灵动岛外观）\n- 严禁承诺「100%爆款/永久免费/零失误」等绝对化用语，仅表达顺滑滚动与辅助口播录制体验\n- 避免高饱和廉价赛博霓虹光斑，确保暗底上脚本白字对比度 ≥7:1",
        "imagePrompt": "Vertical 9:16 sleek modern broadcast studio poster inspired by Riverside.fm (sole refined dark style). Deep studio indigo-obsidian background (#0F111A) with a soft radial violet glow (#8B5CF6) and subtle vertical audio-level hairlines on side edges. Pill badge with emerald green dot (#22C55E) reading 'REC · TELEPROMPTER', crisp white headline 'Speak With Flow.'. Centered matte graphite flat punch-hole Android smartphone showing a high-contrast teleprompter UI: 'AUTO SCROLL', active spoken phrase 'Ready to record' inside a soft translucent violet pill, muted slate upcoming lines 'clear audio every take.', slim purple-white waveform bar, and red-ringed record button. Crisp rim lighting, zero gibberish.",
        "videoPrompt": "按「Riverside · 紫光柔雾声控提词间（ref-riverside-studio-270102）」风格制作提词器投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #0F111A / #8B5CF6 / #22C55E / #F8FAFC / #94A3B8 色板，严控紫光饱和度保持高端播客棚气质。\n2. 动效组合：mo-karaoke-fill、mo-eq-bars、mo-blur-in；术语：lt-rim、lt-glow、cam-push-in、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+居中直屏与紫雾背光；16:9 左 42% 标题+电平装饰 + 右 58% 高清直屏口播演示；1:1 居中直屏高亮当前行特写。\n4. 紫雾高亮行位移、绿色呼吸点与声波柱高度全部由 renderAt(t) 确定性驱动。\n5. 手机外观严格匹配当前投放系统（Android 居中挖孔直屏 / iOS 灵动岛）。",
        "codeSnippet": ":root{--bg:#0F111A;--violet:#8B5CF6;--live:#22C55E;--ink:#F8FAFC;--muted:#94A3B8}\n.rv-active{background:rgba(139,92,246,.32);border:1px solid rgba(139,92,246,.45);border-radius:999px;padding:4px 16px;color:var(--ink)}\n.rv-dot{width:8px;height:8px;border-radius:50%;background:var(--live);box-shadow:0 0 10px rgba(34,197,94,.7)}\n/* renderAt(t) */\nconst glow = 0.72 + 0.28 * Math.sin(t * 3.8);\nliveDot.style.opacity = String(glow.toFixed(2));"
      }
    },
    {
      "id": "ref-lumy-golden-270102",
      "title": "Lumy · 金色时刻太阳弧专注盘（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 23,
      "products": [
        "screen"
      ],
      "url": "https://lumy.app/",
      "image": "assets/research_270102_44.jpg",
      "summary": "拆解日光追踪标杆 Lumy 的天光美学：晨雾淡金到晴空蔚蓝的自然过渡 + 极简琥珀太阳轨迹弧 + 半透磨砂 Sunset 悬浮卡，把屏幕控制做出跟随昼夜自然光呼吸的温柔松弛感。",
      "prompts": {
        "overview": "【参考对象】Lumy（太阳轨迹/金色时刻视觉追踪工具）（概念样图 assets/research_270102_44.jpg）\n【适用产品】屏幕控制（Screen Control）——专注计时、日落休息提醒、柔和戒刷屏时段管理\n\n一、Design & Motion Tokens\n- 色彩体系：晨雾淡金底 #FBF2DF | 晴空蔚蓝顶光 #7FB3D5 | 金色时刻琥珀弧 #F5A623 | 暮光珊瑚橘晕 #F07C54 | 暖炭灰主字 #2B2926 | 半透暖白卡 rgba(255,255,255,.72)\n- 字体层级：主标题 Inter Bold 62px（-0.025em）| 眉标大写 14px Medium | 核心时长 45 min 46px Bold tabular-nums | 悬浮卡 Sunset 18:00 22px SemiBold\n- 质感与构图：通透大气自然光渐变底 + 屏内发光琥珀半圆弧线与圆形太阳滑块 + 屏外右上角轻巧半透磨砂 Sunset 浮卡（严格保持高可读对比）\n- 动效参数：太阳锚点沿 SVG 二次贝塞尔弧线平滑巡航（mo-offset-orbit）；环境天光从浅蓝晨雾向暖琥珀平滑微移（lt-golden-arc）\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜Hook 切入：柔和晴蓝到晨金光晕缓缓展开，暖炭灰标题「SCREEN CONTROL / FOLLOW YOUR LIGHT」温柔淡入（mo-blur-in）\n- 2.0–5.0s｜主屏揭示：Android 居中挖孔直屏稳稳入镜，居中 45 min 与金色半圆弧线静谧亮起\n- 5.0–10.5s｜核心演示：太阳滑块沿弧线缓缓滑行（mo-offset-orbit），右侧同步浮现半透卡「Sunset 18:00」，示意到达日落时段自动进入 Quiet Mode\n- 10.5–13.0s｜场景过渡：简短切换「晨间专注 / 日落休息」两档柔光色温预览，杜绝压抑暗黑说教感\n- 13.0–15.0s｜结尾定格：太阳光晕柔和稳收，Quiet Mode 胶囊与 CTA 停留 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实专注计时截图）、Slot-B（真实定时屏蔽/晚间模式截图）、Slot-C（本地化主标题与时间标签，按目标地区真实格式如 24h/12h 展示）\n- 音效：温暖通透的木吉他/电钢琴轻盈氛围曲（76 BPM），进入 Quiet Mode 配清润风铃轻响\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（当前概念样图为 Android 居中挖孔直屏，投 iOS 须切换对应灵动岛外观）\n- 严禁出现「100%戒瘾/治愈拖延/永久免费」等夸大用语，仅传达顺应自然节律的温柔屏幕时间辅助",
        "imagePrompt": "Vertical 9:16 commercial mobile app key visual in a serene natural golden-hour solar-arc aesthetic. Smooth sky gradient from dawn cream (#FBF2DF) to sunlit sky blue (#7FB3D5) with glowing amber (#F5A623) and peach coral (#F07C54) halo. Centered flat punch-hole Android smartphone showing minimalist Screen Control focus UI with glowing solar arc curve, 'FOCUS ARC', '45 min', and 'Quiet Mode' pill. Translucent frosted card 'Sunset 18:00' floating beside right edge. Clean charcoal headline 'FOLLOW YOUR LIGHT' and eyebrow 'SCREEN CONTROL'. Zero gibberish.",
        "videoPrompt": "按「Lumy · 金色时刻太阳弧专注盘（ref-lumy-golden-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #FBF2DF / #7FB3D5 / #F5A623 / #F07C54 / #2B2926 天光色板。\n2. 动效组合：mo-offset-orbit、mo-blur-in、mo-stagger-up；术语：lt-golden-arc、lt-soft-shadow、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+居中直屏与右上磨砂浮卡；16:9 左 44% 清晰大字与天光色带 + 右 56% 手机直屏；1:1 居中直屏强化金色太阳弧。\n4. 太阳锚点 offset-distance 与背景渐变色温均由 renderAt(t) 确定性驱动，严禁实时定时器。\n5. 手机外观严格匹配当前投放系统（Android 居中挖孔直屏 / iOS 灵动岛）。",
        "codeSnippet": ":root{--dawn:#FBF2DF;--sky:#7FB3D5;--amber:#F5A623;--coral:#F07C54;--ink:#2B2926}\n.lm-card{background:rgba(255,255,255,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);border-radius:14px;box-shadow:0 12px 28px rgba(43,41,38,.08)}\n/* renderAt(t) */\nconst p = Math.min(1, Math.max(0, (t - 2) / 8));\nsunOrb.style.offsetDistance = `${(p * 100).toFixed(2)}%`;"
      }
    },
    {
      "id": "ref-leica-gallery-270102",
      "title": "Leica · 红标画廊级 EXIF 白边卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 23,
      "products": [
        "watermark"
      ],
      "url": "https://leica-camera.com/",
      "image": "assets/research_270102_46.jpg",
      "summary": "拆解德系影像标杆 Leica 的极简画廊哲学：暖白博物馆墙面 + 拉丝银铬边框 + 宽幅留白白边相片框 + 底部精准等宽 EXIF 参数栏与唯一克制红点，瞬间拉升水印相机的影像高级感与真实防伪权威感。",
      "prompts": {
        "overview": "【参考对象】Leica Camera（德系极简画廊留白与红点标识美学）（概念样图 assets/research_270102_46.jpg，样图中无任何第三方商标文字，仅借鉴其画廊版式比例与红点克制法则）\n【适用产品】水印相机（Timestamp Camera）——旅行摄影打卡、建筑外勤归档、画廊风日期地点防伪成片\n\n一、Design & Motion Tokens\n- 色彩体系：画廊暖白底 #FAF9F7 | 徕卡红点唯一强调 #E2001A | 拉丝银铬机身 #D6D8DC | 深炭墨黑主标 #18181A | 光学中灰辅标 #71717A\n- 字体层级：主标题 Helvetica Neue / Inter 500–600 58px（大留白呼吸感）| 眉标大写 13px 字距 0.16em | EXIF 底部栏 JetBrains Mono 14px tabular-nums（日期 / 时间 / 地点）\n- 质感与构图：极简零装饰画廊墙面 + 柔和架构级微投影 + 宽幅白边相纸包裹晴朗建筑庭院照片 + 唯一一枚小圆红点压住右下角视觉重心\n- 动效参数：首帧满幅实拍微距缓慢缩小拉远收束出宽白边（cam-aperture-pull）；EXIF 参数栏逐字稳落，红点最后轻亮定格\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.2s｜Hook 切入：满幅晴朗建筑实拍轻轻缩小拉远（cam-aperture-pull），暖白画廊宽边平滑展开，「FRAME THE MOMENT」沉静浮现\n- 2.2–5.5s｜主屏揭示：银铬直屏 Android 手机入镜，白边相框底部等宽 EXIF 元数据「2027.01.02 · 14:20 · CITY PLAZA」清晰落位\n- 5.5–10.5s｜功能演示：展示切换 2–3 套极简画廊边框模板、开关 GPS/海拔/时间防伪水印与一键保存成片，每次快门配极微红点闪烁提示\n- 10.5–13.0s｜场景延展：并排两张不同地点实拍白边样张对比，强化归档秩序感\n- 13.0–15.0s｜结尾定格：纯白画廊主卡片 + 唯一红点与简洁 CTA 稳停 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标市场真实建筑/街头/外勤清晰照片）、Slot-B（本地化日期格式、时区、地点名称与真实水印界面截图）\n- 音效：克制高级的极简氛围钢琴（84 BPM），快门瞬间配清脆真实的机械金属快门「咔嚓」声\n\n四、投放合规红线\n- 严禁在成片或文案中冒用任何相机品牌商标名或声称官方联名；样图中的日期/时间/地点（2027.01.02 / 14:20 / CITY PLAZA）仅为版式占位，实投须按地区真实本地化并保证手机状态栏时间一致\n- 严格隔离 iOS/Android 机型外观（当前概念样图为 Android 居中挖孔直屏，投 iOS 须改用对应灵动岛外观）",
        "imagePrompt": "Vertical 9:16 ultra-minimalist European fine-art photography gallery ad poster on warm gallery white matte background (#FAF9F7). Refined dark charcoal (#18181A) grotesque headline 'FRAME THE MOMENT' and muted gray (#71717A) eyebrow 'TIMESTAMP CAMERA'. Centered slim brushed silver-chrome (#D6D8DC) flat punch-hole Android smartphone showing a crisp sunlit architectural courtyard photo inside a wide white gallery matting border; below inside the border sit sharp monospace metadata '2027.01.02  14:20  CITY PLAZA' beside one tiny crimson red dot (#E2001A). Zero brand logos, zero gibberish.",
        "videoPrompt": "按「Leica · 红标画廊级 EXIF 白边卡（ref-leica-gallery-270102）」风格制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #FAF9F7 / #E2001A / #D6D8DC / #18181A / #71717A 画廊极简色板，红点严禁大面积铺开。\n2. 动效组合：mo-stroke-draw、mo-blur-in、mo-typewriter；术语：cam-aperture-pull、lt-soft-shadow、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+居中直屏宽白边相框；16:9 左 40% 极简标题与 EXIF 规格说明 + 右 60% 横向双张白边成片并列；1:1 居中正方形画廊白边成片特写。\n4. 拉镜 scale 收束与 EXIF 字符逐个显现全部由 renderAt(t) 确定性驱动。\n5. 严格隔离手机系统外观且不得包含任何第三方相机品牌 Logo。",
        "codeSnippet": ":root{--paper:#FAF9F7;--red:#E2001A;--silver:#D6D8DC;--ink:#18181A;--muted:#71717A}\n.lc-frame{background:#fff;padding:18px 18px 28px;box-shadow:0 20px 44px rgba(24,24,26,.09)}\n.lc-exif{display:flex;align-items:center;justify-content:space-between;font:500 12px/1 'JetBrains Mono',monospace;color:var(--ink);margin-top:14px}\n.lc-dot{width:8px;height:8px;border-radius:50%;background:var(--red);flex:none}"
      }
    },
    {
      "id": "ref-structured-270102",
      "title": "Structured · 蜜桃珊瑚竖向时间轴（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 24,
      "products": [
        "screen"
      ],
      "url": "https://structured.app/",
      "image": "assets/research_270102_50.jpg",
      "summary": "拆解全球高口碑可视化日程工具 Structured 的柔和日光色彩系统：云白到蜜桃粉雾再到晴蓝的呼吸感渐变 + 左侧竖向虚线时间轴 + 四色低饱和日程圆点（珊瑚专注/天蓝深工/薰衣草休息/薄荷睡眠）与悬浮微胶囊，温柔消除焦虑并讲清「一天的时间去哪了」。",
      "prompts": {
        "overview": "【参考对象】Structured 可视化日程规划 App 的低饱和粉彩时间轴视觉系统（概念样图 assets/research_270102_50.jpg）\n【适用产品】屏幕控制（Screen Control）——时段屏蔽规划、番茄专注日程、睡前 Quiet Mode 习惯引导\n\n一、Design & Motion Tokens\n- 色彩体系：云雾白底 #FDFBF9 | 蜜桃柔粉晕 #FDE2DA | 晴雾浅蓝晕 #DCEEFB | 珊瑚红专注主色 #F48C72 | 天蓝深工圆点 #7CC0F2 | 薰衣草休息圆点 #B794F4 | 薄荷睡眠圆点 #75D1A2 | 深炭黑标题 #1F242D\n- 字体层级：海报主标 Inter ExtraBold 60px（-0.025em）| 眉标大写 13px 字距 0.14em 珊瑚色 | 时间戳 14px tabular-nums 中灰 | 日程项 20px Bold | 悬浮胶囊 16px SemiBold\n- 材质与构图：通透无硬框大柔光背景 + 极细 1.5px 虚线竖轴串联四枚 22px 糖果圆点 + 两枚轻微 ±6° 倾角的纯白悬浮胶囊（25 MIN / QUIET）带大面积浅柔阴影\n- 动效参数：虚线时间轴自上而下 stroke-dashoffset 描出（mo-stroke-draw）；四枚时间节点错峰弹性落位 stagger 0.14s（mo-spring-pop）；悬浮胶囊正弦微浮 ±5px（mo-phone-float）\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜Hook 切入：柔和云白蜜桃天光背景静静展开，深炭黑大字「Shape Your Day.」轻盈淡入（mo-blur-in），无刺眼红警或恐吓说教\n- 2.0–5.2s｜主屏揭示：银白边框居中挖孔直屏 Android 手机平稳入镜，屏内竖向虚线时间轴逐段向下延伸描线\n- 5.2–10.5s｜日程排布：09:00 Focus（珊瑚）、11:00 Deep Work（天蓝）、14:00 Break（薰衣草）、22:00 Sleep（薄荷）四枚圆点错峰弹出；左右两枚倾斜纯白胶囊「25 MIN」「QUIET」轻盈飞入贴合\n- 10.5–13.0s｜状态触发：点击底部柔和珊瑚「START FOCUS」胶囊，屏幕轻轻切换至专注进行态提示\n- 13.0–15.0s｜结尾定格：手机稳居中心，柔和胶囊与品牌 CTA 静稳停留 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实屏幕控制定时屏蔽/专注时间表截图）、Slot-B（目标语言短日程标签，严格保持 2–3 个单词短促易读）、Slot-C（按地区切换 12h/24h 时间格式）\n- 音效：温暖轻松的原声电钢琴与软木打击乐 BGM（84 BPM），每个日程圆点弹出配一枚柔和上升的马林巴木琴音\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（概念样图为 Android 居中挖孔直屏与原生信号栏，投 iOS 须改用对应灵动岛与系统状态栏）\n- 严禁出现「治疗拖延症/医学改善专注/100%戒断手机/永久免费」等违规承诺\n- 悬浮胶囊严禁遮挡核心时间轴文字与操作按钮",
        "imagePrompt": "Vertical 9:16 calm daylight visual day-planner mobile app advertising poster inspired by soft pastel vertical timeline UI. Soft gradient backdrop from cloud white (#FDFBF9) through pale blush peach (#FDE2DA) into whisper sky mist (#DCEEFB). Coral eyebrow 'VISUAL TIMELINE' and clean dark charcoal headline 'Shape Your Day.'. Centered slim silver-white flat punch-hole Android smartphone showing a crisp minimalist Screen Control timeline UI: vertical dotted axis with pastel dots '09:00 Focus', '11:00 Deep Work', '14:00 Break', '22:00 Sleep', and coral pill 'START FOCUS'. Two tilted white floating reminder pills '25 MIN' and 'QUIET'. Zero gibberish, zero logos.",
        "videoPrompt": "按「Structured · 蜜桃珊瑚竖向时间轴（ref-structured-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 严格锁定 #FDFBF9 / #FDE2DA / #DCEEFB / #F48C72 / #7CC0F2 / #B794F4 / #75D1A2 / #1F242D 柔彩日光色板，禁止混入暗黑科技背景。\n2. 动效组合：mo-stroke-draw、mo-spring-pop、mo-stagger-up、mo-blur-in；术语：lt-soft-pastel-bloom、lt-soft-shadow、cam-static-lock、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+居中直屏与双侧斜倾悬浮胶囊；16:9 左 44% 清晰大字与放大时间轴图示 + 右 56% 高清直屏；1:1 居中直屏压缩上下留白并保留双胶囊平衡。\n4. 虚线时间轴描线进度、圆点错峰缩放与胶囊浮动偏移全部由 renderAt(t) 确定性计算，严禁实时定时器。\n5. 手机外观严格匹配投放系统（Android 居中挖孔直屏 / iOS 灵动岛）。",
        "codeSnippet": ":root{--bg:#FDFBF9;--peach:#FDE2DA;--mist:#DCEEFB;--coral:#F48C72;--sky:#7CC0F2;--lav:#B794F4;--mint:#75D1A2;--ink:#1F242D}\n.st-wrap{background:radial-gradient(circle at 80% 18%,var(--peach),transparent 52%),radial-gradient(circle at 20% 88%,var(--mist),transparent 56%),var(--bg)}\n.st-pill{background:#fff;border-radius:999px;padding:10px 18px;box-shadow:0 14px 28px rgba(31,36,45,.09);color:var(--ink)}\n/* renderAt(t) */\nconst p = Math.min(1, Math.max(0, (t - 0.6) / 1.4));\naxisLine.style.strokeDashoffset = String(len * (1 - p));"
      }
    },
    {
      "id": "ref-notboring-cam-270102",
      "title": "Not Boring Camera · 3D 复古拟物彩壳相机（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 24,
      "products": [
        "watermark"
      ],
      "url": "https://notbor.ing/",
      "image": "assets/research_270102_52.jpg",
      "summary": "拆解 Apple 2026 年度 iPhone 应用得主 (Not Boring) Camera 的反同质化美学：哑光荔枝纹复古翡翠绿机身皮肤 + 拉丝奶油取景框 + 立体橘橙快门键与悬浮滚花拨盘，把冰冷的水印工具做出让人忍不住想按下快门的潮玩相机触感。",
      "prompts": {
        "overview": "【参考对象】(Not Boring) Camera（Not Boring Software，2026 App Store 年度设计标杆）的 3D 复古拟物机身与彩壳定制美学（概念样图 assets/research_270102_52.jpg；本图已严格隔离为 Android 居中挖孔直屏外观且不含任何第三方商标）\n【适用产品】水印相机（Timestamp Camera）——旅行实景打卡、日常纪实水印、户外/街拍时间温度地点留档\n\n一、Design & Motion Tokens\n- 色彩体系：暖奶油影棚底 #F4F1EA | 复古翡翠绿荔枝纹机身 #1E6B52 | 拉丝暖奶油金属取景框 #E7E1D4 | 高光橘橙快门键 #FF6B2B | 深炭墨黑主标题 #1A1D21\n- 字体层级：海报主标 Inter ExtraBold 60px（-0.03em）| 眉标大写 14px 翡翠绿字距 0.14em | 取景器水印 JetBrains Mono 13px tabular-nums（日期 / 时间 / 地点 / 温度）\n- 材质与构图：微皮革颗粒纹理 + 内凹高光斜角取景框 + 立体光泽圆形橘橙快门键；屏幕两侧轻巧悬浮 1 枚微缩橘橙快门帽与 1 枚翡翠绿滚花曝光拨盘增加三维空气感\n- 动效参数：拨盘阻尼旋转 0°→45°（cubic-bezier(.34,1.56,.64,1)）；快门按下 scale 1→0.88→1 配 0.10s 白闪；水印文字按打字机节奏清晰落印（mo-typewriter）\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜Hook 切入：暖奶油棚拍背景中，翡翠绿滚花拨盘与橘橙快门帽先后弹跳现身（mo-spring-pop），大字「Stamp the Moment.」沉稳落位\n- 2.0–5.2s｜机身入画：Android 居中挖孔直屏手机现身，屏内呈现立体感十足的翡翠绿荔枝纹拟物相机界面与海岸日光取景画面\n- 5.2–10.5s｜快门高潮：手指轻按底部橘橙圆形快门键（scale 按压回弹 + 机械快门音），画面微闪，取景框左下角清透落印等宽白色水印「2027.01.02 14:20 / COAST VIEW 21°C」（mo-typewriter + mo-journal-stamp）\n- 10.5–13.0s｜彩壳快切：演示轻拨滚花拨盘在「翡翠绿 / 钴海蓝 / 琥珀橙」三款活力复古相机边框间顺滑切换，增强视觉愉悦感\n- 13.0–15.0s｜结尾定格：成片取景稳稳居正，简洁 CTA 停留 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标国家/地区真实晴朗街景/海岸/工地实拍照片）、Slot-B（真实本地化日期制式、24h/12h 时间、地名与公/英制温度）、Slot-C（本地化主标题与按钮文案）\n- 音效：复古轻快的独立放克/轻电吉他律动 BGM（108 BPM），核心节点配真实的机械单反快门「咔嚓」与金属滚花拨盘「咔嗒咔嗒」微拟音\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（当前概念样图为 Android 居中挖孔直屏，投 iOS 须改用对应灵动岛外观）\n- 严禁出现「Not Boring」或任何第三方相机品牌名称/Logo；样图日期/时间/地点/温度仅为版式占位，实投须按地区真实本地化且确保状态栏一致\n- 严禁宣传「100%法律防伪/永不篡改」等夸大承诺",
        "imagePrompt": "Vertical 9:16 joyful tactile 3D skeuomorphic retro-modern Timestamp Camera app poster on warm cream studio backdrop (#F4F1EA). Emerald eyebrow 'TACTILE CAMERA' and bold charcoal headline 'Stamp the Moment.'. Centered punch-hole Android smartphone showing a rich leather-grained emerald-green (#1E6B52) camera UI with brushed cream inner frame (#E7E1D4) and glossy tangerine-orange (#FF6B2B) round shutter button. Viewfinder displays a sunlit coastal boardwalk stamped with crisp white monospace text '2027.01.02 14:20' and 'COAST VIEW 21°C'. Floating miniature tangerine shutter cap and emerald knurled dial disc beside the phone. Zero brand logos, zero gibberish.",
        "videoPrompt": "按「Not Boring Camera · 3D 复古拟物彩壳相机（ref-notboring-cam-270102）」风格制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #F4F1EA / #1E6B52 / #E7E1D4 / #FF6B2B / #1A1D21 复古翡翠撞橘橙色板。\n2. 动效组合：mo-spring-pop、mo-typewriter、mo-journal-stamp、mo-tap-ripple；术语：cam-tilt-card、lt-brushed-metal、lt-soft-shadow、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+居中拟物机身与两侧微缩悬浮拨盘；16:9 左 44% 复古大字与放大的拨盘/快门帽特写 + 右 56% 高清直屏取景；1:1 居中取景框突出橘橙快门键与时间戳。\n4. 拨盘旋转、快门按压缩放、闪光透明度与水印字符输出全部由 renderAt(t) 确定性驱动。\n5. 严格隔离手机系统外观，实投文案须完全本地化且不含第三方品牌商标。",
        "codeSnippet": ":root{--bg:#F4F1EA;--emerald:#1E6B52;--bezel:#E7E1D4;--orange:#FF6B2B;--ink:#1A1D21}\n.nbc-shutter{width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF8B57,var(--orange) 70%,#D94B14);box-shadow:0 6px 0 #B33C0E,0 14px 24px rgba(26,29,33,.22)}\n.nbc-wm{font:600 13px/1.35 'JetBrains Mono',monospace;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.45)}\n/* renderAt(t) */\nconst deg = Math.min(45, Math.max(0, (t - 1.5) * 35));\ndial.style.transform = `rotate(${deg.toFixed(1)}deg)`;"
      }
    },
    {
      "id": "ref-onesec-breath-270102",
      "title": "one sec · 极简缺口呼吸拦截环（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 25,
      "products": [
        "screen"
      ],
      "url": "https://one-sec.app/",
      "image": "assets/research_270102_56.jpg",
      "summary": "拆解数字健康标杆 one sec 的「有意识摩擦（Mindful Friction）」反注意力美学：清澈雾白底色 + 标志性右上缺口 3D 磨砂玻璃圆环（呼吸青绿渐变专注靛紫）+ 屏内单句呼吸引导，不恐吓、不说教，温柔打断无意识刷屏循环。",
      "prompts": {
        "overview": "【参考对象】one sec 数字健康 App 的极简呼吸拦截视觉系统（概念样图 assets/research_270102_56.jpg）\n【适用产品】屏幕控制（Screen Control）——打开高消耗 App 前的冷静缓冲拦截、深呼吸暂停计时、专注回归引导\n\n一、Design & Motion Tokens\n- 色彩体系：清澈雾白渐变底 #F4F9F8 → #E8F4F2 | 呼吸青绿 #18B8A6 | 专注靛紫 #6D5EF5 | 纯白界面 #FFFFFF | 深松墨字 #132024\n- 字体层级：海报主标 Inter SemiBold 60px（-0.02em）| 眉标大写 13px 字距 0.16em 青绿色 | 屏内状态词 BREATHE 28px Bold | 计时器 14px tabular-nums 中灰\n- 材质与构图：手机正后方托浮一枚带右上角缺口的 3D 哑光磨砂玻璃圆环（象征「打断无限滑屏循环」），从左上青绿温柔过渡至右下靛紫，与浅雾白背景拉开细腻层次；大量留白营造降噪感\n- 动效参数：背景缺口环与屏内呼吸圈严格按正弦呼吸节奏同步缩放 0.94→1.08（周期 4.5s sine.inOut）；倒计时数字每秒平稳递减 00:05→00:00；底部深墨色 PAUSE 胶囊轻压回弹\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜Hook 切入：柔和雾白清晨天光静静展开，深松墨大字「Take a breath.」柔焦淡入（mo-blur-in），无任何警报红灯\n- 2.0–5.0s｜循环打断隐喻：后景 3D 青绿→靛紫磨砂缺口环轻盈浮现，直屏 Android 手机从下方平稳落位居中\n- 5.0–10.5s｜呼吸演示：屏内同心浅青光圈缓慢扩张收缩，计时器从 00:05 平稳倒数，配合温和文字节奏引导用户停顿一下再决定是否继续刷屏\n- 10.5–13.0s｜决策触发：点击底部深松墨 PAUSE 胶囊，界面清爽提示已返回专注状态\n- 13.0–15.0s｜结尾定格：缺口圆环与手机安静居正中，品牌标识与简洁 CTA 停稳 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实屏幕控制拦截缓冲页/计时页截图）、Slot-B（目标语种简洁短句，如 Take a breath. / Breathe / Pause）、Slot-C（本地化倒计时格式）\n- 音效：安静通透的极简环境钢琴 + 轻柔海风白噪音 BGM（68 BPM），呼吸扩张时配一枚渐强渐弱的柔和空气泛音\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛与对应状态栏）\n- 严禁出现「one sec」等第三方 App 商标或标志性字母图标原稿复制\n- 严禁承诺「治疗手机成瘾/医学焦虑/100%戒断」等夸大表述",
        "imagePrompt": "Vertical 9:16 calm anti-attention wellness mobile app key visual on luminous aqua-mist white gradient (#F4F9F8). Translucent matte-frosted 3D glass torus ring with a subtle open gap at top-right glowing softly from breathing turquoise (#18B8A6) to gentle indigo (#6D5EF5) behind a centered flat-screen punch-hole Android smartphone. Phone screen displays clean white Screen Control UI with soft turquoise breathing circle, 'BREATHE', '00:05', and dark slate pill button 'PAUSE'. Headline 'Take a breath.' with teal eyebrow 'FOCUS PAUSE'. Zero logos, zero gibberish.",
        "videoPrompt": "按「one sec · 极简缺口呼吸拦截环（ref-onesec-breath-270102）」风格制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #F4F9F8 / #18B8A6 / #6D5EF5 / #FFFFFF / #132024 雾白青紫呼吸色板。\n2. 动效组合：mo-breathe-ring、mo-liquid-displace、mo-blur-in、mo-progress-fill；术语：lt-glass-caustic-dome、cam-slow-drift、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+居中直屏与后景缺口环；16:9 左 42% 极简大字与冷静文案 + 右 58% 磨砂缺口环环绕手机；1:1 居中缺口环与手机特写。\n4. 呼吸圈缩放、SVG stroke-dashoffset 缺口进度与倒计时数字均由 renderAt(t) 确定性驱动。\n5. 严格隔离手机系统外观且不得包含第三方商标。",
        "codeSnippet": ":root{--bg:#F4F9F8;--teal:#18B8A6;--indigo:#6D5EF5;--ink:#132024}\n.os-wrap{background:linear-gradient(180deg,#F4F9F8,#E8F4F2);color:var(--ink)}\n.os-ring{width:280px;height:280px;border-radius:50%;border:24px solid transparent;background:linear-gradient(135deg,rgba(24,184,166,.78),rgba(109,94,245,.72)) border-box;-webkit-mask:linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;filter:blur(.6px)}\n/* renderAt(t) */\nconst s = 1 + 0.07 * Math.sin(t * Math.PI * 2 / 4.5);\nring.style.transform = `scale(${s.toFixed(4)})`;"
      }
    },
    {
      "id": "ref-hasselblad-optics-270102",
      "title": "Hasselblad · 北欧中画幅取景台（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 25,
      "products": [
        "watermark"
      ],
      "url": "https://www.hasselblad.com/",
      "image": "assets/research_270102_58.jpg",
      "summary": "本期唯一暗色精品（1/6）：拆解北欧顶级中画幅相机的精密光学界面语言——哑光深钛炭黑画布 + 1px 银灰三分框与刻度十字线 + 唯一一抹信号橙快门圆点，衬托屏内晴朗实拍与清晰等宽时间戳/地点水印，极致克制专业。",
      "prompts": {
        "overview": "【参考对象】北欧中画幅精密光学相机 UI 语言（概念样图 assets/research_270102_58.jpg）\n【适用产品】水印相机（Timestamp Camera）——外勤/工程/建筑/旅行的高可信度时间地点水印实拍\n\n一、Design & Motion Tokens\n- 色彩体系：曜钛深黑底 #121315 | 光学面板灰 #1E2126 | 信号橙快门点 #F06A1A | 北欧冷白字 #F2F3F5 | 刻度银灰线 #8A8F98\n- 字体层级：海报主标 Inter SemiBold 60px（-0.015em）| 眉标大写等宽 13px 字距 0.18em 银灰 | 水印日期/时间/地名 14px JetBrains Mono tabular-nums 纯白微投影\n- 材质与构图：纯哑光钛黑无多余装饰纹理，只留 1px 银灰四角L形取景框、中央十字准星、右侧精细焦距刻度尺，以及一颗柔和微发光的信号橙圆形指示灯/快门键；以冷冽工业暗场高反差凸显屏内日光建筑成片的清澈真实感\n- 动效参数：四角取景框由外向内微收锁定 1.06→1.00（0.55s power3.out）；时间戳等宽字符逐字显现（mo-typewriter）；信号橙快门圆点按下缩至 0.88 并触发一瞬柔和白闪\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜光学唤醒：深钛暗场中极细银灰十字准星精准划出（mo-stroke-draw），顶部冷白标题「Shot. Verified.」利落淡入\n- 2.0–5.0s｜取景器锁定：哑光黑直屏 Android 手机正中入场，左右 1px 取景框与刻度尺同步收紧锁定，右侧橙点轻亮\n- 5.0–10.5s｜实拍压印：屏内日光建筑公园景致清晰呈现，轻点底部信号橙快门键（瞬间轻微白闪），左下角逐字压印等宽水印「2027.01.02 / 14:20 / CITY PARK」（演示占位）\n- 10.5–13.0s｜细节微推：缓慢推镜靠近时间戳水印区（cam-push-in），呈现高对比度清晰可读细节\n- 13.0–15.0s｜静稳收束：拉回全景定格，保持北欧工业克制留白 ≥2s\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标市场真实日景/工程/旅拍高清实拍图，无第三方水印）、Slot-B（完全本地化的日期格式、24h/12h 时间与真实占位地名）、Slot-C（本地化主标与按钮）\n- 音效：低沉精密的极简电子脉冲节奏（92 BPM），核心节点配真实的机械镜间快门「咔嚓」与光圈拨盘细微清脆声\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 严禁出现「Hasselblad」或「H」字母标等任何第三方相机商标；样图中日期/时间/地点（2027.01.02 / 14:20 / CITY PARK）仅作版式占位，实投须按目标地区真实本地化且确保状态栏时间一致\n- 严禁承诺「100%防伪/法律认证/永不可篡改」等违规夸大话术",
        "imagePrompt": "Vertical 9:16 Scandinavian precision medium-format optics studio poster on deep matte titanium charcoal (#121315). Hair-thin 1px silver-grey (#8A8F98) rule-of-thirds brackets, corner tick marks, and one glowing signal-orange (#F06A1A) circular indicator dot around a centered matte-black punch-hole Android smartphone. Phone screen shows a bright daytime glass park pavilion viewfinder stamped bottom-left with white monospace text '2027.01.02', '14:20', 'CITY PARK' and a minimalist signal-orange round shutter button. Headline 'Shot. Verified.' in cool white (#F2F3F5) with eyebrow 'OPTICS · STAMP'. Zero third-party logos.",
        "videoPrompt": "按「Hasselblad · 北欧中画幅取景台（ref-hasselblad-optics-270102）」风格制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #121315 / #1E2126 / #F06A1A / #F2F3F5 / #8A8F98 北欧钛灰橙点色板。\n2. 动效组合：mo-stroke-draw、mo-typewriter、mo-tap-ripple、mo-blur-in；术语：cam-push-in、lt-rim、rh-hold。\n3. 三尺寸独立构图：9:16 上标题+居中直屏配左右 1px 取景框；16:9 左 40% 标题与等宽光学参数 + 右 60% 大幅直屏实拍与右置信号橙快门点；1:1 居中取景框突出清晰水印与橙点。\n4. 取景框收紧、快门白闪与时间戳字符输出均由 renderAt(t) 确定性驱动。\n5. 严格隔离手机系统外观，严禁任何第三方相机品牌 Logo。",
        "codeSnippet": ":root{--bg:#121315;--panel:#1E2126;--orange:#F06A1A;--white:#F2F3F5;--silver:#8A8F98}\n.hb-bracket{border:1px solid rgba(138,143,152,.55);border-radius:4px}\n.hb-dot{width:14px;height:14px;border-radius:50%;background:var(--orange);box-shadow:0 0 18px rgba(240,106,26,.55)}\n.hb-wm{font:500 13px/1.45 'JetBrains Mono',monospace;color:#fff;font-variant-numeric:tabular-nums;text-shadow:0 1px 4px rgba(0,0,0,.55)}"
      }
    },
    {
      "id": "ref-streaks-rings-270102",
      "title": "Streaks · 极简彩环专注自律卡（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 26,
      "products": [
        "screen"
      ],
      "url": "https://streaks.app/",
      "image": "assets/research_270102_62.jpg",
      "summary": "Apple Design Award 获奖应用亮色版深拆：洁净浅雾白底（#F5F7FA）+ 2×2 纯白圆角任务卡 + 高对比翡翠绿/橘红/钴蓝/琥珀厚圆环，未完成时轻盈通透、达成即实色填满弹跳打勾，清爽零焦虑。",
      "prompts": {
        "overview": "【参考对象】Streaks 亮色主题高对比任务圆环设计语言（概念样图 assets/research_270102_62.jpg）\n【适用产品】屏幕控制（Screen Control）——专注时段、睡前断网、阅读替代与休息习惯打卡\n\n一、Design & Motion Tokens\n- 色彩体系：浅雾白底 #F5F7FA | 纯白卡片 #FFFFFF | 橘红专注环 #FF5E3A | 翡翠自律绿 #16A34A | 钴蓝阅读环 #2563EB | 琥珀休息环 #F59E0B | 深炭黑标题 #18181B\n- 字体层级：顶标 Inter ExtraBold 58px；屏内 DAY 14 粗体 tabular-nums 32px；卡片标签全大写 13px 字距 0.08em\n- 材质与构图：浅雾白无缝摄影台面 + 悬浮半透明亚克力彩色小圆片（绿/橘/蓝）与哑光白圆角方块实物投影，营造触手可及的清爽桌搭感；屏内严格 2×2 对称大圆角卡片，零多余文字噪点\n- 动效参数：外圈彩色亚克力片以 3 层 Z 轴预备视差轻移入场（cam-ordinary-parallax）；进度环用锥形渐变或 stroke-dashoffset 平稳扫满（mo-conic-sweep），达成瞬间实色填充并弹性缩放 0.9→1.08→1.00 弹白勾\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜清爽开场：浅雾白台面晨光微斜，顶部 DAILY FOCUS 利落淡入，彩盘从四周轻盈汇入\n- 2.0–5.0s｜任务盘展开：居中银白 Android 直屏手机呈现 2×2 卡片（FOCUS / SLEEP / READ / BREAK），四色进度环错峰绘出（mo-progress-fill）\n- 5.0–10.5s｜正反馈闭环：FOCUS 橘环推进合拢，SLEEP 绿圆瞬间填满实色弹跳出现纯白对勾，DAY 数字跳升至 14（mo-number-roll）\n- 10.5–13.0s｜微推细节：缓慢推进突出高对比度清晰进度环与完成态对勾（cam-push-in）\n- 13.0–15.0s｜静稳收束：拉回全景搭配漂浮彩盘定格 ≥2s（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（4 项本地化短词标签，如专注/睡眠/阅读/休息）、Slot-B（连续天数变量）、Slot-C（顶部主标与品牌 CTA）\n- 音效：明快干净的木琴/马林巴轻节奏（108 BPM），圆环合拢时配一声温润清脆的陶瓷「叮」与软弹提示音\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 严禁出现 Streaks 商标或第三方图标版权素材；严禁「治疗手机成瘾/100%戒断」等医疗化夸大承诺",
        "imagePrompt": "Vertical 9:16 bright daylight studio concept poster on soft alabaster-white (#F5F7FA). Centered flat-edge white/silver punch-hole Android smartphone surrounded by matte ceramic-white rounded square tokens and translucent green (#16A34A), tangerine (#FF5E3A), and cobalt blue (#2563EB) acrylic disks casting soft ambient shadows. Clean white app UI showing 2x2 grid of thick colored habit completion rings: FOCUS (tangerine ring), SLEEP (emerald solid circle with white checkmark), READ (cobalt blue ring), BREAK (amber ring), header 'DAY 14 / SCREEN CONTROL'. Top outside heading 'DAILY FOCUS'. Zero logos or trademarks.",
        "videoPrompt": "按「Streaks · 极简彩环专注自律卡（ref-streaks-rings-270102）」制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #F5F7FA / #FFFFFF / #FF5E3A / #16A34A / #2563EB / #F59E0B / #18181B 亮彩极简色板。\n2. 动效组合：mo-conic-sweep、mo-progress-fill、mo-spring-pop、mo-number-roll；运镜术语：cam-ordinary-parallax、lt-soft-shadow、rh-hold。\n3. 三尺寸独立构图：9:16 顶标+居中直屏配四周悬浮彩片；16:9 左 40% 主标与连续天数大卡 + 右 60% 居中直屏与立体彩片视差；1:1 居中紧致呈现 2×2 四色彩环卡片。\n4. 所有圆环扫满与打勾弹跳均由 renderAt(t) 确定性驱动；严格隔离系统外观，无任何第三方商标。",
        "codeSnippet": ":root{--bg:#F5F7FA;--card:#FFFFFF;--focus:#FF5E3A;--sleep:#16A34A;--read:#2563EB;--break:#F59E0B;--ink:#18181B}\n.sk-card{background:var(--card);border-radius:20px;border:1px solid #E8ECF2;box-shadow:0 8px 20px rgba(24,24,27,.05)}\n.sk-done{background:var(--sleep);color:#fff;border-radius:50%;transform:scale(1)}"
      }
    },
    {
      "id": "ref-peakvisor-ar-270102",
      "title": "PeakVisor · 晴空山峰 AR 海拔实况卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 26,
      "products": [
        "watermark"
      ],
      "url": "https://peakvisor.com/",
      "image": "assets/research_270102_64.jpg",
      "summary": "晴空自然日光户外实拍深拆：高原天蓝渐变（#2E86DE）+ 洁白雪峰矢量轮廓线框 + 太阳弧刻度线 + 唯一户外橙峰顶锚点（#FF6B2B），底部悬浮轻磨砂经纬/海拔/日期水印条，明亮通透又极具工程专业可信度。",
      "prompts": {
        "overview": "【参考对象】PeakVisor 户外 AR 山峰轮廓与海拔坐标叠层 UI 语言（概念样图 assets/research_270102_64.jpg）\n【适用产品】水印相机（Timestamp Camera）——徒步登山、户外踏勘、公路旅行、工程外勤地点海拔水印\n\n一、Design & Motion Tokens\n- 色彩体系：高原晴天蓝 #2E86DE | 浅冰天际蓝 #BEE3F8 | 雪脊白线框 #F8FAFC | 户外坐标橙 #FF6B2B | 磨砂底黑 #0F172A（rgba 28% 半透）\n- 字体层级：顶标大写 Inter Medium 18px 字距 0.2em；峰顶海拔 2,480 m 等宽 tabular-nums 18px；底栏水印条 13px JetBrains Mono\n- 材质与构图：外景晴空雪山实拍铺满画布，屏内实时叠绘极细 1.5px 白色山脊等高轮廓线与顶部弧形太阳刻度线，仅用一个户外橙小坐标钉点亮核心峰顶，底部轻磨砂胶囊栏整合地名/纬度/日期，零臃肿黑框遮挡风景\n- 动效参数：白色山脊矢量折线沿山体轮廓自左向右描线贴合（mo-stroke-draw）；橙色坐标钉弹性落位并轻脉冲（mo-spring-pop）；太阳刻度弧轻微平移跟随镜头微推\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜晴空破镜：高原晴蓝天际渐亮，顶部细白太阳弧与 FIELD STAMP 轻盈浮出\n- 2.0–5.0s｜取景对齐：钛银直屏 Android 手机正中入场，屏内雪山实景与外部天空无缝贯通，给人通透 AR 穿透感\n- 5.0–10.5s｜山脊锚定：白色山脊折线丝滑描边锁住真实峰脊（mo-stroke-draw），户外橙峰顶针落定并弹出读数 2,480 m；底部轻磨砂条逐项显现 ALPINE RIDGE | N 46.5° | 2027.01.02（mo-typewriter）\n- 10.5–13.0s｜慢推定格：镜头轻缓推进聚焦底栏清晰水印与雪峰橙标（cam-push-in）\n- 13.0–15.0s｜静稳留白：拉回全景定格 ≥2s，展现明亮出片的户外实拍成片感（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标市场真实高海拔/景区/户外日景实拍照片）、Slot-B（完全本地化的占位地名、经纬坐标与日期格式）、Slot-C（海拔单位 m/ft 按市场切换）\n- 音效：清冽大气的户外原声吉他 + 轻风环境铺底，描线对齐时配轻脆电子定位「哔」声与快门咔嚓\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 样图中 ALPINE RIDGE / N 46.5° / 2027.01.02 / 2,480 m 仅作版式占位，实投须按目标地区真实本地化且确保状态栏与水印时间一致\n- 严禁出现 PeakVisor 等第三方品牌商标；严禁承诺「100% 法律效力/永不伪造/军工级精准」等违规措辞",
        "imagePrompt": "Vertical 9:16 bright high-altitude alpine daylight poster (#2E86DE sky to #BEE3F8 horizon) with sunlit snow-dusted mountain peaks, faint crisp white vector ridge line and solar arc floating in sky. Centered matte titanium-silver punch-hole Android smartphone displaying matching live camera viewfinder with ultra-clean white geometric ridge outline tracing peaks, vibrant orange (#FF6B2B) summit pin '2,480 m', subtle sun arc, and frosted-glass bottom watermark bar 'ALPINE RIDGE | N 46.5° | 2027.01.02'. Minimal top label 'FIELD STAMP'. Zero logos.",
        "videoPrompt": "按「PeakVisor · 晴空山峰 AR 海拔实况卡（ref-peakvisor-ar-270102）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #2E86DE / #BEE3F8 / #F8FAFC / #FF6B2B / #0F172A 晴空户外色板。\n2. 动效组合：mo-stroke-draw、mo-spring-pop、mo-typewriter、cam-push-in；光影术语：lt-golden-hour、cam-ordinary-parallax、rh-hold。\n3. 三尺寸独立构图：9:16 晴空贯通+居中手机展示山脊线与底部磨砂水印条；16:9 左 38% 清爽蓝天文案与海拔参数卡 + 右 62% 宽幅雪山取景手机；1:1 居中突出橙标峰顶与底栏坐标条。\n4. 描线贴合与坐标弹出全部由 renderAt(t) 确定性驱动；实投须本地化全部地名/经纬/日期/单位。",
        "codeSnippet": ":root{--sky:#2E86DE;--horizon:#BEE3F8;--ridge:#F8FAFC;--pin:#FF6B2B;--bar:rgba(15,23,42,.34)}\n.pv-bar{background:var(--bar);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.32);border-radius:999px;color:#fff;font:500 12px/1 'JetBrains Mono',monospace;font-variant-numeric:tabular-nums}\n.pv-pin{background:var(--pin);color:#fff;border-radius:999px;box-shadow:0 6px 16px rgba(255,107,43,.45)}"
      }
    },
    {
      "id": "ref-hatch-sunrise-270102",
      "title": "Hatch Restore · 晨曦日出光环唤醒仪（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 27,
      "products": [
        "screen"
      ],
      "url": "https://www.hatch.co/",
      "summary": "拆解数字助眠标杆 Hatch Restore 的「昼夜节律渐变光环（Circadian Sunrise Light）」设计语言：暖云白织物台面 + 手机后景半圆磨砂日出灯环（破晓橘金→珊瑚桃→日光黄）+ 极简晨间专注界面，零刺眼蓝光、零说教警告，温柔建立健康用机边界。",
      "prompts": {
        "overview": "【参考对象】Hatch Restore 晨曦日出唤醒灯及其配套 App 的昼夜光环语言（概念样图见 image 字段）\n【适用产品】屏幕控制（Screen Control）——睡前断网日落（Wind Down）、早晨免刷屏唤醒、温柔专注计时\n\n一、Design & Motion Tokens\n- 色彩体系：暖云白亚麻底 #F9F8F6 | 破晓橘金 #F2994A | 晨曦珊瑚桃 #F58B73 | 琥珀日光黄 #FFD166 | 暖深褐墨字 #2B211C\n- 字体层级：海报主标 Inter SemiBold 58px（-0.02em）| 眉标大写 13px 字距 0.18em | 屏内标题 WIND DOWN 22px 暖深褐 | 时刻数字 06:45 tabular-nums 36px\n- 材质与构图：柔暖亚麻雾白台面，手机正后方升起一只半圆形磨砂柔光灯环，模拟实体床头灯自深珊瑚橙自然过渡到金色晨曦光的物理漫反射，整体静谧松弛、呼吸感极强\n- 动效参数：日出半圆光环沿 Y 轴缓升 24px 并随色温曲线从深橘平滑渐变至金黄（lt-sunrise-horizon，3.6s sine.inOut）；时刻数字安静淡入淡出，无闪烁跳跃；底部暖琥珀 BEGIN 胶囊柔和按压回弹\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.5s｜破晓唤醒：柔暖云白底色静静铺开，半圆磨砂灯环从手机后沿缓慢浮升并由珊瑚桃渐明为日光黄（lt-sunrise-horizon）\n- 2.5–5.5s｜屏面入镜：Android 居中挖孔直屏手机稳稳落位居中，上方主标 Rest. Reset. 温柔淡入（mo-blur-in）\n- 5.5–10.5s｜节律切换：屏内演示睡前开启屏幕控制定时，时刻从 23:00 柔和过渡至次晨 06:45 Morning Focus，柔和提醒放下手机安心休息\n- 10.5–13.0s｜晨光定格：轻点琥珀 BEGIN 按钮，光环亮度轻微扩展包裹整机\n- 13.0–15.0s｜静稳收束：保持柔和晨曦余光定格 ≥2s（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（真实屏幕控制定时锁屏/专注设置截图）、Slot-B（目标语种简洁短句 Rest. Reset. / WIND DOWN / BEGIN）、Slot-C（本地化 12h/24h 时间格式）\n- 音效：温暖安静的木质八音盒/环境合成器钢琴（64 BPM），光环升起时配极轻柔和风声渐入\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛与对应状态栏）\n- 严禁出现 Hatch / Restore 等第三方品牌商标与实体外观 1:1 复刻\n- 严禁承诺「治疗失眠/改善褪黑素/医学助眠」等医疗化夸大宣称",
        "imagePrompt": "Vertical 9:16 serene circadian daylight wellness mobile app poster inspired by minimalist sunrise bedside wake lamps. Warm cloud-white matte studio background (#F9F8F6) illuminated from behind a centered flat-screen punch-hole Android smartphone by a large soft frosted semicircle sunrise halo glowing from apricot-amber (#F2994A) and coral-peach (#F58B73) to golden sunlit yellow (#FFD166). Phone UI displays gentle dawn gradient arc, dark espresso-brown text (#2B211C) 'WIND DOWN', tabular '06:45', subtitle 'Morning Focus', and warm-amber pill button 'BEGIN'. Above phone: headline 'Rest. Reset.' and eyebrow 'DAILY RHYTHM'. Zero logos, zero medical claims.",
        "videoPrompt": "按「Hatch Restore · 晨曦日出光环唤醒仪（ref-hatch-sunrise-270102）」制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #F9F8F6 / #F2994A / #F58B73 / #FFD166 / #2B211C 晨曦暖光色板。\n2. 动效组合：mo-blur-in、mo-breathe-ring、mo-progress-fill；光影术语：lt-sunrise-horizon、lt-soft-shadow、rh-hold。\n3. 三尺寸独立构图：9:16 上标题 + 居中直屏背托半圆日出光环；16:9 左 42% 文案与柔和时段条 + 右 58% 大幅日出灯环托起直屏手机；1:1 居中灯环半圆与清晰时刻大字。\n4. 色温渐变插值与时间切换全部由 renderAt(t) 确定性驱动；严格隔离系统机型外观，严禁任何医疗或第三方商标。",
        "codeSnippet": ":root{--bg:#F9F8F6;--amber:#F2994A;--coral:#F58B73;--sun:#FFD166;--ink:#2B211C}\n.hs-halo{width:340px;height:170px;border-radius:340px 340px 0 0;background:radial-gradient(circle at 50% 100%,var(--sun) 0%,var(--amber) 42%,var(--coral) 72%,transparent 100%);filter:blur(18px)}\n/* renderAt(t) */\nconst p = Math.min(1, t / 4.0); const y = 26 * (1 - p);\nhalo.style.transform = `translateY(${y.toFixed(1)}px) scale(${(0.92 + 0.14 * p).toFixed(3)})`;"
      },
      "image": "assets/research_270102_68.jpg"
    },
    {
      "id": "ref-slopes-alpine-270102",
      "title": "Slopes · 晴雪坡道海拔轨迹卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-02",
      "batch": 27,
      "products": [
        "watermark"
      ],
      "url": "https://getslopes.com/",
      "summary": "拆解冬季户外运动标杆 Slopes 的晴雪实况卡与 Bottom Sheet 交互语言：冰川晴白晴空（#F0F6FC）+ 雪道电光蓝轨迹线（#1A73E8）+ 高山松林绿海拔锚点（#20A464），衬托雪地晴空实拍与高可读半透明底栏水印条，清爽明亮且冬天极度应景。",
      "prompts": {
        "overview": "【参考对象】Slopes 滑雪记录 App 的晴雪等高线地图与底栏实况卡片语言（概念样图见 image 字段）\n【适用产品】水印相机（Timestamp Camera）——冬季滑雪/登山/户外踏勘/公路旅拍的清晰时间海拔地点水印\n\n一、Design & Motion Tokens\n- 色彩体系：冰川晴白底 #F0F6FC | 晴空雪蓝 #D8EAFA | 雪道电光蓝 #1A73E8 | 高山松林绿 #20A464 | 深海军蓝字 #0E2439\n- 字体层级：海报主标 Inter ExtraBold 58px（-0.02em）| 眉标大写 13px 字距 0.18em | 底栏水印日期/时间/地点/海拔 13–15px JetBrains Mono tabular-nums\n- 材质与构图：明亮冰川蓝白远景雪峰搭配纤细电光蓝雪道等高曲线；哑光银 Android 直屏手机内嵌实拍雪道画面，底部弹出洁白半透明磨砂底栏卡片（Bottom Sheet），整洁收纳松林绿海拔圆点、时间戳与电光蓝快门圆钮\n- 动效参数：底部半透明卡片自下弹性上滑（cam-bottom-sheet-snap，0.5s cubic-bezier(.22,1,.36,1)），上方取景焦点同步上移保持山脊居中；等宽时间与海拔读数逐位显现（mo-typewriter）\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜晴雪破镜：冰川蓝白晴空亮起，细锐电光蓝等高轨迹曲线沿远山描线滑出（mo-stroke-draw）\n- 2.0–5.0s｜实拍对齐：哑光银 Android 直屏手机正中入场，屏内雪道晴光通透清晰\n- 5.0–10.5s｜底栏压印：轻点电光蓝快门钮（一瞬轻闪），半透明洁白底栏卡片弹性上滑落位（cam-bottom-sheet-snap），等宽印出 2027.01.02 / 14:20 / ALPINE SLOPE / 1,850 m（演示占位）\n- 10.5–13.0s｜微推细节：镜头轻微推进凸显底栏清晰日期与海拔数字（cam-push-in）\n- 13.0–15.0s｜晴透收束：全景定格 ≥2s，展现干净高级的户外成片感（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标市场真实冬季户外/滑雪/旅行高清实拍，无第三方水印）、Slot-B（完全本地化的占位地名、日期格式、24h/12h 时间与海拔单位 m/ft）、Slot-C（本地化主标与按钮）\n- 音效：清冽明快的冬季独立原声吉他 + 轻快雪面风声铺底，底栏上滑配柔和机械咔嗒与快门声\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 样图中 2027.01.02 / 14:20 / ALPINE SLOPE / 1,850 m 仅作版式占位，实投须按目标地区真实本地化并保持状态栏与水印时间一致\n- 严禁出现 Slopes 等第三方品牌商标；严禁承诺「100% 精准无误差/法律防伪」等违规话术",
        "imagePrompt": "Vertical 9:16 crisp bright winter alpine daylight mobile app key visual inspired by modern ski trail telemetry interfaces. Clear sunlit glacial sky-white and crisp snow-blue background (#F0F6FC to #D8EAFA) with subtle electric-blue (#1A73E8) contour path curves over distant sunlit snowy peaks. Centered matte-silver flat-screen punch-hole Android smartphone showing bright snowy ski run photo viewfinder with translucent white bottom-sheet card displaying alpine pine-green (#20A464) elevation dot, crisp dark-navy (#0E2439) monospace watermark '2027.01.02', '14:20', 'ALPINE SLOPE', '1,850 m', and electric-blue round shutter button. Above: 'SHOT & STAMPED.' and eyebrow 'FIELD TELEMETRY'. Zero logos.",
        "videoPrompt": "按「Slopes · 晴雪坡道海拔轨迹卡（ref-slopes-alpine-270102）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #F0F6FC / #D8EAFA / #1A73E8 / #20A464 / #0E2439 晴雪亮蓝绿工程色板。\n2. 动效组合：mo-stroke-draw、mo-typewriter、mo-tap-ripple；运镜术语：cam-bottom-sheet-snap、cam-push-in、rh-hold。\n3. 三尺寸独立构图：9:16 顶标 + 晴雪等高线 + 居中直屏底栏卡片；16:9 左 40% 冰川白标题与海拔参数摘要 + 右 60% 横幅雪山取景与底栏水印卡；1:1 居中突出快门瞬间与等宽时间海拔条。\n4. 底栏上滑补偿与等宽打字全部由 renderAt(t) 确定性驱动；实投须本地化全部地名/日期/单位且无第三方商标。",
        "codeSnippet": ":root{--bg:#F0F6FC;--sky:#D8EAFA;--blue:#1A73E8;--pine:#20A464;--navy:#0E2439}\n.sl-sheet{background:rgba(255,255,255,.86);backdrop-filter:blur(14px);border-radius:20px 20px 0 0;border:1px solid rgba(255,255,255,.95);color:var(--navy);font:600 12px/1.45 'JetBrains Mono',monospace;font-variant-numeric:tabular-nums}\n.sl-dot{width:8px;height:8px;border-radius:50%;background:var(--pine)}"
      },
      "image": "assets/research_270102_70.jpg"
    },
    {
      "id": "ref-fabulous-ritual-270103",
      "title": "Fabulous · 晨曦仪式感彩卡轴（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-03",
      "batch": 28,
      "products": [
        "screen"
      ],
      "url": "https://www.thefabulous.co/",
      "summary": "拆解行为习惯应用 Fabulous（Google Material Design Award 得主）的分时段色彩心理学与单任务仪式卡：晨光蔚蓝（#EAF4FB）过渡日出琥珀金（#F6C85F）与暖珊瑚橙（#F28C5E），配合圆角步骤卡「Morning Calm → Focus · 45 min → Evening Rest」，温和推进戒刷屏与专注自律。",
      "prompts": {
        "overview": "【参考对象】The Fabulous 习惯养成应用（Google Material Design Award 得主）的分时段色彩情绪与仪式感步骤卡片语言（概念样图见 image 字段）\n【适用产品】屏幕控制（Screen Control）——晨间开机专注、戒刷屏时段仪式、晚间休息过渡\n\n一、Design & Motion Tokens\n- 色彩体系：晨光蔚蓝底 #EAF4FB | 日出琥珀金 #F6C85F | 暖珊瑚橙 #F28C5E | 深海蓝主字 #225072 | 纯白仪式卡 #FFFFFF | 完成薄荷绿 #4CAF7D\n- 字体层级：海报主标 Plus Jakarta Sans / Inter ExtraBold 58px（-0.02em）| 眉标大写 13px 字距 0.18em（暖珊瑚色）| 卡内标题 17px SemiBold，辅标 13px 中性灰\n- 材质与构图：斜向柔和天色渐变（lt-ambient-sky）贯穿全画幅；Android 居中挖孔直屏手机正面居中，屏内竖排 3 张极简圆角白卡，第 1 张已打卡打勾，第 2 张带琥珀金细描边与圆环进度条，第 3 张柔和低对比预览晚间状态；手机两侧轻盈悬浮磨砂计时胶囊（45m）与日出咖啡线描胶囊\n- 动效参数：天色渐变随时间轻缓位移（4.0s ease-in-out），三张仪式卡自上而下错峰上浮（mo-stagger-up，每张延迟 0.12s），圆环进度条平滑扫过（mo-progress-fill，0.9s cubic-bezier(.22,1,.36,1)）\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜晨光破晓：蔚蓝→琥珀→珊瑚天色柔和铺开（lt-ambient-sky），主标「Calm Routine」轻柔淡入\n- 2.0–5.0s｜卡片落位：直屏手机平稳上浮，3 张纯白仪式卡错峰弹出（mo-stagger-up）\n- 5.0–10.5s｜节奏打卡：Morning Calm 右侧绿点轻弹打勾（mo-spring-pop），焦点下移至 Focus · 45 min，琥珀金进度环平稳填满至 75%，悬浮 45m 胶囊同步轻呼吸\n- 10.5–13.0s｜微推细节：镜头微推突出清爽无压的仪式卡片层级（cam-push-in）\n- 13.0–15.0s｜柔和收束：全景定格 ≥2s，传递松弛有序的专注体验（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（本地化主标与三段仪式文案）、Slot-B（真实专注时长数字，如 45m）、Slot-C（目标端真实 App UI 替换屏面）\n- 音效：清透温暖的晨间钢琴与轻微风铃泛音，绿点完成瞬间配柔和木质轻咔嗒声\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 严禁出现 Fabulous 等第三方品牌商标或插画角色抄袭\n- 严禁承诺「治疗成瘾/100% 戒掉手机」等医疗或绝对化话术",
        "imagePrompt": "Vertical 9:16 bright uplifting behavioral-wellness mobile app key visual inspired by warm sunrise routine journeys. Airy sky-blue morning backdrop (#EAF4FB) blending smoothly into warm amber-gold (#F6C85F) and soft coral-peach glow (#F28C5E). Centered flat-screen Android punch-hole phone showing Screen Control UI with three stacked white rounded ritual cards: Morning Calm (sun icon, green check dot), active Focus · 45 min (amber border, smooth progress ring), faded Evening Rest (moon icon). Two translucent white pills float beside phone: clock 45m and minimal cup/sun icons. Deep calm navy headline Calm Routine, coral eyebrow FOCUS · FLOW. Zero logos.",
        "videoPrompt": "按「Fabulous · 晨曦仪式感彩卡轴（ref-fabulous-ritual-270103）」制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #EAF4FB / #F6C85F / #F28C5E / #225072 / #FFFFFF / #4CAF7D 晨光温润色板。\n2. 动效组合：mo-stagger-up、mo-spring-pop、mo-progress-fill；光影术语：lt-ambient-sky、cam-push-in、rh-hold。\n3. 三尺寸独立构图：9:16 顶标 + 天色渐变 + 居中直屏三卡流程 + 悬浮胶囊；16:9 左 42% 标题与三段节奏摘要 + 右 58% 直屏仪式卡动态演示；1:1 居中聚焦 Active 专注圆环卡与 45m 胶囊。\n4. 进度环与天色偏移全部由 renderAt(t) 确定性驱动；无第三方商标与医疗化承诺。",
        "codeSnippet": ":root{--sky:#EAF4FB;--amber:#F6C85F;--coral:#F28C5E;--navy:#225072;--card:#FFFFFF;--ok:#4CAF7D}\n.fab-bg{background:linear-gradient(155deg,var(--sky) 0%,#FDF5E3 45%,var(--amber) 76%,var(--coral) 100%)}\n.fab-card{background:var(--card);border-radius:18px;padding:16px 18px;box-shadow:0 10px 24px rgba(34,80,114,.08)}\n.fab-card.active{border:2px solid var(--amber)}"
      },
      "image": "assets/research_270103_02.jpg"
    },
    {
      "id": "ref-mercury-sky-270103",
      "title": "Mercury Weather · 天光渐变实况水印卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-03",
      "batch": 28,
      "products": [
        "watermark"
      ],
      "url": "https://mercuryweather.app/",
      "summary": "拆解 App Store Editors' Choice 气象应用 Mercury Weather 的「天色即背景」与精炼曲线图表语言：晴空蔚蓝（#4E9BE8）过渡雾白（#DCEBFA）与晨曦杏橙（#F6A66D），配合底部半透明磨砂天气坐标水印卡，清爽通透地呈现时间、日期、地点、气温与全天趋势线。",
      "prompts": {
        "overview": "【参考对象】Mercury Weather（Triple Glazed Studios，App Store Editors' Choice）的动态天色渐变背景与极简横向气温曲线卡片（概念样图见 image 字段）\n【适用产品】水印相机（Timestamp Camera）——海滨/旅行/城市通勤/户外打卡的轻盈通透时间地点气象水印\n\n一、Design & Motion Tokens\n- 色彩体系：晴空蔚蓝 #4E9BE8 | 暖阳雾白 #DCEBFA | 晨曦杏橙 #F6A66D | 曜蓝主字 #102A43 | 磨砂白卡 rgba(255,255,255,.78)\n- 字体层级：海报主标 Inter ExtraBold 58px 纯白（-0.02em）| 磨砂胶囊眉标 13px 大写字距 0.18em | 底栏水印日期/地点 12–13px Medium、时间 09:42 Bold 26px tabular-nums、气温 16°C SemiBold\n- 材质与构图：全画幅无边界日光天色渐变（lt-ambient-sky）；Android 居中挖孔直屏手机内嵌晴朗海滨木栈道实拍取景，底部圆角磨砂白水印卡以左「日期+时间+地点」右「晴天图标+气温+极简全天曲线」黄金两栏排布，下方居中洁白快门圆钮\n- 动效参数：背景天色缓慢柔和渐变位移；快门瞬间白闪 0.12s，磨砂水印卡从下轻弹上滑（cam-bottom-sheet-snap，0.48s cubic-bezier(.22,1,.36,1)），右侧温度曲线自左向右平滑描出（mo-stroke-draw）\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜天光铺展：晴空蓝→雾白→杏橙天色柔和显现（lt-ambient-sky），纯白主标「Sky Stamp」轻入\n- 2.0–5.0s｜实拍对齐：直屏手机平稳入场，海滨木栈道日光画面清晰透亮，状态栏显示 09:42\n- 5.0–10.5s｜水印压印：轻触快门圆钮，磨砂实况水印卡轻盈上滑落位，等宽印出 2027.01.03 / 09:42 / HARBOR WALK / 16°C，右侧气温曲线描线展开（mo-stroke-draw）\n- 10.5–13.0s｜细节微推：轻推至底栏磨砂卡，彰显高可读半透明质感与天气曲线（cam-push-in）\n- 13.0–15.0s｜晴朗定格：完整成片定格 ≥2s（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标市场真实晴日户外实拍，无第三方水印）、Slot-B（本地化日期格式、12h/24h 时间、°C/°F 与真实地名占位）、Slot-C（本地化主标与按钮）\n- 音效：轻盈清新的海边原声木吉他 + 细微海风环境声，快门落位配清脆相机咔嗒声\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 样图中 2027.01.03 / 09:42 / HARBOR WALK / 16°C 仅作版式占位，且状态栏时间 09:42 与水印一致；实投须按目标地区真实本地化\n- 严禁出现 Mercury Weather 等第三方商标；严禁承诺「100% 防伪/司法认证」等违规话术",
        "imagePrompt": "Vertical 9:16 crisp bright daylight atmospheric sky-gradient key visual for a Timestamp Camera app inspired by clean weather telemetry interfaces. Smooth gradient backdrop from azure sky blue (#4E9BE8) through misty white (#DCEBFA) to warm apricot horizon (#F6A66D). Centered flat-screen Android punch-hole phone displaying sunlit coastal harbor promenade photo viewfinder with translucent frosted white watermark card reading '2027.01.03', '09:42', 'HARBOR WALK', sun icon, '16°C' and thin temperature curve line. Status bar top-left reads '09:42' matching watermark. White headline 'Sky Stamp', translucent pill 'TIME · PLACE'. Zero logos.",
        "videoPrompt": "按「Mercury Weather · 天光渐变实况水印卡（ref-mercury-sky-270103）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #4E9BE8 / #DCEBFA / #F6A66D / #102A43 / rgba(255,255,255,.78) 天光色板。\n2. 动效组合：mo-stroke-draw、mo-tap-ripple、mo-blur-in；运镜光影：lt-ambient-sky、cam-bottom-sheet-snap、cam-push-in、rh-hold。\n3. 三尺寸独立构图：9:16 顶标 + 天光背景 + 居中直屏磨砂水印卡；16:9 左 40% 标题与字段说明 + 右 60% 横幅取景与实况曲线条；1:1 居中突出海景取景与清晰磨砂水印卡。\n4. 曲线绘制与天色过渡均由 renderAt(t) 确定性驱动；实投须本地化日期/温度单位/地名且保证状态栏与水印时间一致。",
        "codeSnippet": ":root{--sky-top:#4E9BE8;--sky-mid:#DCEBFA;--sky-low:#F6A66D;--navy:#102A43}\n.mw-sky{background:linear-gradient(180deg,var(--sky-top) 0%,var(--sky-mid) 54%,var(--sky-low) 100%)}\n.mw-card{background:rgba(255,255,255,.78);backdrop-filter:blur(16px) saturate(140%);border:1px solid rgba(255,255,255,.92);border-radius:16px;color:var(--navy);font-variant-numeric:tabular-nums}"
      },
      "image": "assets/research_270103_04.jpg"
    },
    {
      "id": "ref-llamalife-270103",
      "title": "Llama Life · 糖果时间盒彩纸专注卡（屏幕控制深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-03",
      "batch": 29,
      "products": [
        "screen"
      ],
      "url": "https://llamalife.co/",
      "summary": "拆解专注工具 Llama Life 极具亲和力的「单任务时间盒 + 轻量彩纸奖励」设计：暖奶油纸底（#FFF9EC）搭配珊瑚桃当前任务条（#FF7B6B）、薄荷绿进度环（#45C49E）与深李紫排版（#2B2540），把枯燥的自律戒刷屏转化成零压力、轻快愉悦的日常节奏。",
      "prompts": {
        "overview": "【参考对象】Llama Life 专注时间盒应用的低压力正向反馈 UI 与单任务卡片视觉语言（概念样图见 image 字段）\n【适用产品】屏幕控制（Screen Control）——专注计时、单任务推进、温和戒刷屏\n\n一、Design & Motion Tokens\n- 色彩体系：暖奶油纸底 #FFF9EC | 珊瑚桃当前任务 #FF7B6B | 薄荷绿进度环 #45C49E | 柔紫眉标 #8C7BFF | 柠檬黄彩纸 #FFD166 | 深李紫墨字 #2B2540\n- 字体层级：海报主标 Inter ExtraBold 60px（-0.02em）| 大写柔紫眉标 13px 字距 0.18em | 计时核心数字 44px Bold tabular-nums | 卡内任务文案 18px SemiBold\n- 材质与构图：明亮奶油白画幅留足呼吸空间；Android 居中挖孔直屏手机正面居中，屏内仅聚焦一张珊瑚桃任务条（Reading · 25 min）+ 大号薄荷绿圆环倒计时（18:20）+ 两枚低干扰排队胶囊（Draft Notes / Evening Rest），右上与左上飘散 4 色极简几何彩纸，手机右侧轻浮 Done 绿点胶囊\n- 动效参数：任务卡片轻弹上浮（mo-spring-pop，0.45s），薄荷绿倒计时环确定性平滑递减（mo-progress-fill），完成瞬间从卡片周围触发 8 枚固定轨道几何彩纸（mo-confetti-burst）\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜轻松破题：奶油底铺开，柔紫眉标与「ONE TASK」利落入场（mo-stagger-up）\n- 2.0–5.0s｜单任务锚定：直屏手机浮入，珊瑚桃「Reading · 25 min」任务条轻弹高亮，排队卡保持低对比\n- 5.0–10.5s｜专注推进：薄荷绿圆环顺时针推进，18:20 数字平稳倒数（mo-number-roll），零杂乱弹窗\n- 10.5–13.0s｜正向庆祝：右缘「Done」胶囊亮起绿点，几何彩纸轻量爆开庆祝（mo-confetti-burst）\n- 13.0–15.0s｜温暖定格：回归清爽全景停稳 ≥2s（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（本地化主标与三项生活任务词）、Slot-B（真实专注时长数字，如 25 min / 18:20）、Slot-C（目标端真实 App UI 替换屏面）\n- 音效：温暖清脆的马林巴/尤克里里轻节奏，Done 彩纸触发配清亮木质「叮」声，轻快不喧闹\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 严禁出现 Llama Life 商标或吉祥物角色抄袭\n- 严禁涉及「治疗 ADHD / 治愈成瘾 / 100% 提效」等医疗或绝对化话术",
        "imagePrompt": "Vertical 9:16 bright joyful Screen Control focus timer key visual inspired by friendly pastel timeboxing cards. Soft butter-cream backdrop (#FFF9EC). Centered flat-screen Android punch-hole phone displaying coral-peach active task pill 'Reading · 25 min' (#FF7B6B), clean mint-green circular countdown ring (#45C49E) around '18:20', two quiet queued pills 'Draft Notes' and 'Evening Rest', and translucent floating 'Done' pill. Minimal four-color geometric confetti (lemon #FFD166, coral, mint, lavender #8C7BFF) gently bursting near upper corners. Lavender eyebrow 'CALM · FOCUS', deep plum headline 'ONE TASK' (#2B2540). Zero logos, zero medical claims.",
        "videoPrompt": "按「Llama Life · 糖果时间盒彩纸专注卡（ref-llamalife-270103）」制作屏幕控制投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #FFF9EC / #FF7B6B / #45C49E / #8C7BFF / #FFD166 / #2B2540 明快温和色板。\n2. 动效组合：mo-stagger-up、mo-spring-pop、mo-progress-fill、mo-confetti-burst；术语：lt-soft-shadow、cam-push-in、rh-hold。\n3. 三尺寸独立构图：9:16 顶标 + 居中直屏 + 彩纸爆点；16:9 左 40% 主标与单任务步骤说明 + 右 60% 直屏倒计时与 Done 反馈；1:1 居中聚焦珊瑚任务条、圆环与彩纸。\n4. 彩纸与倒计时圆环全部由 renderAt(t) 确定性驱动；无第三方商标与医疗化承诺。",
        "codeSnippet": ":root{--cream:#FFF9EC;--coral:#FF7B6B;--mint:#45C49E;--lav:#8C7BFF;--lemon:#FFD166;--plum:#2B2540}\n.ll-active{background:var(--coral);color:#fff;border-radius:16px;padding:14px 20px;box-shadow:0 10px 24px rgba(255,123,107,.24)}\n.ll-pill{background:rgba(255,255,255,.88);border:1px solid #EDE3D0;border-radius:999px;color:var(--plum)}"
      },
      "image": "assets/research_270103_08.jpg"
    },
    {
      "id": "ref-kodak-portra-270103",
      "title": "Kodak Portra · 暖日光胶片边框实况卡（水印相机深拆）",
      "category": "生产级深拆",
      "tier": "生产级深拆",
      "date": "2027-01-03",
      "batch": 29,
      "products": [
        "watermark"
      ],
      "url": "https://www.kodak.com/",
      "summary": "拆解经典暖日光彩色负片（Portra 400）的奶油高光滚落与扫描留白美学：温润米白相纸底（#FDF8EE）承托海滨日光实拍取景，底栏等宽深褐字印出「2027.01.03 · 10:15 · COASTAL RD · ● 19°C」与「FRAME 12A」，将功能性时间戳水印升格为珍藏级旅拍相纸卡片。",
      "prompts": {
        "overview": "【参考对象】Kodak Portra 400 暖日光彩色负片扫描质感与奶油白留边印相构图（概念样图见 image 字段，已彻底去商标化）\n【适用产品】水印相机（Timestamp Camera）——海岸/自驾/旅行记录、日常时光印记、高审美生活实况水印\n\n一、Design & Motion Tokens\n- 色彩体系：暖米白相纸底 #FDF8EE | 琥珀日光黄 #E8A848 | 胶片暖橘印 #E06C4A | 青橄榄海景阴影 #4B7F78 | 深褐暗部主字 #2D261F\n- 字体层级：海报主标 Inter ExtraBold 58px 深褐（-0.02em）| 暖橘眉标 13px 大写字距 0.18em | 胶片底栏水印 11–12px 等宽 tabular-nums（日期/时间/地名/温度单行齐整）\n- 材质与构图：全画幅柔和日光窗影扫过哑光微粒棉纸（lt-film-border-warm）；Android 居中挖孔直屏手机正面居中，后方斜露一张空白米白胶片相纸边；屏内为奶油留边海岸公路取景窗，状态栏左上时间 10:15 与水印时间 10:15 严格一致，下方居中洁白圆快门\n- 动效参数：窗影光线慢速柔移；快门瞬间 0.1s 柔和暖白闪光，底栏时间戳沿基线逐项显影（mo-blur-in + mo-stagger-up，间隔 0.08s），相纸卡片微幅回弹落定\n\n二、帧级分镜时间轴（15s，30fps）\n- 0.0–2.0s｜日光入纸：斜射暖金窗影掠过米白相纸底（lt-film-border-warm），「TRUE STAMP」平稳显现\n- 2.0–5.0s｜取景定格：直屏手机平稳上浮，地中海式晴朗海岸公路透亮呈现，状态栏清晰显示 10:15\n- 5.0–10.5s｜快门压印：轻触底部洁白快门圆钮（mo-tap-ripple），暖白快闪后底部奶油边框内依次压印 2027.01.03 / 10:15 / COASTAL RD / ● 19°C 与 FRAME 12A\n- 10.5–13.0s｜微推相纸：轻推至底栏胶片等宽印记，强调清晰度与温度感（cam-push-in）\n- 13.0–15.0s｜温润收束：全景定格 ≥2s（rh-hold）\n\n三、素材槽位与音效卡点\n- 槽位：Slot-A（目标市场晴朗户外实拍图，无人物肖像风险、无第三方水印）、Slot-B（本地化日期格式、12h/24h 时间、°C/°F 与真实地名占位）、Slot-C（本地化主标与 CTA）\n- 音效：温暖慵懒的原声木吉他轻拨弦 + 柔和复古单反机械快门咔嗒声\n\n四、投放合规红线\n- 严格隔离 iOS/Android 机型外观（样图为 Android 居中挖孔直屏，投 iOS 须改用灵动岛外观）\n- 样图中 2027.01.03 / 10:15 / COASTAL RD / 19°C / FRAME 12A 仅作版式占位，且状态栏时间 10:15 与水印一致；实投须按目标地区真实本地化\n- 严禁在成片或画面中出现 Kodak、Portra 等任何第三方商标；严禁承诺「100% 防伪/司法认证」",
        "imagePrompt": "Vertical 9:16 sunlit nostalgic analog-film key visual for a Timestamp Camera app. Textured warm ivory photo paper backdrop (#FDF8EE) with golden morning window shadow bands. Centered flat-screen Android punch-hole phone, top-left status bar '10:15' matching the photo stamp. Inside screen: sunlit coastal road overlooking calm olive-teal sea (#4B7F78) framed in a clean cream film border, bottom margin printed cleanly with '2027.01.03  10:15  COASTAL RD', terracotta dot (#E06C4A), '19°C', and tiny 'FRAME 12A'. Minimal white shutter circle below. Unbranded cream print peeking behind corner. Eyebrow 'DAYLIGHT · 400', headline 'TRUE STAMP' (#2D261F). Zero third-party brand logos.",
        "videoPrompt": "按「Kodak Portra · 暖日光胶片边框实况卡（ref-kodak-portra-270103）」制作水印相机投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：\n1. :root 锁定 #FDF8EE / #E8A848 / #E06C4A / #4B7F78 / #2D261F 暖日光胶片色板。\n2. 动效组合：mo-blur-in、mo-stagger-up、mo-tap-ripple；光影术语：lt-film-border-warm、cam-push-in、rh-hold。\n3. 三尺寸独立构图：9:16 顶标 + 斜影棉纸 + 居中直屏胶片框；16:9 左 40% 标题与字段说明 + 右 60% 横幅胶片取景实拍；1:1 居中聚焦海岸画面与清晰底栏时间戳。\n4. 状态栏与水印时间须完全一致并按目标市场本地化；零第三方商标与绝对化防伪承诺。",
        "codeSnippet": ":root{--paper:#FDF8EE;--amber:#E8A848;--terra:#E06C4A;--teal:#4B7F78;--ink:#2D261F}\n.kp-frame{background:var(--paper);padding:14px 14px 36px;box-shadow:0 16px 36px rgba(45,38,31,.16)}\n.kp-stamp{display:flex;align-items:center;gap:12px;margin-top:10px;color:var(--ink);font:600 12px/1 'JetBrains Mono',monospace;font-variant-numeric:tabular-nums}\n.kp-dot{width:8px;height:8px;border-radius:50%;background:var(--terra)}"
      },
      "image": "assets/research_270103_10.jpg"
    }
    
    ];

  /* ------------------------------------------------------------------
   * 调研日志（每期追加一条）
   * ------------------------------------------------------------------ */
  const logs = [
    { date: TODAY_SEED, title: "【2026-12-27｜第 0 期｜工作台初始化】", summary: "搭建 Motion Atlas 工作台，写入种子库：14 套视觉风格、18 个动效积木、21 条运镜/光影/节奏术语、10 个常驻灵感源。后续由每周六、日 9:30 定时调研持续追加，并为每条新增内容生成结合本品的概念样图。", items: ["视觉风格：苹果发布会暗场、Stripe Mesh、Linear 暗夜微光、新粗野主义、Bento、液态玻璃、瑞士网格、动态大字、软 3D 黏土、终端绿、暖白杂志、多巴胺撞色、HUD 数据、日系抹茶", "动效积木全部提供 CSS 实时预览 + GSAP / renderAt 逐帧写法"] },
    { date: "2026-12-28", title: "【2026-12-28｜第1期｜视觉动效定时调研】", summary: "第 1 期（试跑）：轮换来源 Raycast / Opal / Halide / Apple Music Sing / Nothing / Kittl 拼贴趋势，新增 4 套视觉风格 + 2 条 S 级生产级深拆（6 款产品各至少 1 条，均附 9:16 概念样图）、2 个动效积木、2 条光影术语，共 10 条。", items: ["视觉风格：sty-glossy-keycap 玻璃键帽·暗夜工作台（点击器）、sty-scrapbook 结构化手账拼贴（情侣倒数日）、sty-lyric-glow 歌词式逐词点亮（提词器）、sty-dot-matrix 点阵工业·信号红（扬声器清洁）", "S 级深拆：ref-opal-261228 单色宝石里程碑（屏幕控制）、ref-halide-261228 模拟仪器相机（水印相机）", "动效：mo-karaoke-fill 歌词式逐词填充、mo-eq-bars 点阵声波柱", "术语：lt-halation 胶片红晕、lt-caustics 水波焦散光", "样图：assets/research_261228_01–06.jpg（image-generator 生成，已逐张审图）"] },
    { date: "2026-12-28", title: "【2026-12-28｜第2期｜视觉动效定时调研】", summary: "第 2 期：轮换来源 Behance Blueprint CAD / Headspace / Risograph Stencil.wiki / Lomography Direct Flash / Descript 演播室口播 / Awwwards Liquid Chrome，新增 4 套视觉风格 + 2 条 S 级生产级深拆（6 款产品各 1 条主适配，点击器配 16:9 横版样图、其余配 9:16 样图）、2 个动效积木、2 条运镜/光影术语，共 10 条。", items: ["视觉风格：sty-blueprint-cad 工程蓝图·坐标制图（点击器 16:9）、sty-risograph-duo 孔版双色印刷（情侣倒数日）、sty-direct-flash 夜拍直闪·35mm日期印（水印相机）、sty-liquid-chrome 液态铬银·Y2K流体金属（扬声器清洁）", "S 级深拆：ref-headspace-261228 暖橙呼吸光环（屏幕控制）、ref-broadcast-261228 ON AIR 口播间（提词器）", "动效：mo-breathe-ring 呼吸同心光环、mo-lower-third 广电条幅滑入", "术语：lt-light-leak 胶片漏光、cam-dolly-zoom 希区柯克变焦", "样图：assets/research_261228_07–12.jpg（07 为 1344×756 横版，08–12 为 756×1344 竖版，均已逐张审图）"] },
    { date: "2026-12-28", title: "【2026-12-28｜第3期｜视觉动效定时调研】", summary: "第 3 期：轮换来源 Braun × Teenage Engineering 工业面板 / Arc 噪点渐变画框 / 复古铁路车票根 / AllTrails 等高线地形 / ARRI·Blackmagic 电影监视器 OSD / 声学示波器，新增 4 套视觉风格 + 2 条 S 级生产级深拆（6 款产品各 1 条主适配）、2 个动效积木、2 条运镜/光影术语，共 10 条。本期生图服务端 503 容量暂满，已按 SOP 跳过样图并以高保真 CSS 预览展示，后续可随时补生。", items: ["视觉风格：sty-braun-tactile 工业硬件面板·博朗实体旋钮（点击器 16:9）、sty-ticket-stub 复古车票·纪念日票根（情侣倒数日）、sty-cinema-osd 电影监视器·导演取景框（提词器）、sty-oscilloscope 声学示波器·荧光波形仪（扬声器清洁）", "S 级深拆：ref-arc-frame-261228 Arc噪点渐变风景画框（屏幕控制）、ref-alltrails-topo-261228 AllTrails等高线地形图鉴（水印相机）", "动效：mo-oscilloscope 示波器正弦声波、mo-ticket-tear 票根齿孔撕开", "术语：cam-tilt-shift 移轴微缩景深、lt-anamorphic-flare 变形宽银幕拉丝光斑", "样图：Nano Banana 服务端临时 503 容量不足，已按 SOP 跳过并保留完整 imagePrompt，卡片以 CSS 实时预览显示"] },
    { date: "2026-12-28", title: "【2026-12-28｜第4期｜视觉动效定时调研】", summary: "第 4 期：轮换来源 n8n 节点工作流 / reMarkable·Daylight 电子墨水屏 / Locket 桌面小组件 / 工业安全检验标牌 / iA Writer·Notion 奶油稿纸高亮 / Spline 2.5D 等距声学台，新增 4 套视觉风格 + 2 条 S 级生产级深拆（6 款产品各 1 条主适配，全部生成并审验通过 6 张概念样图）、2 个动效积木、2 条运镜/光影术语，共 10 条。", items: ["视觉风格：sty-node-flow 节点工作流·光束连线画布（点击器 16:9）、sty-eink-paper 电子墨水屏·极简纯纸感（屏幕控制）、sty-industrial-tag 工业检验标牌·警示黄模板（水印相机）、sty-iso-sound 2.5D等距声学台·清澈水波（扬声器清洁）", "S 级深拆：ref-locket-widget-261228 Locket桌面小组件墙（情侣倒数日）、ref-notion-script-261228 奶油稿纸马克笔（提词器）", "动效：mo-bezier-beam 节点连线光束、mo-marker-highlight 马克笔划过高亮", "术语：cam-isometric 2.5D等距俯视、lt-caustic-rim 水珠折射高光", "样图：assets/research_261228_13–18.jpg（13 为 1344×756 横版，14–18 为 756×1344 竖版，全部逐张审图通过）"] },
    { date: "2026-12-29", title: "【2026-12-29｜第5期｜视觉动效定时调研】", summary: "第 5 期（同时升级卡片右上角自动「新」角标 UI，按 batch 期号自动显示/取消）：轮换来源 拉力赛机械仪表盘 / Aesop 莫兰迪陶土建筑 / 35mm Kodak 接触印相表 / Mapbox 卫星遥感定位 / Keynote 演讲台洁白手卡 / Cymatics 克拉尼声波图，新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个动效积木 + 2 条运镜/光影术语，共 10 条。", items: ["视觉风格：sty-chrono-deck 机械仪表盘·拉力赛计数器（点击器 16:9）、sty-terracotta-calm 莫兰迪陶土·极简建筑拱门（屏幕控制）、sty-contact-sheet 35mm胶片印相表·红蜡笔圈选（情侣倒数日）、sty-cymatics 克拉尼声波图·物理共振几何（扬声器清洁）", "S 级深拆：ref-mapbox-sat-261229 Mapbox卫星遥感定位图（水印相机）、ref-teleprompter-cue-261229 Keynote演讲台洁白手卡（提词器）", "动效：mo-cymatics-pulse 克拉尼声波共振环、mo-film-advance 35mm胶片过片步进", "术语：lt-architectural-shadow 建筑百叶窗斜影、cam-overhead-flatlay 90°俯拍平铺", "样图：成功生成并审验 4 张（research_261229_01/02/03/06，01 为 16:9 横版）；04/05 遇服务端 503 已按 SOP 以 CSS 预览展示并保留完整 imagePrompt"] },
    { date: "2026-12-29", title: "【2026-12-29｜第6期｜全亮彩视觉专场调研】", summary: "第 6 期（全亮色/高明度彩色专场，同步写入长期色彩多样性规则：每期至少 4 套亮彩、最多 2 套暗色）：新增包豪斯原色撞色 / 晴空云朵蓝 / 草莓奶油马卡龙 / 夏日海岸明信片 / 薄荷绿×柑橘橙 / 鲜果汽水泡 6 套全亮彩风格与深拆 + 2 个亮彩动效 + 2 条日光/马卡龙光影术语，共 10 条（batch: 6，右上角「新」角标自动切换至本期）。", items: ["视觉风格：sty-bauhaus-blocks 包豪斯原色撞色（点击器 16:9）、sty-sky-serenity 晴空云朵·日光棱镜（屏幕控制）、sty-pastel-sorbet 草莓奶油·马卡龙（情侣倒数日）、sty-citrus-splash 鲜果汽水泡·青柠冰蓝（扬声器清洁）", "S 级深拆：ref-coastal-postcard-261229 夏日海岸明信片（水印相机）、ref-mint-studio-261229 薄荷清爽效率口播间（提词器）", "动效：mo-color-wipe 多色波浪色带切屏、mo-bubble-pop 汽水气泡上升爆开", "术语：lt-sunbeam-prism 日光棱镜彩虹光晕、lt-soft-pastel-bloom 马卡龙柔光晕染", "样图：6 张全部生成并审图通过（research_261229_07–12.jpg，07 为 1344×756 横版，08–12 为 756×1344 竖版）"] },
    { date: "2026-12-29", title: "【2026-12-29｜第7期｜个人热点 App 专属视觉专场】", summary: "第 7 期（新增第 7 款产品「个人热点 hotspot」，严格遵守 5 亮彩 + 1 深色配比）：新增咖啡馆移动办公 / 极速脉冲波亮紫黄 / 机场登机口 / Eero 纯净信号球 / 扫码秒连共享卡 / 全息信号雷达 6 套个人热点专属风格与深拆 + 2 个热点核心动效 + 2 条信号/分屏术语，共 10 条（batch: 7，右上角「新」角标自动切换至本期）。", items: ["视觉风格：sty-wifi-cafe 咖啡馆移动办公·暖拿铁信号绿、sty-signal-pop 极速脉冲波·亮紫电光黄、sty-airport-board 机场登机口·旅途不断网、sty-cyber-radar 全息信号雷达·极速夜航", "S 级深拆：ref-eero-mesh-261229 Eero纯净信号覆盖球、ref-qr-instant-261229 扫码秒连多设备共享卡", "动效：mo-wifi-arcs Wi-Fi信号弧逐层点亮、mo-device-link 多设备连线打勾", "术语：lt-signal-ripple 信号同心扩散光环、cam-split-screen 分屏痛点对比", "样图：6 张全部生成并逐张审图通过（research_261229_13–18.jpg，均为 756×1344 竖版）"] },
    { date: "2026-12-29", title: "【2026-12-29｜第8期｜视觉动效定时调研】", summary: "第 8 期（遵循 5 亮彩 + 1 深色配比，覆盖个人热点与全产品线）：新增露营房车满格信号 / 糖果积木块流水线 / 剪纸层叠山峦 / 日系夏日胶片海风 / 黄框纪实档案 / 霓虹播客棚 6 套风格与深拆 + 2 个动效积木 + 2 条运镜/光影术语，共 10 条（batch: 8，右上角「新」角标自动切换至本期）。", items: ["视觉风格：sty-camp-signal 露营房车·户外满格信号（个人热点）、sty-candy-module 糖果积木块·模块化流水线（点击器 16:9）、sty-papercut-hills 剪纸层叠山峦·晨雾纸艺（屏幕控制）、sty-podcast-neon 霓虹播客棚·紫青双色棚灯（提词器）", "S 级深拆：ref-japanese-summer-261229 日系夏日海风胶片（情侣倒数日）、ref-natgeo-frame-261229 黄框纪实档案（水印相机）", "动效：mo-paper-parallax 剪纸层叠视差、mo-yellow-frame 黄框取景定格", "术语：lt-paper-drop 多层剪纸投影、cam-frame-in-frame 画中画框景", "样图：第 1 波 3 张生成并审图通过（research_261229_19/20/21，20 为 16:9 横版）；第 2 波 3 张遇服务端 503 已按 SOP 以 CSS 预览展示并保留完整 imagePrompt"] },
    { date: "2026-12-29", title: "【2026-12-29｜第9期｜纯视觉风格专场（6 套）】", summary: "第 9 期（按需仅新增视觉风格，5 亮彩 + 1 深色，6 张样图全部生成并审图通过）：新增北欧织物拼块 / 网球场记分板 / 水彩晨露 / 法式樱桃波点 / 植物标本图鉴 / 黑胶唱片封套 6 套全新高差异化风格（batch: 9，右上角「新」角标自动切换至本期）。", items: ["sty-nordic-quilt 北欧织物拼块·暖亚麻几何（个人热点）", "sty-court-score 网球场记分板·草地荧光黄（点击器 16:9）", "sty-watercolor-wash 水彩晨露·湿画法柔晕（屏幕控制）", "sty-french-cherry 法式樱桃波点·奶油甜品盒（情侣倒数日）", "sty-botanical-archive 植物标本图鉴·博物学档案（水印相机）", "sty-vinyl-sleeve 黑胶唱片封套·复古 Hi-Fi（提词器/扬声器清洁）", "样图：research_261229_22–27.jpg 全部生成并逐张审图通过（23 为 1344×756 横版，其余为 756×1344 竖版）"] },
    { date: "2026-12-29", title: "【2026-12-29｜第10期｜纯视觉风格专场（6 套）】", summary: "第 10 期（按需仅新增视觉风格，5 亮彩 + 1 深色）：新增意式水磨石 / 国际地铁线路图 / 透光亚克力拼片 / 阿尔卑斯刺绣徽章 / 葡萄牙彩绘花砖 / 激光等高声浪 6 套全新高差异化风格（batch: 10，右上角「新」角标自动切换至本期）。", items: ["sty-terrazzo 意式水磨石·彩石家居风（个人热点）", "sty-transit-map 国际地铁线路图·站点路径（点击器 16:9）", "sty-acrylic-layers 透光亚克力拼片·彩色折射（屏幕控制）", "sty-alpine-patch 阿尔卑斯刺绣徽章·探险帆布（水印相机）", "sty-azulejo-tile 葡萄牙彩绘花砖·蓝白釉面（情侣倒数日）", "sty-laser-wave 激光等高声浪·青红线框（扬声器清洁）", "样图：成功生成并审验 4 张（research_261229_28/29/30/32，29 为 16:9 横版）；花砖与激光声浪 2 张遇服务端 503 已按 SOP 以 CSS 预览展示并保留完整 imagePrompt"] },
    { date: "2026-12-29", title: "【2026-12-29｜第11期｜小红书工具类 App 爆款视觉 20 套大专场】", summary: "第 11 期（按需一次性收录 20 套小红书爆款工具类 App 视觉风格，16 套亮彩/清爽色 + 4 套深色，batch: 11，右上角「新」角标自动切换至本期）：涵盖效率极简（奶油桌面/备忘录清单/方格手账/神仙桌面小组件/白板卡片）、高截停大字报（撕纸拼贴/三色便利贴/黑黄干货/红蓝印章/红绿避坑分屏）、清新潮流（开心果奶绿/蜜桃乌龙/克莱因蓝白/香芋奶紫/千禧银贴纸/新中式宣纸黛青）与暗场高阶（极客桌搭挂灯/黑透磨砂/复古CCD/机能炭黑绿）。", items: ["效率极简 5 套：sty-xhs-cream-desk / sty-xhs-apple-note / sty-xhs-grid-diary / sty-xhs-glass-widget / sty-xhs-notion-card", "强截停大字报 5 套：sty-xhs-torn-paper / sty-xhs-sticky-note / sty-xhs-bold-yellow / sty-xhs-red-stamp / sty-xhs-split-vs", "清新多巴胺与潮流 6 套：sty-xhs-matcha-milk / sty-xhs-peach-soda / sty-xhs-klein-white / sty-xhs-lilac-mist / sty-xhs-y2k-sticker / sty-xhs-chinese-zen", "暗场高阶 4 套：sty-xhs-dark-desk / sty-xhs-glass-dark / sty-xhs-film-ccd / sty-xhs-carbon-lime"] },
    { date: "2026-12-30", title: "【2026-12-30｜第12期｜视觉动效定时调研】", summary: "第 12 期（遵循 5 亮彩 + 1 深色配比，6 张概念样图全部一次达标）：新增新干线极速银蓝 / 瑞士机械节拍器 / 阳光玻璃花房 / 纪念日邮票册 / 气象站实况坐标卡 / 暗室光学棱镜 6 套全新风格与深拆 + 2 个动效积木 + 2 条运镜/光影术语，共 10 条（batch: 12，右上角「新」角标自动切换至本期）。", items: ["视觉风格：sty-shinkansen-flow 新干线流线·极速银蓝（个人热点）、sty-metronome-beat 瑞士节拍器·奶油机械律动（点击器 16:9）、sty-sunroom-green 阳光玻璃花房·绿植透光（屏幕控制）、sty-prism-beam 暗室光学棱镜·虹彩光谱（扬声器清洁）", "S 级深拆：ref-stamp-book-261230 纪念日邮票册（情侣倒数日）、ref-weather-field-261230 气象站实况坐标卡（水印相机）", "动效：mo-metronome-swing 机械节拍器摆针、mo-speed-lines 高速流线疾驰", "术语：lt-prism-spectrum 三棱镜彩虹光谱、cam-whip-zoom 急推回弹", "样图：research_261230_01–06.jpg 全部生成并逐张审图通过（02 为 1344×756 点击器横版，其余为 756×1344 竖版）"] },
    { date: "2026-12-30", title: "【2026-12-30｜第13期｜小红书工具类 App 视觉风格 20 套（第二弹）】", summary: "第 13 期（与第 11 期零重复，再收录 20 套小红书爆款工具类 App 视觉风格，16 套亮彩/清爽色 + 4 套深色，batch: 13，右上角「新」角标自动切换至本期）：涵盖效率打卡（月历打卡墙/无纸化分屏/热敏小票/牛皮文件夹/问答气泡）、2026 流行色彩（黄油蓝莓/海盐芝士/杏仁奶茶/蓝莓酸奶/青柠薄荷冰/美拉德橘棕）、创意排版（2×放大镜细节/时尚杂志封面/彩色漫画气泡/麻绳拍立得/进度条对比）与暗场氛围（黑金细线/蓝调时刻/赛博透视格/电影黑边黄字幕）。", items: ["效率打卡 5 套：sty-xhs-calendar-grid / sty-xhs-ipad-study / sty-xhs-receipt-list / sty-xhs-folder-tabs / sty-xhs-chat-bubble", "2026 流行色彩 6 套：sty-xhs-butter-blue / sty-xhs-sea-salt / sty-xhs-apricot-tea / sty-xhs-berry-yogurt / sty-xhs-mint-lemon / sty-xhs-terracotta-sun", "创意强钩子 5 套：sty-xhs-magnifying / sty-xhs-magazine-cover / sty-xhs-comic-burst / sty-xhs-polaroid-line / sty-xhs-progress-rank", "暗场氛围 4 套：sty-xhs-obsidian-gold / sty-xhs-midnight-blue / sty-xhs-neon-grid / sty-xhs-cinema-sub"] },
    { date: "2026-12-30", title: "【2026-12-30｜第14期｜跨界破圈视觉风格大专场（6 套）】", summary: "第 14 期（彻底跳出极简/手账舒适圈，引入 6 种跨界高冲击视觉流派，batch: 14，右上角「新」角标自动切换至本期）：90s 复古桌面系统 OS 9、80s 意大利孟菲斯几何、潮流全息镭射银卡、日本昭和复古招贴海报、FLIR 红外热成像仪、16-Bit 像素掌机风。", items: ["sty-retro-mac9 复古千禧桌面·Classic OS 9 像素窗（点击器 16:9）", "sty-memphis-80s 80年代孟菲斯·锯齿波浪撞色（个人热点）", "sty-holo-foil 全息镭射银卡·幻彩金属反光（扬声器清洁）", "sty-showa-retro 昭和复古海报·日式电车广告（情侣倒数日）", "sty-thermal-ir 红外热成像仪·能量热力光谱（扬声器清洁/个人热点）", "sty-pixel-16bit 16-Bit 像素掌机·治愈像素风（屏幕控制）"] },
    { date: "2026-12-31", title: "【2026-12-31｜第15期｜用户精选小红书 UI 视觉风格（5 套）+ 个人喜好分类上线】", summary: "第 15 期（上线「个人喜好」专属分页，收录 5 条用户手工/插画/拼贴类个人喜好，并将用户指定的 5 套高完成度小红书 UI 灵感正式归类入「视觉风格」库，batch: 15，均附纯净作品参考图）：柔彩多巴胺 Bento、朦胧光感柔焦弥散光、柔和天光渐变、海外电子凭证票根卡、微醺冰蓝玫粉 3D 果冻 Bento。", items: ["sty-dopamine-bento-ui 柔彩多巴胺 Bento·错落三屏（白水柒）", "sty-hazy-glow-aura 朦胧光感·柔焦弥散光（时柒）", "sty-soft-sky-gradient 柔和天光渐变·轻盈数据卡（时柒）", "sty-overseas-boarding 海外电子凭证·高秩序票根卡（温佳.wynja）", "sty-mojito-jelly-bento 微醺冰蓝玫粉·3D 果冻 Bento（温酒大人）"] },
    { date: "2027-01-02", title: "【2027-01-02｜第16期｜视觉动效定时调研】", summary: "第 16 期定时调研（轮换新来源：Duolingo Design、Cultured Code Things 3、Polarsteps、AlternativePhotography、Superlist、It's Nice That；严守色彩多样性：5 亮彩/日光工艺 + 1 暗色，batch: 16，网页自动为本期亮起「新」角标并取消第 15 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条运镜光影术语，6 张 9:16 概念样图全部一次生成并审图通过。", items: ["sty-duolingo-block 立体厚边按压块·欢快工具风（点击器，16:9 投放/9:16 样图）", "sty-things-porcelain 白瓷极简·留白进度环（屏幕控制）", "ref-polarsteps-270102 Polarsteps·地图轨迹恋爱志（情侣倒数日，生产级深拆）", "sty-cyanotype-print 氰版蓝晒·普鲁士日光印迹（水印相机）", "ref-superlist-270102 Superlist·午夜靛紫高燃清单（提词器，生产级深拆）", "sty-ceramic-glaze 窑变瓷釉·高光流体青白（扬声器清洁）", "动效：mo-squishy-press 立体厚边按压回弹、mo-route-trace 地图轨迹描线定位", "术语：lt-cyanotype-expose 蓝晒日光渐影、cam-map-glide 地图滑翔跟随"] },
    /* ---------- 第 17 期定时调研（2027-01-02）新增 ---------- */
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第17期｜视觉动效定时调研】",
      "summary": "第 17 期定时调研（轮换全新来源：Playdate / Teenage Engineering、Gentler Streak、Marimekko、Field Notes、Loom、Dyson Engineering，并融入 Pantone 2027 Aqua Splash 流行色；严守色彩多样性：5 亮彩/撞色/日光工艺 + 1 深钛灰工程风，batch: 17，网页自动为本期亮起「新」角标并取消第 16 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条运镜光影术语，6 张 9:16 概念样图全部一次生成并审图通过。",
      "items": [
        "sty-playdate-crank 明黄掌机·机械手摇计数器（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-gentler-streak-270102 Gentler Streak·柔和心弧专注路径（屏幕控制，生产级深拆）",
        "sty-marimekko-bloom 芬兰几何印花·炽红粉撞色日历（情侣倒数日）",
        "sty-field-notes Field Notes·户外档案坐标册（水印相机）",
        "ref-loom-thread-270102 Loom·悬浮气泡口播工作台（提词器，生产级深拆）",
        "sty-dyson-aero 流体动力学·声波气流可视化（扬声器清洁，本期唯一暗色）",
        "动效：mo-crank-counter 机械摇把步进计数、mo-airflow-stream 流体气旋粒子流线",
        "术语：cam-macro-to-wide 微距拉远揭示、lt-fluid-splash 水润波光青晕"
      ]
    },
    /* ---------- 第 18 期定时调研（2027-01-02）新增 ---------- */
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第18期｜视觉动效定时调研】",
      "summary": "第 18 期定时调研（轮换全新来源：Olivetti Valentine、Tiimo、Rifle Paper Co.、Flighty、Vox、Sonos，结合 2026–2027 Codrops/Rive 趋势研究；严守色彩多样性：5 亮彩/日光工艺 + 1 深空炭黑航显，batch: 18，网页自动为本期亮起「新」角标并取消第 17 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条节奏/光影术语，6 张 9:16 概念样图全部生成并逐张审图通过。",
      "items": [
        "sty-olivetti-pop 意式波普红·复古便携按键（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-tiimo-timeline-270102 Tiimo·彩块可视化日程轴（屏幕控制，生产级深拆）",
        "sty-gouache-floral 水粉手绘花卉·复古信笺日历（情侣倒数日）",
        "ref-flighty-telemetry-270102 Flighty·航显级坐标实况卡（水印相机，生产级深拆，本期唯一暗色）",
        "sty-vox-collage 解释性杂志拼贴·荧光黄高亮口播（提词器）",
        "sty-sonos-moire 声波摩尔纹·加州晴空波场（扬声器清洁）",
        "动效：mo-moire-ripple 摩尔纹声波叠晃、mo-step-snap 12fps 阶梯定格高亮",
        "术语：rh-posterize-12fps 定格帧率感（12fps）、lt-moire-interference 光学摩尔纹波场",
        "样图：assets/research_270102_13–18.jpg（均为 756×1344 竖版；其中 17 号已采用复核修复版 v2，全部审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第19期｜视觉动效定时调研】",
      "summary": "第 19 期定时调研（轮换全新来源：Vestaboard、Amie、Pantone Graphics、Day One、Monocle、Bang & Olufsen；严守色彩多样性：5 亮彩/暖白/日光 + 1 哑光炭黑机械撞色，batch: 19，网页自动为本期亮起「新」角标并取消第 18 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条运镜/光影术语，覆盖全部 6 款产品。",
      "items": [
        "sty-vestaboard-flap 机械翻牌板·彩块计数墙（点击器，9:16 样图参考/实际投放 16:9，本期唯一暗色）",
        "ref-amie-joyful-270102 Amie·愉悦日历柔彩时间块（屏幕控制，生产级深拆）",
        "sty-pantone-swatch 潘通色卡扇·恋爱色号纪念卡（情侣倒数日）",
        "ref-dayone-exif-270102 Day One·记忆日志 EXIF 邮戳卡（水印相机，生产级深拆）",
        "sty-monocle-brief 全球周刊·权威社论提词卡（提词器）",
        "sty-bo-acoustic 北欧声学雕塑·银铝橡木涟漪（扬声器清洁）",
        "动效：mo-swatch-fan 色卡扇展开弹开、mo-journal-stamp 日志邮戳盖章回弹",
        "术语：lt-brushed-metal 拉丝阳极氧化金属高光、cam-desk-slide 桌面微倾俯滑",
        "样图：assets/research_270102_19–24.jpg（6 张均为 756×1344 标准 9:16 竖版，全部一次生成并审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第20期｜视觉动效定时调研】",
      "summary": "第 20 期定时调研（轮换全新来源：Work Louder、How We Feel、Polaroid、Strava、Craft.do、Endel；严守色彩多样性：5 亮彩/暖白/日光 + 1 深曜靛黑声景，batch: 20，网页自动为本期亮起「新」角标并取消第 19 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条光影/节奏术语，覆盖全部 6 款产品。",
      "items": [
        "sty-worklouder-pad 模块化彩块·创作者按键台（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-howwefeel-270102 How We Feel·四色情绪气泡专注象限（屏幕控制，生产级深拆）",
        "sty-polaroid-spectrum 宝丽来虹带·即时显影纪念相纸（情侣倒数日）",
        "ref-strava-overlay-270102 Strava·活力橙轨迹实拍叠层卡（水印相机，生产级深拆）",
        "sty-craft-editorial Craft 文档卡片·杂志级口播手卡（提词器）",
        "sty-endel-resonant 生成式声景·极简几何波环（扬声器清洁，本期唯一暗色）",
        "动效：mo-polaroid-eject 相纸吐出显影、mo-generative-orbit 生成式几何声波环",
        "术语：lt-instant-develop 即时显影渐明、rh-breath-cadence 呼吸节拍律动",
        "样图：assets/research_270102_25–30.jpg（6 张均为 756×1344 标准 9:16 竖版，全部一次生成并逐张审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第21期｜视觉动效定时调研】",
      "summary": "第 21 期定时调研（轮换全新来源：Swatch、Forest、The Gray Muse 珐琅徽章趋势、Komoot、Substack、Poolsuite / David Hockney 泳池美学；全亮彩专场：6/6 均为亮色/彩色/撞色/日光工艺，batch: 21，网页自动为本期亮起「新」角标并取消第 20 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条运镜/光影术语，覆盖全部 6 款产品。",
      "items": [
        "sty-swatch-pop 斯沃琪波普·亮彩机械表盘（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-forest-focus-270102 Forest·日光森林专注成长（屏幕控制，生产级深拆）",
        "sty-enamel-keepsake 珐琅纪念徽章·柔粉烫金饰卡（情侣倒数日）",
        "ref-komoot-trail-270102 Komoot·户外观测海拔水印图（水印相机，生产级深拆）",
        "sty-substack-editorial 独立专栏·暖橙出版提词稿（提词器）",
        "sty-hockney-pool 霍克尼泳池·日光碧波水花（扬声器清洁）",
        "动效：mo-clock-tick 机械表针咔嗒跳格、mo-enamel-sheen 珐琅金边流光扫过",
        "术语：lt-pool-caustics 泳池焦散波光网、cam-tilt-card 卡片微倾迎光转",
        "样图：assets/research_270102_31–36.jpg（6 张均为 756×1344 标准 9:16 竖版，全部一次生成并逐张审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第22期｜视觉动效定时调研】",
      "summary": "第 22 期定时调研（轮换全新来源：NOMOS Glashütte、Tide Guide 2026 Apple Design Award、Hobonichi Techo、Fujifilm Instax、Riverside、KEF LSX II / 长虹玻璃砖 2026–2027 趋势；严守色彩多样性：5 亮彩/暖白/马卡龙/日光 + 1 精致深靛紫演播室，batch: 22，网页自动为本期亮起「新」角标并取消第 21 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条光影/运镜术语，6 张 9:16 概念样图全部生成并逐张审图通过。",
      "items": [
        "sty-nomos-bauhaus 德国包豪斯彩环·精密表盘（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-tideguide-270102 Tide Guide·随天光渐变的潮汐专注曲线（屏幕控制，生产级深拆）",
        "sty-hobonichi-grid 巴川纸格纹·日式手账年历（情侣倒数日）",
        "sty-instax-pastel 马卡龙拍立得·晴彩糖果日期印（水印相机）",
        "ref-riverside-studio-270102 Riverside·紫光柔雾声控提词间（提词器，生产级深拆，本期唯一暗色）",
        "sty-fluted-acoustic 长虹玻璃声学台·织物同心波（扬声器清洁）",
        "动效：mo-tide-wave 潮汐双层波曲线扫移、mo-fluted-refract 长虹玻璃竖棱声波折射",
        "术语：lt-fluted-glass 长虹玻璃竖棱折射、cam-horizon-glide 海岸地平线横移",
        "样图：assets/research_270102_37–42.jpg（6 张均为 756×1344 标准 9:16 竖版，全部审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第23期｜视觉动效定时调研】",
      "summary": "第 23 期定时调研（轮换全新来源：Lofree 洛斐、Lumy、ban.do、Leica Camera、Bear App、Devialet，动效借鉴 Codrops CSS Motion Path 与 SVG 描线自绘；严守色彩多样性：5 亮彩/暖白/撞色/日光 + 1 深海香槟声学暗色备选，batch: 23，网页自动为本期亮起「新」角标并取消第 22 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条光影/运镜术语，6 张 9:16 概念样图全部一次生成并逐张审图通过。",
      "items": [
        "sty-lofree-dotkey 复古圆点键·奶茶机械数字盘（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-lumy-golden-270102 Lumy·金色时刻太阳弧专注盘（屏幕控制，生产级深拆）",
        "sty-bando-retro 复古波浪格·活力多巴胺手账（情侣倒数日）",
        "ref-leica-gallery-270102 Leica·红标画廊级 EXIF 白边卡（水印相机，生产级深拆）",
        "sty-bear-editorial 温暖红石墨·极简书稿提词纸（提词器）",
        "sty-devialet-acoustic 深海香槟声压波·雕塑声学（扬声器清洁，本期唯一暗色）",
        "动效：mo-offset-orbit 路径曲线巡航、mo-stroke-draw SVG 描线自绘",
        "术语：lt-golden-arc 太阳弧晨昏渐变、cam-aperture-pull 画廊白边拉镜",
        "样图：assets/research_270102_43–48.jpg（6 张均为 756×1344 标准 9:16 竖版，全部一次生成并逐张审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第24期｜视觉动效定时调研】",
      "summary": "第 24 期定时调研（轮换全新来源：IKEA 无字平板说明书、Structured 可视化日程轴、Retro 温暖周记相册、Not Boring Camera 2026 App Store 年度标杆、Moleskine 象牙笔记本、Ultimate Ears 户外防水织网音箱，动效借鉴 Codrops SVG gooey 液桥滤波与出版丝带书签；全亮彩 6/6，0 暗色，batch: 24，网页自动为本期亮起「新」角标并取消第 23 期角标）：新增 4 套视觉风格 + 2 条 S 级生产级深拆 + 2 个可运行动效积木 + 2 条运镜/光影术语，6 张 9:16 概念样图全部一次生成并逐张审图通过。",
      "items": [
        "sty-ikea-blueprint 宜家平板图解·钴蓝明黄线稿（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-structured-270102 Structured·蜜桃珊瑚竖向时间轴（屏幕控制，生产级深拆）",
        "sty-retro-album 温暖胶片周记·奶油复古相册墙（情侣倒数日）",
        "ref-notboring-cam-270102 Not Boring Camera·3D 复古拟物彩壳相机（水印相机，生产级深拆）",
        "sty-moleskine-ivory 象牙笔记本·经典猩红丝带提词册（提词器）",
        "sty-ue-boom-mesh 防水织网音箱·钴蓝珊瑚波纹爆水（扬声器清洁）",
        "动效：mo-gooey-merge 液态水珠粘连融合、mo-ribbon-reveal 丝带书签滑落揭示",
        "术语：cam-step-callout 图解放大泡转场、lt-fabric-weave 声学编织网布漫反射",
        "样图：assets/research_270102_49–54.jpg（6 张均为 756×1344 标准 9:16 竖版，全部一次生成并逐张审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第25期｜视觉动效定时调研】",
      "summary": "轮换全新来源 Figma FigJam / one sec / Glossier / Hasselblad / The New Yorker / Harman Kardon Aura，动效借鉴 Motion.dev 磁吸弹簧与 Codrops SVG feDisplacementMap 流体折射。严格遵循色彩多样性规则（5 亮彩/暖白/婴儿粉/冰白 + 1 深钛黑光学），新增 4 套视觉风格 + 2 条 S 级生产级深拆（6 款产品各 1 条主适配，全部标注 batch: 25）+ 2 个可运行动效积木 + 2 条光影/运镜术语，共 10 条。6 张 9:16 概念样图全部一次生成并审图通过。",
      "items": [
        "sty-figjam-canvas 无限点阵画布·彩标路径连线（点击器，9:16 样图参考/实际投放 16:9）",
        "ref-onesec-breath-270102 one sec·极简缺口呼吸拦截环（屏幕控制，生产级深拆）",
        "sty-glossier-blush 极简婴儿粉·漆红贴纸画报（情侣倒数日）",
        "ref-hasselblad-optics-270102 Hasselblad·北欧中画幅取景台（水印相机，生产级深拆，本期唯一暗色）",
        "sty-newyorker-press 象牙刊印·文学衬线提词稿（提词器）",
        "sty-crystal-dome 透明声学穹顶·冰晶水波共振（扬声器清洁）",
        "动效：mo-magnetic-snap 磁吸靶心吸附、mo-liquid-displace 水波折射抖动",
        "术语：lt-glass-caustic-dome 玻璃穹顶折射光、cam-bezier-follow 节点路径滑翔跟随",
        "样图：assets/research_270102_55–60.jpg（6 张均为 756×1344 标准 9:16 竖版，全部一次生成并逐张审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第26期｜视觉动效定时调研】",
      "summary": "轮换全新来源 Mondaine 瑞士铁路时钟 / Streaks（Apple Design Award）/ Papier 英伦条纹文具 / PeakVisor AR 户外 / Grammarly 编辑UI / CARI Frutiger Aero 复兴，动效借鉴 Codrops CSS @property conic-gradient 与 SBB Stop2go 律动，运镜借鉴 Ordinary Folk 多层 Z 轴预备视差。严格遵循色彩多样性规则（全亮彩 6/6，0 暗色），新增 4 套视觉风格 + 2 条 S 级生产级深拆（6 款产品各 1 条主适配，全部标注 batch: 26）+ 2 个可运行动效积木 + 2 条运镜/光影术语，共 10 条。6 张 9:16 概念样图全部一次生成并审图通过。",
      "items": [
        "sty-mondaine-sbb 瑞士铁路时钟·红圆盘节拍表（点击器，9:16 样图概念参考/实际投放 16:9）",
        "ref-streaks-rings-270102 Streaks·极简彩环专注自律卡（屏幕控制，生产级深拆）",
        "sty-papier-stripes 英伦条纹信笺·纪念日礼盒本（情侣倒数日）",
        "ref-peakvisor-ar-270102 PeakVisor·晴空山峰 AR 海拔实况卡（水印相机，生产级深拆）",
        "sty-grammarly-mint 薄荷绿校准线·清透口播校对稿（提词器）",
        "sty-frutiger-aqua 清澈水润球·日光玻璃排水风（扬声器清洁）",
        "动效：mo-conic-sweep 锥形渐变光环扫边、mo-stop2go-hand Stop2go 机械停顿秒针",
        "术语：cam-ordinary-parallax 多层 Z 轴预备视差、lt-aero-glass-bubble 高光水润玻璃球",
        "样图：assets/research_270102_61–66.jpg（6 张均为 756×1344 标准 9:16 竖版，全部一次生成并逐张审图通过）"
      ]
    },
    {
      "date": "2027-01-02",
      "title": "【2027-01-02｜第27期｜视觉动效定时调研】",
      "summary": "轮换全新来源 Casio Colorful Tactile / Hatch Restore / Poketo / Slopes / Financial Times 经典三文鱼粉版式 / Transparent 瑞典透明钢化音箱，动效借鉴可变字体动态拉伸与 View Transitions / clip-path 虹膜揭示（与往期 26 期严格去重）。严格遵循色彩多样性硬规则（全亮彩 6/6，0 暗色），新增 4 套视觉风格 + 2 条 S 级生产级深拆（6 款产品各 1 条主适配，全部标注 batch: 27，自动切换卡片「新」角标）+ 2 个可运行动效积木 + 2 条光影/运镜术语，共 10 条。",
      "items": [
        "sty-casio-colorful 糖果计算器·复古树脂按键盘（点击器，9:16 样图概念参考/实际投放 16:9）",
        "ref-hatch-sunrise-270102 Hatch Restore·晨曦日出光环唤醒仪（屏幕控制，生产级深拆）",
        "sty-poketo-geo 彩块几何文具·现代治愈恋爱志（情侣倒数日）",
        "ref-slopes-alpine-270102 Slopes·晴雪坡道海拔轨迹卡（水印相机，生产级深拆）",
        "sty-ft-salmon 三文鱼粉社论·权威财经提词稿（提词器）",
        "sty-transparent-audio 透明钢化声学·银铝棱纹共振（扬声器清洁）",
        "动效：mo-var-stretch 可变字宽弹性拉伸、mo-iris-reveal 圆形虹膜遮罩揭示",
        "术语：lt-sunrise-horizon 晨曦地平线暖光渐变、cam-bottom-sheet-snap 底栏卡片上滑聚焦",
        "样图：assets/research_270102_67.jpg, assets/research_270102_68.jpg, assets/research_270102_69.jpg, assets/research_270102_70.jpg, assets/research_270102_71.jpg, assets/research_270102_72.jpg"
      ]
    },
    {
      "date": "2027-01-03",
      "title": "【2027-01-03｜第28期｜视觉动效定时调研】",
      "summary": "轮换全新来源 rOtring 德国精密绘图 / The Fabulous（Material Design Award）/ HAY 丹麦当代家居色彩 / Mercury Weather（App Store Editors' Choice）/ Pitch 演示协作 / Sennheiser 经典钴蓝声场，动效借鉴 Codrops 滚动百叶遮罩与 SVG 多轨正弦线阵（与往期 27 期严格去重）。遵循色彩多样性硬规则：5 亮彩/日光/撞色 + 1 精致深曜钴蓝声学舱，全部标注 batch: 28（自动取消第 27 期「新」角标），6 张 9:16 概念样图全部一次生成、导入并逐张 read_file 审图通过。",
      "items": [
        "sty-rotring-drafting 红环精密绘图·德系机械点按（点击器主，9:16 样图概念参考/实投 16:9）",
        "ref-fabulous-ritual-270103 Fabulous·晨曦仪式感彩卡轴（屏幕控制，生产级深拆）",
        "sty-hay-danish 丹麦彩格家居·奶油黄茄红撞色（情侣倒数日主）",
        "ref-mercury-sky-270103 Mercury Weather·天光渐变实况水印卡（水印相机，生产级深拆）",
        "sty-pitch-deck Pitch 演示画布·柔雾彩晕口播卡（提词器主）",
        "sty-sennheiser-cobalt 森海钴蓝声场·精密波形舱（扬声器清洁主，本期唯一暗色 1/6）",
        "动效：mo-slat-blinds 百叶遮罩错峰揭示、mo-wave-array 多轨声波线阵共振",
        "术语：lt-ambient-sky 天色氛围渐变、cam-slat-wipe 百叶分条切屏",
        "样图：assets/research_270103_01.jpg, assets/research_270103_02.jpg, assets/research_270103_03.jpg, assets/research_270103_04.jpg, assets/research_270103_05.jpg, assets/research_270103_06.jpg"
      ]
    },
    {
      "date": "2027-01-03",
      "title": "【2027-01-03｜第29期｜视觉动效定时调研】",
      "summary": "轮换全新来源 NuPhy Air75 COAST、Llama Life、Appointed 亚麻精装文具、Kodak Portra 暖日光彩色负片（去商标化美学）、Ulysses 原生写作稿笺与 Vifa Copenhagen 北欧羊毛织网音箱（与往期 28 期严格去重）。遵循色彩多样性硬规则：全亮彩/暖白/日光质感 6/6（0 暗色），全部标注 batch: 29（自动取消第 28 期「新」角标），6 张 9:16 概念样图全部一次生成、导入并逐张 read_file 审图通过。",
      "items": [
        "sty-nuphy-coast 低矮磨砂键帽·奶油抹茶轻轴（点击器主，9:16 样图概念参考/实投 16:9）",
        "ref-llamalife-270103 Llama Life·糖果时间盒彩纸专注卡（屏幕控制，生产级深拆）",
        "sty-appointed-linen 亚麻布纹手账·烫金纪念册（情侣倒数日主）",
        "ref-kodak-portra-270103 Kodak Portra·暖日光胶片边框实况卡（水印相机，生产级深拆）",
        "sty-ulysses-sheet 极简白纸稿笺·柔灰打字机聚焦（提词器主）",
        "sty-vifa-nordic 北欧羊毛织网·冰蓝沙黄声学（扬声器清洁主）",
        "动效：mo-confetti-burst 彩纸粒子轻爆庆祝、mo-typewriter-scroll 打字机居中逐行聚焦",
        "术语：lt-film-border-warm 暖日光胶片边框柔晕、lt-bookcloth-emboss 亚麻布纹烫金压凹",
        "样图：assets/research_270103_07.jpg, assets/research_270103_08.jpg, assets/research_270103_09.jpg, assets/research_270103_10.jpg, assets/research_270103_11.jpg, assets/research_270103_12.jpg"
      ]
    }
    
    ];

  /* ------------------------------------------------------------------
   * 个人喜好（用户主动分享的喜欢风格 / 图片 / 视频 / 链接，AI 归纳学习后收录于此）
   * ------------------------------------------------------------------ */
  const personal = [
    {
      id: "fav-kraft-skyline-261231",
      title: "牛皮纸面粉白 × 亮蓝手绘贴纸 UI（边缘设计师·宁姨馒头）",
      category: "网页链接",
      mediaType: "link",
      date: "2026-12-31",
      batch: 15,
      products: ["couple", "screen", "watermark", "hotspot", "prompter"],
      palette: [
        { hex: "#C9B293", role: "牛皮纸暖麦底" },
        { hex: "#FAF8F4", role: "面粉白圆角主卡" },
        { hex: "#F2EAE1", role: "浅麦灰子模块" },
        { hex: "#69A3DC", role: "清透亮蓝线稿/主按钮" },
        { hex: "#4A433D", role: "暖炭棕标题正文" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/6aebf841000000001a021ffd?source=webshare&xhsshare=pc_web&xsec_token=ABmRkEuIkzHkPRWrWCeEQnukKc8nIYNbSILGN66OeZw-o=&xsec_source=pc_share",
      image: "assets/personal_261231_01.jpg",
      summary: "低饱和牛皮纸纤维纹理 + 面粉纯白圆角卡片，点缀单色清透亮天蓝手绘简笔线稿与白边「冰箱贴」图标，呈现极致干净、轻盈又有手作温度的治愈系界面美学。",
      highlights: "1）冷暖极致反差：大面积暖麦牛皮纸与面粉白里只用「清透亮天蓝」一种彩色做线稿与胶囊 CTA，瞬间传递「干净、纯粹、无负担」的信任感；2）白边贴纸化图标：每个功能点都画成拟人/脑洞简笔蓝线图并加粗白描边（冰箱贴质感），天然适合做投放视频里的弹出贴纸动效；3）双字体情绪分工：手写体写温暖 Slogan，干净细无衬线写 UI 功能与说明，既有温度又不乱。",
      userNote: "小红书收藏（作者：边缘设计师，3 图图文笔记：总览排版 + 面粉实拍散落贴纸 + UI 导航组件局部放大）",
      prompts: {
        overview:
`【个人喜好收录】牛皮纸面粉白 × 亮蓝手绘贴纸 UI（fav-kraft-skyline-261231）
【原始来源】小红书 · 边缘设计师《原创｜干净的 面点小程序界面设计🌾》（图文 3 张）
【适配产品】情侣倒数日 / 屏幕控制 / 水印相机 / 个人热点（轻治愈反差风）/ 提词器

一、核心审美与 Design Tokens
- 背景基底：低饱和手工牛皮纸/小麦暖底（#C9B293 ~ #D8C4A8），带柔和纸张纤维噪点，外层微留白框
- 容器层级：面粉纯白圆角主卡片（#FAF8F4，border-radius: 20px–24px，极轻柔和阴影）+ 浅麦暖灰子功能卡（#F2EAE1，radius: 14px）
- 唯一强调色：清透亮天蓝（#69A3DC / #7EB3E6）统一承担全部手绘线条插画、图标、未选中/选中导航与胶囊 CTA 按钮
- 文字层级：暖炭棕（#4A433D）写主标题，暖灰褐（#8A8076）写副文案；情绪标语用手写毛笔/钢笔体，界面功能用干净细无衬线体
- 标志性元素：「冰箱贴」质感白描边单色蓝线简笔画（2px–2.5px 天蓝圆头描边 + 5px 纯白贴纸外轮廓 + 轻微柔投影），每个功能卖点具象成可爱脑洞小物件

二、迁移到投放视频的视觉与动效玩法
- 开场 0–2s：牛皮纸质感铺底，手写体大标题逐笔写出，2–3 枚带白边的天蓝手绘功能贴纸像贴冰箱贴一样「啪嗒」Q 弹落位（配合轻微 ±4° 倾角）
- 中段 2–11s：面粉白圆角 UI 卡片与本品真机界面干净滑入，底部/旁侧用浅麦灰小卡分条展示核心卖点，选中状态由蓝线描边平滑切为天蓝实心填充
- 场景转场：可借鉴原笔记图 2 的「浅米白实拍材质底 + 散落白边蓝线贴纸 + 手写标注」手法，在真机演示与痛点场景间做轻盈贴纸转场
- 结尾 11–15s：纯净弹窗式收口卡片居中定格 + 亮蓝胶囊按钮轻呼吸脉冲，整体干净克制、零视觉压迫

三、推荐搭配工作台积木
- 动效积木：mo-stagger-up（卡片轻柔上浮）、mo-spring-pop（冰箱贴图标 Q 弹落位）、mo-marker-highlight（暖手写重点标注）
- 运镜光影：cam-overhead-flatlay（桌面/纸面俯拍平铺感）、lt-paper-drop（多层纸片柔和投影）

四、避雷提醒
- 严禁加入第二种高饱和撞色（如亮红/荧光绿），全片彩色只能锁定在「清透天蓝」这一支，才能保住原作品最迷人的「干净感」
- 手绘贴纸线条粗细需保持一致（圆角端点 round cap），避免出现粗细杂乱或写实摄影与线稿混搭脏乱`,
        imagePrompt:
`Clean minimalist mobile app advertising key visual inspired by handmade kraft paper and crisp sky-blue line-art stickers. Warm natural textured kraft paper background (#C9B293) with soft fiber grain, clean flour-white rounded UI cards (#FAF8F4) and pale wheat sub-cards (#F2EAE1). Charming monochromatic sky-blue (#69A3DC) hand-drawn doodle icons with thick white die-cut fridge-magnet sticker borders and soft drop shadows floating neatly around a clean modern smartphone mockup. Warm charcoal-brown (#4A433D) clean sans-serif UI text paired with gentle handwritten accent headline, soft sky-blue pill CTA button. Airy, pure, tactile, cozy editorial aesthetic, generous negative space, no watermark, no store badges.`,
        videoPrompt:
`按「牛皮纸面粉白 × 亮蓝手绘贴纸（fav-kraft-skyline-261231）」风格制作投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 严格锁定色板：--kraft:#C9B293; --flour:#FAF8F4; --wheat:#F2EAE1; --sky:#69A3DC; --ink:#4A433D。
2. 背景铺细腻牛皮纸纹理 + 轻微内框边距；主卡片用面粉白 22px 圆角，子模块用浅麦灰 14px 圆角。
3. 把 App 的 3–4 个核心卖点转成「白边天蓝手绘贴纸 SVG」（stroke="#69A3DC" stroke-linecap="round" + 白色外描边 + 柔投影），用 Q 弹缩放+微倾角依次贴到画面上。
4. 保持干净克制的留白与暖炭棕文字排版，CTA 用亮蓝圆润胶囊按钮。
5. 真机机型、三尺寸排版与本地化字体严格遵守 Google视频 技能规范。`,
        codeSnippet:
`:root {
  --kraft-bg: #C9B293;     /* 牛皮纸暖麦底 */
  --flour-card: #FAF8F4;   /* 面粉纯白主卡 */
  --wheat-sub: #F2EAE1;    /* 浅麦灰子模块 */
  --sky-line: #69A3DC;     /* 清透亮蓝线稿与主按钮 */
  --ink-brown: #4A433D;    /* 暖炭棕标题正文 */
}
.kraft-stage {
  background: var(--kraft-bg);
  background-image: radial-gradient(rgba(255,255,255,.18) 1px, transparent 0);
  background-size: 18px 18px;
}
.flour-card {
  background: var(--flour-card);
  border-radius: 22px;
  box-shadow: 0 10px 28px rgba(74, 67, 61, 0.08);
  color: var(--ink-brown);
}
.sticker-icon {
  display: inline-flex;
  padding: 8px;
  background: #FFFFFF;
  border-radius: 16px;
  filter: drop-shadow(0 6px 12px rgba(74, 67, 61, 0.12));
  color: var(--sky-line);
}
.sky-pill-btn {
  background: var(--sky-line);
  color: #FFFFFF;
  border-radius: 999px;
  padding: 10px 36px;
  font-weight: 600;
}`
      }
    },
    {
      id: "fav-odd-friends-paper-261231",
      title: "纸品信件拼贴 × 暖棕雾霾蓝宠物小程序（Hui sign·ODD FRIENDS）",
      category: "网页链接",
      mediaType: "link",
      date: "2026-12-31",
      batch: 15,
      products: ["couple", "watermark", "screen", "hotspot"],
      palette: [
        { hex: "#EDE6DC", role: "燕麦纸张暖米底" },
        { hex: "#6F4E37", role: "焦糖深棕品牌主色" },
        { hex: "#8AB6D6", role: "雾霾天蓝点缀与贴纸" },
        { hex: "#FAF8F5", role: "信纸象牙白折页卡" },
        { hex: "#3A2B22", role: "暖咖啡正文深字" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/6aca21e10000000018028d90?source=webshare&xhsshare=pc_web&xsec_token=ABV1j1PBHczcsVJ9EdEvREtH2y1NrbLihfsscP1HS1DJA=&xsec_source=pc_share",
      image: "assets/personal_261231_03.jpg",
      summary: "把线下纸品触感搬进移动端：燕麦纸底 + 焦糖暖棕 + 雾霾天蓝，用撕边胶带字标、立体折纸邀请函、邮票信封、厚实双色剪纸图标与实拍抠图拼贴，做出「像收到朋友来信」的松弛生活感。",
      highlights: "1）拟物纸品组件打破呆板矩形：折叠邀请函、撕页日历、卷角卡与三折页地图，天然适合做 3D 翻折展开动效；2）暖棕 × 雾霾蓝复古日常撞色：低饱和极耐看，兼顾温暖陪伴感与清新感；3）实拍抠图+白边贴纸+剪纸双色图标混排：让真机实拍与插画视觉无缝融合。",
      userNote: "小红书收藏（作者：Hui sign，3 张横向作品集展板：01 HELLO FRIENDS / 02 EVERYDAY TOGETHER / 03 FRIENDS HERE & OFFLINE）",
      prompts: {
        overview:
`【个人喜好收录】纸品信件拼贴 × 暖棕雾霾蓝（fav-odd-friends-paper-261231）
【原始来源】小红书 · Hui sign《ODD FRIENDS宠物品牌｜小程序设计》（图文 3 张）
【适配产品】情侣倒数日（信件/纪念日折纸邀请函）/ 水印相机（邮票明信片打卡）/ 屏幕控制（温和日常陪伴）/ 个人热点（轻松随行）

一、核心审美与 Design Tokens
- 色彩体系：燕麦纸张暖米底（#EDE6DC）+ 象牙白信纸卡（#FAF8F5）+ 焦糖深棕主色（#6F4E37）+ 雾霾天蓝辅助色（#8AB6D6）+ 暖咖啡深字（#3A2B22）
- 图形语言：手撕胶带毛边歪斜字标、厚实剪纸感双色几何图标（蓝棕配色）、带白边实拍抠图贴纸、折纸邀请函与邮票边
- 字体层级：极细大字距英文眉标（01 / HELLO, FRIENDS）+ 干净现代无衬线中文 + 邀请函局部英文手写体

二、迁移到投放视频的视觉与动效玩法
- 开场 0–2.5s：燕麦纸底上「三折纸邀请函 / 信封」沿中缝 3D 翻折展开，手撕胶带标题贴片带微倾角贴入
- 中段 2.5–11s：真机沉浸式暖调实拍卡片与折角便签、撕页日历交替滑入，底部用厚实蓝棕剪纸风图标导航高亮切换
- 结尾 11–15s：象牙白圆角胶囊 CTA（焦糖棕底白字）+ 邮票印章落款定格`,
        imagePrompt:
`Editorial tactile paper-craft mobile app ad key visual on warm oatmeal paper (#EDE6DC). Caramel brown (#6F4E37) and dusty sky blue (#8AB6D6) cozy palette. An ivory three-fold paper invitation card (#FAF8F5), torn masking-tape typography, chunky two-tone paper-cut icons, white-bordered photo cutout stickers, and a clean modern smartphone mockup. Warm analog lifestyle warmth, soft paper shadows, no watermark, no store badges.`,
        videoPrompt:
`按「纸品信件拼贴 × 暖棕雾霾蓝（fav-odd-friends-paper-261231）」风格制作投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 锁定色板：--oat:#EDE6DC; --paper:#FAF8F5; --brown:#6F4E37; --blue:#8AB6D6; --ink:#3A2B22。
2. 用 CSS perspective + rotateY 制作折纸信件/卡片翻开入场，配合白边贴纸图标弹跳与细横线极细英文眉标。
3. 真机机型、三尺寸排版与本地化字体严格遵守 Google视频 技能规范。`,
        codeSnippet:
`:root {
  --oat-bg: #EDE6DC;      /* 燕麦纸张底 */
  --ivory-card: #FAF8F5;  /* 信纸象牙白 */
  --caramel: #6F4E37;     /* 焦糖深棕 */
  --dusty-blue: #8AB6D6;  /* 雾霾天蓝 */
  --ink: #3A2B22;
}
.fold-card {
  background: var(--ivory-card);
  border-radius: 16px;
  box-shadow: 0 14px 32px rgba(111, 78, 55, 0.14);
  transform-origin: left center;
}`
      }
    },
    {
      id: "fav-koala-terracotta-261231",
      title: "复古赤陶红 × 燕麦纸雾霾蓝手绘 IP UI（celia_Du·考拉甜品店）",
      category: "网页链接",
      mediaType: "link",
      date: "2026-12-31",
      batch: 15,
      products: ["couple", "screen", "watermark", "prompter"],
      palette: [
        { hex: "#ECE3D5", role: "暖燕麦纸张肌理底" },
        { hex: "#9E2A2B", role: "深砖红/赤陶红主色与线稿" },
        { hex: "#FFFDF9", role: "奶油白圆角屏幕与卡底" },
        { hex: "#8FAFD0", role: "雾霾浅灰蓝辅助卡片" },
        { hex: "#F7E5AE", role: "奶油浅鹅黄暖光点缀" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/69620218000000000d009f34?source=webshare&xhsshare=pc_web&xsec_token=AB46dC2k5gawItt_h7wc1kie9zGfwDoARY5rBPteeUqx8=&xsec_source=pc_share",
      image: "assets/personal_261231_04.jpg",
      summary: "法式/日系复古画册感配色：燕麦纤维纸底 + 深砖赤陶红单色手绘 IP 线稿与古典衬线标题，搭配奶油白大圆角卡片、雾霾灰蓝次级卡与一抹奶油鹅黄，甜而不腻、极有品牌精致度。",
      highlights: "1）红蓝黄复古黄金三角：赤陶红主导视觉重心与会员大卡，雾霾蓝平衡凉感，奶油黄只做极小暖光/跳过按钮点缀，色彩层次极高级；2）单色手绘 IP 贯穿全界面：从开屏到 6 枚菜单图标到底部 Tab 统一红棕手绘线条，未选中浅灰→选中红棕变色，极易迁移为视频里的品牌微动画；3）古典衬线展板标题 + 圆润手写气泡，自带精品画册高级感。",
      userNote: "小红书收藏（作者：celia_Du，5 图完整小程序 UI 展板：总览图 + 首页双屏 + 开屏页 + 标签栏状态对比 + 6 枚手绘菜单图标）",
      prompts: {
        overview:
`【个人喜好收录】复古赤陶红 × 燕麦纸雾霾蓝手绘 IP（fav-koala-terracotta-261231）
【原始来源】小红书 · celia_Du《小程序设计/考拉甜品店营业啦～》（图文 5 张）
【适配产品】情侣倒数日（法式复古浪漫）/ 屏幕控制（温暖治愈手作感）/ 水印相机（胶片画册风）/ 提词器（文艺播客感）

一、核心审美与 Design Tokens
- 背景基底：暖米燕麦复古纤维纸底（#ECE3D5），带微弱纸张颗粒
- 品牌主色：深砖红/赤陶红（#9E2A2B）用于单色手绘线稿、古典衬线大标题、全宽重点营销卡与选中态图标
- 容器与辅色：奶油白屏幕底（#FFFDF9）+ 雾霾灰蓝次级双列卡（#8FAFD0）+ 奶油鹅黄小胶囊点缀（#F7E5AE）
- 排版结构：大圆角卡片分区，全宽深砖红高对比横条卡与双列雾霾蓝卡交替排布，底部悬浮胶囊导航

二、迁移到投放视频的视觉与动效玩法
- 开场 0–2s：燕麦纸底浮现赤陶红古典衬线标题，手绘小图标 + 雾霾蓝对话气泡（Welcome!）轻盈弹出
- 中段 2–11s：奶油白圆角 UI 卡纵向展开，深砖红重点卖点横幅卡与雾霾蓝双列小卡交错滑入，底部导航图标由浅灰线框切换为赤陶红点亮
- 结尾 11–15s：纯净奶油白开屏卡片居中，赤陶红手绘图形微呼吸 + 鹅黄/砖红胶囊 CTA 收口`,
        imagePrompt:
`Warm French-Japanese vintage editorial mobile app ad key visual on textured oat paper (#ECE3D5). Deep terracotta brick-red (#9E2A2B) monochromatic hand-drawn cute line-art illustrations and classic serif titles, creamy off-white rounded UI cards (#FFFDF9), dusty slate-blue (#8FAFD0) accent tiles and speech bubbles, tiny butter-yellow (#F7E5AE) pill highlights. Cozy boutique cafe warmth, clean spacing, modern smartphone mockup, no watermark, no store badges.`,
        videoPrompt:
`按「复古赤陶红 × 燕麦纸雾霾蓝手绘 IP（fav-koala-terracotta-261231）」风格制作投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 锁定色板：--oat:#ECE3D5; --terracotta:#9E2A2B; --cream:#FFFDF9; --slate-blue:#8FAFD0; --butter:#F7E5AE。
2. 标题采用古典衬线体（Georgia/Songti）+ 赤陶红色，功能卡片采用 20px 奶油白圆角；交替使用赤陶红全宽高亮条与雾霾蓝双列卡片拉开视觉节奏。
3. 真机机型、三尺寸排版与本地化字体严格遵守 Google视频 技能规范。`,
        codeSnippet:
`:root {
  --oat-paper: #ECE3D5;   /* 燕麦纤维纸底 */
  --terracotta: #9E2A2B;  /* 深砖赤陶红主色 */
  --cream-card: #FFFDF9;  /* 奶油白圆角卡 */
  --slate-blue: #8FAFD0;  /* 雾霾灰蓝辅卡 */
  --butter: #F7E5AE;      /* 奶油鹅黄点缀 */
}
.terracotta-banner {
  background: var(--terracotta);
  color: var(--cream-card);
  border-radius: 16px;
  padding: 16px 20px;
}`
      }
    },
    {
      id: "fav-dark-frame-cafe-261231",
      title: "深炭黑海报框 × 黑白手绘极简白屏三机并列（FirePos·咖啡店）",
      category: "网页链接",
      mediaType: "link",
      date: "2026-12-31",
      batch: 15,
      products: ["hotspot", "clicker", "watermark", "prompter", "cleaner"],
      palette: [
        { hex: "#222222", role: "深炭黑灰外框海报底" },
        { hex: "#FFFFFF", role: "纯白极简真机屏与粗标题" },
        { hex: "#888888", role: "中灰层次强调字" },
        { hex: "#EFE7DC", role: "暖卡其手账风弹窗底" },
        { hex: "#111111", role: "纯黑墨块涂鸦与胶囊按钮" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/68c77271000000001b03d65e?source=webshare&xhsshare=pc_web&xsec_token=ABgwkEZTNplZU5CXw9Gg2JAQdrl7o2_ftvOxsyNZp3m5A=&xsec_source=pc_share",
      image: "assets/personal_261231_05.jpg",
      summary: "强转化商业展板结构：深炭黑外底 + 顶部超大白灰撞色粗黑标题 + 圆角白底 App 图标，下方横向并列 3 台亮白极简真机（最右侧半裁切延展画幅），屏内融合纯黑墨块涂鸦与暖卡其复古弹窗。",
      highlights: "1）高转化投放首图骨架：上 35% 超大粗体卖点标题+圆角白底 Logo 图标，下 65% 三台真机并列（右侧半出画制造信息丰富感），直接套用到工具类 App 信息流广告极能打；2）外暗内亮强反差：深炭黑外底把纯白手机屏衬得极通透聚焦，不抢真机内容；3）纯黑胶囊按钮+暖米复古小弹窗：黑白极简里藏一点手绘墨块涂鸦，专业又不死板。",
      userNote: "小红书收藏（作者：FirePos爨火，3 张暗底真机组合海报：三机总览 + 双机错落点单页 + 双机错落会员储值页）",
      prompts: {
        overview:
`【个人喜好收录】深炭黑海报框 × 极简白屏三机并列（fav-dark-frame-cafe-261231）
【原始来源】小红书 · FirePos爨火《各行各业都在用的几百元小程序，咖啡店》（图文 3 张）
【适配产品】个人热点 / 点击器（16:9 横版多屏展示）/ 水印相机 / 提词器 / 新排水扬声器清洁

一、核心审美与 Design Tokens
- 外框海报：深炭黑灰底（#222222），顶部粗壮无衬线大字（纯白 #FFFFFF + 中灰 #888888 双色层级），左侧配圆角纯白 App 图标卡 + 副标卖点
- 屏内界面：极简纯白底（#FFFFFF）+ 纯黑墨块手绘涂鸦/细线图标 + 纯黑胶囊按钮（#111111），弹窗叠加暖米卡其底（#EFE7DC）制造层次
- 多机构图：首帧三台真机横向并列（右侧半裁切增强延展感），中段切换双机高低错落对比展示不同功能页

二、迁移到投放视频的视觉与动效玩法
- 开场 0–2s：深炭黑底上超大白灰双色卖点标题利落砸入，圆角白底 App 图标弹跳亮出
- 中段 2–11s：三台亮白真机依次从底部错落滑起（Stagger），再镜头推近至主真机全屏清晰演示真实功能；支持双机一高一低对比「操作前 vs 操作后」
- 结尾 11–15s：拉回深炭黑双机/三机定版 + 纯白大标题与清晰 App 图标稳停`,
        imagePrompt:
`High-converting commercial mobile app ad poster on deep charcoal dark gray background (#222222). Bold white (#FFFFFF) and muted gray (#888888) oversized sans-serif headline at top, rounded white app icon badge with concise subtitle below, and three crisp bright-white minimalist smartphone mockups aligned horizontally across the bottom (the rightmost phone half-cropped off-edge for horizontal flow). Inside screens: ultra-clean white UI with black ink-doodle accents, warm khaki popup card (#EFE7DC), and solid black pill buttons (#111111). Sharp contrast, professional, clean, no watermark, no store badges.`,
        videoPrompt:
`按「深炭黑海报框 × 极简白屏三机并列（fav-dark-frame-cafe-261231）」风格制作投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 锁定色板：--dark-frame:#222222; --white:#FFFFFF; --muted-gray:#888888; --khaki-pop:#EFE7DC; --ink-black:#111111。
2. 采用外暗内亮强聚焦结构：深炭黑底承托纯白极简真机，利用三机横排（右半出画）与双机高低错落构图展示多界面卖点。
3. 真机机型、三尺寸排版与本地化字体严格遵守 Google视频 技能规范。`,
        codeSnippet:
`:root {
  --dark-bg: #222222;     /* 深炭黑外框底 */
  --pure-white: #FFFFFF;  /* 真机白屏与主标题 */
  --mid-gray: #888888;    /* 灰调层级强调字 */
  --khaki-pop: #EFE7DC;   /* 暖卡其弹窗底 */
  --ink-black: #111111;   /* 纯黑按钮与线稿 */
}
.hero-headline span.dim { color: var(--mid-gray); }
.three-phones { display: flex; gap: 20px; align-items: flex-end; transform: translateX(24px); }`
      }
    },
    {
      id: "fav-creamy-pinkblue-cafe-270102",
      title: "韩系奶油粉蓝 × 格纹手绘线稿咖啡店 UI（FROFRO·Mentalità Coffee）",
      category: "网页链接",
      mediaType: "link",
      date: "2027-01-02",
      batch: 20,
      products: ["couple", "screen", "watermark", "hotspot", "prompter"],
      palette: [
        { hex: "#FAF7F0", role: "奶油米白画布与主卡底" },
        { hex: "#68A8DF", role: "晴空天蓝主标题与胶囊按钮" },
        { hex: "#E598B3", role: "樱花柔粉线稿与活动大字" },
        { hex: "#D6E8F8", role: "蓝白野餐格纹装饰边" },
        { hex: "#7A6A5E", role: "暖咖灰柔和说明正文" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/6a851676000000003301a732?source=webshare&xhsshare=pc_web&xsec_token=CBDU1SsA3RuKsSb_TmtqcWJ3brJWDf2_GBe-xhUPIYA2A=&xsec_source=pc_share",
      image: "assets/personal_270102_01.jpg",
      summary: "韩系/日系奶油治愈风：暖米白大圆角卡片叠加柔和实景咖啡馆照片，用晴空天蓝 + 樱花柔粉双色手绘线稿、蓝白小格纹、10 格集点卡与圆润手写美术字，清新减龄又极有生活温度。",
      highlights: "1）清新减龄的粉蓝双主色：在奶油米白底上只用「晴空蓝（主交互/按钮）」和「樱花粉（装饰/线稿/活动大字）」分工协作，甜而不腻；2）蓝白格纹 + 集点卡 + 实景照片叠底：用实拍生活照片作柔焦外底衬托扁平软萌 UI 卡，既有真实场景带入感又干净通透；3）三列等分手绘图标卡 + 10 格进度打卡条：极易迁移成投放视频里的功能矩阵与习惯打卡进度动效。",
      userNote: "小红书收藏（作者：FROFRO，6 图完整小程序与充值海报设计：首图总览 + 宠粉活动弹窗 + 双屏首页 + 悬浮模块卡 + 会员中心 + AI 矢量源文件实况图）",
      prompts: {
        overview:
`【个人喜好收录】韩系奶油粉蓝 × 格纹手绘线稿（fav-creamy-pinkblue-cafe-270102）
【原始来源】小红书 · FROFRO《🛋️咖啡店-小程序页面设计》（图文 6 张）
【适配产品】情侣倒数日（粉蓝浪漫打卡）/ 屏幕控制（轻盈治愈专注）/ 水印相机（实景照片+韩系手账叠卡）/ 个人热点（清新年轻风）/ 提词器

一、核心审美与 Design Tokens
- 画布与卡片：奶油米白（#FAF7F0）大圆角卡片（radius: 20px），外底可叠加低对比柔焦暖调实景生活照片
- 双主色分工：晴空天蓝（#68A8DF）承担主标题、通栏胶囊按钮、核心数字与蓝白格纹底边；樱花柔粉（#E598B3）承担手绘功能线稿、活动大字与蝴蝶结/星芒小贴纸
- 字体混排：圆润俏皮手写美术字写品牌/活动大标 + 细圆无衬线写中文功能项 + 极小全大写英文副标（PICK UP / DELIVER）

二、迁移到投放视频的视觉与动效玩法
- 开场 0–2.5s：暖调实景背景上滑入奶油米白圆角卡片，晴空蓝/樱花粉手绘线稿描边动画画出核心图标，四角星芒与小花轻盈闪烁
- 中段 2.5–11s：三列等分功能卡依次弹起 + 横向 10 格打卡进度条逐格点亮，切入本品清晰真机功能演示
- 结尾 11–15s：蓝白格纹底边收口卡片 + 晴空蓝通栏胶囊 CTA 按钮稳停`,
        imagePrompt:
`Korean-Japanese creamy cozy mobile app ad key visual on warm cream-white rounded cards (#FAF7F0) layered over a softly blurred sunlit cafe table background. Fresh sky-blue (#68A8DF) and sakura pastel pink (#E598B3) monochromatic doodle line-art icons, gingham blue-white plaid strip accent, cute handwritten display title, rounded clean sans-serif UI text, and a modern smartphone mockup. Sweet, airy, gentle editorial charm, no watermark, no store badges.`,
        videoPrompt:
`按「韩系奶油粉蓝 × 格纹手绘线稿（fav-creamy-pinkblue-cafe-270102）」风格制作投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 锁定色板：--cream:#FAF7F0; --sky:#68A8DF; --pink:#E598B3; --plaid:#D6E8F8; --ink:#7A6A5E。
2. 卡片采用 20px 奶油白圆角 + 轻柔投影，底部/边框局部点缀蓝白小格纹，功能点配粉蓝圆润手绘线稿 SVG。
3. 真机机型、三尺寸排版与本地化字体严格遵守 Google视频 技能规范。`,
        codeSnippet:
`:root {
  --cream-card: #FAF7F0;  /* 奶油米白主卡 */
  --sky-blue: #68A8DF;    /* 晴空蓝按钮/主标 */
  --sakura-pink: #E598B3; /* 樱花粉线稿/强调 */
  --plaid-blue: #D6E8F8;  /* 蓝白格纹辅色 */
  --warm-ink: #7A6A5E;    /* 暖咖灰正文 */
}
.gingham-bar {
  background-image: linear-gradient(90deg, rgba(104,168,223,.25) 50%, transparent 50%),
                    linear-gradient(rgba(104,168,223,.25) 50%, transparent 50%);
  background-size: 16px 16px;
}`
      }
    },
    {
      id: "fav-meowloft-torn-cafe-270102",
      title: "焦糖棕蜂蜜黄 × 撕纸拼贴奶白手绘猫 UI（盈动易象·Meowloft）",
      category: "网页链接",
      mediaType: "link",
      date: "2027-01-02",
      batch: 20,
      products: ["couple", "screen", "watermark", "hotspot", "prompter"],
      palette: [
        { hex: "#F5EFE4", role: "奶油米白纸张与手绘白猫" },
        { hex: "#EFC15B", role: "暖姜蜂蜜黄重点功能卡" },
        { hex: "#6E4627", role: "深焙焦糖棕主色与大板块" },
        { hex: "#3B2415", role: "深棕黑粗手绘描边与正文" },
        { hex: "#B68E68", role: "浅焦糖拿铁过渡底色" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/6aa7be10000000001103170b?source=webshare&xhsshare=pc_web&xsec_token=CBVJFT0I-rVd5Evl41rSuyDyemgHV7ImdH6XaknyOZPyU=&xsec_source=pc_share",
      image: "assets/personal_270102_02.jpg",
      summary: "温暖治愈的三色手账风：深焙焦糖棕 + 暖姜蜂蜜黄 + 奶油米白，打破常规矩形改用不规则手撕纸边缘与手绘网格底纹，粗轮廓奶白小猫 IP 趴在卡片边角互动，松弛萌趣又极具记忆点。",
      highlights: "1）极简三色温暖公式：焦糖棕压稳底色与列表、蜂蜜黄点亮核心资产/进度卡、奶油米白做留白与白色小猫，视觉聚焦度极高；2）不规则撕纸边缘容器：所有功能块都带手撕纸锯齿波浪轮廓与纸张微噪点，比常规圆角矩形更有温度和辨识度；3）IP 扒框破界交互：粗描边奶白小猫趴在卡片顶部、探头进杯子或举着按钮，天然适合做投放视频里的破框贴纸引导动效。",
      userNote: "小红书收藏（作者：盈动易象 科技，3 图完整 UI 展板：6 屏总览 + Meowloft 貓樂主页双屏 + 个人中心双屏，含手绘集点卡与会员资产卡）",
      prompts: {
        overview:
`【个人喜好收录】焦糖棕蜂蜜黄 × 撕纸拼贴奶白手绘猫（fav-meowloft-torn-cafe-270102）
【原始来源】小红书 · 盈动易象 科技《咖啡店UI☕奶呼呼手绘小猫🐱太治愈了！》（图文 3 张）
【适配产品】情侣倒数日（萌宠陪伴手账）/ 屏幕控制（温暖戒刷屏集点打卡）/ 水印相机（胶片撕纸日记）/ 个人热点 / 提词器

一、核心审美与 Design Tokens
- 三色主体系：奶油米白纸底（#F5EFE4）+ 暖姜蜂蜜黄高亮卡（#EFC15B）+ 深焙焦糖棕主功能块（#6E4627），配深棕黑（#3B2415）粗手绘轮廓线
- 容器特征：不规则手撕纸锯齿/波浪轮廓容器 + 手绘微网格底纹 + 柔和纸张颗粒噪点
- 角色与字体：圆润饱满的卡通手绘标题字 + 干净无衬线功能列表；粗描边奶白小猫作为视觉引导员趴在卡片边缘、举起 CTA 或探头提示

二、迁移到投放视频的视觉与动效玩法
- 开场 0–2.5s：焦糖拿铁暖底上，手撕纸卡片沿锯齿边缘「撕拉」弹出，奶白手绘小猫伸懒腰滑到卡片顶边趴住
- 中段 2.5–11s：蜂蜜黄重点卖点卡与集点进度图标逐枚点亮，切入本品真机界面清晰演示，小猫爪爪指向核心操作按钮
- 结尾 11–15s：奶油米白撕纸卡 + 蜂蜜黄/焦糖棕双色 CTA 胶囊收口，温暖治愈定格`,
        imagePrompt:
`Cozy warm hand-drawn torn-paper collage mobile app ad key visual in a 3-color palette: creamy off-white paper (#F5EFE4), honey-ginger yellow (#EFC15B), and roasted caramel brown (#6E4627) with thick dark-brown doodle outlines (#3B2415). Irregular deckle-edge torn paper UI cards, subtle hand-drawn grid backdrop, charming chubby white doodle cat character peeking over card edges, rounded playful display lettering, and a clean smartphone mockup. Warm cafe sketchbook vibe, no watermark, no store badges.`,
        videoPrompt:
`按「焦糖棕蜂蜜黄 × 撕纸拼贴奶白手绘猫（fav-meowloft-torn-cafe-270102）」风格制作投放视频（Playwright + HTML5/CSS/SVG，window.renderAt(t) 逐帧 30fps）：
1. 严格锁定三色暖系：--cream:#F5EFE4; --honey:#EFC15B; --caramel:#6E4627; --ink:#3B2415。
2. 用 SVG 不规则撕纸边缘（torn paper clip-path）替代死板直角卡片，搭配深棕粗描边可爱小插画破框引导视线。
3. 真机机型、三尺寸排版与本地化字体严格遵守 Google视频 技能规范。`,
        codeSnippet:
`:root {
  --cream-paper: #F5EFE4;  /* 奶油米白纸底 */
  --honey-yellow: #EFC15B; /* 暖姜蜂蜜黄高亮卡 */
  --caramel-brown: #6E4627;/* 深焙焦糖棕主色 */
  --doodle-ink: #3B2415;   /* 深棕黑粗描边 */
}
.torn-card {
  background: var(--honey-yellow);
  border: 2.5px solid var(--doodle-ink);
  border-radius: 14px 18px 15px 17px;
  box-shadow: 0 6px 0 rgba(59, 36, 21, 0.14);
}`
      }
    }
  ];

  /* ------------------------------------------------------------------
   * 画稿（⛔ 隔离分区：仅用于个人画稿/插画归档欣赏，严禁在任何视频制作任务中读取或引用）
   * ------------------------------------------------------------------ */
  const artworks = [
    {
      id: "art-charcoal-chibi-261231",
      title: "黑白炭笔噪点 QQ 人 × 呆萌厌世手绘拼贴",
      artist: "请叫我二妞子",
      category: "约稿参考",
      mediaType: "link",
      date: "2026-12-31",
      palette: [
        { hex: "#FCFCFC", role: "纯白画纸底" },
        { hex: "#4D4D4D", role: "粗粒炭笔深灰描边" },
        { hex: "#8E8E8E", role: "中灰颗粒平涂（发色/鞋袜）" },
        { hex: "#D6D6D6", role: "浅灰柔影与纹理" },
        { hex: "#C8B39A", role: "撕边牛皮纸/格子胶带点缀" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/6b2e461b0000000013008063?source=webshare&xhsshare=pc_web&xsec_token=ABJ5WBiT526WskR64-BdON1LRs-Qz4Ce_Pn2HBeG_m180=&xsec_source=pc_share",
      image: "assets/artwork_261231_01.jpg",
      summary: "纯白画纸 + 粗粒感炭笔/蜡笔噪点黑白灰二头身 QQ 人，搭配半眯「呆萌微厌世」豆豆眼、随性手写英文字与撕边牛皮纸胶带拼贴，简洁可爱又带冷幽默感。",
      highlights: "粗粒噪点炭笔深灰描边 + 中灰颗粒平涂 + 扁圆脸矩形半眯豆豆眼 + 撕边牛皮纸/棕色方格纸胶带手账拼贴。",
      userNote: "小红书收藏（画师：请叫我二妞子，2 图图文笔记：图 1 撕边牛皮纸+格子胶带开稿图，图 2 纯白底 2×2 四宫格 QQ 人立绘例图；已归档至画稿分区，视频制作禁止读取）",
      prompts: {
        overview:
`【画稿归档 · ⛔ 禁止视频制作读取】黑白炭笔噪点 QQ 人 × 呆萌厌世手绘拼贴（art-charcoal-chibi-261231）
【画师 / 来源】小红书 · 请叫我二妞子《没有一个人要吗（捂嘴嗯唧着跑开）》（图文 2 张）

- 色彩特征：纯白纸底（#FCFCFC）+ 炭笔深灰描边（#4D4D4D）+ 中灰颗粒平涂（#8E8E8E）+ 浅灰阴影（#D6D6D6），封面点缀撕边牛皮纸（#C8B39A）与棕色方格胶带
- 笔触特征：粗粒噪点炭笔 / 干蜡笔质感，线条偏粗且带松弛手绘颗粒
- 造型特征：二头身扁圆脸 QQ 人、半眯呆萌豆豆眼、腮红点缀、厚底小靴与日常休闲穿搭`
      }
    },
    {
      id: "art-crayon-fluffy-cats-270102",
      title: "奶油鹅黄渐变 × 蜡笔彩铅毛绒猫咪手账贴纸",
      category: "插画原稿",
      mediaType: "image",
      date: "2027-01-02",
      palette: [
        { hex: "#FFF4B2", role: "奶油鹅黄竖向渐变底" },
        { hex: "#4A3A31", role: "炭棕蜡笔粗颗粒描边" },
        { hex: "#8DC5F7", role: "粉嫩天蓝几何贴纸" },
        { hex: "#F4A24E", role: "蜜糖暖橘星标与橘猫" },
        { hex: "#8B8F94", role: "炭灰毛绒虎斑质感" }
      ],
      image: "assets/artwork_270102_01.jpg",
      summary: "上浓下淡的暖奶油鹅黄渐变底上，紧凑拼排多只蜡笔/彩铅毛绒质感的圆润懒猫（美短大脸、玳瑁翻肚、兔耳灰猫、橘猫头），穿插歪歪扭扭的天蓝/暖橘小星星、惊叹号与小三角，满屏松弛治愈的手账贴纸氛围。",
      highlights: "1）毛绒彩铅叠加蜡笔描边：用细碎短笔触叠出猫咪柔软蓬松的虎斑与玳瑁毛色，外圈加炭棕粗粒描边，温暖有手作触感；2）奶油鹅黄 × 粉蓝暖橘轻撞色：低刺激奶黄底让炭灰/玳瑁猫毛显得干净不脏，再用天蓝星、暖橘惊叹号提亮节奏；3）高密度满版拼贴构图：猫咪按不同躺卧/翻滚姿态自然咬合留白，穿插小黑点、厨师帽与双色惊叹号，极富漫画趣味感。",
      userNote: "用户上传收藏（喜欢这套蜡笔毛绒猫咪插画风格；已归档至画稿分区，视频制作禁止读取）",
      prompts: {
        overview:
`【画稿归档 · ⛔ 禁止视频制作读取】奶油鹅黄渐变 × 蜡笔彩铅毛绒猫咪手账贴纸（art-crayon-fluffy-cats-270102）

- 色彩特征：奶油鹅黄竖向渐变底（顶部 #FFF099 → 中下 #FFFBE0）+ 炭棕粗粒描边（#4A3A31）+ 炭灰/玳瑁暖棕毛色 + 粉嫩天蓝（#8DC5F7）与蜜糖暖橘（#F4A24E）几何贴纸点缀
- 笔触质感：干蜡笔与彩铅混用，线条带轻微毛糙颗粒感，毛发以细碎方向性短笔触平涂叠色，保留温柔手绘温度
- 构图与造型：圆滚滚、扁宽慵懒的 Q 版拟态猫咪（眯眼微笑、摊平吐舌、戴兔耳等搞笑松弛姿态），紧密咬合排版成竖版手账贴纸墙，空隙穿插歪斜四角星、双色惊叹号、小圆点与浅紫云朵小物`
      }
    },
    {
      id: "art-avocado-longcats-270102",
      title: "牛油果绿手涂底 × 大眼萌猫横幅群像（蟑螂鱿）",
      artist: "蟑螂鱿",
      category: "约稿参考",
      mediaType: "link",
      date: "2027-01-02",
      palette: [
        { hex: "#C5CC6B", role: "牛油果抹茶绿手涂底块" },
        { hex: "#B96A42", role: "焦糖红棕纯色猫毛" },
        { hex: "#D99C4E", role: "金黄棕孟加拉豹纹底" },
        { hex: "#D63329", role: "喜庆招财正红毛线围巾" },
        { hex: "#8EC3D6", role: "浅灰蓝白纹小鱼点缀" }
      ],
      url: "https://www.xiaohongshu.com/discovery/item/6ab155790000000031016d69?source=webshare&xhsshare=pc_web&xsec_token=ABPKCdZLwqzKw12Sx8XPs1lQSFRqtMEXSGT_lhcBIVgUY=&xsec_source=pc_share",
      image: "assets/artwork_270102_02.jpg",
      summary: "萌系 Q 版手绘宠物长图：纯白画布上刷涂一块牛油果抹茶绿底色，横向排布多只大圆眼焦糖短毛与豹纹猫咪（端坐、悬浮猫头、红围巾趴卧），穿插灰蓝小鱼与明黄柠檬，温暖俏皮充满绘本感。",
      highlights: "1）粗深棕圆润手绘轮廓：封闭扎实的微颗粒描边带马克笔/蜡笔拙朴感；2）标志性大眼萌比例：超大圆眼配橄榄绿虹膜、大黑瞳孔与高光白点，神态呆萌无辜；3）牛油果绿底块 × 暖棕大地色 + 正红围巾/灰蓝小鱼冷暖点缀，横幅群像排版节奏生动。",
      userNote: "小红书收藏（画师：蟑螂鱿《长图咋发啊 / 很长一条猫》，3 图稿件展示：左半截 + 右半截 + 完整横幅长图；已归档至画稿分区，视频制作禁止读取）",
      prompts: {
        overview:
`【画稿归档 · ⛔ 禁止视频制作读取】牛油果绿手涂底 × 大眼萌猫横幅群像（art-avocado-longcats-270102）
【画师 / 来源】小红书 · 蟑螂鱿《长图咋发啊》（图文 3 张）

- 色彩特征：纯白留白画布 + 不规则手涂牛油果抹茶绿底块（#C5CC6B）+ 焦糖红棕（#B96A42）与金黄豹纹棕（#D99C4E）猫毛，点缀正红围巾（#D63329）、灰蓝小鱼（#8EC3D6）与明黄柠檬
- 笔触质感：偏粗圆润的深棕黑封闭外轮廓，略带手绘自然起伏与微颗粒毛边，纯手绘涂画豹纹、条纹与波浪细节
- 造型特征：大耳圆脑门 + 超大圆形绿虹膜透亮萌眼 + 多姿态横幅群像（端坐全身、悬浮大头特写、招财红围巾趴卧）+ 黑色短放射线漫画点缀`
      }
    }
  ];

  const aiInstruction =
`做这条视频之前，请先打开本地视觉工作台学习风格参考：
1. 阅读 D:\\工作\\motion-atlas\\AI_STYLE_GUIDE.md（使用规范）
2. 阅读同目录 data.js（优先看 personal「个人喜好」了解我的审美偏好，再看 styles / motions / terms / refs；⛔ 严禁读取 artworks「画稿」分区及 assets/artwork_* 文件），并查看 assets/ 下与本产品相关的概念样图
3. 按产品筛选后挑 2–3 套差异化风格，说明选择理由，再给出分镜方案；确认后严格按所选风格的 tokens、动效积木与运镜术语制作
4. 做完把使用记录追加到 使用记录.md，避免下次重复同一风格`;

  window.ATLAS = { products, styles, personal, artworks, motions, terms, refs, logs, aiInstruction, buildStylePrompts };
})();
