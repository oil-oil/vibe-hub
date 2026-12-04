import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "result",
  name: "Result",
  cn: "结果页",
  cat: "弹窗与提示",
  tagline: "结果页是在一个完整流程结束后集中说明结果和下一步操作的页面状态",
  desc: "支付失败时可说明失败原因并提供重试，审核完成后可提供返回入口。它用于流程结束；404 等访问错误应使用对应的错误页面。",
  quote: "付款成功后显示付款结果、订单信息和下一步操作，别直接跳走。",
  lessonPractice: {
    title:
      "支付请求已经结束并生成订单，用户需要确认是否成功、订单编号以及接下来能做什么。页面应该怎样呈现？",
    options: [
      {
        id: "complete-result-state",
        label: "显示明确的结果页，包含状态、订单信息和最相关的下一步",
        correct: true,
        feedback: "支付是完整流程终点，集中展示结果和后续入口能让用户确认任务是否真正完成。",
      },
      {
        id: "brief-success-toast",
        label: "显示两秒“操作成功”提示，然后自动跳回商品首页",
        correct: false,
        feedback: "短暂提示没有订单依据和后续入口，用户也可能来不及确认支付对应哪笔订单。",
      },
      {
        id: "empty-cart-state",
        label: "清空购物车并显示“暂无商品”，让用户据此推断支付成功",
        correct: false,
        feedback: "空购物车只说明当前没有商品，不能证明支付结果，也无法解释失败或处理中状态。",
      },
    ],
    en: {
      title:
        "A payment request has finished and produced an order. The user needs the outcome, order number, and available next step. How should the page respond?",
      options: [
        {
          id: "complete-result-state",
          label:
            "Show a clear result page with status, order information, and the most relevant next action",
          correct: true,
          feedback:
            "Payment ends a complete flow, so one result state lets users verify completion and find the next path.",
        },
        {
          id: "brief-success-toast",
          label:
            "Show Operation successful for two seconds and automatically return to the store home",
          correct: false,
          feedback:
            "Brief feedback provides no order evidence or follow-up and may disappear before users know which payment it refers to.",
        },
        {
          id: "empty-cart-state",
          label:
            "Clear the cart and show No products, leaving users to infer that payment succeeded",
          correct: false,
          feedback:
            "An empty cart only describes current contents. It does not prove payment outcome or explain failure and processing states.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把支付完成后的页面做成结果状态：明确显示成功、失败或处理中，展示订单编号和金额，并只突出最相关的下一步。不要靠清空购物车暗示成功；分别用三种结果验证文案和操作入口。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Create a payment result state that explicitly shows success, failure, or processing, includes order number and amount, and emphasizes only the most relevant next action. Do not imply success from an empty cart; test all three outcomes.",
    },
  },
  demo: '<div class="result-box"><div class="result-icon is-success">✓</div><div class="result-title">提交成功</div><div class="result-sub">审核结果将在 1-3 个工作日内通知你</div></div>',
  demoDetail:
    '<div class="result-box"><div class="result-icon is-success">✓</div><div class="result-title">提交成功</div><div class="result-sub">审核结果将在 1-3 个工作日内通知你</div><div class="result-actions"><span class="btn btn-primary">返回列表</span><span class="btn btn-outline">查看详情</span></div></div>',
  use: [
    {
      t: "<b>表单 / 申请提交成功</b>：在流程终点说明结果",
      m: "result-success",
    },
    {
      t: "<b>支付结果</b>：成功失败都值得一整页",
      m: "result-pay",
    },
    {
      t: "<b>操作失败</b>：说清原因，给「重试」出口",
      m: "result-fail",
    },
  ],
  dont: [
    {
      t: "修改昵称等轻量成功反馈：使用 {c:toast}",
      m: "result-as-toast",
      bad: true,
    },
    {
      t: "只是列表没有数据：使用 {c:empty} 空状态",
      m: "result-empty",
    },
    {
      t: "流程尚未结束：使用 {c:steps} 继续引导",
      m: "tabs-steps",
    },
    {
      t: "并列展示过多按钮：用户难以判断下一步操作",
      m: "result-mess",
      bad: true,
    },
  ],
  scenes: ["提交成功页", "支付结果页", "操作失败重试"],
  sceneUI: [
    '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-success">✓</div>\n      <div class="result-title">提交成功</div>\n      <div class="result-sub">审核结果将在 1-3 个工作日内通知你</div>\n      <div class="result-actions"><span class="btn btn-primary">返回列表</span><span class="btn btn-outline">查看详情</span></div>\n    </div></div>',
    '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-success">✓</div>\n      <div class="result-title">支付成功</div>\n      <div class="result-sub">¥ 299.00 · 订单号 20260721001</div>\n      <div class="result-actions"><span class="btn btn-primary">查看订单</span><span class="btn btn-outline">返回首页</span></div>\n    </div></div>',
    '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-error">✕</div>\n      <div class="result-title">支付失败</div>\n      <div class="result-sub">余额不足，请更换支付方式后重试</div>\n      <div class="result-actions"><span class="btn btn-primary">重新支付</span><span class="btn btn-outline">更换方式</span></div>\n    </div></div>',
  ],
  anatomy: {
    demo: '<div class="ap" data-ap="root"><div class="result-box"><div class="ap" data-ap="icon"><div class="result-icon is-success">✓</div></div><div class="ap" data-ap="title"><div class="result-title">提交成功</div></div><div class="ap" data-ap="desc"><div class="result-sub">审核结果将在 1-3 个工作日内通知你</div></div><div class="ap" data-ap="actions"><div class="result-actions"><span class="btn btn-primary">返回列表</span><span class="btn btn-outline">查看详情</span></div></div></div></div>',
    parts: [
      {
        key: "root",
        cn: "结果页本体",
        en: "Result",
        desc: "独占一整页的反馈，内容垂直居中",
        desc_en: "A full page of feedback with the content vertically centered",
      },
      {
        key: "icon",
        cn: "状态图标",
        en: "Icon",
        desc: "大号 ✓ / ✕ / ?，远远就知道结果",
        desc_en: "Large size ✓ / ✕ / ?, you can know the result from a distance",
      },
      {
        key: "title",
        cn: "结果标题",
        en: "Title",
        desc: "一句话结论，如「提交成功」",
        desc_en: 'One sentence conclusion, such as "Submission received"',
      },
      {
        key: "desc",
        cn: "补充说明",
        en: "Description",
        desc: "后续会怎样、用户该知道什么",
        desc_en: "What happens next and what users should know",
      },
      {
        key: "actions",
        cn: "操作区",
        en: "Actions",
        desc: "只保留清楚且必要的下一步",
        desc_en: "Keep only clear and necessary next steps",
      },
    ],
    demo_en:
      '<div class="ap" data-ap="root"><div class="result-box"><div class="ap" data-ap="icon"><div class="result-icon is-success">✓</div></div><div class="ap" data-ap="title"><div class="result-title">Submission received</div></div><div class="ap" data-ap="desc"><div class="result-sub">You’ll get the review result within 1–3 business days</div></div><div class="ap" data-ap="actions"><div class="result-actions"><span class="btn btn-primary">Return to list</span><span class="btn btn-outline">View details</span></div></div></div></div>',
  },
  variants: [
    {
      cn: "成功",
      en: "Success",
      demo: '<div class="result-box"><div class="result-icon is-success">✓</div><div class="result-title">提交成功</div></div>',
      when: "流程完成后明确告知成功结果",
      when_en: "Clear notification of successful outcome after process completion",
      demo_en:
        '<div class="result-box"><div class="result-icon is-success">✓</div><div class="result-title">Submission received</div></div>',
    },
    {
      cn: "失败",
      en: "Error",
      demo: '<div class="result-box"><div class="result-icon is-error">✕</div><div class="result-title">支付失败</div><div class="result-sub">余额不足，请更换支付方式</div></div>',
      when: "关键操作失败，说清原因给出重试",
      when_en: "A key operation failed. Please explain the reason and try again.",
      demo_en:
        '<div class="result-box"><div class="result-icon is-error">✕</div><div class="result-title">Payment failed</div><div class="result-sub">Insufficient balance, please change payment method</div></div>',
    },
    {
      cn: "警告",
      en: "Warning",
      demo: '<div class="result-box"><div class="result-icon is-warn">!</div><div class="result-title">服务异常</div><div class="result-sub">工程师正在抢修，请稍后再试</div></div>',
      when: "服务异常这类不怪用户的问题兜底",
      when_en: "Abnormal service and other problems that are not to blame the user",
      demo_en:
        '<div class="result-box"><div class="result-icon is-warn">!</div><div class="result-title">Service issue</div><div class="result-sub">We’re working on it. Please try again later</div></div>',
    },
  ],
  en: {
    quote:
      "After payment succeeds, show a clear success page instead of immediately sending people somewhere else.",
    tagline: "Explain the final outcome and the next available step",
    desc: "A result page or panel marks the end of a task, such as payment success, submission failure, or an empty permission state. State what happened, what it means, and what the user can do next. Do not leave them at a decorative success or error icon.",
    scenes: ["Submission complete", "Payment complete", "Payment failed"],
    demo: '<div class="result-box"><div class="result-icon is-success">✓</div><div class="result-title">Submission received</div><div class="result-sub">You’ll get the review result within 1–3 business days</div></div>',
    demoDetail:
      '<div class="result-box"><div class="result-icon is-success">✓</div><div class="result-title">Submission received</div><div class="result-sub">You’ll get the review result within 1–3 business days</div><div class="result-actions"><span class="btn btn-primary">Return to list</span><span class="btn btn-outline">View details</span></div></div>',
    sceneUI: [
      '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-success">✓</div>\n      <div class="result-title">Submission received</div>\n      <div class="result-sub">You’ll get the review result within 1–3 business days</div>\n      <div class="result-actions"><span class="btn btn-primary">Return to list</span><span class="btn btn-outline">View details</span></div>\n    </div></div>',
      '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-success">✓</div>\n      <div class="result-title">Payment complete</div>\n      <div class="result-sub">¥ 299.00 · Order number 20260721001</div>\n      <div class="result-actions"><span class="btn btn-primary">View order</span><span class="btn btn-outline">Return to homepage</span></div>\n    </div></div>',
      '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-error">✕</div>\n      <div class="result-title">Payment failed</div>\n      <div class="result-sub">Insufficient balance, please change the payment method and try again</div>\n      <div class="result-actions"><span class="btn btn-primary">Try again</span><span class="btn btn-outline">Change method</span></div>\n    </div></div>',
    ],
    variants: [
      {
        when: "Clear notification of successful outcome after process completion",
        demo: '<div class="result-box"><div class="result-icon is-success">✓</div><div class="result-title">Submission received</div></div>',
      },
      {
        when: "A key operation failed. Please explain the reason and try again.",
        demo: '<div class="result-box"><div class="result-icon is-error">✕</div><div class="result-title">Payment failed</div><div class="result-sub">Insufficient balance, please change payment method</div></div>',
      },
      {
        when: "Abnormal service and other problems that are not to blame the user",
        demo: '<div class="result-box"><div class="result-icon is-warn">!</div><div class="result-title">Service issue</div><div class="result-sub">We’re working on it. Please try again later</div></div>',
      },
    ],
    use: [
      {
        t: "Payment or submission completed",
        m: "result-success",
      },
      {
        t: "A process failed with a recovery path",
        m: "result-pay",
      },
      {
        t: "Permission denied",
        m: "result-fail",
      },
    ],
    dont: [
      {
        t: "Use a full result page for a tiny local action",
        m: "result-as-toast",
        bad: true,
      },
      {
        t: "Show success before the server confirms it",
        m: "result-empty",
      },
      {
        t: "Report failure without a retry or support path",
        m: "tabs-steps",
      },
      {
        t: "Use a vague title that does not say what finished",
        m: "result-mess",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-success">✓</div>\n      <div class="result-title">Submission received</div>\n      <div class="result-sub">You’ll get the review result within 1–3 business days</div>\n      <div class="result-actions"><span class="btn btn-primary">Return to list</span><span class="btn btn-outline">View details</span></div>\n    </div></div>',
    '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-success">✓</div>\n      <div class="result-title">Payment complete</div>\n      <div class="result-sub">¥ 299.00 · Order number 20260721001</div>\n      <div class="result-actions"><span class="btn btn-primary">View order</span><span class="btn btn-outline">Return to homepage</span></div>\n    </div></div>',
    '<div class="result-scene"><div class="result-box">\n      <div class="result-icon is-error">✕</div>\n      <div class="result-title">Payment failed</div>\n      <div class="result-sub">Insufficient balance, please change the payment method and try again</div>\n      <div class="result-actions"><span class="btn btn-primary">Try again</span><span class="btn btn-outline">Change method</span></div>\n    </div></div>',
  ],
  prerequisites: ["alert", "empty"],
});
