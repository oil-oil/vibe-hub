import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "guardrail",
  name: "Guardrail",
  cn: "安全护栏",
  cat: "权限与运行",
  detailKind: "ai-concept",
  aliases: ["Guardrails", "AI 护栏", "输入输出护栏", "内容护栏"],
  quote: "我已经在系统提示词里写了“不要泄露手机号、不要随便答应退款”，为什么还要另加一层护栏？",
  tagline:
    "设在模型输入之前与输出之后、独立于模型自由生成的规则或检查层，用于拦截、脱敏或改道越界内容",
  desc: "在线客服应用把用户消息发给模型前，输入护栏可以先识别并脱敏身份证号、手机号；模型生成答复后，输出护栏再检查是否出现未授权赔偿承诺或内部密钥格式，命中就替换为兜底回复。护栏能减少风险，但规则过严会误拦正常请求，过松仍可能漏放。",
  learning: {
    assumes: "知道应用会给模型写系统提示词，但模型仍可能被诱导或说出不该说的话。",
    outcome: "能把隐私脱敏和业务红线放到模型外部的输入输出护栏，并约定触发后的兜底处理。",
  },
  distinctions: [
    {
      label: "沙箱",
      targetId: "sandbox",
      text: "{c:sandbox} 限制代码或命令能访问的操作系统、文件与网络范围；{c:guardrail} 检查送进模型的输入文本和模型返回的内容或动作是否符合安全与业务规则。",
    },
    {
      label: "人在回路",
      targetId: "human-in-the-loop",
      text: "{c:human-in-the-loop} 在关键节点暂停并把决定权交给真人；{c:guardrail} 按预设规则或分类器自动拦截、脱敏或改道，两者常配合使用。",
    },
  ],
  prerequisites: ["system-prompt", "prompt-injection"],
  references: [
    {
      title: "Guardrails 指南",
      title_en: "Guardrails",
      source: "OpenAI Agents SDK",
      url: "https://openai.github.io/openai-agents-js/guides/guardrails/",
    },
    {
      title: "OWASP LLM 应用十大风险",
      title_en: "OWASP Top 10 for LLM Applications",
      source: "OWASP Gen AI Security Project",
      url: "https://genai.owasp.org/llm-top-10/",
    },
  ],
  lessonPractice: {
    title:
      "你们的客服机器人绝不允许向用户泄露内部 API 密钥，也不能在未核实订单时承诺全额退款。哪种防护设计更可靠？",
    options: [
      {
        id: "external-input-output-guardrails",
        label: "保留清晰提示词，同时在模型外部增加输入脱敏与输出规则拦截及兜底回复",
        correct: true,
        feedback:
          "对。把硬性红线放到模型外部的代码或检查层，即使模型输出跑偏也能在展示给用户前拦住。",
      },
      {
        id: "stronger-system-prompt-only",
        label: "把系统提示词里的禁止事项改成全大写并重复三遍，不增加外部代码检查",
        correct: false,
        feedback:
          "系统提示词仍是软性指引，遇到提示词注入或长对话漂移时模型仍可能违背，不能替代外部检查。",
      },
      {
        id: "lower-temperature-zero",
        label: "把模型的温度参数调到最低，靠降低随机性来防止任何越界输出",
        correct: false,
        feedback:
          "降低温度只让输出更集中，并不提供安全边界，模型在低温度下同样可能输出敏感内容或越权承诺。",
      },
    ],
    en: {
      title:
        "Your support bot must never expose internal API keys or promise a full refund before an order is verified. Which safeguard design is more reliable?",
      options: [
        {
          id: "external-input-output-guardrails",
          label:
            "Keep clear prompts and add external input redaction plus output checks with safe fallbacks",
          correct: true,
          feedback:
            "Correct. Enforcing hard limits in code or checkers outside the model stops risky outputs before they reach the user.",
        },
        {
          id: "stronger-system-prompt-only",
          label:
            "Repeat the forbidden rules in all caps inside the system prompt without extra checks",
          correct: false,
          feedback:
            "System prompts remain soft guidance and can still be bypassed by prompt injection or long-context drift.",
        },
        {
          id: "lower-temperature-zero",
          label:
            "Set model temperature to its minimum so reduced randomness prevents policy violations",
          correct: false,
          feedback:
            "Lower temperature reduces sampling variation but does not enforce safety or business boundaries.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给客服对话接口加上输入和输出两层安全护栏：输入前先脱敏手机号与身份证号，输出后用确定性规则检查是否包含密钥前缀或未核实的赔偿承诺；命中时不要把原回复发给用户，而是返回统一兜底提示并记录拦截原因。请用正常咨询、含隐私输入和越界输出三条用例验证。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add input and output guardrails around the support chat endpoint: redact phone and ID numbers before calling the model, and check responses with deterministic rules for secret prefixes or unverified refund promises. When triggered, return a safe fallback reply and log the reason. Verify with normal, PII-input, and over-promising-output test cases.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-guardrail">\n    <div class="aic-gr-lane"><span class="gate-in"><small>输入护栏</small><em>脱敏</em></span><i>→</i><b>模型</b><i>→</i><span class="gate-out"><small>输出护栏</small><em>拦截</em></span></div>\n    <div class="aic-gr-result"><small>命中越权退款承诺</small><strong class="fail">拦截原回复 · 切换兜底文案</strong></div>\n    <div class="aic-foot">把业务红线设在模型外面，不只靠提示词</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "输入护栏和输出护栏分别拦在什么位置？",
      visualKind: "guardrail",
    },
    {
      type: "plain-explanation",
      title: "为什么硬红线要放在模型外面",
      items: [
        {
          title: "输入护栏先清洗和挡流",
          text: "在请求进入模型之前，先过滤敏感隐私、明显越权指令或超范围主题，既保护数据也省去无效调用。",
        },
        {
          title: "输出护栏把好最后一关",
          text: "模型返回后先检查是否泄露密钥、违背业务权限或格式异常，确认安全后再展示给用户或触发后续工具。",
        },
        {
          title: "命中后要有明确兜底",
          text: "拦截不是直接报 500 报错；要给用户自然的安全提示、转人工入口，并在日志里留下拦截原因方便排查误伤。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "护栏要在漏拦与误伤之间持续校准",
      text: "安全护栏无法保证拦截每一种新型攻击；规则写得太死还可能把正常咨询误判拦截。上线后要持续抽查拦截日志，并结合最小工具权限和人工审批形成多层防护。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["permission-mode", "structured-output", "ai-eval"],
    },
  ],
  en: {
    quote:
      "I already told the system prompt not to leak phone numbers or promise refunds. Why do I still need guardrails?",
    tagline:
      "An independent rule or checker layer placed before model input and after model output to block, redact, or reroute unsafe content",
    desc: "Before a support app sends a user message to a model, an input guardrail can redact phone or ID numbers; after the model replies, an output guardrail checks for secret formats or unapproved refund promises and swaps in a fallback reply. Guardrails reduce risk, yet overly strict rules cause false blocks while loose rules still miss edge cases.",
    learning: {
      assumes:
        "You know apps give models a system prompt, yet models can still be steered or say things they should not.",
      outcome:
        "You can place privacy redaction and business red lines in external input/output guardrails with explicit fallback behavior.",
    },
    distinctions: [
      {
        label: "Sandbox",
        targetId: "sandbox",
        text: "{c:sandbox} isolates which OS resources, files, and networks code or commands can reach; {c:guardrail} inspects model inputs and outputs against safety and business rules.",
      },
      {
        label: "Human-in-the-loop",
        targetId: "human-in-the-loop",
        text: "{c:human-in-the-loop} pauses at critical moments for a person to decide; {c:guardrail} automatically blocks, redacts, or reroutes using rules or classifiers, and both often work together.",
      },
    ],
    demo: '\n  <div class="ai-card-visual ai-card-guardrail">\n    <div class="aic-gr-lane"><span class="gate-in"><small>Input gate</small><em>Redact</em></span><i>→</i><b>Model</b><i>→</i><span class="gate-out"><small>Output gate</small><em>Block</em></span></div>\n    <div class="aic-gr-result"><small>Unapproved refund caught</small><strong class="fail">Block draft · Send fallback</strong></div>\n    <div class="aic-foot">Enforce hard limits outside the model</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Where do input and output guardrails sit around a model call?",
        visualKind: "guardrail",
      },
      {
        type: "plain-explanation",
        title: "Why hard red lines belong outside the model",
        items: [
          {
            title: "Input guardrails filter early",
            text: "Before text reaches the model, redact personal data or block out-of-scope and abusive requests to protect privacy and save calls.",
          },
          {
            title: "Output guardrails inspect before delivery",
            text: "Check the model's reply for secret patterns, policy violations, or broken structure before showing it to users or triggering actions.",
          },
          {
            title: "Define clear fallback behavior",
            text: "A block should not crash with a raw error; return a calm fallback or handoff path and log why the guardrail fired.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Guardrails balance missed risks against false blocks",
        text: "No guardrail catches every novel attack, and overly rigid rules can block valid user questions. Review blocked logs regularly and pair guardrails with least-privilege tools and human approval.",
      },
      {
        type: "learning-path",
        title: "What to learn next",
        ids: ["permission-mode", "structured-output", "ai-eval"],
      },
    ],
  },
});
