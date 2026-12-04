import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "prototype",
  name: "Prototype",
  cn: "可点击原型",
  cat: "产品规划",
  aliases: ["原型", "Prototype"],
  tagline: "用可点击的界面模型走查页面顺序、分支和返回路径",
  desc: "预约页还没接服务端时，可以先做一份能从选时段走到填写资料、再走到成功或失败分支的可点击原型。它帮助团队检查路径是否完整，但显示的预约编号和提交结果只是模拟内容，不能证明时段真实可订或订单已保存。",
  quote: "先做个能点的原型确认流程，再写代码。",
  learning: {
    assumes: "见过线框图，或经历过写完代码才发现流程不对。",
    outcome: "能沿着原型实际点完主路径和失败返回，并指出哪些业务结果仍未验证。",
  },
  distinctions: [
    {
      label: "线框图",
      text: "线框图是静态的布局示意，点不动；可点击原型能走查流程，但内容仍是示意。",
    },
    {
      label: "可运行产品",
      text: "成品接真实数据和逻辑，能完成真实业务；原型只演示路径，数据是假的或空的。",
    },
  ],
  lessonPractice: {
    title: "预约流程还没和团队对齐。现在应先检查哪一项，再接真实接口？",
    options: [
      {
        id: "prototype-first",
        label: "用可点击原型走查选时段、填写、提交和失败返回，确认路径完整",
        correct: true,
        feedback:
          "对。实际走一遍主路径和失败分支，能先检查页面跳转与恢复方式；预约是否成功仍需真实服务端验证。",
      },
      {
        id: "write-more-code",
        label: "只核对每页摆放了哪些内容，不再点击跳转",
        correct: false,
        feedback: "静态页面不能检查提交后去哪，也看不到失败时能否返回重选。",
      },
      {
        id: "wireframe-enough",
        label: "先接真实预约接口，再用真实订单检查所有路径",
        correct: false,
        feedback:
          "真实接口不是走查页面流程的前提；应先明确预期路径，且原型里的成功结果不能冒充真实订单。",
      },
    ],
    en: {
      title:
        "The booking flow is not aligned yet. What should the team check before connecting real APIs?",
      options: [
        {
          id: "prototype-first",
          label:
            "Walk through time selection, details, submission, and failure recovery in a clickable prototype",
          correct: true,
          feedback:
            "Correct. Walking the main path and a failure branch checks navigation and recovery; only the real service can confirm an actual booking.",
        },
        {
          id: "write-more-code",
          label: "Check where content sits on each page, but do not click through",
          correct: false,
          feedback:
            "Static pages cannot show where submission leads or whether users can return after a failure.",
        },
        {
          id: "wireframe-enough",
          label: "Connect the real booking API first, then test every path with live orders",
          correct: false,
          feedback:
            "A live API is not required to review the page flow; a prototype's simulated success must not be presented as a real booking.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先做一份可点击的预约原型，走查选时段、填写资料、提交成功和时段不可用后的返回路径。可以用模拟预约编号展示页面状态，但明确标注还没保存订单、也没调用真实接口；确认路径后再接服务端。",
    en: {
      title: "You can say this to an AI Agent",
      text: "First build a clickable booking prototype and walk through time selection, details, submission, and the return path when a slot is unavailable. A simulated booking number may show the page state, but label it clearly as not saved and not connected to a real API. Connect the service only after the flow is agreed.",
    },
  },
  detailKind: "foundation-concept",
  references: [
    {
      title: "高保真和低保真原型",
      title_en: "Prototype Fidelity: UX Design",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/",
    },
  ],
  demo: `<div class="product-card product-card-prototype" aria-hidden="true" style="display:grid;grid-template-columns:minmax(0,0.8fr) auto minmax(0,1.2fr);gap:8px;align-items:center;padding:10px">
  <ol style="margin:0;padding:0;list-style:none"><li style="padding:8px;border:1px solid var(--border);border-radius:6px"><small style="color:var(--text-3)">01 · 起始页面</small><strong style="display:block;margin-top:5px">/slots · 选择 14:00</strong></li><li style="padding:8px;border-left:2px solid var(--brand);margin-left:14px;color:var(--text-3)">↓ 页面跳转</li><li style="padding:8px;border:1px solid var(--brand);border-radius:6px;background:var(--brand-light)"><small>02 · 目标页面</small><strong style="display:block;margin-top:5px">/details · 填写资料</strong></li></ol>
  <span aria-hidden="true" style="font-size:18px;color:var(--brand)">→</span>
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/details</span></div><div class="real-browser-page" style="min-height:0;padding:12px"><main style="width:100%"><h3 style="margin:0 0 10px;font-size:15px">填写预约资料</h3><p style="margin:0 0 8px">已选时段：周三 · 14:00</p><label style="display:block">联系人<input aria-label="联系人" readonly tabindex="-1" value="林小姐（示例）" style="width:100%;padding:6px;border:1px solid var(--border);border-radius:5px"></label></main></div></div>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">列表里的跳转指向真实目标页模型；表单与预约结果仍未连接服务</p>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "点完预约主路径，再检查失败时怎样返回",
      visualKind: "prototype",
      example: {
        label: "可点击预约原型里的主路径与失败返回",
        steps: [
          {
            id: "wireframe",
            label: "选择时段",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/slots</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 12px">选择预约时段</h2><div class="record-row"><span>周三 · 14:00</span><strong>可选</strong></div><div class="record-row"><span>周三 · 15:00</span><strong>可选</strong></div><p style="margin:16px 0 0;color:var(--text-3)">演示路径：选择时段后进入资料页</p></main></div></div>',
            caption: "从实际预约页面的选择动作开始，沿着原型检查选中的时段是否带到下一页。",
            action: { label: "选 14:00 并填写资料", target: "details" },
          },
          {
            id: "details",
            label: "填写资料",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/details</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 8px">填写预约资料</h2><div class="record-row"><span>已选时段</span><strong>周三 · 14:00</strong></div><label style="display:block;margin-top:12px">联系人<input aria-label="联系人" readonly style="display:block;width:100%;padding:10px;margin-top:6px;border:1px solid var(--border);border-radius:6px" value="林小姐（模拟资料）"></label><div style="margin-top:16px;padding:10px;background:var(--bg-soft);border-radius:6px">演示状态：未发送、未保存</div></main></div></div>',
            caption: "沿着选中的时段来到资料页，原型可用于检查前后信息是否衔接；这里没有真实提交。",
            action: { label: "模拟提交并查看页面", target: "outcome" },
          },
          {
            id: "outcome",
            label: "模拟结果与失败提示",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/complete</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 12px">模拟提交结果</h2><div class="record-row"><span>成功时的页面示例</span><strong>演示编号 DEMO-104</strong></div><p style="margin:8px 0;color:var(--text-3)">此编号只是原型内容，没有创建真实预约。</p><div style="margin-top:16px;padding:12px;background:var(--bg-soft);border-radius:6px"><strong>如果时段刚被约走</strong><p style="margin:6px 0 0">提示“时段不可用”，保留联系人资料，并返回列表重选。</p></div></main></div></div>',
            caption:
              "这页并列展示互斥的模拟结果：成功时显示示例编号，时段失效时提示重选。两种状态都不能证明真实预约已保存。",
            action: { label: "查看失败后的时段列表", target: "reselect" },
          },
          {
            id: "reselect",
            label: "返回列表重选",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/slots</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 8px">重新选择预约时段</h2><p>周三 · 14:00 已不可选，请选其他时间。</p><div class="record-row"><span>周三 · 14:00</span><strong class="is-error">已约满</strong></div><div class="record-row"><span>周三 · 15:00</span><strong>可选 · 模拟路径</strong></div><div class="record-row"><span>周三 · 16:00</span><strong>可选 · 模拟路径</strong></div><p>返回后仍可继续走查；这里不检查真实库存。</p></main></div></div>',
            caption:
              "返回后的列表明确把 14:00 标为不可选，并展示可继续选择的 15:00 和 16:00；这里仍是原型状态，不检查真实库存。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "原型能核对流程，不能证明真实业务结果",
      items: [
        {
          title: "线框图：核对页面结构",
          text: "静态展示内容和位置；不能检查按钮后的页面跳转、失败分支或返回路径。",
        },
        {
          title: "可点击原型：走查页面路径",
          text: "用模拟内容点完主路径、分支和恢复方式；它不访问真实服务，也不验证预约是否保存。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "可点击不等于可用业务已经完成。原型里的成功提示、编号和表单数据都可以是模拟的；数据保存、权限、时段冲突等结果需要连接真实服务后检查。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["wireframe", "user-flow", "mvp"],
    },
  ],
  en: {
    quote: "Make a clickable prototype to confirm the flow before writing code.",
    tagline:
      "A clickable interface model for walking through page order, branches, and recovery paths",
    desc: "Before a booking page connects to a service, a clickable prototype can take the team from time selection through details and then to a success or failure branch. It helps check whether the paths are complete, but a simulated booking number or confirmation cannot prove a slot is available or an order was saved.",
    learning: {
      assumes: "You have seen wireframes, or shipped code before realizing the flow was wrong.",
      outcome:
        "You can walk through the main path and a failure return, and identify which business results remain unverified.",
    },
    distinctions: [
      {
        label: "Wireframe",
        text: "A wireframe is a static layout that cannot be clicked; a clickable prototype walks through the flow, though its content is still illustrative.",
      },
      {
        label: "Working product",
        text: "A finished product connects real data and logic and completes real business; a prototype only demonstrates paths with fake or empty data.",
      },
    ],
    lessonPractice: {
      title:
        "The booking flow is not aligned yet. What should the team check before connecting real APIs?",
      options: [
        {
          id: "prototype-first",
          label:
            "Walk through time selection, details, submission, and failure recovery in a clickable prototype",
          correct: true,
          feedback:
            "Correct. Walking the main path and a failure branch checks navigation and recovery; only the real service can confirm an actual booking.",
        },
        {
          id: "write-more-code",
          label: "Check where content sits on each page, but do not click through",
          correct: false,
          feedback:
            "Static pages cannot show where submission leads or whether users can return after a failure.",
        },
        {
          id: "wireframe-enough",
          label: "Connect the real booking API first, then test every path with live orders",
          correct: false,
          feedback:
            "A live API is not required to review the page flow; a prototype's simulated success must not be presented as a real booking.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "First build a clickable booking prototype and walk through time selection, details, submission, and the return path when a slot is unavailable. A simulated booking number may show the page state, but label it clearly as not saved and not connected to a real API. Connect the service only after the flow is agreed.",
    },
    demo: `<div class="product-card product-card-prototype" aria-hidden="true" style="display:grid;grid-template-columns:minmax(0,0.8fr) auto minmax(0,1.2fr);gap:8px;align-items:center;padding:10px">
  <ol style="margin:0;padding:0;list-style:none"><li style="padding:8px;border:1px solid var(--border);border-radius:6px"><small style="color:var(--text-3)">01 · Starting page</small><strong style="display:block;margin-top:5px">/slots · choose 14:00</strong></li><li style="padding:8px;border-left:2px solid var(--brand);margin-left:14px;color:var(--text-3)">↓ Page transition</li><li style="padding:8px;border:1px solid var(--brand);border-radius:6px;background:var(--brand-light)"><small>02 · Target page</small><strong style="display:block;margin-top:5px">/details · enter details</strong></li></ol>
  <span aria-hidden="true" style="font-size:18px;color:var(--brand)">→</span>
  <div class="real-browser" style="box-shadow:none"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/details</span></div><div class="real-browser-page" style="min-height:0;padding:12px"><main style="width:100%"><h3 style="margin:0 0 10px;font-size:15px">Enter booking details</h3><p style="margin:0 0 8px">Selected time: Wednesday · 14:00</p><label style="display:block">Contact<input aria-label="Contact" readonly tabindex="-1" value="Sample contact" style="width:100%;padding:6px;border:1px solid var(--border);border-radius:5px"></label></main></div></div>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">The route leads to a target-page model; form submission and booking results are not connected</p>
</div>`,
    modules: [
      {
        type: "concept-visual",
        title: "Walk the booking path, then check how failure returns",
        visualKind: "prototype",
        example: {
          label: "Main path and failure recovery in a clickable booking prototype",
          steps: [
            {
              id: "wireframe",
              label: "Choose a time",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/slots</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 12px">Choose a booking time</h2><div class="record-row"><span>Wednesday · 14:00</span><strong>Available</strong></div><div class="record-row"><span>Wednesday · 15:00</span><strong>Available</strong></div><p style="margin:16px 0 0;color:var(--text-3)">Prototype path: choosing a time opens the details page</p></main></div></div>',
              caption:
                "Start with the booking choice and check whether the selected time carries into the next page.",
              action: { label: "Choose 14:00 and enter details", target: "details" },
            },
            {
              id: "details",
              label: "Enter details",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/details</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 8px">Enter booking details</h2><div class="record-row"><span>Selected time</span><strong>Wednesday · 14:00</strong></div><label style="display:block;margin-top:12px">Contact<input aria-label="Contact" readonly style="display:block;width:100%;padding:10px;margin-top:6px;border:1px solid var(--border);border-radius:6px" value="Alex (sample data)"></label><div style="margin-top:16px;padding:10px;background:var(--bg-soft);border-radius:6px">Prototype state: not sent or saved</div></main></div></div>',
              caption:
                "The selected time carries into the details page, so the team can inspect continuity. Nothing has been submitted to a service.",
              action: { label: "Simulate submission", target: "outcome" },
            },
            {
              id: "outcome",
              label: "Simulated result and failure prompt",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/complete</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 12px">Simulated submission result</h2><div class="record-row"><span>Example success page</span><strong>Demo ID DEMO-104</strong></div><p style="margin:8px 0;color:var(--text-3)">This ID is prototype content; no booking was created.</p><div style="margin-top:16px;padding:12px;background:var(--bg-soft);border-radius:6px"><strong>If the time was just taken</strong><p style="margin:6px 0 0">Show “Time unavailable,” keep the contact details, and return to the list.</p></div></main></div></div>',
              caption:
                "This page shows two mutually exclusive simulated outcomes: a demo ID on success or a prompt to choose again if the time is gone. Neither proves a real booking was saved.",
              action: { label: "View the list after failure", target: "reselect" },
            },
            {
              id: "reselect",
              label: "Choose another time",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>booking.example/slots</span></div><div class="real-browser-page"><main style="max-width:420px;margin:auto"><h2 style="margin:0 0 8px">Choose another time</h2><p>Wednesday · 14:00 is no longer available.</p><div class="record-row"><span>Wednesday · 14:00</span><strong class="is-error">Unavailable</strong></div><div class="record-row"><span>Wednesday · 15:00</span><strong>Available · simulated path</strong></div><div class="record-row"><span>Wednesday · 16:00</span><strong>Available · simulated path</strong></div><p>You can continue the walkthrough, but this does not check live availability.</p></main></div></div>',
              caption:
                "The returned list marks 14:00 unavailable and shows 15:00 and 16:00 as choices. This remains prototype state and does not check live inventory.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "A prototype checks the flow, not real business results",
        items: [
          {
            title: "Wireframe: review page structure",
            text: "It shows content and placement but cannot check a button's destination, a failure branch, or a return path.",
          },
          {
            title: "Clickable prototype: walk the page paths",
            text: "Click through the main path, branches, and recovery with simulated content. It does not contact a live service or verify a saved booking.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it does not prove",
        text: "Clickable does not mean the business feature works. Confirmation, IDs, and form data in a prototype may be simulated; data persistence, permissions, and slot conflicts need checks against real services.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["wireframe", "user-flow", "mvp"],
      },
    ],
  },
  prerequisites: ["wireframe"],
});
