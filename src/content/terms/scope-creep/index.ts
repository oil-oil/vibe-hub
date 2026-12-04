import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "scope-creep",
  name: "Scope Creep",
  cn: "范围蔓延",
  cat: "产品规划",
  aliases: ["Scope Creep", "需求蔓延"],
  tagline: "项目执行时，未经评估的新要求不断混进已约定的工作范围",
  desc: "你请 AI 把登录按钮改成蓝色，检查页面时却发现页头标题和卡片阴影也变了：这两项没有经过讨论，却已经混进这次交付。把新需求单独记录并评估后，它可以成为新的正式范围；只有没经过这个判断、直接不断加进当前工作时，才叫范围蔓延。",
  quote: "我只让 AI 改登录按钮颜色，页面其他地方也变了，该怎么验收？",
  learning: {
    assumes: "经历过项目越做越大，或让 AI 修改后出现计划外改动。",
    outcome: "能把本次约定和实际页面变化对照，保留目标改动并识别需要退回或另行评估的部分。",
  },
  distinctions: [
    {
      label: "需求变更",
      text: "需求变更是经过评估后正式调整范围并同步所有人；范围蔓延是未经评估地不断加需求。",
    },
    {
      label: "待办列表",
      text: "待办列表里排队的需求尚未决定要做；范围蔓延是已经开始做、却超出原定范围的部分。",
    },
  ],
  references: [
    {
      title: "范围蔓延不一定是坏事",
      title_en: "Scope creep ... not necessarily a bad thing",
      source: "Project Management Institute",
      url: "https://www.pmi.org/learning/library/scope-creep-not-necessarily-bad-thing-3352",
    },
  ],
  lessonPractice: {
    title: "你让 AI 把登录按钮改成蓝色。改动记录里还有页头标题和卡片阴影的变化。下一步怎么验收？",
    options: [
      {
        id: "restore-out-of-scope",
        label: "对照原页面退回标题和阴影的变化，保留蓝色按钮后再验收",
        correct: true,
        feedback: "对。原约定只涉及按钮颜色；把另外两处恢复后，页面仍保留本次目标改动。",
      },
      {
        id: "accept-all",
        label: "先把三处变化都留下，之后再决定这次实际交付哪些",
        correct: false,
        feedback: "这样会让未讨论的标题和阴影也进入本次交付，验收范围仍然没有和原约定对齐。",
      },
      {
        id: "revert-all",
        label: "把按钮、标题和阴影的变化全部恢复到修改前",
        correct: false,
        feedback: "这会连约定好的蓝色按钮也一起撤销；只需处理未约定的两处变化。",
      },
    ],
    en: {
      title:
        "You ask AI to change a button color, and it also changes the card shadow and the page title size. What should happen?",
      options: [
        {
          id: "restore-out-of-scope",
          label:
            "Compare with the original page, undo the title and shadow edits, then accept the blue button",
          correct: true,
          feedback:
            "Correct. The request covered only the button color; restore the other two changes and keep the requested result.",
        },
        {
          id: "accept-all",
          label: "Keep all three changes for now, then decide later which ones to deliver",
          correct: false,
          feedback:
            "That leaves the unreviewed title and shadow edits inside this delivery, so it still does not match the agreed scope.",
        },
        {
          id: "revert-all",
          label: "Restore the button, title, and shadow to their original appearance",
          correct: false,
          feedback:
            "That also removes the requested blue button. Only the two unrequested changes need review.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请只把登录按钮改成蓝色。完成后对照页面和改动记录，确认页头和卡片没有被顺手改动；如果确实需要调整其他地方，先说明原因。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Change only the login button to blue. Afterward, compare the page and change list to confirm the header and cards were not changed along the way. If another area really needs an update, explain why first.",
    },
  },
  detailKind: "foundation-concept",
  demo: `<div class="product-card product-card-scope-creep" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login · 原页</span></div><div class="real-browser-page" style="min-height:0;padding:10px"><main style="width:100%;max-width:170px"><strong style="display:block;font-size:15px;margin-bottom:10px">欢迎回来</strong><span style="display:inline-block;padding:7px 12px;border-radius:5px;background:var(--text-3);color:var(--bg)">登录</span><p style="margin:10px 0 0;padding:8px;background:var(--bg-soft);border-radius:5px">邮箱登录工作区</p></main></div></div>
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login · 改后</span></div><div class="real-browser-page" style="min-height:0;padding:10px"><main style="width:100%;max-width:170px"><strong style="display:block;font-size:20px;margin-bottom:10px">欢迎回来</strong><span style="display:inline-block;padding:7px 12px;border-radius:5px;background:#165dff;color:#fff">登录</span><p style="margin:10px 0 0;padding:8px;background:var(--bg-soft);border-radius:5px;box-shadow:0 4px 10px color-mix(in srgb,var(--text-3) 35%,transparent)">邮箱登录工作区</p></main></div></div>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">约定只改按钮颜色；实际页面还放大标题、增加卡片阴影</p>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "对照登录页约定和实际变化",
      visualKind: "scope-creep",
      example: {
        label: "登录页改动对照",
        steps: [
          {
            id: "agreed",
            label: "原定改动",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login</span></div><div class="real-browser-page"><main style="width:100%;max-width:360px"><strong style="display:block;font-size:22px;margin-bottom:16px">欢迎回来</strong><label for="login-email" style="display:block;margin:8px 0">邮箱</label><input id="login-email" aria-label="邮箱" readonly style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px"><span style="display:block;margin-top:14px;padding:10px 18px;border:0;border-radius:6px;background:var(--text-3);color:var(--bg)">登录</span></main></div><div class="real-browser-status">约定：只把登录按钮改成蓝色</div></div><header class="record-header"><strong>检查范围</strong></header><div class="record-content"><div class="record-row"><span>登录按钮颜色</span><strong>本次要改</strong></div><div class="record-row"><span>页头和卡片</span><strong>保持原样</strong></div></div>',
            caption: "先把本次约定说具体：登录按钮改成蓝色；页面其余部分不在本次交付里。",
            action: { label: "查看 AI 改完的页面", target: "extra" },
          },
          {
            id: "extra",
            label: "混入额外改动",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login</span></div><div class="real-browser-page"><main style="width:100%;max-width:360px"><strong style="display:block;font-size:28px;margin-bottom:16px">欢迎回来</strong><label for="login-email" style="display:block;margin:8px 0">邮箱</label><input id="login-email" aria-label="邮箱" readonly style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px"><span style="display:block;margin-top:14px;padding:10px 18px;border:0;border-radius:6px;background:#165dff;color:#fff">登录</span><p style="padding:12px;background:var(--bg-soft);box-shadow:0 5px 14px color-mix(in srgb,var(--text-3) 35%,transparent)">使用邮箱登录你的工作区</p></main></div><div class="real-browser-status">按钮已变蓝；标题字号和卡片阴影也发生了变化</div></div><header class="record-header"><strong>改动记录</strong></header><div class="record-content"><div class="record-row"><span>登录按钮颜色</span><strong class="is-success">已修改</strong></div><div class="record-row"><span>页头标题 / 卡片阴影</span><strong class="is-error">额外变化</strong></div></div>',
            caption: "按钮变化符合约定；标题变大、卡片出现阴影都不是本次要求，需要单独评估。",
            action: { label: "退回未约定的变化", target: "reviewed" },
          },
          {
            id: "reviewed",
            label: "对照后复查",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login</span></div><div class="real-browser-page"><main style="width:100%;max-width:360px"><strong style="display:block;font-size:22px;margin-bottom:16px">欢迎回来</strong><label for="login-email" style="display:block;margin:8px 0">邮箱</label><input id="login-email" aria-label="邮箱" readonly style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px"><span style="display:block;margin-top:14px;padding:10px 18px;border:0;border-radius:6px;background:#165dff;color:#fff">登录</span></main></div><div class="real-browser-status">只保留约定的按钮变化</div></div><header class="record-header"><strong>改动记录</strong></header><div class="record-content"><div class="record-row"><span>登录按钮颜色</span><strong class="is-success">蓝色 · 保留</strong></div><div class="record-row"><span>页头标题 / 卡片阴影</span><strong>恢复原样</strong></div></div>',
            caption: "复查后，页面只保留蓝色按钮；新的标题或阴影需求可以另行记录和评估。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎样识别未评估的额外改动",
      items: [
        {
          title: "对照实际结果",
          text: "把本次约定与页面、改动记录逐项核对；改到别处不自动说明它错误，但不能未经评估就算进本次交付。",
        },
        {
          title: "合理变更另行评估",
          text: "确实需要的新需求可以成为正式范围；记录它并重新确认时间、交付内容和验收方式后再做。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "范围蔓延不等于所有范围调整。经讨论、记录和评估后正式加入的需求，是经过控制的范围变更；需要留意的是没有这个判断就混进当前工作里的新增内容。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["mvp", "product-backlog", "technical-debt"],
    },
  ],
  en: {
    quote:
      "I asked AI to make only the login button blue, but the header and card shadow also changed. How should I review that?",
    tagline: "New requests continually enter agreed project work without being evaluated",
    desc: "You ask AI to make the login button blue, then notice that the header and card shadow changed too. Those changes were never discussed, yet they have entered this delivery. A new request can become part of the scope after it is recorded and evaluated; scope creep is the unassessed addition of work to the current plan.",
    learning: {
      assumes:
        "You have seen a project grow beyond plan, or had AI make changes you did not ask for.",
      outcome:
        "You can compare the agreed work with the actual page, keep the requested change, and identify what should be reverted or evaluated separately.",
    },
    distinctions: [
      {
        label: "Requirement change",
        text: "A requirement change formally adjusts scope after evaluation and syncs everyone; scope creep adds requirements without evaluation.",
      },
      {
        label: "Backlog",
        text: "Backlog items are queued and not yet decided; scope creep is the part already being done that exceeds the agreed scope.",
      },
    ],
    lessonPractice: {
      title:
        "You ask AI to change a button color, and it also changes the card shadow and the page title size. What should happen?",
      options: [
        {
          id: "restore-out-of-scope",
          label:
            "Compare with the original page, undo the title and shadow edits, then keep the blue button",
          correct: true,
          feedback:
            "Correct. The request covered only the button color; restore the title and shadow, then verify the requested result.",
        },
        {
          id: "accept-all",
          label: "Keep all three changes for now, then decide later what to deliver",
          correct: false,
          feedback:
            "That leaves the unreviewed title and shadow edits inside this delivery, so it still does not match the agreed scope.",
        },
        {
          id: "revert-all",
          label: "Restore the button, title, and shadow to their original appearance",
          correct: false,
          feedback:
            "That also removes the requested blue button. Only the two unrequested changes need review.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Change only the login button to blue. Afterward, compare the page and change list to confirm the header and card were not changed along the way. If another area really needs an update, explain why first.",
    },
    demo: `<div class="product-card product-card-scope-creep" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login · before</span></div><div class="real-browser-page" style="min-height:0;padding:10px"><main style="width:100%;max-width:170px"><strong style="display:block;font-size:15px;margin-bottom:10px">Welcome back</strong><span style="display:inline-block;padding:7px 12px;border-radius:5px;background:var(--text-3);color:var(--bg)">Log in</span><p style="margin:10px 0 0;padding:8px;background:var(--bg-soft);border-radius:5px">Email sign-in to your workspace</p></main></div></div>
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login · after</span></div><div class="real-browser-page" style="min-height:0;padding:10px"><main style="width:100%;max-width:170px"><strong style="display:block;font-size:20px;margin-bottom:10px">Welcome back</strong><span style="display:inline-block;padding:7px 12px;border-radius:5px;background:#165dff;color:#fff">Log in</span><p style="margin:10px 0 0;padding:8px;background:var(--bg-soft);border-radius:5px;box-shadow:0 4px 10px color-mix(in srgb,var(--text-3) 35%,transparent)">Email sign-in to your workspace</p></main></div></div>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">Only the button color was agreed; the title also grew and the card gained a shadow</p>
</div>`,
    modules: [
      {
        type: "concept-visual",
        title: "Compare the login-page request with the actual changes",
        visualKind: "scope-creep",
        example: {
          label: "Compare the login-page changes",
          steps: [
            {
              id: "agreed",
              label: "Agreed change",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login</span></div><div class="real-browser-page"><main style="width:100%;max-width:360px"><strong style="display:block;font-size:22px;margin-bottom:16px">Welcome back</strong><label for="login-email" style="display:block;margin:8px 0">Email</label><input id="login-email" aria-label="Email" readonly style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px"><span style="display:block;margin-top:14px;padding:10px 18px;border:0;border-radius:6px;background:var(--text-3);color:var(--bg)">Log in</span></main></div><div class="real-browser-status">Agreed: change only the login button to blue</div></div><header class="record-header"><strong>Check the scope</strong></header><div class="record-content"><div class="record-row"><span>Login button color</span><strong>Change this time</strong></div><div class="record-row"><span>Header and card</span><strong>Keep as they are</strong></div></div>',
              caption:
                "Make the agreement concrete first: turn the login button blue and leave the rest of the page as it is.",
              action: { label: "View the page after AI's edit", target: "extra" },
            },
            {
              id: "extra",
              label: "Extra changes appear",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login</span></div><div class="real-browser-page"><main style="width:100%;max-width:360px"><strong style="display:block;font-size:28px;margin-bottom:16px">Welcome back</strong><label for="login-email" style="display:block;margin:8px 0">Email</label><input id="login-email" aria-label="Email" readonly style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px"><span style="display:block;margin-top:14px;padding:10px 18px;border:0;border-radius:6px;background:#165dff;color:#fff">Log in</span><p style="padding:12px;background:var(--bg-soft);box-shadow:0 5px 14px color-mix(in srgb,var(--text-3) 35%,transparent)">Use email to sign in to your workspace</p></main></div><div class="real-browser-status">The button is blue; the title size and card shadow also changed</div></div><header class="record-header"><strong>Change record</strong></header><div class="record-content"><div class="record-row"><span>Login button color</span><strong class="is-success">Changed</strong></div><div class="record-row"><span>Header title / card shadow</span><strong class="is-error">Extra changes</strong></div></div>',
              caption:
                "The button matches the request. The larger title and new card shadow were not requested and need separate evaluation.",
              action: { label: "Restore unrequested changes", target: "reviewed" },
            },
            {
              id: "reviewed",
              label: "Compare again",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>studio.example/login</span></div><div class="real-browser-page"><main style="width:100%;max-width:360px"><strong style="display:block;font-size:22px;margin-bottom:16px">Welcome back</strong><label for="login-email" style="display:block;margin:8px 0">Email</label><input id="login-email" aria-label="Email" readonly style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px"><span style="display:block;margin-top:14px;padding:10px 18px;border:0;border-radius:6px;background:#165dff;color:#fff">Log in</span></main></div><div class="real-browser-status">Only the agreed button change remains</div></div><header class="record-header"><strong>Change record</strong></header><div class="record-content"><div class="record-row"><span>Login button color</span><strong class="is-success">Blue · kept</strong></div><div class="record-row"><span>Header title / card shadow</span><strong>Restored</strong></div></div>',
              caption:
                "The page now contains only the agreed button change. A new title or shadow request can be recorded and evaluated separately.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "How to identify unassessed changes",
        items: [
          {
            title: "Compare the actual result",
            text: "Compare the agreement with the page and change record. An edit elsewhere is not automatically wrong, but it should not silently enter this delivery.",
          },
          {
            title: "Evaluate real changes separately",
            text: "A needed request can join the scope after it is recorded and evaluated with a new delivery and acceptance plan.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Scope creep is not every scope adjustment. A discussed, recorded, and evaluated request is a controlled change; the concern is new work slipping into the current plan without that decision.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["mvp", "product-backlog", "technical-debt"],
      },
    ],
  },
  prerequisites: ["mvp"],
});
