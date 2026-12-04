import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "onboarding",
  name: "Onboarding",
  cn: "新手引导",
  cat: "用户与需求",
  detailKind: "technology",
  quote: "新用户注册进来面对一个空白后台不知道先点哪，帮我加个能带他快速上手的引导。",
  tagline: "帮助首次进入产品的新用户走完关键起步动作、尽快体验到核心价值的引导流程与界面安排。",
  desc: "例如笔记或看板工具在新账号首次打开时，先放一条可修改的示例记录和 2 步可跳过起步清单，带用户完成第一次真实创建与分享，而不是连弹 6 个遮罩逐个介绍按钮。新手引导只能降低首次上手摩擦，不能掩盖产品本身流程复杂或缺乏价值的问题。",
  aliases: ["用户引导", "首次上手引导", "User Onboarding", "Onboarding Flow"],
  prerequisites: ["user-flow", "empty"],
  references: [
    {
      title: "应用新手引导的组成与实践分析",
      title_en: "Mobile-App Onboarding: An Analysis of Components and Techniques",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/mobile-app-onboarding/",
    },
    {
      title: "情境帮助与界面引导设计",
      title_en: "Help & Documentation: Contextual Help vs. Tutorials",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/contextual-help/",
    },
  ],
  distinctions: [
    {
      targetId: "empty",
      label: "空状态",
      text: "{c:empty} 是任何列表或区域暂时没有数据时显示的占位界面，老用户清空内容也会遇到；{c:onboarding} 是面向首次进入的新用户、带他完成第一次核心任务的整段起步安排，空状态只是其中可能用到的一环。",
    },
    {
      label: "帮助文档",
      text: "帮助文档留在帮助中心，等用户遇到疑问时主动去查；{c:onboarding} 嵌入首次使用路径中，直接陪用户走通第一步，不要求他先通读说明书。",
    },
  ],
  learning: {
    assumes: "做出了带登录或工作区的网站，但新用户第一次打开后不知道从哪里开始。",
    outcome:
      "能把阻断操作的弹窗介绍改成围绕首次核心任务的轻量起步引导，并检查跳过入口和示例数据的可用性。",
  },
  lessonPractice: {
    title:
      "你用 AI 做了一个在线简历工具。新用户注册进来时，AI 自动加了 6 步全屏遮罩弹窗依次介绍导出、配色、字体和账号菜单。上线前哪种改法更合理？",
    options: [
      {
        id: "task-first-onboarding",
        label: "删掉 6 步遮罩，首屏放可编辑示例简历和 2 步可跳过提示，先带用户导出第一份简历",
        correct: true,
        feedback:
          "对。用可编辑示例和少量可跳过步骤让用户尽快完成一次真实导出，比一口气灌输 6 个按钮说明更容易上手。",
      },
      {
        id: "keep-tour-non-skippable",
        label: "保留 6 步全屏遮罩并隐藏跳过按钮，确保每位新用户先完整读完所有按钮位置再开始编辑",
        correct: false,
        feedback:
          "强行阻断操作会让用户急于点下一步逃离弹窗，不仅记不住按钮位置，还会直接拉高首屏流失。",
      },
      {
        id: "remove-all-guidance",
        label: "彻底删掉弹窗并保持完全空白的编辑画布，把全部功能介绍集中写进页脚帮助文档供用户翻阅",
        correct: false,
        feedback:
          "把所有指引都推给页脚文档后，新用户面对空白画布仍缺少明确的第一步动作，起步阻力依然很大。",
      },
    ],
    en: {
      title:
        "AI generated a 6-step full-screen modal tour for your new resume builder, walking through export, colors, fonts, and account settings before users can type. What is the better fix before launch?",
      options: [
        {
          id: "task-first-onboarding",
          label:
            "Replace the 6 modals with an editable sample resume and a skippable 2-step checklist to export a first draft",
          correct: true,
          feedback:
            "Correct. Guiding new users straight to their first real export with an editable sample beats making them memorize 6 UI labels up front.",
        },
        {
          id: "keep-tour-non-skippable",
          label:
            "Keep all 6 modal overlays and hide the skip button so every new user reads every control before editing",
          correct: false,
          feedback:
            "Blocking modals cause users to click blindly just to escape; they remember little and abandon early.",
        },
        {
          id: "remove-all-guidance",
          label:
            "Remove the tour, leave a completely blank canvas, and move all setup tips into a footer help document",
          correct: false,
          feedback:
            "A blank canvas with hidden help docs still leaves first-time visitors unsure of what action to take first.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请帮我重做新账号首次进入工作区的新手引导：不要使用遮罩弹窗连播，改成预置一条可编辑的示例文档，并在顶部放一个可随时跳过的 2 步起步清单（1. 修改标题，2. 生成分享链接）。完成后帮我验证两件事：走完 2 步后能看到完成反馈，点“跳过引导”后工作区仍然干净可用。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Redesign first-time workspace onboarding: remove the blocking modal tour, pre-fill one editable sample item, and add a skippable 2-step starter checklist at the top (1. rename the sample, 2. create a share link). Verify both paths: completing both steps shows confirmation, and clicking Skip leaves the workspace clean and usable.",
    },
  },
  demo: `<div class="product-card product-card-onboarding" style="display:grid;gap:8px;padding:10px">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:7px;background:var(--bg-soft);border:1px solid var(--border-light)">
    <strong style="color:var(--text)">2 步上手（1/2）</strong>
    <span style="color:var(--text-3)">可跳过</span>
  </div>
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px">
    <span style="padding:7px 9px;border-radius:7px;background:var(--green-light);color:var(--green);font-weight:600">✓ 改写示例</span>
    <span style="padding:7px 9px;border-radius:7px;background:var(--brand-light);color:var(--brand);font-weight:600">2. 生成链接</span>
  </div>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "空白页、强制弹窗和任务式引导，新用户实际体验差在哪里",
      visualKind: "onboarding",
    },
    {
      type: "plain-explanation",
      title: "好的新手引导抓哪三件事",
      items: [
        {
          title: "直奔第一次核心产出，不按菜单挨个讲",
          text: "先选出最能证明产品有用的 1 到 2 个起步动作（例如改写示例并导出），其余高级设置留到用户真用到时再介绍。",
        },
        {
          title: "给真实可改的示例，消除空白恐惧",
          text: "预置一份贴近真实任务的示例内容，比只放一句“点击右上角新建”更容易让新用户立刻动手。",
        },
        {
          title: "保留可跳过入口，且不遮挡主界面",
          text: "熟悉这类工具的用户会直接跳过；引导收起或结束后，原本的工作区和示例数据仍应保持可操作状态。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "新手引导不是“把产品说明书塞进弹窗里强迫用户看一遍”。如果去掉引导后主界面依然晦涩难懂，优先简化界面文案和默认流程，再用引导缩短首次上手路径。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["conversion-funnel", "retention", "event-tracking"],
    },
  ],
  en: {
    quote:
      "New sign-ups land on a blank dashboard and do not know what to click first. Add a quick way to help them get started.",
    tagline:
      "The guided flow and interface setup that help first-time users complete key initial actions and reach core value quickly.",
    desc: "When a new account opens a notes or board app, pre-filling an editable sample and a skippable 2-step starter list leads users to their first real output, unlike a 6-step modal tour explaining every button. Onboarding lowers first-session friction, but it cannot fix an overly complex workflow or weak value.",
    demo: `<div class="product-card product-card-onboarding" style="display:grid;gap:8px;padding:10px">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:7px;background:var(--bg-soft);border:1px solid var(--border-light)">
    <strong style="color:var(--text)">Quick start (1/2)</strong>
    <span style="color:var(--text-3)">Skippable</span>
  </div>
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px">
    <span style="padding:7px 9px;border-radius:7px;background:var(--green-light);color:var(--green);font-weight:600">✓ Edit sample</span>
    <span style="padding:7px 9px;border-radius:7px;background:var(--brand-light);color:var(--brand);font-weight:600">2. Share link</span>
  </div>
</div>`,
    learning: {
      assumes:
        "You have built a signed-in app or workspace where first-time visitors hesitate on their opening screen.",
      outcome:
        "Replace blocking modal tours with lightweight, task-oriented onboarding and verify skip behavior plus editable sample content.",
    },
    distinctions: [
      {
        targetId: "empty",
        label: "Empty State",
        text: "An {c:empty} state is the placeholder shown whenever a list or section has no items, including for returning users; {c:onboarding} covers the whole first-time journey that carries a new user to their first core outcome.",
      },
      {
        label: "Help Documentation",
        text: "Help docs live in a reference center waiting for users to search when stuck; {c:onboarding} sits inside the first-use flow to guide initial progress without requiring a manual first.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "Blank screen vs. blocking tour vs. task-based onboarding",
        visualKind: "onboarding",
      },
      {
        type: "plain-explanation",
        title: "Three habits of effective onboarding",
        items: [
          {
            title: "Aim for the first real outcome, not every button",
            text: "Pick the 1 or 2 actions that prove the product's value (such as editing a sample and sharing it), and save advanced settings for later.",
          },
          {
            title: "Use an editable sample to remove blank-page hesitation",
            text: "Pre-loading a realistic item gives newcomers something concrete to tweak instead of staring at an empty screen.",
          },
          {
            title: "Keep it non-blocking and skippable",
            text: "Experienced users should be able to dismiss the guide immediately without losing access to the workspace or sample.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Onboarding is not forcing a user manual into pop-up overlays. If the core interface still feels confusing once the guide closes, simplify the labels and default flow before adding more tips.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["conversion-funnel", "retention", "event-tracking"],
      },
    ],
  },
});
