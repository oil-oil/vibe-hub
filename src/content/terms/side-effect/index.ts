import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "side-effect",
  name: "Side Effect",
  cn: "副作用",
  cat: "后端开发",
  tagline: "函数或请求在计算返回自身结果之外，对外部系统状态造成的变更或触发的额外操作。",
  desc: "例如用户只是预览运费，代码却顺手写入报价记录并发出邮件；预览本身的计算应先返回结果，真正保存和通知应由用户明确提交。副作用不是错误，关键是它是否显式、可控、可验收。",
  demo: '<div style="max-width:420px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px"><div style="display:flex;justify-content:space-between;margin-bottom:12px"><b>运费预览</b><span class="demo-tag green">无隐藏写入</span></div><div style="display:grid;gap:8px;font-size:12px"><div style="display:flex;justify-content:space-between;padding:8px;background:var(--bg-soft);border-radius:7px"><span>商品 × 2 · 预览总价</span><b>¥178</b></div><div style="display:flex;justify-content:space-between;padding:8px;border:1px dashed var(--border);border-radius:7px"><span>预览请求</span><span>数据库 0 条 · 邮件 0 封</span></div><div style="display:flex;justify-content:space-between;padding:8px;background:var(--info-light);border-radius:7px"><span>点击确认下单后</span><b style="color:var(--brand)">才保存并通知 →</b></div></div></div>',
  quote: "用户只是在预览价格，不能悄悄写入订单或发邮件；真正提交时再明确执行这些动作。",
  aliases: ["附带效应", "副作用操作", "外部影响", "状态变更"],
  distinctions: [
    {
      targetId: "idempotency",
      label: "幂等",
      text: "{c:side-effect} 指操作对外界产生的状态改变（如写库、发信）；{c:idempotency} 关注同一请求多次到达时，产生的核心业务副作用是否只生效一次。",
    },
  ],
  references: [
    {
      title: "函数式编程 HOWTO",
      source: "Python",
      url: "https://docs.python.org/3/howto/functional.html",
      title_en: "Functional Programming HOWTO",
    },
    {
      title: "事务教程",
      source: "PostgreSQL",
      url: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
      title_en: "Transactions",
    },
  ],
  learning: {
    assumes: "知道一次函数调用或接口请求可能改变数据库、文件、消息或其他外部状态。",
    outcome: "能区分预览计算和真正提交，要求副作用有明确触发点，并用可观察结果验收。",
  },
  detailKind: "foundation-concept",
  lessonPractice: {
    title: "预览接口每调用一次就新增报价记录并发邮件。怎样调整最合理？",
    options: [
      {
        id: "separate-submit",
        label: "让预览只计算并返回价格，保存和通知放到用户明确提交的请求里",
        feedback: "对。预览和提交各自有清楚的触发点，能分别验收没有外部改变和产生一次订单。",
        correct: true,
      },
      {
        id: "hide-email",
        label: "保留预览时的写入，只把邮件改成后台静默发送",
        feedback: "隐藏邮件没有消除副作用，预览仍在不断写记录，用户也无法判断何时产生订单数据。",
      },
      {
        id: "check-price",
        label: "只检查预览返回的价格正确，不再观察数据库和邮件结果",
        feedback: "价格正确不代表没有写库或发信；必须验证预览没有额外改变，提交才有预期副作用。",
      },
    ],
    en: {
      title:
        "The preview endpoint adds a quote and sends email on every call. What is the best adjustment?",
      options: [
        {
          id: "separate-submit",
          label:
            "Make preview calculate and return the price; save and notify only on explicit submit",
          feedback:
            "Correct. Each action has a clear trigger, so you can verify no change during preview and one order during submission.",
          correct: true,
        },
        {
          id: "hide-email",
          label: "Keep the preview write but send the email silently in the background",
          feedback:
            "Hiding the email does not remove the effect; previews still create records and users cannot tell when order data appeared.",
        },
        {
          id: "check-price",
          label:
            "Check only that the preview price is correct and ignore database or email results",
          feedback:
            "A correct price does not prove that no record or email was created; both preview and submit effects must be checked.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把报价预览和下单提交分开：预览接口只计算并返回价格，不写报价记录、不发邮件；用户明确点击确认下单后，才保存订单并触发一次通知。补测试验证预览调用不会新增记录或发送邮件，提交一次只产生预期的一次外部改变。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Separate quote preview from order submission: preview should calculate and return the price without writing a quote or sending email; only an explicit Confirm order should save and notify once. Add tests proving preview adds no record or email and one submission creates the expected external effects once.",
    },
  },
  modules: [
    {
      type: "concept-visual",
      title: "预览价格时，怎样避免偷偷保存和发通知？",
      visualKind: "side-effect",
    },
    {
      type: "plain-explanation",
      title: "这个案例怎样从失败变成可验收结果",
      items: [
        {
          title: "问题与关键机制",
          text: "用户只想预览运费和总价，旧接口却写入报价记录并发送邮件；把价格预览和明确提交分开，只有点击“确认下单”才保存订单并发送通知。",
        },
        {
          title: "怎样观察改善",
          text: "只有用户明确确认下单时，才保存订单、扣减库存或发送通知，并返回每个动作的真实状态。验收时确认预览不会新增记录或发送邮件，确认下单只产生一次预期记录和通知。",
        },
        {
          title: "第二个场景：内容发布",
          text: "编辑者只是在预览文章时，系统不应发布草稿或通知订阅者；这些外部改变要等用户明确点击“发布”后再执行，并分别核对发布状态和通知结果。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "副作用不是错误；数据库写入、发邮件和记录日志都可能是有意动作。重要的是触发点明确、范围可控、结果可观察，而不是假装系统完全没有副作用。",
    },
  ],
  en: {
    quote:
      "A user is only previewing a price. Do not silently write an order or send email; do that only after explicit submission.",
    tagline:
      "A function or request changes external state or triggers an external action beyond returning a value",
    desc: "A price preview can calculate and return shipping without creating a quote or sending email. Saving the order and notifying the user are intentional side effects when the user explicitly submits. A side effect is not automatically an error; it needs a clear trigger and observable result.",
    demo: '<div style="max-width:420px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px"><div style="display:flex;justify-content:space-between;margin-bottom:12px"><b>Shipping preview</b><span class="demo-tag green">No hidden write</span></div><div style="display:grid;gap:8px;font-size:12px"><div style="display:flex;justify-content:space-between;padding:8px;background:var(--bg-soft);border-radius:7px"><span>Items × 2 · preview total</span><b>¥178</b></div><div style="display:flex;justify-content:space-between;padding:8px;border:1px dashed var(--border);border-radius:7px"><span>Preview request</span><span>0 DB rows · 0 emails</span></div><div style="display:flex;justify-content:space-between;padding:8px;background:var(--info-light);border-radius:7px"><span>After Confirm order</span><b style="color:var(--brand)">save and notify →</b></div></div></div>',
    learning: {
      assumes:
        "You know that a function or request can change a database, file, message, or other external state.",
      outcome:
        "You can separate preview from submission, give effects an explicit trigger, and verify the resulting external state.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How can a price preview avoid saving and notifying silently?",
        visualKind: "side-effect",
      },
      {
        type: "plain-explanation",
        title: "How the case moves from failure to a verifiable result",
        items: [
          {
            title: "Problem and key mechanism",
            text: "The user only wants a shipping and total preview, but the old endpoint writes a quote and sends email; separate preview calculation from explicit submission so Confirm order alone saves and notifies.",
          },
          {
            title: "How to observe the improvement",
            text: "Save the order, decrement stock, or send notifications only after explicit confirmation, and return the real status of each action. Verify that preview adds no record or email, while one confirmed submission creates the expected record and notification once.",
          },
          {
            title: "A second scenario: content publishing",
            text: "Previewing an article should not publish the draft or notify subscribers. Those external changes should wait for an explicit Publish action, with the publication state and notification result checked separately.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "A side effect is not an error. Database writes, emails, and logs can be intentional; the trigger, scope, and result should be explicit and observable rather than pretending there are no effects.",
      },
    ],
    distinctions: [
      {
        targetId: "idempotency",
        label: "Idempotency",
        text: "{c:side-effect} refers to state mutations on external systems; {c:idempotency} ensures repeated requests only apply critical side effects once.",
      },
    ],
  },
});
