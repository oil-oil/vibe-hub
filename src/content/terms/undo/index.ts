import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "undo",
  name: "Undo",
  cn: "撤销",
  cat: "网页基础",
  aliases: ["撤回", "回退一步", "Ctrl+Z"],
  tagline: "撤销是把刚做的一步操作原样退回去——删错的东西按 Ctrl+Z 就回来，不用重做。",
  desc: "例如在表格里删错了一行，按 Ctrl+Z（Mac 上是 Cmd+Z），刚才消失的那行原样回来。撤销恢复的是「你动手之前的状态」，所以比重新手打快得多，也不会引入新错误。它有边界：通常只能退回最近几步，刷新或关掉页面后历史就没了——真正要紧的删除还是应该有确认。",
  quote: "这个改动不对，把这一步撤销掉，回到我动手之前的样子。",
  references: [
    {
      title: "撤销、重做与历史记录",
      title_en: "Undo, redo and the history stack",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Undo#Undo_and_redo",
    },
  ],
  learning: {
    assumes: "在任何编辑器里用过 Ctrl+Z 撤销打字。",
    outcome: "知道撤销恢复的是操作前的原样、和「重新做一遍」不同，并了解它退不回关掉页面之前。",
  },
  lessonPractice: {
    title: "表格里删错了一条报价记录，下面哪个做法找回它最快、最不容易出错？",
    options: [
      {
        id: "ctrl-z",
        label: "立刻按 Ctrl+Z 撤销删除",
        correct: true,
        feedback:
          "对。撤销把刚发生的一步原样退回，删掉的记录按原来的样子回来——比重打快，也不会引入新错误。",
      },
      {
        id: "retype",
        label: "凭记忆重新新建一条一样的",
        correct: false,
        feedback: "重打是新建一条，金额和日期可能记错；撤销恢复的才是原来那条。",
      },
      {
        id: "refresh",
        label: "刷新页面让删除失效",
        correct: false,
        feedback: "刷新不会撤销操作，反而可能把撤销历史清掉——这一步做完就真的退不回了。",
      },
    ],
    en: {
      title: "You deleted the wrong quote row. Which way recovers it fastest and most safely?",
      options: [
        {
          id: "ctrl-z",
          label: "Press Ctrl+Z right away to undo the delete",
          correct: true,
          feedback:
            "Correct. Undo rolls back the last step exactly as it was—faster than retyping and free of new mistakes.",
        },
        {
          id: "retype",
          label: "Recreate an identical record from memory",
          correct: false,
          feedback:
            "Retyping creates a new record and risks misremembering; undo restores the original one.",
        },
        {
          id: "refresh",
          label: "Refresh the page to cancel the delete",
          correct: false,
          feedback:
            "Refreshing does not undo anything and may wipe the undo history—after that there is no way back.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给表格的删除操作加撤销：删错一条后按 Ctrl+Z 能原样恢复，不用重新填。删除本身仍然先弹确认。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add undo to the table's delete action: Ctrl+Z restores a wrongly deleted row exactly as it was. Keep the confirmation dialog before deleting as well.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-undo-card"><span>输入 ✓</span><span>删除 ✗</span><span class="ok">撤销 ⟲ ✓</span><b>退回动手之前的样子</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "删掉一行，再撤销回来",
      visualKind: "undo",
    },
    {
      type: "plain-explanation",
      title: "撤销记住的是什么",
      items: [
        {
          title: "操作前的样子",
          text: "每做一步，撤销历史就存一份「动手前」的快照。按撤销时恢复的是那份原样，不是重新生成。",
        },
        {
          title: "和重做是一对",
          text: "撤销退一步，重做（Ctrl+Shift+Z 或 Ctrl+Y）把退掉的那步再做回来。两者共用同一条历史。",
        },
        {
          title: "历史有限度",
          text: "通常只保留最近若干步，刷新或关闭页面就清空。依赖撤销兜底之前，要紧的操作还是先确认。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "撤销和「重新创建」不同：撤销恢复原来那条（连 ID 和时间都一样），重新创建是一条新记录。撤销和回滚（Rollback）也不同：回滚退的是整个版本（比如部署回到上一版），撤销退的是你的一步操作。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["popconfirm", "crud"],
    },
  ],
  en: {
    quote:
      "This change is wrong—undo it and put things back the way they were before I touched them.",
    tagline:
      "Undo rolls your last action back exactly as it was—Ctrl+Z brings the wrongly deleted row back, no retyping.",
    desc: "Press Ctrl+Z (Cmd+Z on Mac) to step backward, and redo to step forward again if you go too far. It has limits: usually only the last several steps, and the history is gone after refresh or close—important deletions still deserve a confirmation rather than relying on undo.",
    learning: {
      assumes: "You have pressed Ctrl+Z to undo typing in any editor.",
      outcome:
        "You know undo restores the original state rather than recreating it, and that it cannot reach back past a page refresh.",
    },
    lessonPractice: {
      title: "You deleted the wrong quote row. Which way recovers it fastest and most safely?",
      options: [
        {
          id: "ctrl-z",
          label: "Press Ctrl+Z right away to undo the delete",
          correct: true,
          feedback:
            "Correct. Undo rolls back the last step exactly as it was—faster than retyping and free of new mistakes.",
        },
        {
          id: "retype",
          label: "Recreate an identical record from memory",
          correct: false,
          feedback:
            "Retyping creates a new record and risks misremembering; undo restores the original one.",
        },
        {
          id: "refresh",
          label: "Refresh the page to cancel the delete",
          correct: false,
          feedback:
            "Refreshing does not undo anything and may wipe the undo history—after that there is no way back.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add undo to the table's delete action: Ctrl+Z restores a wrongly deleted row exactly as it was. Keep the confirmation dialog before deleting as well.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Delete a row, then undo it back",
        visualKind: "undo",
      },
      {
        type: "plain-explanation",
        title: "What undo remembers",
        items: [
          {
            title: "The state before the action",
            text: 'Each step stores a "before" snapshot; pressing undo restores that original rather than regenerating it.',
          },
          {
            title: "Paired with redo",
            text: "Undo steps back, redo (Ctrl+Shift+Z or Ctrl+Y) re-applies the undone step. Both share one history.",
          },
          {
            title: "History is finite",
            text: "Usually only recent steps survive, and refresh or close clears it. Critical actions still deserve confirmation first.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'Undo is not "recreate": it restores the original record, ID and timestamps included, while recreating makes a new one. It also differs from rollback, which reverts a whole version such as a deployment. The same applies to working with AI—"undo this step" beats "make a new one" on both speed and safety.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["popconfirm", "crud"],
      },
    ],
    demo: '<div class="wf-card wf-undo-card"><span>Type ✓</span><span>Delete ✗</span><span class="ok">Undo ⟲ ✓</span><b>back to the way it was</b></div>',
    distinctions: [
      {
        targetId: "rollback",
        label: "Rollback",
        text: "{c:rollback} reverts a whole version, like a deployment; {c:undo} reverts your single last action.",
      },
      {
        targetId: "popconfirm",
        label: "Popconfirm",
        text: "{c:popconfirm} prevents a risky action before it happens; {c:undo} rescues it right after.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "rollback",
      label: "回滚",
      text: "{c:rollback} 退的是整个版本（比如部署回上一版）；{c:undo} 退的是你刚做的一步操作。",
    },
    {
      targetId: "popconfirm",
      label: "气泡确认框",
      text: "{c:popconfirm} 在动手之前拦住风险操作；{c:undo} 在动手之后把结果救回来。",
    },
  ],
  prerequisites: ["crud"],
});
