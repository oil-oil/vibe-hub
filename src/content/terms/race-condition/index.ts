import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "race-condition",
  name: "Race Condition",
  cn: "竞态条件",
  cat: "后端开发",
  detailKind: "foundation-concept",
  tagline: "多个并发操作因执行时序或交错顺序不确定，导致系统出现偶发错误或状态不一致的并发缺陷。",
  desc: "例如最后一张优惠券被两个请求同时读取并发放，谁先读、谁先写会决定是否超发，所以问题只在某些时序下出现。竞态条件不只等于数据竞争；请求顺序、文件状态或事件先后也可能形成竞态，一次测试通过不能证明它不存在。",
  quote: "优惠券偶尔会超发，但单次测试又正常。请按并发时序复现这个竞态条件，再修复并重复验证。",
  aliases: ["竞态", "竞争条件", "时序竞争", "并发竞态"],
  distinctions: [
    {
      targetId: "lock",
      label: "锁",
      text: "{c:race-condition} 是并发交错导致结果错乱的缺陷本身；{c:lock} 是为了强行保证访问顺序、避免竞态条件发生所使用的同步手段。",
    },
  ],
  references: [
    {
      title: "数据竞争检测器",
      title_en: "Data Race Detector",
      source: "Go Documentation",
      url: "https://go.dev/doc/articles/race_detector",
    },
  ],
  learning: {
    assumes: "知道两个请求可能在几乎同一时间访问同一状态。",
    outcome: "能通过重复并发测试和时序证据识别竞态，并区分一次通过与稳定修复。",
  },
  lessonPractice: {
    title: "优惠券超发只在高并发时偶尔出现。下一步怎样最容易找到竞态证据？",
    options: [
      {
        id: "trace-concurrency",
        label: "用相同输入重复并发运行，记录每次读取和写入的请求标识与时序",
        correct: true,
        feedback: "对。竞态依赖交错时序，重复并发运行和关联日志能还原结果为何偶发变化。",
      },
      {
        id: "single-pass",
        label: "只串行运行一次，看到结果正常就认定没有问题",
        correct: false,
        feedback: "串行运行绕开了竞争时序，一次正常也不能证明并发下稳定。",
      },
      {
        id: "hide-error",
        label: "把超发提示隐藏，让用户重新领取直到成功",
        correct: false,
        feedback: "隐藏表象不会改变共享状态或提供时序证据。",
      },
    ],
    en: {
      title:
        "Coupon overselling happens only occasionally under high concurrency. What best gathers race evidence?",
      options: [
        {
          id: "trace-concurrency",
          label:
            "Repeat the same concurrent run and record request IDs and timing for every read and write",
          correct: true,
          feedback:
            "Correct. A race depends on interleaving, so repeated concurrent runs and correlated logs reveal why outcomes vary.",
        },
        {
          id: "single-pass",
          label: "Run once serially and treat a normal result as proof that no race exists",
          correct: false,
          feedback:
            "A serial run avoids the competing timing, and one success cannot prove concurrent stability.",
        },
        {
          id: "hide-error",
          label: "Hide the oversell message and let users retry until one succeeds",
          correct: false,
          feedback: "Hiding the symptom neither fixes shared state nor provides timing evidence.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为最后一张优惠券写一个可重复的并发测试，让两个请求从同一初始状态同时领取。记录请求 ID、读取值、写入结果和时序，复现竞态后用原子更新或正确的锁范围修复。重复运行，确认每次都只有一个成功且库存为 0；不要用单次通过作为结论。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Create a repeatable concurrent test for the last coupon so two requests claim from the same initial state. Record request IDs, read values, writes, and timing. Reproduce the race, then fix it with an atomic update or correctly scoped lock. Repeat the run and verify exactly one success and remaining stock 0 every time; do not treat one pass as proof.",
    },
  },
  demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:9px;align-items:center"><div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>请求 A</b><div style="margin-top:7px">读到剩余 1</div></div><span style="color:var(--red)">同时</span><div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>请求 B</b><div style="margin-top:7px">也读到剩余 1</div></div></div><div style="margin-top:10px;text-align:center;color:var(--red)">偶发结果：成功发出 2 张</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "相同请求为什么会因时序不同偶发超发",
      visualKind: "race-condition",
    },
    {
      type: "plain-explanation",
      title: "怎样把偶发竞态变成可复现证据",
      items: [
        {
          title: "问题与关键机制",
          text: "两个请求都从剩余 1 开始，读写交错不同会偶尔发出两张；让并发测试记录每次读取、写入的请求 ID、值和时间，把时序反馈带回同一轮运行。",
        },
        {
          title: "改善看重复运行是否稳定",
          text: "用原子更新或匹配范围的锁修复后，多轮并发测试都只有一个成功、库存为 0；这仍不能证明系统所有位置都没有竞态。",
        },
        {
          title: "第二个场景：头像管理",
          text: "用户上传新头像后马上撤销时，上传与删除完成的先后不同，头像可能偶尔重新出现；记录时序并重复测试，确认最终状态始终以最后一次操作为准。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "竞态条件比数据竞争更宽：只要并发操作的先后顺序改变结果就可能形成竞态。检测器能发现部分未同步内存访问，但一次未报告或一次测试通过都不能证明竞态不存在。",
    },
  ],
  en: {
    quote:
      "Coupons occasionally oversell while one test run looks normal. Reproduce the race with concurrent timing, fix it, and verify repeatedly.",
    tagline:
      "A race condition occurs when the ordering of concurrent operations changes the final result.",
    desc: "Two requests can read and issue the last coupon at nearly the same time, so the read-write order decides whether overselling occurs. Race conditions are broader than data races; request ordering, file state, or event timing can also race, and one passing test does not prove absence.",
    demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:9px;align-items:center"><div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>Request A</b><div style="margin-top:7px">reads remaining 1</div></div><span style="color:var(--red)">same time</span><div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>Request B</b><div style="margin-top:7px">also reads remaining 1</div></div></div><div style="margin-top:10px;text-align:center;color:var(--red)">Occasional result: 2 coupons issued</div></div>',
    learning: {
      assumes: "You know two requests can access the same state at nearly the same time.",
      outcome:
        "You can use repeated concurrent runs and timing evidence to identify a race and distinguish one pass from a stable fix.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why identical requests occasionally oversell under different timing",
        visualKind: "race-condition",
      },
      {
        type: "plain-explanation",
        title: "How to turn an occasional race into reproducible evidence",
        items: [
          {
            title: "Problem and key mechanism",
            text: "Both requests start from one coupon, and different read-write interleavings sometimes issue two; have the concurrent test record each read and write's request ID, value, and time so timing evidence returns to the same run.",
          },
          {
            title: "Verify stability across repeated runs",
            text: "After an atomic update or correctly scoped lock, repeated runs yield one success and stock 0. This does not prove every race is gone.",
          },
          {
            title: "A second scenario: avatar management",
            text: "If a user uploads a new avatar and immediately cancels it, different upload and delete completion orders can make the avatar reappear. Record the timing and repeat the test to verify the final state always follows the last action.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Race conditions are broader than data races: any concurrent ordering that changes the result can race. A detector finds some unsynchronized memory access, but one clean report or passing run cannot prove absence.",
      },
    ],
    distinctions: [
      {
        targetId: "lock",
        label: "Lock",
        text: "A {c:race-condition} is the defect caused by concurrent execution order; a {c:lock} enforces mutual exclusion to eliminate race conditions.",
      },
    ],
  },
  prerequisites: ["lock"],
});
