import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "regex",
  name: "Regex",
  cn: "正则表达式",
  cat: "数据与验证",
  aliases: ["正则表达式", "Regex", "正则"],
  tagline: "用一串符号描述要匹配的文字，可用于查找或限制输入格式",
  desc: "在输入框限制文本格式或查找某类内容时，正则表达式用符号描述要匹配的文字，例如 \\d 代表数字、+ 代表一个以上。本页用 JavaScript 正则校验纯数字文本；匹配通过只说明符合这条文字规则，不代表手机号、邮箱等业务信息有效。",
  quote: "AI 给了一段正则，我看不懂该不该用？",
  references: [
    {
      title: "JavaScript 正则表达式指南",
      title_en: "Regular expressions",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions",
    },
  ],
  learning: {
    assumes: "见过表单校验提示，或 AI 回复里出现正则。",
    outcome: "拿到一段常见正则，能说出它接受什么、拒绝什么，并判断是否够用。",
  },
  distinctions: [
    {
      label: "通配符",
      text: "文件名里的通配符常用 *、? 表示一段或一个字符；它与正则不是同一套规则。正则能描述“几位数字后跟一个 @”这样的文字结构。",
    },
    {
      label: "数据校验规则",
      text: "业务校验规则是“必须选同意条款”这类判断；正则只负责文字模式的匹配，不管业务含义。",
    },
  ],
  lessonPractice: {
    title: "AI 用 /^\\d+$/ 限制一个文本字段。这段正则接受什么？",
    options: [
      {
        id: "digits-only",
        label: "只接受一个或多个数字，字母和符号都不匹配",
        correct: true,
        feedback:
          "对。\\d 是数字，+ 是一个以上；这条规则检查文字是否全为数字，不判断它是否符合业务要求。",
      },
      {
        id: "phone-valid",
        label: "通过就代表这是有效手机号",
        correct: false,
        feedback: "它只检查文本是否由数字组成；手机号还需按目标地区和业务规则判断。",
      },
      {
        id: "any-text",
        label: "接受任何文字",
        correct: false,
        feedback: "开头的 ^ 和结尾的 $ 要求输入符合整条模式，不是任意文字。",
      },
    ],
    en: {
      title: "AI uses /^\\d+$/ to constrain a text field. What does this regex accept?",
      options: [
        {
          id: "digits-only",
          label: "One or more digits only; letters and symbols do not match",
          correct: true,
          feedback:
            "Correct. \\d is a digit and + means one or more; this checks digit-only text, not its business meaning.",
        },
        {
          id: "phone-valid",
          label: "A match means this is a valid phone number",
          correct: false,
          feedback:
            "It only checks whether the text contains digits; phone validity depends on the region and business rules.",
        },
        {
          id: "any-text",
          label: "Any text at all",
          correct: false,
          feedback:
            "The leading ^ and trailing $ require the input to fit the whole pattern, not arbitrary text.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用 /^\\d+$/ 限制只含数字的文本字段，并给出纯数字、含字母、含空格和空值的验收用例。逐个运行，确认通过和拒绝结果符合这条规则；不要把它说成手机号有效性校验。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use /^\\d+$/ to constrain a numeric-text field. Test digits, letters, spaces, and empty input; confirm the pass and reject results match the rule. Do not present it as phone-number validation.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-regex">\n    <div class="aic-regex-pattern"><small>JavaScript · 文本规则</small><code>/^\\d+$/</code></div>\n    <div class="aic-regex-cases">\n      <span class="ok">48120 <i>通过</i></span>\n      <span class="fail">+86 138 <i>拒绝</i></span>\n      <span class="fail">abc <i>拒绝</i></span>\n    </div>\n    <div class="aic-foot">看输入例子，核对它接受和拒绝什么</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一段正则：点几个输入，看通过还是拒绝",
      visualKind: "regex",
    },
    {
      type: "plain-explanation",
      title: "读正则看三件事",
      items: [
        {
          title: "常见符号的含义",
          text: "本例里 \\d 是一位数字，+ 是一个以上；^ 和 $ 是模式的起止标记；方括号可以列可选字符。",
        },
        {
          title: "拿真实输入去试",
          text: "判断一段正则够不够用，把符合和不符合的边界输入都试一遍，例如纯数字、带符号和空值。",
        },
        {
          title: "校验要覆盖拒绝情况",
          text: "只测通过的用例不算验收；带空格、字母、空值等该拒绝的输入，也要确认结果。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "本页示例是 JavaScript 正则；其他语言或工具的语法可能有差异。匹配通过只代表符合这条文字规则，不等于手机号、邮箱等业务信息有效。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["data-validation", "form", "field"],
    },
  ],
  en: {
    quote: "AI gave me a regex I cannot read. Should I use it?",
    tagline: "A notation for describing text to match, search, or constrain",
    desc: "A regular expression describes text patterns for matching, searching, or constraining an input, such as \\d for digits and + for one or more. This page uses JavaScript regex syntax to constrain a numeric-text field; a match only means the text fits this rule, not that a phone number or email is valid.",
    learning: {
      assumes: "You have seen form validation messages, or regexes in AI replies.",
      outcome:
        "Given a common regex, you can say what it accepts and rejects, and judge whether it is sufficient.",
    },
    distinctions: [
      {
        label: "Wildcard",
        text: "Filename wildcards often use * and ? to stand for a string or one character; that is a different rule system from regex. A regex can describe structures such as digits followed by an @.",
      },
      {
        label: "Validation rule",
        text: "A business validation rule is a judgment like must agree to terms; a regex only matches text patterns and knows nothing about business meaning.",
      },
    ],
    lessonPractice: {
      title: "AI uses /^\\d+$/ to constrain a text field. What does this regex accept?",
      options: [
        {
          id: "digits-only",
          label: "One or more digits only; letters and symbols do not match",
          correct: true,
          feedback:
            "Correct. \\d is a digit and + means one or more; this checks digit-only text, not its business meaning.",
        },
        {
          id: "phone-valid",
          label: "A match means this is a valid phone number",
          correct: false,
          feedback:
            "It only checks whether the text contains digits; phone validity depends on the region and business rules.",
        },
        {
          id: "any-text",
          label: "Any text at all",
          correct: false,
          feedback:
            "The leading ^ and trailing $ require the input to fit the whole pattern, not arbitrary text.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Use /^\\d+$/ to constrain a numeric-text field. Test digits, letters, spaces, and empty input; confirm the pass and reject results match the rule. Do not present it as phone-number validation.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-regex">\n    <div class="aic-regex-pattern"><small>JavaScript · text pattern</small><code>/^\\d+$/</code></div>\n    <div class="aic-regex-cases">\n      <span class="ok">48120 <i>Pass</i></span>\n      <span class="fail">+86 138 <i>Reject</i></span>\n      <span class="fail">abc <i>Reject</i></span>\n    </div>\n    <div class="aic-foot">Test examples to see what it accepts and rejects</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "One regex: click inputs and see pass or reject",
        visualKind: "regex",
      },
      {
        type: "plain-explanation",
        title: "Three things to read in a regex",
        items: [
          {
            title: "Common symbol meanings",
            text: "In this example, \\d is one digit and + means one or more; ^ and $ mark the pattern's boundaries; brackets can list allowed characters.",
          },
          {
            title: "Test it with real inputs",
            text: "To judge whether a regex fits, test both matching and non-matching boundary inputs, such as digits, symbols, and empty values.",
          },
          {
            title: "Acceptance must cover rejects",
            text: "Testing only passing cases is not acceptance; confirm results for inputs that should be rejected, including spaces, letters, and empty values.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "This example uses JavaScript regex syntax; other languages and tools can differ. A match only means the text fits this pattern, not that a phone number, email, or other business value is valid.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["data-validation", "form", "field"],
      },
    ],
  },
  prerequisites: ["data-validation"],
});
