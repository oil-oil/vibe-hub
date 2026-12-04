import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "field",
  name: "Field",
  cn: "字段",
  cat: "数据与验证",
  aliases: ["表单字段", "数据字段", "信息项"],
  tagline: "字段是一条记录里单独的一项信息，比如客户名、金额或日期。",
  desc: "例如一条客户报价由客户名、金额、跟进状态和日期四个字段组成。做工具前先把「想记什么」拆成字段清单，是比画页面更重要的第一步：清单定了，表单、列表和校验就有了依据。字段指信息本身，输入框只是填写它的控件。",
  quote: "我想记录每条报价的客户名、金额、日期和跟进状态，就这四项，先不要加别的。",
  references: [
    {
      title: "HTML 表单",
      title_en: "HTML forms",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms",
    },
  ],
  learning: {
    assumes: "填过网页上的表单，知道每个输入框前面有一行说明文字。",
    outcome: "能把「想记录的信息」拆成带名字的字段清单，并分清字段、输入框控件和整张表单。",
  },
  lessonPractice: {
    title: "设计报价工具时，下面哪个属于字段？",
    options: [
      {
        id: "quote-amount",
        label: "每条报价的「金额」",
        correct: true,
        feedback: "对。金额是每条记录里单独的一项信息，是字段；客户名、日期、状态也是字段。",
      },
      {
        id: "submit-button",
        label: "表单底部的「保存」按钮",
        correct: false,
        feedback: "按钮是操作入口，不是被记录的信息。字段指信息本身，不指控件。",
      },
      {
        id: "whole-form",
        label: "整张新建报价的表单",
        correct: false,
        feedback: "表单是填写一组字段的界面；字段是表单里的单项信息。",
      },
    ],
    en: {
      title: "While designing a quote tool, which of these is a field?",
      options: [
        {
          id: "quote-amount",
          label: 'The "amount" of each quote',
          correct: true,
          feedback:
            "Correct. Amount is one standalone piece of information per record; client name, date, and status are fields too.",
        },
        {
          id: "submit-button",
          label: 'The "save" button at the bottom of the form',
          correct: false,
          feedback:
            "A button is an action entry, not recorded information. A field is the information itself, not the control.",
        },
        {
          id: "whole-form",
          label: "The entire new-quote form",
          correct: false,
          feedback:
            "The form is the interface for filling in a group of fields; a field is one item inside it.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "报价工具先只做这四个字段：客户名、金额、日期、跟进状态。客户名和金额必填，日期用日期选择，状态从「跟进中、已成交、已归档」里选。先不要加其他字段。",
    en: {
      title: "You can say this to an AI Agent",
      text: 'Keep the quote tool to four fields for now: client name, amount, date, and status. Name and amount are required, date uses a date picker, status picks from "following up / won / archived." Do not add other fields yet.',
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-field-card"><span>客户名 <i>文字</i></span><span>金额 <i>数字</i></span><span>日期 <i>日期</i></span><span>状态 <i>选项</i></span><b>一条记录 = 一组字段</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "填进表单的每一项，都变成记录里的一个字段",
      visualKind: "field",
    },
    {
      type: "plain-explanation",
      title: "字段清单对界面与逻辑的决定作用",
      items: [
        {
          title: "字段决定表单",
          text: "表单上每个输入框对应一个字段。清单里有四个字段，新建页面就只有四项要填，不会多也不会少。",
        },
        {
          title: "字段决定列表",
          text: "列表的每一列就是一个字段。想清楚「以后要按什么找」，就把什么设成字段。",
        },
        {
          title: "字段决定校验",
          text: "金额必须是数字、日期必须能被选中——校验规则跟着字段走，而不是跟着页面走。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "字段是信息本身，输入框是填写它的控件，表单是一组字段的填写界面——三层不要混。字段名回答「记什么」，数据类型回答「什么格式」，也是两件事。宁可先少字段：每增加一个字段，录入表单、列表展示列、校验规则与移动端适配都要同步增加处理成本。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["data-type", "form", "table"],
    },
  ],
  en: {
    quote:
      "Each quote should record client name, amount, date, and status—just these four, nothing more for now.",
    tagline:
      "A field is one standalone piece of information in a record, such as client name, amount, or date.",
    desc: 'One client quote consists of four fields: client name, amount, status, and date. Before building a tool, splitting "what I want to record" into a field list matters more than sketching pages: the list drives the form, the list view, and validation. The field is the information itself; the input is just the control for filling it in.',
    learning: {
      assumes: "You have filled in web forms and seen the label above each input.",
      outcome:
        'You can split "what to record" into a named field list, and tell fields apart from input controls and the form as a whole.',
    },
    lessonPractice: {
      title: "While designing a quote tool, which of these is a field?",
      options: [
        {
          id: "quote-amount",
          label: 'The "amount" of each quote',
          correct: true,
          feedback:
            "Correct. Amount is one standalone piece of information per record; client name, date, and status are fields too.",
        },
        {
          id: "submit-button",
          label: 'The "save" button at the bottom of the form',
          correct: false,
          feedback:
            "A button is an action entry, not recorded information. A field is the information itself, not the control.",
        },
        {
          id: "whole-form",
          label: "The entire new-quote form",
          correct: false,
          feedback:
            "The form is the interface for filling in a group of fields; a field is one item inside it.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: 'Keep the quote tool to four fields for now: client name, amount, date, and status. Name and amount are required, date uses a date picker, status picks from "following up / won / archived." Do not add other fields yet.',
    },
    modules: [
      {
        type: "concept-visual",
        title: "Every form item becomes one field in the record",
        visualKind: "field",
      },
      {
        type: "plain-explanation",
        title: "How the field list drives everything after it",
        items: [
          {
            title: "Fields drive the form",
            text: "Each input on the form maps to one field. Four fields means the create page asks for exactly four things.",
          },
          {
            title: "Fields drive the list",
            text: "Each column in the list is a field. Whatever you will search by later should be a field now.",
          },
          {
            title: "Fields drive validation",
            text: "Amount must be a number, date must be pickable—validation follows the field, not the page.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'The field is the information itself, the input is the control for entering it, and the form is the interface for a group of fields—three different layers. A field name answers "what to record" while a data type answers "what format"—also two different things. Prefer fewer fields first: every added field grows the form, the list, validation, and the mobile layout.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["data-type", "form", "table"],
      },
    ],
    demo: '<div class="wf-card wf-field-card"><span>Client <i>text</i></span><span>Amount <i>number</i></span><span>Date <i>date</i></span><span>Status <i>choice</i></span><b>one record = a set of fields</b></div>',
    distinctions: [
      {
        targetId: "input",
        label: "Input",
        text: "{c:input} is the control used to type a field's value; {c:field} is the piece of information itself.",
      },
      {
        targetId: "data-type",
        label: "Data type",
        text: '{c:field} answers "what to record"; {c:data-type} answers "what format that information takes".',
      },
    ],
  },
  distinctions: [
    {
      targetId: "input",
      label: "输入框",
      text: "{c:input} 是填写字段内容的控件；{c:field} 是信息本身。",
    },
    {
      targetId: "data-type",
      label: "数据类型",
      text: "{c:field} 回答「记什么」；{c:data-type} 回答「这个信息是什么格式」。",
    },
  ],
  prerequisites: ["form"],
});
