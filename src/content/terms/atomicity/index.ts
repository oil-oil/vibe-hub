import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "atomicity",
  name: "Atomicity",
  cn: "原子性",
  cat: "后端开发",
  tagline: "一组相关操作要么整体生效，要么整体不生效，中间结果不能被当成最终结果。",
  desc: "例如最后一件商品同时被两个请求购买时，检查库存和扣减库存必须作为一个不可分割的整体，让一个请求成功、另一个明确失败。原子性只保证划定范围内的整体结果，并不代表所有跨系统步骤都能一起回滚。",
  demo: '<div style="max-width:540px;margin:0 auto;font-size:14px"><div style="display:flex;gap:10px;align-items:stretch;flex-wrap:wrap"><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:190px"><b>请求 A</b><div style="margin-top:8px;color:var(--text-2)">订单 ✓　库存 1 → 0</div></div><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:190px"><b>请求 B</b><div style="margin-top:8px;color:var(--text-2)">订单 ✕　库存仍为 0</div></div></div><div style="text-align:center;margin-top:12px;color:var(--brand);font-weight:600">最终：获胜请求的多步操作完整生效，失败请求整体回滚撤销</div></div>',
  quote: "两个用户同时抢最后一件时，不能出现两张成功订单；检查和扣库存要作为一个整体。",
  aliases: ["原子操作", "不可分割性", "Atomic"],
  distinctions: [
    {
      targetId: "transaction",
      label: "事务",
      text: "{c:atomicity} 强调操作不可分割、中间状态不对外暴露；{c:transaction} 是数据库中实现原子性、隔离性等保障的一整套操作容器机制。",
    },
    {
      targetId: "lock",
      label: "锁",
      text: "{c:lock} 是协调多个并发访问的互斥手段；{c:atomicity} 是操作对外呈现的最终不可分割特性。",
    },
  ],
  references: [
    {
      title: "atomic 包",
      source: "Go",
      url: "https://pkg.go.dev/sync/atomic",
      title_en: "atomic package",
    },
    {
      title: "事务教程",
      source: "PostgreSQL",
      url: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
      title_en: "Transactions",
    },
  ],
  learning: {
    assumes: "知道多个请求可能同时修改同一条数据。",
    outcome: "能判断一次检查与修改是否必须不可分割，并观察到只能有一个成功结果。",
  },
  detailKind: "foundation-concept",
  lessonPractice: {
    title: "库存只有 1 件，两个请求都读到了 1。哪种改法能保持结果正确？",
    options: [
      {
        id: "atomic-update",
        label: "把库存条件检查和扣减放进一个不可分割的数据库操作",
        feedback: "对。检查通过的请求才能完成扣减，另一个请求会明确失败，库存不会被卖成两份。",
        correct: true,
      },
      {
        id: "separate-write",
        label: "先让两个请求分别读取库存，再各自写入库存减一",
        feedback: "两个请求可能都基于旧值写入，页面看似成功但会产生两张订单或错误库存。",
      },
      {
        id: "disable-button",
        label: "在两个用户的页面上都禁用按钮，等待其中一个请求结束",
        feedback:
          "页面按钮状态不能限制另一个用户或重试请求，真正的并发保护必须在共享数据的一侧完成。",
      },
    ],
    en: {
      title:
        "There is only 1 item in stock, and two requests both read 1. Which change keeps the result correct?",
      options: [
        {
          id: "atomic-update",
          label:
            "Combine the inventory condition check and deduction into one indivisible database operation",
          feedback:
            "Correct. Only a request that passes the check completes the deduction; the other fails clearly instead of creating a second sale.",
          correct: true,
        },
        {
          id: "separate-write",
          label: "Let both requests read inventory first, then have each write inventory minus one",
          feedback:
            "Both requests can write based on the stale value, producing two orders or an incorrect inventory result.",
        },
        {
          id: "disable-button",
          label: "Disable the button on both users' pages and wait for one request to finish",
          feedback:
            "A page button state cannot restrict another user or a retry; concurrency protection must be enforced where the shared data is updated.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查抢购流程：在库存为 1 时模拟两个请求同时到达，确保检查库存和扣减库存是一个不可分割的数据库操作。验收确认只能产生一个成功订单且库存变为 0，另一个请求收到库存不足；不要把前端禁用按钮当成并发保护。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect the purchase flow: when inventory is 1, simulate two concurrent requests and make the inventory check and deduction one indivisible database operation. Verify that exactly one order succeeds, inventory becomes 0, and the other request receives out-of-stock; do not treat a disabled frontend button as concurrency protection.",
    },
  },
  modules: [
    {
      type: "concept-visual",
      title: "并发扣最后一件库存时，怎样保证整体结果？",
      visualKind: "atomicity",
    },
    {
      type: "plain-explanation",
      title: "这个案例怎样从失败变成可验收结果",
      items: [
        {
          title: "问题与关键机制",
          text: "两个请求同时读取最后一件库存时，分开的读取和扣减可能让两边都认为能成功；把检查和扣减作为一个不可分割的操作，只有仍满足条件的请求完成扣减，另一请求整体失败。",
        },
        {
          title: "怎样观察改善",
          text: "另一个请求应当明确失败并收到库存不足提示，不能产生第二张成功订单。最后核对库存、成功订单数和失败反馈是否彼此一致。",
        },
        {
          title: "领取客服工单也需要原子性",
          text: "两名客服同时领取同一工单时，检查“未领取”和写入负责人必须是一个原子操作；只能一人成功，另一人收到已被领取。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "原子性只覆盖明确划定的操作范围；它并不代表支付、发货和其他分布式服务也能作为一个整体回滚。",
    },
  ],
  en: {
    quote:
      "When two users buy the last item at once, there cannot be two successful orders; checking and deducting stock must act as one whole operation.",
    tagline: "The property that related operations either all take effect or none of them does",
    desc: "When two people buy the last item at the same time, checking and deducting inventory must be an indivisible whole so one succeeds and the other fails. Atomicity covers only the defined operation scope; it does not make every distributed step across systems roll back together.",
    demo: '<div style="max-width:540px;margin:0 auto;font-size:14px"><div style="display:flex;gap:10px;align-items:stretch;flex-wrap:wrap"><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:190px"><b>Request A</b><div style="margin-top:8px;color:var(--text-2)">Order ✓　Stock 1 → 0</div></div><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:190px"><b>Request B</b><div style="margin-top:8px;color:var(--text-2)">Order ✕　Stock remains 0</div></div></div><div style="text-align:center;margin-top:12px;color:var(--brand);font-weight:600">Final: one group succeeds, the other fails as a whole</div></div>',
    learning: {
      assumes: "You know that multiple requests can change the same data at once.",
      outcome:
        "You can identify a check and update that must be indivisible and verify only one successful result.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How can the final item stay correct under concurrent requests?",
        visualKind: "atomicity",
      },
      {
        type: "plain-explanation",
        title: "How the case moves from failure to a verifiable result",
        items: [
          {
            title: "Problem and key mechanism",
            text: "When two requests read the last item separately from deducting it, both may believe they can succeed; make the check and deduction one indivisible action so only the request that still meets the condition decrements stock and the other fails as a whole.",
          },
          {
            title: "How to observe the improvement",
            text: "The other request should fail completely with an out-of-stock response, without producing a second successful order. Then verify that remaining inventory, the successful order count, and the failure feedback all agree.",
          },
          {
            title: "Claiming a support ticket also needs atomicity",
            text: "When two agents claim the same ticket, checking that it is unassigned and assigning the owner must be one atomic operation. Only one agent succeeds; the other is told it was already claimed.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "Atomicity covers only the defined scope of operations. It does not mean payment, shipping, or other distributed services across systems can roll back as one unit.",
      },
    ],
    distinctions: [
      {
        targetId: "transaction",
        label: "Transaction",
        text: "{c:atomicity} emphasizes that operations cannot be split and intermediate states are never exposed; a {c:transaction} is the database container mechanism providing atomicity and isolation.",
      },
      {
        targetId: "lock",
        label: "Lock",
        text: "A {c:lock} is a mutual-exclusion mechanism for concurrent access; {c:atomicity} is the indivisible guarantee of the final result.",
      },
    ],
  },
});
