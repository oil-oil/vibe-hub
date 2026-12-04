import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "data-type",
  name: "Data Type",
  cn: "数据类型",
  cat: "数据与验证",
  aliases: ["字段类型", "数据格式"],
  tagline: "数据类型是一条信息的格式约定：文字、数字、日期还是开关值。",
  desc: "例如「金额」字段的类型是数字，输入时会弹数字键盘，多条记录能求和；如果当成文字存，就比较不了大小也算不出总额。「日期」用日期类型，手机会弹日期选择器，还能按时间排序。类型在填写前就定好了格式，校验是提交时的检查，两件事先后发生。",
  quote: "金额那栏存的是文字，没办法求和，帮我把它改成数字类型，日期也换成真正的日期选择。",
  references: [
    {
      title: "<input> 输入类型",
      title_en: "<input> types",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input",
    },
  ],
  learning: {
    assumes: "知道表单里有的输入框只能输数字，有的会弹出日期选择。",
    outcome: "能给字段清单标上合适的类型，并说出类型定错时的后果（没法求和、没法排序）。",
  },
  lessonPractice: {
    title: "报价工具里要「按日期远近排序」，日期字段用哪种类型最合适？",
    options: [
      {
        id: "date-type",
        label: "日期类型",
        correct: true,
        feedback: "对。日期类型才能按时间先后排序，手机上还会弹出日期选择器，避免格式混乱。",
      },
      {
        id: "text-type",
        label: "文字类型，自己输入「3月2日」",
        correct: false,
        feedback: "文字没法比较先后：「3月2日」和「12月1日」按文字排序会排错，格式也各写各的。",
      },
      {
        id: "number-type",
        label: "数字类型，输入 0302 表示 3 月 2 日",
        correct: false,
        feedback: "凑数字会丢失月份天数，排序和显示都不对；日期就该用日期类型。",
      },
    ],
    en: {
      title: 'The quote tool needs to "sort by date." Which type should the date field use?',
      options: [
        {
          id: "date-type",
          label: "A date type",
          correct: true,
          feedback:
            "Correct. A date type sorts chronologically and opens a date picker on phones, avoiding messy formats.",
        },
        {
          id: "text-type",
          label: 'A text type, typing "Mar 2" manually',
          correct: false,
          feedback:
            'Text cannot be ordered in time: "Mar 2" and "Dec 1" sort wrongly as text, and formats drift.',
        },
        {
          id: "number-type",
          label: "A number type, entering 0302 for March 2",
          correct: false,
          feedback:
            "Packed numbers lose month and day information; sorting and display both break. Dates belong in a date type.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "检查一下字段类型：金额用数字、日期用日期选择、状态用固定的几个选项。现在金额好像是文字存的，求和不了；改完类型后试试求和和按日期排序。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check the field types: amount as a number, date as a date picker, status as a fixed set of options. Amount seems stored as text and cannot be summed; after fixing the types, try summing and sorting by date.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-dtype-card"><span>客户名 <i>文字</i></span><span>金额 <i>数字</i></span><span>签约日期 <i>日期</i></span><span>自动保存 <i>开关</i></span><b>类型决定输入方式与计算规则</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "金额字段是数字还是文字，差别在哪",
      visualKind: "data-type",
    },
    {
      type: "plain-explanation",
      title: "数据类型如何影响界面的输入与呈现",
      items: [
        {
          title: "数字类型",
          text: "输入时弹数字键盘；列表能求和、能比大小。金额、数量、库存都该是数字。",
        },
        {
          title: "日期类型",
          text: "手机弹出日期选择器，格式统一；能按时间排序和筛选。「自己输入日期」是文字，做不到这些。",
        },
        {
          title: "选项类型",
          text: "只能从固定的几个里选，比如「跟进中、已成交、已归档」。避免了每个人各写各的说法。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "类型是填写前的格式约定，数据校验是提交时的检查——类型挡住大部分格式问题，校验负责剩下的（比如邮箱格式完整）。「金额」是字段名，「数字」才是它的类型。手机号看起来是数字，但不需要求和，用文字类型更省事——判断标准是「以后要不要对它做计算」，不是「它长得像不像数字」。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["field", "data-validation"],
    },
  ],
  en: {
    quote:
      "The amount column is stored as text and cannot be summed. Change it to a number type, and switch date to a real date picker.",
    tagline:
      "A data type is the format agreement for one piece of information: text, number, date, or an on/off value.",
    desc: "If the amount field is a number type, phones show a numeric keyboard and records can be summed; stored as text, it can neither compare nor total. A date type opens a date picker and enables time sorting. The type fixes the format before entry, while validation checks at submit—two things that happen in order.",
    learning: {
      assumes: "You know some form inputs only accept digits and some open a date picker.",
      outcome:
        "You can assign a fitting type to each field in a list and name the cost of a wrong type (no summing, no sorting).",
    },
    lessonPractice: {
      title: 'The quote tool needs to "sort by date." Which type should the date field use?',
      options: [
        {
          id: "date-type",
          label: "A date type",
          correct: true,
          feedback:
            "Correct. A date type sorts chronologically and opens a date picker on phones, avoiding messy formats.",
        },
        {
          id: "text-type",
          label: 'A text type, typing "Mar 2" manually',
          correct: false,
          feedback:
            'Text cannot be ordered in time: "Mar 2" and "Dec 1" sort wrongly as text, and formats drift.',
        },
        {
          id: "number-type",
          label: "A number type, entering 0302 for March 2",
          correct: false,
          feedback:
            "Packed numbers lose month and day information; sorting and display both break. Dates belong in a date type.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check the field types: amount as a number, date as a date picker, status as a fixed set of options. Amount seems stored as text and cannot be summed; after fixing the types, try summing and sorting by date.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Same field, different types, different abilities",
        visualKind: "data-type",
      },
      {
        type: "plain-explanation",
        title: "How the type shapes what you see",
        items: [
          {
            title: "Number",
            text: "A numeric keyboard on entry; the list can sum and compare. Amounts, quantities, and stock should be numbers.",
          },
          {
            title: "Date",
            text: "Phones open a date picker with one consistent format; sorting and filtering by time work. Typing dates by hand is text and none of this works.",
          },
          {
            title: "Choice",
            text: 'Pick from fixed options such as "following up / won / archived" instead of everyone wording their own.',
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'A type is the format agreement before entry; data validation is the check at submit—the type blocks most format problems and validation catches the rest. "Amount" is a field name; "number" is its type. A phone number looks numeric but never needs summing, so a text type serves better—the test is "will I compute on it later," not "does it look like a number."',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["field", "data-validation"],
      },
    ],
    demo: '<div class="wf-card wf-dtype-card"><span>Client <i>text</i></span><span>Amount <i>number</i></span><span>Signed <i>date</i></span><span>Autosave <i>toggle</i></span><b>wrong type, broken later</b></div>',
    distinctions: [
      {
        targetId: "field",
        label: "Field",
        text: '{c:field} answers "what to record"; {c:data-type} answers "what format that information takes".',
      },
      {
        targetId: "data-validation",
        label: "Data validation",
        text: "{c:data-type} agrees on the format before entry; {c:data-validation} checks the submitted value against rules.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "field",
      label: "字段",
      text: "{c:field} 回答「记什么」；{c:data-type} 回答「这个信息是什么格式」。",
    },
    {
      targetId: "data-validation",
      label: "数据校验",
      text: "{c:data-type} 在填写前约定格式；{c:data-validation} 在提交时检查内容。",
    },
  ],
  prerequisites: ["field"],
});
