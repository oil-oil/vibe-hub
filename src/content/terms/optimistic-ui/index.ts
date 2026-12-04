import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "optimistic-ui",
  name: "Optimistic UI",
  cn: "乐观更新",
  cat: "网页基础",
  quote:
    "点个赞或者勾选待办要等接口返回半秒才亮起来，手感特别卡；但如果不等接口直接亮，万一断网保存失败怎么办？",
  tagline:
    "用户操作后先假定请求会成功而立即更新界面，同时在后台同步请求，若失败再自动回滚并提示错误的交互策略。",
  desc: "例如点赞、收藏或勾选待办时，按钮在点击瞬间立即高亮以保持跟手；如果几百毫秒后服务端报错，界面必须把数量和选中态自动撤回原样，并弹出轻提示告知未保存。乐观更新只适合高频、低风险且可撤回的操作，不能用于扣款下单、永久删除账号或抢占有限库存等必须等待后端确认的场景。",
  aliases: ["乐观 UI", "乐观界面更新", "Optimistic Update", "即时反馈回滚"],
  prerequisites: ["state", "toast"],
  references: [
    {
      title: "React useOptimistic 参考文档",
      title_en: "useOptimistic",
      source: "React Docs",
      url: "https://react.dev/reference/react/useOptimistic",
    },
    {
      title: "TanStack Query 乐观更新指南",
      title_en: "Optimistic Updates",
      source: "TanStack Query",
      url: "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates",
    },
  ],
  distinctions: [
    {
      targetId: "state",
      label: "状态",
      text: "{c:state} 是界面当前保存并展示的数据本身；{c:optimistic-ui} 是围绕异步请求管理状态的一套策略，包含“立即切换、后台同步、失败回滚”三步。",
    },
    {
      targetId: "skeleton",
      label: "骨架屏",
      text: "{c:skeleton} 用于页面初次加载、还没有数据时先占住版面结构；{c:optimistic-ui} 用于用户触发修改后，不等接口返回就先展示预期的新结果。",
    },
  ],
  learning: {
    assumes: "在网页或 App 里点过赞、收藏或勾选过待办事项。",
    outcome:
      "能判断哪些操作适合乐观更新、哪些严禁使用，并在验收时专门模拟断网报错确认界面会准确回滚。",
  },
  lessonPractice: {
    title: "你在做一个在线商店应用，下面哪个操作最不应该用乐观更新提前向用户展示“已成功”？",
    options: [
      {
        id: "payment-checkout",
        label: "提交订单并发起扣款，不等支付网关确认就立刻跳到支付成功页",
        feedback:
          "对。扣款、锁库存和生成正式订单属于高风险不可逆操作，必须拿到服务端明确确认结果后才能显示成功。",
        correct: true,
      },
      {
        id: "toggle-wishlist",
        label: "在商品卡片上点击心形收藏图标，随后把收藏状态异步同步给后端",
        feedback: "收藏切换高频、成功率高且失败容易撤回，正是乐观更新最常见、最合适的典型场景。",
        correct: false,
      },
      {
        id: "mark-notice-read",
        label: "在消息列表把普通系统通知标为已读，若请求失败再恢复未读红点",
        feedback:
          "标记已读属于低风险可逆操作，配合失败回滚和提示，可以安全使用乐观更新提升操作流畅度。",
        correct: false,
      },
    ],
    en: {
      title:
        "In an online store app, which action should NOT use optimistic UI to show a completed state before the server responds?",
      options: [
        {
          id: "payment-checkout",
          label:
            "Submitting checkout payment and jumping to Order Confirmed before gateway approval",
          feedback:
            "Correct. Charging a card, reserving stock, and finalizing an order are high-risk actions that must wait for real server confirmation.",
          correct: true,
        },
        {
          id: "toggle-wishlist",
          label:
            "Toggling the heart wishlist icon on a product card while syncing in the background",
          feedback:
            "Favoriting an item is frequent, low-risk, and trivial to roll back on failure, making it an ideal fit for optimistic UI.",
          correct: false,
        },
        {
          id: "mark-notice-read",
          label:
            "Marking a regular notification as read and restoring its badge if the request fails",
          feedback:
            "Marking a notice as read is reversible and low-risk; with rollback on error, optimistic UI works well here.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给列表里的收藏和勾选待办按钮加上乐观更新：点击后立刻切换选中态和数量，不要等接口返回才变；同时在后台发请求，如果接口返回失败或超时，自动回滚到点击前的原状态并用轻提示说明保存失败。付款和删除账号按钮保持等待接口确认，不要用乐观更新。改完后请分别用正常接口和模拟 500 报错验收回滚效果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add optimistic UI to the favorite and task-checkbox controls: update the visual state and count immediately on click while sending the request in the background, and if the request fails or times out, roll back cleanly to the prior state with an error toast. Keep payment and account deletion waiting for server confirmation. Verify both a 200 success and a simulated 500 error rollback.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="fe-mini fe-opt-mini"><div class="fe-opt-mini-row is-on"><i class="fe-opt-mini-chk">✓</i><span>移动端安全区适配</span><b class="fe-opt-mini-star">★ 129</b><em class="fe-opt-mini-ms">0ms</em></div><div class="fe-opt-mini-row"><i class="fe-opt-mini-chk"></i><span>暗色模式对比度检查</span><b class="fe-opt-mini-star">☆ 84</b></div><div class="fe-opt-mini-alert"><span>✕ 500 失败</span><em>自动撤回 → ★ 128</em></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点一下收藏，对比保守等待与乐观更新的正常和失败路径",
      visualKind: "optimistic-ui",
    },
    {
      type: "plain-explanation",
      title: "落地乐观更新必须守住两条线",
      items: [
        {
          title: "先记快照，失败必须完整回滚",
          text: "更新界面前先保存一份旧状态快照；接口报错时不能只弹一句红字却把假的“已收藏”留在界面上，必须同步撤回界面状态和计数，避免用户以为已经存好了。",
        },
        {
          title: "按风险等级决定用不用乐观更新",
          text: "点赞、收藏、勾选待办、改排序这类高频、可逆、成功率极高的操作非常适合乐观更新；支付扣款、权限变更、提交审批和永久删除必须老实展示“提交中”，等后端返回真实结果。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要在连续快速点击时打架",
      text: "如果用户一秒内连点两次收藏（点亮又取消），两次并发请求返回顺序可能错乱。实现时要防重入、合并请求或忽略过期响应，否则界面可能出现来回闪烁的“回弹”现象。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["state", "toast", "undo"],
    },
  ],
  en: {
    quote:
      "Waiting half a second for the server before a like or checkbox lights up feels sluggish—but if I update immediately, what happens if the request fails?",
    tagline:
      "An interaction pattern that updates the interface immediately as if the server request succeeded, then rolls back and notifies the user if the background request fails.",
    desc: "When liking a post, bookmarking an item, or toggling a task, the UI switches state right away so it feels responsive; if the server returns an error 400ms later, the UI restores the previous state and count and shows an error toast. Optimistic UI fits frequent, reversible, low-risk actions—never payments, permanent deletion, or limited-stock purchases that require server confirmation first.",
    demo: '<div class="fe-mini fe-opt-mini"><div class="fe-opt-mini-row is-on"><i class="fe-opt-mini-chk">✓</i><span>Mobile safe-area audit</span><b class="fe-opt-mini-star">★ 129</b><em class="fe-opt-mini-ms">0ms</em></div><div class="fe-opt-mini-row"><i class="fe-opt-mini-chk"></i><span>Dark-mode contrast check</span><b class="fe-opt-mini-star">☆ 84</b></div><div class="fe-opt-mini-alert"><span>✕ 500 error</span><em>Rolled back → ★ 128</em></div></div>',
    learning: {
      assumes: "You have clicked like, favorite, or checkbox controls in web apps.",
      outcome:
        "Decide which actions fit optimistic UI versus server-first confirmation, and test rollback behavior by simulating a failed request.",
    },
    distinctions: [
      {
        targetId: "state",
        label: "State",
        text: "{c:state} is the data currently held and rendered by the UI. {c:optimistic-ui} is a strategy for updating that state around network requests: apply immediately, sync asynchronously, and roll back on error.",
      },
      {
        targetId: "skeleton",
        label: "Skeleton",
        text: "A {c:skeleton} holds layout shape while initial data has not arrived yet. {c:optimistic-ui} previews the expected result of a user mutation before the server replies.",
      },
    ],
    lessonPractice: {
      title:
        "In an online store app, which action should NOT use optimistic UI to show a completed state before the server responds?",
      options: [
        {
          id: "payment-checkout",
          label:
            "Submitting checkout payment and jumping to Order Confirmed before gateway approval",
          feedback:
            "Correct. Charging a card, reserving stock, and finalizing an order are high-risk actions that must wait for real server confirmation.",
          correct: true,
        },
        {
          id: "toggle-wishlist",
          label:
            "Toggling the heart wishlist icon on a product card while syncing in the background",
          feedback:
            "Favoriting an item is frequent, low-risk, and trivial to roll back on failure, making it an ideal fit for optimistic UI.",
          correct: false,
        },
        {
          id: "mark-notice-read",
          label:
            "Marking a regular notification as read and restoring its badge if the request fails",
          feedback:
            "Marking a notice as read is reversible and low-risk; with rollback on error, optimistic UI works well here.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add optimistic UI to the favorite and task-checkbox controls: update the visual state and count immediately on click while sending the request in the background, and if the request fails or times out, roll back cleanly to the prior state with an error toast. Keep payment and account deletion waiting for server confirmation. Verify both a 200 success and a simulated 500 error rollback.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Click Star to compare wait-for-server vs optimistic UI on success and failure",
        visualKind: "optimistic-ui",
      },
      {
        type: "plain-explanation",
        title: "Two rules that make optimistic UI safe",
        items: [
          {
            title: "Snapshot prior state and always roll back on error",
            text: "Capture the previous state before applying the optimistic change. If the request fails, never leave a fake active state on screen alongside an error toast—restore the previous state and count cleanly.",
          },
          {
            title: "Match the pattern to action risk",
            text: "Likes, bookmarks, checkboxes, and reordering are frequent, reversible, and high-success—ideal for optimistic UI. Payments, role changes, approvals, and permanent deletes must show a pending state until the server confirms.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Watch out for rapid repeated clicks",
        text: "If a user clicks Star twice within a second, out-of-order responses can overwrite the latest intent and make the button flicker. Disable re-entry while pending, queue mutations, or ignore stale responses.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["state", "toast", "undo"],
      },
    ],
  },
});
