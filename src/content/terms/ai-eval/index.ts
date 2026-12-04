import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "ai-eval",
  name: "AI Eval",
  cn: "AI 评测",
  cat: "请求与输出",
  detailKind: "ai-concept",
  aliases: ["Eval", "Evals", "模型评测", "评测集", "AI Evaluation"],
  quote: "我改了提示词，自己试聊两条觉得顺眼就上线了，怎么用户一用反而错得更多？",
  tagline: "用固定的真实样例集和明确评判标准，批量对比提示词、模型或工作流改动前后效果的方法",
  desc: "给客服工单分类改提示词，或准备换成更便宜的模型时，AI 评测会把同一批包含常规与边界情况的样例重新跑一遍，统计通过率和新增错例。评测通过率升高只代表在这批样例上表现更好，不能替代持续补入线上真实错例。",
  learning: {
    assumes: "修改过提示词或切换过模型，发现改好一个问题有时会把另一个原本正常的场景改坏。",
    outcome: "能在改提示词或换模型前准备固定样例与通过标准，对比改动前后的退化与收益。",
  },
  distinctions: [
    {
      label: "单元测试",
      targetId: "unit-test",
      text: "{c:unit-test} 校验确定性函数在给定输入下是否返回完全一致的值；{c:ai-eval} 面对允许表达变化的大模型输出，用固定样例集与规则或评分标准统计整体通过率和错误类型。",
    },
    {
      label: "质量门禁",
      targetId: "quality-gate",
      text: "{c:quality-gate} 决定一次改动能否合并或发布；{c:ai-eval} 产出模型效果与退化数据，可以作为门禁中的一项验收依据。",
    },
  ],
  prerequisites: ["prompt", "structured-output"],
  references: [
    {
      title: "Evaluation 指南",
      title_en: "Evaluation best practices",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/guides/evals",
    },
    {
      title: "编写与运行 AI 测试评测",
      title_en: "Develop tests and evaluations",
      source: "Anthropic",
      url: "https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests",
    },
  ],
  lessonPractice: {
    title:
      "你改写了退款工单分类提示词，并换了一个更便宜的模型。上线前怎样验证这次改动没有把原本正常的工单改坏？",
    options: [
      {
        id: "run-fixed-eval-set",
        label: "用包含常见与边界场景的同一批固定工单跑新旧版本，对比通过率与错例",
        correct: true,
        feedback: "对。固定样例集和统一评判标准才能暴露“修好新问题却改坏旧场景”的隐性退化。",
      },
      {
        id: "manual-spot-check",
        label: "现场手输两条最常见的退款问题，只要回答通顺就直接上线",
        correct: false,
        feedback: "只试两条常规输入样本太少，很难发现缺订单号、多商品退货等边界场景是否退化。",
      },
      {
        id: "ask-model-to-rate-itself",
        label: "把新提示词发给模型，让它自己评估改动后准确率有没有提高",
        correct: false,
        feedback: "模型对提示词的口头自评不是真实运行结果，必须拿实际样例输出对照标准逐条核验。",
      },
    ],
    en: {
      title:
        "You rewrote the refund-ticket classification prompt and switched to a cheaper model. How should you verify before launch that existing ticket types did not break?",
      options: [
        {
          id: "run-fixed-eval-set",
          label:
            "Run both versions on the same fixed set of normal and edge tickets and compare failures",
          correct: true,
          feedback:
            "Correct. A fixed dataset with consistent grading reveals hidden regressions where a fix breaks previously passing cases.",
        },
        {
          id: "manual-spot-check",
          label: "Type two common refund messages by hand and ship if both replies look smooth",
          correct: false,
          feedback:
            "Two casual spot checks are too narrow to catch regressions on missing order IDs or multi-item edge cases.",
        },
        {
          id: "ask-model-to-rate-itself",
          label: "Paste the new prompt to the model and ask whether accuracy improved",
          correct: false,
          feedback:
            "A model's self-assessment of a prompt is not measured evidence; real outputs must be graded against test cases.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "在切换更便宜的模型之前，请先帮我建一个包含 15 条真实工单（含正常、缺信息、情绪激动和边界多商品）的固定 AI 评测脚本，用明确的字段与分类规则自动判定通过与否。分别跑当前版本和新版本，把总通过率和每条新增错例列出来给我看。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Before switching to a cheaper model, build a fixed AI eval script with 15 realistic tickets covering normal, missing-info, upset-user, and multi-item edge cases, graded by explicit field and label rules. Run both the current and candidate setups and report overall pass rates plus every newly failed case.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-ai-eval">\n    <div class="aic-ev-head"><small>固定评测集 · 4 条样例</small><b>v1 提示词 → v2 改动</b></div>\n    <ul class="aic-ev-cases"><li><span>常规退款</span><b class="ok">通过 → 通过</b></li><li><span>缺订单号</span><b class="fail">通过 → 退化</b></li><li><span>多商品部分退</span><b class="ok">失败 → 通过</b></li></ul>\n    <div class="aic-foot">先跑同一批样例，再决定是否上线</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么试聊两条没问题，一跑固定评测集就露馅？",
      visualKind: "ai-eval",
    },
    {
      type: "plain-explanation",
      title: "一套实用的小型评测只要三样东西",
      items: [
        {
          title: "固定的代表性样例",
          text: "从真实用户问题和历史翻车记录里收集输入，既包含常见场景，也包含缺字段、口语化或矛盾输入等边界样例。",
        },
        {
          title: "可复现的评判方式",
          text: "能用代码检查格式、标签和引用时优先用确定性规则；开放文本再配清晰的评分细则或人工抽检。",
        },
        {
          title: "改动前后同口径对比",
          text: "每次只改一个变量（如提示词或模型），在完全相同的样例集上对比通过率与具体退化案例。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "评测分数高不等于线上零失误",
      text: "如果样例只覆盖简单例子、或为了凑分数反复针对评测集硬写特例，评测就会失真。线上出现新的误判后，要持续把真实错例补进评测集。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["temperature", "guardrail", "regression-test"],
    },
  ],
  en: {
    quote:
      "I edited the prompt, tried two chats that looked great, and shipped it. Why are users hitting more errors now?",
    tagline:
      "A method that runs a fixed set of real test cases with clear grading criteria to measure prompt, model, or workflow changes",
    desc: "Before editing a ticket-routing prompt or moving to a cheaper model, an AI eval runs the same mix of normal and edge-case inputs and compares pass rates and new failures. A higher score only reflects that dataset and still needs real production failure cases added over time.",
    learning: {
      assumes:
        "You have tweaked a prompt or switched models and seen one fix accidentally break another scenario.",
      outcome:
        "You can define a fixed case set and grading criteria to compare regressions and gains before shipping.",
    },
    distinctions: [
      {
        label: "Unit test",
        targetId: "unit-test",
        text: "{c:unit-test} verifies deterministic code returns one exact output for a given input; {c:ai-eval} grades variable model outputs across a fixed case set using rules or rubrics to track pass rates and failure modes.",
      },
      {
        label: "Quality gate",
        targetId: "quality-gate",
        text: "{c:quality-gate} decides whether a change is allowed to merge or ship; {c:ai-eval} produces the model-quality and regression evidence that a gate can check.",
      },
    ],
    demo: '\n  <div class="ai-card-visual ai-card-ai-eval">\n    <div class="aic-ev-head"><small>Fixed eval set · 4 cases</small><b>Prompt v1 → v2 edit</b></div>\n    <ul class="aic-ev-cases"><li><span>Standard refund</span><b class="ok">Pass → Pass</b></li><li><span>Missing order ID</span><b class="fail">Pass → Regressed</b></li><li><span>Partial return</span><b class="ok">Fail → Pass</b></li></ul>\n    <div class="aic-foot">Compare on the same dataset before shipping</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Why do two casual checks miss regressions that a fixed eval catches?",
        visualKind: "ai-eval",
      },
      {
        type: "plain-explanation",
        title: "Three pieces of a practical starter eval",
        items: [
          {
            title: "A fixed, realistic dataset",
            text: "Collect real user inputs and past failures, mixing everyday requests with missing fields, slang, and tricky edge cases.",
          },
          {
            title: "Repeatable grading rules",
            text: "Use deterministic code checks whenever you verify labels, schemas, or citations; pair open-ended prose with explicit rubrics or human review.",
          },
          {
            title: "Before-and-after comparison",
            text: "Change one variable at a time—such as prompt wording or model choice—and compare overall pass rate plus every newly broken case.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "A high eval score does not prove zero production errors",
        text: "If cases are too easy or you overfit the prompt to a tiny test set, scores become misleading. Keep feeding real production mistakes back into the eval set.",
      },
      {
        type: "learning-path",
        title: "What to learn next",
        ids: ["temperature", "guardrail", "regression-test"],
      },
    ],
  },
});
