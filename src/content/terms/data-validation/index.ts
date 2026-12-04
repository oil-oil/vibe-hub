import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "data-validation",
  name: "Validation",
  cn: "数据校验",
  cat: "接口与数据",
  tagline: "数据校验是在使用输入前检查其格式、范围和业务规则的步骤",
  desc: "例如，必填项可在用户离开字段时提示，跨字段规则通常在提交时统一检查。前端提示帮助用户及时纠正，但可能被绕过；后端仍须重新校验并返回具体字段错误。",
  quote: "用户乱填也能提交成功，怎么在保存之前先拦住？",
  references: [
    {
      title: "客户端表单验证",
      title_en: "Client-side form validation",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation",
    },
    {
      title: "帮助用户在表单中输入正确的数据",
      title_en: "Help users enter the right data in forms",
      source: "web.dev",
      url: "https://web.dev/learn/forms/validation",
    },
  ],
  demo: '<div class="val-demo">\n    <div class="val-form">\n      <label class="ok"><span>邮箱</span><b>oil@example.com</b><i>✓</i></label>\n      <label class="bad"><span>年龄</span><b>0</b><i>✕ 须为 1–120</i></label>\n      <label class="ok"><span>角色</span><b>user</b><i>✓</i></label>\n    </div>\n    <div class="val-gate"><small>后端规则</small><strong>有一处不通过就不写入</strong></div>\n  </div>',
  use: [
    {
      t: "在后端检查<b>类型、必填、范围、长度和允许值</b>",
      m: "val-use-rules",
    },
    {
      t: "返回字段级错误，让前端知道该在输入框旁提示什么",
      m: "val-use-field",
    },
    {
      t: "先校验，再执行业务和数据库写入",
      m: "val-use-before-write",
    },
    {
      t: "尽量使用框架的 schema 校验能力，规则集中在一处",
      m: "val-use-schema",
    },
  ],
  dont: [
    {
      t: "只做前端校验：请求可以绕过页面直接发到接口",
      m: "val-dont-client",
      bad: true,
    },
    {
      t: "校验失败仍按成功结果返回：状态码和响应体应遵守 API 约定，前端也要解析业务结果",
      m: "val-dont-200",
      bad: true,
    },
    {
      t: "把技术堆栈和数据库报错原样展示给用户",
      m: "val-dont-raw",
      bad: true,
    },
    {
      t: "在用户不知情时修正关键输入，例如把负价格自动改成正数",
      m: "val-dont-fix",
      bad: true,
    },
  ],
  scenes: ["注册邮箱和密码", "创建商品价格", "文章标题长度", "API 请求体 schema"],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>注册校验</span><b>在字段旁说明怎样修改</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>邮箱</span><b>oil@</b></label><label class="foundation-ui-field error"><span>密码</span><b>••••</b></label><span class="foundation-ui-action blue">创建账号</span></div></div>\n  <div class="foundation-scene-ui-foot">邮箱格式不完整 · 密码至少 8 位</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>商品价格</span><b>拒绝不合理数值</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>售价</span><b>-19.90</b></label><div class="foundation-boxes"><span class="foundation-box red"><small>校验结果</small><b>价格必须大于 0</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>文章标题</span><b>输入时显示长度限制</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>标题</span><b>这是一个超过允许长度的文章标题……</b></label><div class="foundation-boxes"><span class="foundation-box "><small>当前</small><b>56 字</b></span><span class="foundation-box red"><small>上限</small><b>40 字</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>请求体 Schema</span><b>集中检查 API 字段</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box green"><small>email</small><b>✓ string</b></span><span class="foundation-box red"><small>age</small><b>✕ 应为 1–120</b></span><span class="foundation-box green"><small>role</small><b>✓ user</b></span></div></div>\n  <div class="foundation-scene-ui-foot">失败时按 API 约定返回 400 或 422 及字段级错误</div>\n</div>',
  ],
  anatomy: {
    demo: '<div class="val-anat"><span class="ap val-piece" data-ap="input">原始输入</span><i>→</i><span class="ap val-piece rules" data-ap="rules">校验规则</span><i>→</i><span class="ap val-piece ok" data-ap="result">通过</span><span class="val-or">或</span><span class="val-piece bad">字段错误</span></div>',
    parts: [
      {
        key: "input",
        cn: "原始输入",
        en: "Raw Input",
        desc: "来自表单、URL、请求头或第三方系统，都不能默认可信",
        desc_en: "Forms, URLs, headers, and third parties are all untrusted input.",
      },
      {
        key: "rules",
        cn: "规则",
        en: "Schema",
        desc: "定义字段类型、是否必填、范围、长度和允许值",
        desc_en: "Define types, required fields, ranges, lengths, and allowed values.",
      },
      {
        key: "result",
        cn: "结果",
        en: "Result",
        desc: "通过后只说明格式符合规则；仍要检查权限、业务条件和输出场景",
        desc_en:
          "Passing proves schema conformance; authorization, business rules, and output context still need checks.",
      },
    ],
    demo_en:
      '<div class="val-anat"><span class="ap val-piece" data-ap="input">Original input</span><i>→</i><span class="ap val-piece rules" data-ap="rules">Validation rules</span><i>→</i><span class="ap val-piece ok" data-ap="result">Pass</span><span class="val-or">or</span><span class="val-piece bad">Field error</span></div>',
  },
  en: {
    tagline: "Check that incoming data has the expected shape and allowed values",
    desc: "A required field can be checked when someone leaves it, while cross-field rules usually need a submit-time check. Frontend feedback helps people correct mistakes, but the backend must validate again and return specific field errors.",
    use: [
      {
        t: "Check API request bodies",
        m: "val-use-rules",
      },
      {
        t: "Validate form submissions on the server",
        m: "val-use-field",
      },
      {
        t: "Reject impossible or malformed values",
        m: "val-use-before-write",
      },
      {
        t: "Return field-level errors the interface can explain",
        m: "val-use-schema",
      },
    ],
    dont: [
      {
        t: "Trust data only because TypeScript compiled",
        m: "val-dont-client",
        bad: true,
      },
      {
        t: "Validate only in the browser",
        m: "val-dont-200",
        bad: true,
      },
      {
        t: "Return one vague error for every field",
        m: "val-dont-raw",
        bad: true,
      },
      {
        t: "Use validation as a substitute for authentication or authorization",
        m: "val-dont-fix",
        bad: true,
      },
    ],
    scenes: ["Registration", "Order creation", "Profile update", "Webhook input"],
    quote: "People can submit complete nonsense. How do I stop bad input before it gets saved?",
    demo: '<div class="val-demo">\n    <div class="val-form">\n      <label class="ok"><span>Email</span><b>oil@example.com</b><i>✓</i></label>\n      <label class="bad"><span>Age</span><b>0</b><i>✕ Must be 1–120</i></label>\n      <label class="ok"><span>role</span><b>user</b><i>✓</i></label>\n    </div>\n    <div class="val-gate"><small>Backend rules</small><strong>Do not write if it does not pass</strong></div>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Registration Verification</span><b>Describe how to modify next to the field</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>Email</span><b>oil@</b></label><label class="foundation-ui-field error"><span>Password</span><b>••••</b></label><span class="foundation-ui-action blue">Create account</span></div></div>\n  <div class="foundation-scene-ui-foot">Incomplete email format · Password must be at least 8 characters</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Product price</span><b>Reject unreasonable values</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>Price</span><b>-19.90</b></label><div class="foundation-boxes"><span class="foundation-box red"><small>Verification result</small><b>The price must be greater than 0</b></span></div></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Article title</span><b>Show length limit when typing</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>Title</span><b>This is an article title that is longer than allowed...</b></label><div class="foundation-boxes"><span class="foundation-box "><small>Currently</small><b>56 words</b></span><span class="foundation-box red"><small>Maximum</small><b>40 words</b></span></div></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Request body Schema</span><b>Validate API fields in one place</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box green"><small>email</small><b>✓ string</b></span><span class="foundation-box red"><small>age</small><b>✕ Should be 1–120</b></span><span class="foundation-box green"><small>role</small><b>✓ user</b></span></div></div>\n  <div class="foundation-scene-ui-foot">Failure will return 400 or 422 and field-level errors according to API convention</div>\n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Registration Verification</span><b>Describe how to modify next to the field</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>Email</span><b>oil@</b></label><label class="foundation-ui-field error"><span>Password</span><b>••••</b></label><span class="foundation-ui-action blue">Create account</span></div></div>\n  <div class="foundation-scene-ui-foot">Incomplete email format · Password must be at least 8 characters</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Product price</span><b>Reject unreasonable values</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>Price</span><b>-19.90</b></label><div class="foundation-boxes"><span class="foundation-box red"><small>Verification result</small><b>The price must be greater than 0</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Article title</span><b>Show length limit when typing</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field error"><span>Title</span><b>This is an article title that is longer than allowed...</b></label><div class="foundation-boxes"><span class="foundation-box "><small>Currently</small><b>56 words</b></span><span class="foundation-box red"><small>Maximum</small><b>40 words</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Request body Schema</span><b>Validate API fields in one place</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box green"><small>email</small><b>✓ string</b></span><span class="foundation-box red"><small>age</small><b>✕ Should be 1–120</b></span><span class="foundation-box green"><small>role</small><b>✓ user</b></span></div></div>\n  <div class="foundation-scene-ui-foot">Failure will return 400 or 422 and field-level errors according to API convention</div>\n</div>',
  ],
  lessonPractice: {
    title: "报名表把年龄填成“二十”，页面看起来能提交。更可靠的处理是哪一种？",
    options: [
      {
        id: "server-rule",
        label: "前端提示格式，同时由服务端按年龄范围和数据类型再次校验",
        correct: true,
        feedback: "对。前端提示帮助用户更快改正，服务端校验才是不能绕过的最终判断。",
      },
      {
        id: "browser-only",
        label: "只要浏览器的输入框限制了数字，就直接保存",
        correct: false,
        feedback: "浏览器限制可被绕过，也可能被脚本直接调用接口。",
      },
      {
        id: "save-clean",
        label: "先保存原文，之后再由运营手动清理异常值",
        correct: false,
        feedback: "错误数据进入系统后会污染后续流程，应该在写入前拒绝或明确修正。",
      },
    ],
    en: {
      title: "A signup form accepts the age “twenty”. Which handling is more reliable?",
      options: [
        {
          id: "server-rule",
          label: "Give browser feedback and validate the type and range again on the server",
          correct: true,
          feedback:
            "Correct. Browser feedback helps people fix input; server validation is the final check that cannot be bypassed.",
        },
        {
          id: "browser-only",
          label: "Save whenever the browser input restricts the field to numbers",
          correct: false,
          feedback: "Browser restrictions can be bypassed or skipped by a direct API call.",
        },
        {
          id: "save-clean",
          label: "Save the original text and have operations clean invalid values later",
          correct: false,
          feedback:
            "Invalid data should be rejected or corrected before it enters later workflows.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "报名接口现在会接受不合法的年龄。请保留前端的即时提示，并在服务端补上类型和范围校验。用一个合法值和“二十”各提交一次：前者应创建记录，后者应返回可读错误且不写入数据库。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The signup endpoint accepts invalid ages. Keep the immediate browser feedback and add server-side type and range validation. Submit one valid age and “twenty”: the valid request should create a record, while the invalid one should return a readable error and create none.",
    },
  },
  prerequisites: ["route", "json"],
});
