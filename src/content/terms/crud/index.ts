import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "crud",
  name: "CRUD",
  cn: "增删改查",
  cat: "数据与验证",
  aliases: ["增删改查", "CRUD 操作", "数据的四种基本操作"],
  tagline: "增删改查是对同一类数据反复做的四种基本操作：创建、读取、更新和删除。",
  desc: "例如一个客户报价列表：点「新建」添加一条报价是创建，打开列表看到每条记录是读取，改某条的金额或状态是更新，删掉不要的记录是删除。这四种操作覆盖了管理数据的主干；导出报表、统计图表是建立在数据之上的扩展功能，不属于其中任何一种。",
  quote: "帮我做一个客户报价列表，能新增、能改金额和状态、能删除，打开就能看到全部记录。",
  references: [
    {
      title: "创建、读取、更新与删除",
      title_en: "Create, read, update and delete",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Create,_read,_update_and_delete",
    },
  ],
  learning: {
    assumes: "用过手机里的备忘录或表格应用，知道列表里的内容可以被添加和修改。",
    outcome:
      "能把一个工具需求拆成「哪部分是增删改查、哪部分是扩展功能」，并用这四个词向 AI Agent 说明范围。",
  },
  lessonPractice: {
    title: "AI 说「报价工具的增删改查都做完了」。下面哪个功能不属于这四种操作？",
    options: [
      {
        id: "export-report",
        label: "把报价记录导出成月度统计图",
        correct: true,
        feedback:
          "对。导出和统计是建立在已有数据之上的扩展功能。四种基本操作只管每条记录本身的进出和修改。",
      },
      {
        id: "update-status",
        label: "把一条报价的状态从「跟进中」改成「已成交」",
        correct: false,
        feedback: "这属于更新（Update）：修改已有记录里的信息。",
      },
      {
        id: "delete-record",
        label: "删掉一条不再需要的报价记录",
        correct: false,
        feedback: "这属于删除（Delete）：移除一条已有记录。",
      },
    ],
    en: {
      title:
        'An AI says "the CRUD for the quote tool is done." Which feature below is NOT one of those four operations?',
      options: [
        {
          id: "export-report",
          label: "Exporting quotes into a monthly chart",
          correct: true,
          feedback:
            "Correct. Exporting and reporting are extra features built on top of the data. The four basic operations only manage each record itself.",
        },
        {
          id: "update-status",
          label: 'Changing a quote\'s status from "following up" to "won"',
          correct: false,
          feedback: "That is Update: modifying information in an existing record.",
        },
        {
          id: "delete-record",
          label: "Removing a quote record that is no longer needed",
          correct: false,
          feedback: "That is Delete: removing an existing record.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "帮我做一个客户报价列表，先把增删改查做完整：新建一条报价、打开能看到全部记录、每条能改金额和状态、能删除。数据先存在浏览器本地。统计图表这次不要做。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build a client quote list with complete CRUD: create a quote, read the full list, update amount and status per row, and delete rows. Keep the data in browser storage for now. Skip charts this round.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-crud-card"><span class="op">＋ 创建</span><span class="op">☰ 读取</span><span class="op">✎ 更新</span><span class="op">🗑 删除</span><b>单条数据的四项基本操作</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一张报价列表，四种操作各自动了哪里",
      visualKind: "crud",
    },
    {
      type: "plain-explanation",
      title: "四个词各管什么",
      items: [
        {
          title: "创建和读取（Create / Read）",
          text: "创建是新增一条记录：表单填好客户和金额，保存后列表多出一条。读取是查看已有数据：列表展示、详情页面以及按条件检索，本质上都属于读取操作。",
        },
        {
          title: "更新（Update）",
          text: "修改已有记录里的信息。改金额、改跟进状态都是更新，不产生新记录。",
        },
        {
          title: "删除（Delete）",
          text: "移除一条记录。删除最好有确认，因为它通常不可撤销。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "增删改查是操作类别，不是存储位置——数据可以存在浏览器本地，也可以存在云端数据库，操作本身一样。登录、导出报表、数据统计都不属于这四种操作：它们要么是权限问题，要么是建立在数据之上的扩展功能。跟 AI 说需求时，用这四个词圈出范围，它就不会把工具越做越大。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["field", "table", "browser-storage"],
    },
  ],
  en: {
    quote:
      "Build me a client quote list: add new ones, edit amount and status, delete rows, and show all records on open.",
    tagline:
      "CRUD is the four basic operations repeatedly performed on one kind of data: create, read, update, and delete.",
    desc: 'For a client quote list: tapping "new" adds a quote (create), opening the list shows every record (read), changing an amount or status is an update, and removing a record is a delete. These four cover the backbone of managing data; exports and charts are extra features built on top, not one of the four.',
    learning: {
      assumes:
        "You have used a notes or spreadsheet app and know list content can be added and edited.",
      outcome:
        'You can split a tool idea into "which parts are CRUD and which are extra features," and scope the request to an AI Agent with these four words.',
    },
    lessonPractice: {
      title:
        'An AI says "the CRUD for the quote tool is done." Which feature below is NOT one of those four operations?',
      options: [
        {
          id: "export-report",
          label: "Exporting quotes into a monthly chart",
          correct: true,
          feedback:
            "Correct. Exporting and reporting are extra features built on top of the data. The four basic operations only manage each record itself.",
        },
        {
          id: "update-status",
          label: 'Changing a quote\'s status from "following up" to "won"',
          correct: false,
          feedback: "That is Update: modifying information in an existing record.",
        },
        {
          id: "delete-record",
          label: "Removing a quote record that is no longer needed",
          correct: false,
          feedback: "That is Delete: removing an existing record.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build a client quote list with complete CRUD: create a quote, read the full list, update amount and status per row, and delete rows. Keep the data in browser storage for now. Skip charts this round.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Which record each operation touches",
        visualKind: "crud",
      },
      {
        type: "plain-explanation",
        title: "What each word covers",
        items: [
          {
            title: "Create and Read",
            text: "Create adds a record: fill in client and amount, save, and a new row appears. Read shows the records: list and detail pages are reads, and so are filtering and searching.",
          },
          {
            title: "Update",
            text: "Change information in an existing record. Editing amount or status updates; it creates no new record.",
          },
          {
            title: "Delete",
            text: "Remove a record. Deletion usually deserves a confirmation because it is often irreversible.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "CRUD names the operations, not the storage location—the data can live in browser storage or a cloud database while the operations stay the same. Login, exports, and analytics are not CRUD: they are permission concerns or features built on top of the data. Scope a request with these four words and the AI will not balloon the tool.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["field", "table", "browser-storage"],
      },
    ],
    demo: '<div class="wf-card wf-crud-card"><span class="op">＋ Create</span><span class="op">☰ Read</span><span class="op">✎ Update</span><span class="op">🗑 Delete</span><b>one record\'s full life</b></div>',
    distinctions: [
      {
        targetId: "database",
        label: "Database",
        text: "{c:crud} names the four operations on data; {c:database} is one place where the data can live.",
      },
      {
        targetId: "form",
        label: "Form",
        text: "{c:form} is the interface used to complete create and update; {c:crud} is the full set of data operations behind it.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "database",
      label: "数据库",
      text: "{c:crud} 是对数据的四种操作；{c:database} 是数据可以存放的一个位置。",
    },
    {
      targetId: "form",
      label: "表单",
      text: "{c:form} 是完成创建和更新时填写的界面；{c:crud} 是它背后完整的数据操作集合。",
    },
  ],
  prerequisites: ["table", "field"],
});
