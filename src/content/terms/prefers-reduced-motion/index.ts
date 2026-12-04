import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "prefers-reduced-motion",
  name: "Prefers Reduced Motion",
  cn: "减少动效",
  cat: "外观",
  aliases: ["减少动效", "Prefers-reduced-motion"],
  tagline: "读取用户的系统动效偏好，并减少或替换非必要的动态效果",
  desc: "访客开启系统的“减少动态效果”后，网页可以查询这项偏好，并减少、停止或替换非必要动画，例如把大幅位移改为静态状态。页面仍要清楚传达加载和状态变化；旋转图标可以换成文字或进度信息，不必保留旋转本身。切换系统设置后检查页面是否随之变化。",
  quote: "有人开了系统减少动效，我的页面动画还在动，要处理吗？",
  references: [
    {
      title: "prefers-reduced-motion CSS media feature",
      title_en: "prefers-reduced-motion CSS media feature",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion",
    },
  ],
  learning: {
    assumes: "见过页面动画，或听说过系统里的减少动态效果设置。",
    outcome: "能切换系统偏好，检查页面是否减少非必要动效，同时保留清楚的状态信息。",
  },
  distinctions: [
    {
      label: "暂停按钮",
      text: "暂停按钮是用户手动控制播放；减少动效是读取系统设置自动减弱，两者触发方式不同。",
    },
    {
      label: "加载状态",
      text: "减少动效也可能让加载旋转停止；页面应继续用静态文字或进度说明“正在等待”，保留状态信息不等于必须保留动画。",
    },
  ],
  lessonPractice: {
    title: "系统减少动效已开启，但页面的装饰动画仍在播放。该检查什么？",
    options: [
      {
        id: "respect-preference",
        label: "响应系统偏好，减少非必要动效并保留清楚的状态信息",
        correct: true,
        feedback:
          "对。根据系统偏好减少非必要动效；加载旋转可以停止，但仍要让用户看懂页面正在等待。再切换设置确认页面会响应。",
      },
      {
        id: "add-pause-button",
        label: "给每个动画加一个暂停按钮就够了",
        correct: false,
        feedback: "按钮需要用户自己发现和点击；系统设置已经表达了偏好，页面应该自动响应。",
      },
      {
        id: "remove-all-motion",
        label: "把加载说明和状态信息也一起删掉",
        correct: false,
        feedback:
          "可以停止加载动画，但不能因此让用户看不出操作仍在进行；保留文字或进度等状态反馈。",
      },
    ],
    en: {
      title:
        "An accessibility check flags that the page does not respond to the system's reduce motion setting. What should happen next?",
      options: [
        {
          id: "respect-preference",
          label:
            "Respond to the system preference, reduce nonessential motion, and keep the page state clear",
          correct: true,
          feedback:
            "Correct. A loading spinner can stop, but the page should still show that it is waiting. Toggle the preference to confirm the page responds.",
        },
        {
          id: "add-pause-button",
          label: "Add a pause button to every animation",
          correct: false,
          feedback:
            "Buttons require users to find and click them; the system setting already expresses the preference and the page should respond automatically.",
        },
        {
          id: "remove-all-motion",
          label: "Delete the loading message and status information too",
          correct: false,
          feedback:
            "The spinner can stop, but the loading and status information should remain. Use static text or progress to show that the page is still waiting.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让页面响应系统的减少动效偏好：开启时减少或替换非必要动画。加载图标可以停止旋转，但页面仍须用静态文字或进度说明等待状态。改完切换系统设置，确认页面会响应。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make the page respond to the system's reduced-motion preference by reducing or replacing nonessential animation. A loading spinner may stop, but keep static text or progress feedback so the waiting state is clear. Toggle the system setting to verify the page responds.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-reduced-motion">\n    <div class="aic-rm-switch"><i class="aic-rm-toggle on"></i><span>系统：减少动效 已开启</span></div>\n    <div class="aic-rm-result"><span class="aic-rm-badge">装饰动画：已减弱</span><span class="aic-rm-badge ok">加载状态：静态提示保留</span></div>\n    <div class="aic-foot">切换系统设置，验证动画随之变化</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换系统开关，看页面动画怎样响应",
      visualKind: "prefers-reduced-motion",
    },
    {
      type: "plain-explanation",
      title: "减少动效要处理什么",
      items: [
        {
          title: "装饰动画减弱或停止",
          text: "旋转、大幅滑动、视差滚动这类纯装饰动效，在设置开启时应该停下。",
        },
        {
          title: "状态信息仍要清楚",
          text: "减少动效时可以停掉加载旋转，再用文字或进度表示仍在等待；保留信息不等于保留动画。",
        },
        {
          title: "用系统设置验证",
          text: "改完在系统设置里切换一次，看页面动画是否真的随之变化，才算验收。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "减少动效表达用户希望减少非必要动态效果；实现可以减弱、停止或替换动画。无论选哪种方式，页面状态都要继续说清楚。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["animation", "accessibility"],
    },
  ],
  en: {
    quote:
      "Someone has the system's reduce motion setting on and my page animations still run. Should I handle it?",
    tagline:
      "Reading the system's reduce motion setting and disabling or reducing animation accordingly",
    desc: "When visitors enable their system's reduced-motion preference, a page can query it and reduce, stop, or replace nonessential animation, such as replacing a large movement with a static state. Keep loading and status information clear; a spinning icon can be replaced with text or progress. Toggle the system setting to check that the page responds.",
    learning: {
      assumes: "You have seen page animations, or heard of the system's reduce motion setting.",
      outcome:
        "You can toggle the system preference and check that the page reduces nonessential motion while keeping its state clear.",
    },
    distinctions: [
      {
        label: "Pause button",
        text: "A pause button lets users control playback manually; reduce motion reads the system setting and reduces automatically—different triggers.",
      },
      {
        label: "Loading state",
        text: "Reduced motion can also stop a loading spinner; keep a static text or progress cue so users still know the page is waiting. Preserving the information does not require preserving the animation.",
      },
    ],
    lessonPractice: {
      title:
        "An accessibility check flags that the page does not respond to the system's reduce motion setting. What should happen next?",
      options: [
        {
          id: "respect-preference",
          label:
            "Respond to the system preference, reduce nonessential motion, and keep the page state clear",
          correct: true,
          feedback:
            "Correct. A loading spinner can stop, but the page should still show that it is waiting. Toggle the preference to confirm the page responds.",
        },
        {
          id: "add-pause-button",
          label: "Add a pause button to every animation",
          correct: false,
          feedback:
            "Buttons require users to find and click them; the system setting already expresses the preference and the page should respond automatically.",
        },
        {
          id: "remove-all-motion",
          label: "Delete the loading message and status information too",
          correct: false,
          feedback:
            "The spinner can stop, but the loading and status information should remain. Use static text or progress to show that the page is still waiting.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Make the page respond to the system's reduced-motion preference by reducing or replacing nonessential animation. A loading spinner may stop, but keep static text or progress feedback so the waiting state is clear. Toggle the system setting to verify the page responds.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-reduced-motion">\n    <div class="aic-rm-switch"><i class="aic-rm-toggle on"></i><span>System: reduce motion ON</span></div>\n    <div class="aic-rm-result"><span class="aic-rm-badge">Decorative: reduced</span><span class="aic-rm-badge ok">Loading status: static cue kept</span></div>\n    <div class="aic-foot">Toggle the system setting and verify animation follows</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Toggle the system switch and watch the page respond",
        visualKind: "prefers-reduced-motion",
      },
      {
        type: "plain-explanation",
        title: "What reduce motion handles",
        items: [
          {
            title: "Nonessential animation can change",
            text: "When the preference is on, reduce, stop, or replace nonessential motion such as large movement or parallax.",
          },
          {
            title: "Keep the page state clear",
            text: "You can stop a loading spinner and use text or progress to show that work continues; keeping the information does not require keeping the animation.",
          },
          {
            title: "Verify with the system setting",
            text: "After changing it, toggle the system setting once and check whether the page animation actually follows—that is acceptance.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Reduced motion expresses a preference for less nonessential movement; an implementation can reduce, stop, or replace animation. Whatever the choice, keep the page state clear.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["animation", "accessibility"],
      },
    ],
  },
  prerequisites: ["animation"],
});
