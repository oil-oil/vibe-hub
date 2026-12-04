import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "event-tracking",
  name: "Event Tracking",
  cn: "埋点",
  cat: "数据与验证",
  aliases: ["埋点", "Event Tracking", "事件追踪"],
  tagline: "在页面动作发生时记录事件，并把事件数据交给统计工具",
  desc: "要统计首页“立即试用”按钮的点击次数，开发者会在点击处理里生成名为 start_trial 的事件，并带上页面来源等参数。用户点击只代表事件被触发；它还需要由统计代码发送，并被平台接收，才会出现在调试或实时视图里。埋点能记录设定过的动作，但单条事件不代表报表已汇总完成。",
  quote: "我想知道这个按钮到底有没有人点。",
  learning: {
    assumes: "见过统计后台的数据报表，或想知道某个功能有没有人用。",
    outcome: "能区分动作触发、事件发送和平台接收，并用重复操作与清空状态验证计数。",
  },
  distinctions: [
    {
      label: "转化漏斗",
      text: "漏斗是分析视角的指标组合；埋点是产生这些数据的第一步——没有事件就没有漏斗。",
    },
    {
      label: "A/B 测试",
      text: "A/B 测试是比较两个方案的实验方法；它依赖埋点提供的数据来判断哪个方案更好。",
    },
  ],
  lessonPractice: {
    title: "要统计“立即试用”的点击次数，怎样把埋点从动作核对到平台接收？",
    options: [
      {
        id: "add-event",
        label: "为按钮配置事件和来源参数，重复点击、发送事件并在调试视图核对收到记录",
        correct: true,
        feedback:
          "对。逐步核对触发、发送和平台接收；重复点击可看次数是否增加，清空示例状态后还能重做验证。",
      },
      {
        id: "guess-ctr",
        label: "只在测试页面时看着按钮点击次数，直接填进正式报表",
        correct: false,
        feedback: "人工目测没有形成可核对的事件记录，也不能确认发送和接收链路是否工作。",
      },
      {
        id: "ask-users",
        label: "只统计页面打开次数，按页面浏览量推算按钮点击",
        correct: false,
        feedback: "页面浏览和按钮点击是不同事件，页面打开次数不能替代点击记录。",
      },
    ],
    en: {
      title:
        "You need the click count for Start trial. How do you check tracking from the action through platform receipt?",
      options: [
        {
          id: "add-event",
          label:
            "Configure an event and source parameter, click repeatedly, send the events, and verify receipt in a debug view",
          correct: true,
          feedback:
            "Correct. Check trigger, send, and receipt separately; repeat clicks to verify the count, then reset and run the check again.",
        },
        {
          id: "guess-ctr",
          label: "Count clicks by watching the test page and enter them in the report",
          correct: false,
          feedback:
            "Watching does not create verifiable event records or confirm that sending and receipt work.",
        },
        {
          id: "ask-users",
          label: "Count page views and use them as the button click count",
          correct: false,
          feedback:
            "Page views and button clicks are different events; page opens cannot stand in for click records.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给“立即试用”按钮添加 start_trial 事件和 page_source 参数。验证时重复点击几次，分别核对事件触发、发送和调试视图收到的记录；先清空测试状态再重做一次。说明本地模拟与真实统计 SDK/平台各自做了什么，不要改按钮外观。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a start_trial event and page_source parameter to the Start trial button. For verification, click it repeatedly and check event trigger, send, and receipt in the debug view separately; reset the test state and run it again. Explain what the local simulation and real analytics SDK/platform each do. Do not change the button's appearance.",
    },
  },
  detailKind: "foundation-concept",
  references: [
    {
      title: "发送 Google Analytics 事件",
      title_en: "Send events",
      source: "Google Analytics for developers",
      url: "https://developers.google.com/analytics/devguides/collection/ga4/events?hl=en",
    },
    {
      title: "事件参数",
      title_en: "Event parameters",
      source: "Google Analytics for developers",
      url: "https://developers.google.com/analytics/devguides/collection/ga4/event-parameters?hl=en",
    },
    {
      title: "排查与 DebugView",
      title_en: "Troubleshoot events with DebugView",
      source: "Google Analytics for developers",
      url: "https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot",
    },
  ],
  demo: `<div class="product-card product-card-event-tracking" style="display:grid;grid-template-columns:minmax(0,0.9fr) auto minmax(0,1.1fr);gap:8px;align-items:center;padding:10px">
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>example.com/home</span></div><div class="real-browser-page" style="min-height:0;padding:14px"><main style="width:100%"><h3 style="margin:0 0 8px;font-size:15px">开始免费试用</h3><span style="display:inline-block;padding:7px 10px;border-radius:5px;background:var(--brand);color:var(--on-brand)">立即试用</span><small style="display:block;margin-top:8px;color:var(--text-2)">本次点击：1 次</small></main></div></div>
  <span aria-hidden="true" style="font-size:18px;color:var(--text-3)">→</span>
  <div style="min-width:0;border:1px solid var(--border);border-radius:8px;overflow:hidden"><header style="padding:8px 10px;background:var(--bg-soft);font-size:12px;font-weight:700">事件队列 · 待发送 1 条</header><div class="record-log" style="margin:0;border-radius:0;font-size:11px">start_trial\npage_source=home\n状态：已触发 · 待发送</div></div>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "重复触发、发送并核对平台收到的事件",
      visualKind: "event-tracking",
    },
    {
      type: "plain-explanation",
      title: "埋点工作经过什么",
      items: [
        {
          title: "在关键位置埋事件",
          text: "在按钮点击、表单提交这类关键动作处写下一行记录代码，命名这次动作。",
        },
        {
          title: "把触发、发送、接收分开核对",
          text: "按钮动作触发事件后，统计 SDK 才会负责发送；在调试视图看到接收记录，是链路核对证据，不表示汇总报表已完成。",
        },
        {
          title: "重复测试并复位状态",
          text: "多点几次确认事件条数随操作变化；清掉测试记录后再操作一次。教学图里的手动发送和接收按钮是模拟控制，不代表每个真实 SDK 都要求人工发送。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "页面示例用手动控制区分触发、发送与接收；真实 SDK 通常按配置发送事件。调试视图能帮助核对测试事件是否到达，不保证所有用户都成功发送，也不等于汇总指标已更新。事件记录说明动作发生，不直接解释用户为什么这样做。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["conversion-funnel", "ab-test", "product-discovery"],
    },
  ],
  en: {
    quote: "I want to know whether anyone actually clicks this button.",
    tagline: "A record of a page action sent to an analytics tool when the action occurs",
    desc: "To count clicks on Start trial, a developer can create a start_trial event in the click handler and add parameters such as the page source. A click means the event was triggered; analytics code must still send it and the platform must receive it before it appears in a debug or real-time view. A received event does not mean the aggregated report is complete.",
    learning: {
      assumes: "You have seen analytics dashboards, or want to know whether a feature gets used.",
      outcome:
        "You can distinguish an action trigger, an event send, and platform receipt, then verify counts with repeated actions and a reset.",
    },
    distinctions: [
      {
        label: "Conversion funnel",
        text: "A funnel is an analysis view built from metrics; tracking is the first step that produces the data—no events, no funnel.",
      },
      {
        label: "A/B test",
        text: "An A/B test is an experiment method comparing two options; it relies on tracking data to decide which performs better.",
      },
    ],
    lessonPractice: {
      title:
        "You need the click count for Start trial. How do you check tracking from the action through platform receipt?",
      options: [
        {
          id: "add-event",
          label:
            "Configure an event and source parameter, click repeatedly, send the events, and verify receipt in a debug view",
          correct: true,
          feedback:
            "Correct. Check trigger, send, and receipt separately; repeat clicks to verify the count, then reset and run the check again.",
        },
        {
          id: "guess-ctr",
          label: "Count clicks by watching the test page and enter them in the report",
          correct: false,
          feedback:
            "Watching does not create verifiable event records or confirm that sending and receipt work.",
        },
        {
          id: "ask-users",
          label: "Count page views and use them as the button click count",
          correct: false,
          feedback:
            "Page views and button clicks are different events; page opens cannot stand in for click records.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a start_trial event and page_source parameter to the Start trial button. For verification, click it repeatedly and check event trigger, send, and receipt in the debug view separately; reset the test state and run it again. Explain what the local simulation and real analytics SDK/platform each do. Do not change the button's appearance.",
    },
    demo: `<div class="product-card product-card-event-tracking" style="display:grid;grid-template-columns:minmax(0,0.9fr) auto minmax(0,1.1fr);gap:8px;align-items:center;padding:10px">
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>example.com/home</span></div><div class="real-browser-page" style="min-height:0;padding:14px"><main style="width:100%"><h3 style="margin:0 0 8px;font-size:15px">Start your free trial</h3><span style="display:inline-block;padding:7px 10px;border-radius:5px;background:var(--brand);color:var(--on-brand)">Start trial</span><small style="display:block;margin-top:8px;color:var(--text-2)">This click: 1</small></main></div></div>
  <span aria-hidden="true" style="font-size:18px;color:var(--text-3)">→</span>
  <div style="min-width:0;border:1px solid var(--border);border-radius:8px;overflow:hidden"><header style="padding:8px 10px;background:var(--bg-soft);font-size:12px;font-weight:700">Event queue · 1 pending</header><div class="record-log" style="margin:0;border-radius:0;font-size:11px">start_trial\npage_source=home\nStatus: triggered · waiting to send</div></div>
</div>`,
    modules: [
      {
        type: "concept-visual",
        title: "Click once, and how the event record reaches the backend",
        visualKind: "event-tracking",
      },
      {
        type: "plain-explanation",
        title: "What tracking goes through",
        items: [
          {
            title: "Place events at key points",
            text: "Write one line of recording code at key actions like button clicks and form submits, naming the action.",
          },
          {
            title: "Records are sent when actions happen",
            text: "After a click triggers an event, the analytics SDK handles sending; receipt in a debug view is evidence about the test path, not proof that reports are complete.",
          },
          {
            title: "Repeat the check, then reset it",
            text: "Click several times to see whether records follow the actions, then clear the test state and repeat. The manual send and receipt controls here are teaching simulations, not a claim that real SDKs require manual sending.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it does not tell you",
        text: "The page demo uses manual controls to separate trigger, send, and receipt; real SDKs typically send events according to their configuration. A debug view can help check test events arrived, but does not guarantee every user's event was sent or that aggregate metrics are updated. Event records show actions, not why people took them.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["conversion-funnel", "ab-test", "product-discovery"],
      },
    ],
  },
  prerequisites: ["conversion-funnel"],
});
