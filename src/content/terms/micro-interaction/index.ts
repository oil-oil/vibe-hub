import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "micro-interaction",
  name: "Micro-interaction",
  cn: "微交互",
  cat: "动画",
  quote:
    "点完复制链接或者点赞后页面干巴巴的，想加一点很轻的小反馈，比如图标变成对勾、爱心轻弹一下。",
  tagline: "围绕单一小操作设计的简短即时反馈细节，用来确认状态变化并引导下一步。",
  desc: "点击“复制链接”后按钮图标短暂切换成对勾并显示“已复制”，或者输错密码时输入框轻抖一下并标出错误，都属于微交互。它必须服务于真实状态变化且足够短促，不能阻塞用户的下一次点击，也不能在请求其实失败时抢先播放“成功”反馈。",
  aliases: ["微动效", "微交互反馈", "Microinteraction", "操作反馈动效"],
  prerequisites: ["transition", "hover", "active"],
  references: [
    {
      title: "用户体验中的微交互设计",
      title_en: "Microinteractions in User Experience",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/microinteractions/",
    },
    {
      title: "Web 动效基础与反馈原则",
      title_en: "Choosing the right easing and timing",
      source: "web.dev",
      url: "https://web.dev/articles/animations-guide",
    },
  ],
  distinctions: [
    {
      targetId: "animation",
      label: "动画",
      text: "{c:animation} 指浏览器执行动态变化的技术手段本身；{c:micro-interaction} 是一套完整的“触发 → 状态规则 → 即时反馈 → 复原”交互设计，不一定复杂，有时只是一个短暂的图标切换与提示。",
    },
    {
      targetId: "toast",
      label: "轻提示",
      text: "{c:toast} 是浮在页面角落的独立消息条组件；{c:micro-interaction} 常直接发生在被操作的控件原地（如按钮变对勾、爱心轻弹、输入框轻抖），不强行转移用户视线。",
    },
  ],
  learning: {
    assumes: "点击过网页上的点赞、复制按钮或表单提交按钮。",
    outcome:
      "能拆解微交互的触发、反馈和复原闭环，验收动效是否够短、不阻断连续操作且与真实结果一致。",
  },
  lessonPractice: {
    title:
      "点击“复制链接”按钮后需要给用户明确确认，同时支持用户紧接着点击下一条的复制按钮。哪种设计更合适？",
    options: [
      {
        id: "inline-brief-confirm",
        label: "复制成功后原地短暂切为对勾和“已复制”，且不锁定其他操作",
        feedback:
          "对。原地短反馈紧贴用户视线、忠实反映复制结果，自动复原且不影响用户连续操作其他按钮。",
        correct: true,
      },
      {
        id: "long-blocking-celebration",
        label: "播放 1.2 秒的全屏礼花动效，播放完之前禁止页面上的一切点击",
        feedback: "复制是高频轻量动作，过长且阻断交互的动效会严重打断工作流，让用户反复等待。",
        correct: false,
      },
      {
        id: "optimistic-without-check",
        label: "只要鼠标点下去就立刻显示对勾，不检查剪贴板写入是否真的成功",
        feedback: "在无权限或写入失败时仍然展示成功对勾会误导用户，微交互必须如实对应实际状态。",
        correct: false,
      },
    ],
    en: {
      title:
        "A Copy Link button needs clear confirmation while letting users immediately copy the next row too. Which design works better?",
      options: [
        {
          id: "inline-brief-confirm",
          label:
            "Switch the button briefly to a checkmark and “Copied” after success without blocking other clicks",
          feedback:
            "Correct. Brief inline feedback stays where the user is looking, reflects real clipboard success, resets cleanly, and never blocks consecutive actions.",
          correct: true,
        },
        {
          id: "long-blocking-celebration",
          label:
            "Play a 1.2-second full-screen confetti animation and disable page clicks until it finishes",
          feedback:
            "Copying is a frequent utility action; a long blocking celebration disrupts the workflow and forces users to wait.",
          correct: false,
        },
        {
          id: "optimistic-without-check",
          label:
            "Show the checkmark immediately on pointer down without checking whether clipboard write succeeded",
          feedback:
            "Showing a success cue when clipboard access failed misleads the user; micro-interactions must match actual state.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给“复制链接”和“收藏”按钮加上克制的微交互：复制成功后再把图标切为对勾并显示“已复制”，约 1.5 秒自动复原；收藏点击后做 180ms 左右的轻微缩放回弹；两者都不能阻塞连续点击，开启 prefers-reduced-motion 时保留文字/图标状态变化但去掉弹跳位移。改完后测试快速连点和复制失败时的表现。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add restrained micro-interactions to the Copy Link and Favorite buttons: switch Copy Link to a checkmark and “Copied” only after the clipboard write succeeds and reset after ~1.5s; give Favorite a ~180ms crisp scale feedback. Neither may block rapid clicks, and under prefers-reduced-motion keep the clear icon/text state change while removing bounce motion. Test rapid clicking and clipboard failure afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mex-card mex-micro"><div class="mex-micro-stage"><div class="mex-micro-step"><span class="mex-micro-chip is-idle"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 10.5V4.5A1.5 1.5 0 0 1 5 3h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><i>复制</i></span><span class="mex-micro-lbl">常态</span></div><span class="mex-micro-chevron" aria-hidden="true">›</span><div class="mex-micro-step"><span class="mex-micro-chip is-press"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 10.5V4.5A1.5 1.5 0 0 1 5 3h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><i>复制</i><em class="mex-press-dot"></em></span><span class="mex-micro-lbl">按下 0.94×</span></div><span class="mex-micro-chevron" aria-hidden="true">›</span><div class="mex-micro-step"><span class="mex-micro-burst-wrap"><i class="mex-spark s1"></i><i class="mex-spark s2"></i><i class="mex-spark s3"></i><i class="mex-spark s4"></i><i class="mex-spark s5"></i><i class="mex-spark s6"></i><span class="mex-micro-chip is-done"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 6.6 11.5 12.8 4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg><i>已复制</i></span></span><span class="mex-micro-lbl is-ok">回执 ~180ms</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "亲自点击这几个微交互控件，感受反馈节奏与边界",
      visualKind: "micro-interaction",
      example: {
        label: "微交互即时反馈实验台",
        steps: [
          {
            id: "micro-interaction__crisp",
            label: "克制微交互",
            demo: '<header class="record-header"><strong>复制 / 点赞 / 表单校验 · ~180ms</strong><span class="record-status is-success">即时且不阻断</span></header><div class="record-content"><div class="record-row"><span>反馈方式</span><strong class="is-success">原地状态变化 + 短促动效 + 自动复原</strong></div></div>',
            caption: "点击后立刻在原地给出明确回执，不抢视线也不耽误下一次操作。",
            action: {
              label: "对比无反馈体验",
              target: "micro-interaction__silent",
            },
          },
          {
            id: "micro-interaction__silent",
            label: "毫无反馈",
            demo: '<header class="record-header"><strong>点击后界面无变化</strong><span class="record-status is-error">不确定成功没</span></header><div class="record-content"><div class="record-row"><span>用户反应</span><strong class="is-error">连续多点几次，怀疑按钮坏了</strong></div></div>',
            caption: "缺少状态反馈时，用户无法判断点击是否生效，容易反复重按或重复提交。",
            action: {
              label: "对比过长阻断（反例）",
              target: "micro-interaction__sluggish",
            },
          },
          {
            id: "micro-interaction__sluggish",
            label: "过长阻断",
            demo: '<header class="record-header"><strong>动画拖到 900ms 且锁死按钮</strong><span class="record-status is-error">明显黏滞</span></header><div class="record-content"><div class="record-row"><span>连续操作</span><strong class="is-error">高频点击时感觉页面变卡</strong></div></div>',
            caption: "微交互时长超过半秒或阻塞连续点击，会把“顺手反馈”变成操作阻力。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "合格的微交互包含哪三步",
      items: [
        {
          title: "明确触发与真实规则",
          text: "微交互由用户的具体动作（点击、输入、切换）或系统状态变化触发；成功、警告、失败必须对应真实结果，不能无条件演成功。",
        },
        {
          title: "贴近操作点的轻反馈",
          text: "优先在按钮、开关或输入框原地完成反馈（如变色、切图标、轻弹或轻抖），时长通常控制在 120ms–250ms 左右，让用户眼不离手就收到确认。",
        },
        {
          title: "可打断、可复原",
          text: "像“已复制”这类临时回执应在 1–2 秒后自动恢复常态；如果用户提前再次点击，应立即响应最新操作，不被上一次动画卡住。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "微交互不是“处处加动效”",
      text: "动效只是微交互的表达手段之一，不是全部。用户开启 `{c:prefers-reduced-motion}` 时，可以去掉弹跳和抖动位移，但仍要保留清晰的文案、颜色和图标状态变化，确保状态确认不丢失。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["spring", "easing", "toast", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "After clicking Copy Link or Like, the button feels flat—can we add a subtle touch like morphing to a checkmark or a quick heart pop?",
    tagline:
      "A brief, focused feedback detail around a single small action that confirms state change and guides what comes next.",
    desc: "Switching a Copy button briefly to a checkmark and “Copied,” or giving an invalid input a short shake alongside an error message, are classic micro-interactions. They must stay quick, reflect the real outcome, never block the next click, and never fake success when the underlying action failed.",
    demo: '<div class="mex-card mex-micro"><div class="mex-micro-stage"><div class="mex-micro-step"><span class="mex-micro-chip is-idle"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 10.5V4.5A1.5 1.5 0 0 1 5 3h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><i>Copy</i></span><span class="mex-micro-lbl">Idle</span></div><span class="mex-micro-chevron" aria-hidden="true">›</span><div class="mex-micro-step"><span class="mex-micro-chip is-press"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 10.5V4.5A1.5 1.5 0 0 1 5 3h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><i>Copy</i><em class="mex-press-dot"></em></span><span class="mex-micro-lbl">Press 0.94x</span></div><span class="mex-micro-chevron" aria-hidden="true">›</span><div class="mex-micro-step"><span class="mex-micro-burst-wrap"><i class="mex-spark s1"></i><i class="mex-spark s2"></i><i class="mex-spark s3"></i><i class="mex-spark s4"></i><i class="mex-spark s5"></i><i class="mex-spark s6"></i><span class="mex-micro-chip is-done"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 6.6 11.5 12.8 4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg><i>Copied</i></span></span><span class="mex-micro-lbl is-ok">~180ms</span></div></div></div>',
    learning: {
      assumes: "You have clicked like, copy, toggle, or submit buttons in web apps.",
      outcome:
        "Break a micro-interaction into trigger, real state feedback, and clean reset—and verify it stays brief and non-blocking.",
    },
    distinctions: [
      {
        targetId: "animation",
        label: "Animation",
        text: "{c:animation} is the technical mechanism that moves or changes visuals over time. A {c:micro-interaction} is the complete trigger-to-feedback-to-reset design around one small user action, which may rely on a subtle icon or text swap.",
      },
      {
        targetId: "toast",
        label: "Toast",
        text: "A {c:toast} is a floating banner at the edge of the screen. A {c:micro-interaction} usually happens directly on the control the user just acted on, keeping confirmation right where their eye already is.",
      },
    ],
    lessonPractice: {
      title:
        "A Copy Link button needs clear confirmation while letting users immediately copy the next row too. Which design works better?",
      options: [
        {
          id: "inline-brief-confirm",
          label:
            "Switch the button briefly to a checkmark and “Copied” after success without blocking other clicks",
          feedback:
            "Correct. Brief inline feedback stays where the user is looking, reflects real clipboard success, resets cleanly, and never blocks consecutive actions.",
          correct: true,
        },
        {
          id: "long-blocking-celebration",
          label:
            "Play a 1.2-second full-screen confetti animation and disable page clicks until it finishes",
          feedback:
            "Copying is a frequent utility action; a long blocking celebration disrupts the workflow and forces users to wait.",
          correct: false,
        },
        {
          id: "optimistic-without-check",
          label:
            "Show the checkmark immediately on pointer down without checking whether clipboard write succeeded",
          feedback:
            "Showing a success cue when clipboard access failed misleads the user; micro-interactions must match actual state.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add restrained micro-interactions to the Copy Link and Favorite buttons: switch Copy Link to a checkmark and “Copied” only after the clipboard write succeeds and reset after ~1.5s; give Favorite a ~180ms crisp scale feedback. Neither may block rapid clicks, and under prefers-reduced-motion keep the clear icon/text state change while removing bounce motion. Test rapid clicking and clipboard failure afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Click these controls to feel feedback pacing and boundaries",
        visualKind: "micro-interaction",
        example: {
          label: "Micro-interaction feedback lab",
          steps: [
            {
              id: "micro-interaction__crisp",
              label: "Crisp feedback",
              demo: '<header class="record-header"><strong>Copy / Like / Input check · ~180ms</strong><span class="record-status is-success">Immediate &amp; non-blocking</span></header><div class="record-content"><div class="record-row"><span>Feedback style</span><strong class="is-success">Inline state cue + brief motion + auto reset</strong></div></div>',
              caption:
                "Confirms the action right on the control without pulling attention away or blocking the next click.",
              action: {
                label: "Compare silent UI",
                target: "micro-interaction__silent",
              },
            },
            {
              id: "micro-interaction__silent",
              label: "No feedback",
              demo: '<header class="record-header"><strong>No visible change after click</strong><span class="record-status is-error">Did it work?</span></header><div class="record-content"><div class="record-row"><span>User reaction</span><strong class="is-error">Clicks repeatedly, unsure if the button responded</strong></div></div>',
              caption:
                "Without clear confirmation, users cannot tell whether the click registered and tend to double-click.",
              action: {
                label: "Compare sluggish blocking motion",
                target: "micro-interaction__sluggish",
              },
            },
            {
              id: "micro-interaction__sluggish",
              label: "Too slow",
              demo: '<header class="record-header"><strong>900ms animation locking the control</strong><span class="record-status is-error">Feels sluggish</span></header><div class="record-content"><div class="record-row"><span>Rapid clicks</span><strong class="is-error">Turns routine tasks into waiting</strong></div></div>',
              caption:
                "Overlong or blocking animations make frequent controls feel heavy instead of responsive.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three parts of a good micro-interaction",
        items: [
          {
            title: "Clear trigger tied to real state",
            text: "Triggered by a specific user action or system event, with success or error cues matching the actual outcome rather than faking success before verification.",
          },
          {
            title: "Brief feedback right on the control",
            text: "Keep confirmation close to the clicked button or input (icon swap, brief pop, or light shake) around 120–250ms so users immediately see what happened.",
          },
          {
            title: "Interruptible and self-resetting",
            text: "Temporary receipts like “Copied” should reset cleanly after 1–2 seconds, and clicking again early must respond right away instead of queuing or locking up.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Micro-interactions are not motion everywhere",
        text: "Movement is only one channel of feedback. When `{c:prefers-reduced-motion}` is active, drop bounce and shake displacement while keeping clear text, color, and icon changes so confirmation still lands.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["spring", "easing", "toast", "prefers-reduced-motion"],
      },
    ],
  },
});
