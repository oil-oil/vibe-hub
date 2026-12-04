import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "import-export",
  name: "Import & Export",
  cn: "导入导出",
  cat: "数据与验证",
  aliases: ["导入", "导出", "数据导入导出"],
  tagline:
    "导入导出是把数据整批搬进或搬出：导出存成 CSV、Excel 这样的文件，导入把文件变回一条条记录。",
  desc: "例如把 200 条报价记录导出成 CSV 发给会计，会计改完再导回来——数据以文件的形式在工具之间搬家。导出和导入操作的是整批数据，不是单条记录。用 Excel 打开发现中文全是乱码，多半是编码问题，让 AI 改用 UTF-8 重新导出就行。",
  quote: "帮我在报价列表加一个导出按钮，把全部记录存成 CSV 文件下载，用 Excel 打开中文不乱码。",
  references: [
    {
      title: "CSV（逗号分隔值）",
      title_en: "Comma-separated values",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Comma-separated_values",
    },
  ],
  learning: {
    assumes: "用 Excel 打开过表格文件，下载过附件。",
    outcome:
      "知道导出拿到的是数据文件本身、导入是把文件装回工具；拿到乱码文件知道是编码问题，能让 AI 用 UTF-8 重导。",
  },
  lessonPractice: {
    title: "会计要拿到这 200 条客户记录、在 Excel 里自己改。下面哪种做法真正把数据交给了她？",
    options: [
      {
        id: "csv-download",
        label: "把记录存成 CSV 文件发给她",
        correct: true,
        feedback: "对。导出把数据整批变成一个文件，拿到的是数据本身，可以用 Excel 或别的工具打开。",
      },
      {
        id: "share-link",
        label: "把网页链接发给同事看",
        correct: false,
        feedback: "分享链接只是给别人一个访问入口，数据还在原工具里——没有拿到文件。",
      },
      {
        id: "delete-batch",
        label: "一次性删掉 200 条旧记录",
        correct: false,
        feedback: "批量删除是删除的批量版，数据没了而不是搬走了。",
      },
    ],
    en: {
      title:
        "An accountant needs all 200 customer records as a file she can edit in Excel. Which option actually gives her the data?",
      options: [
        {
          id: "csv-download",
          label: "Send her the records as a CSV file",
          correct: true,
          feedback:
            "Correct. Exporting turns the whole batch into one file you can open in Excel or another tool.",
        },
        {
          id: "share-link",
          label: "Sending the web link to a colleague",
          correct: false,
          feedback:
            "Sharing a link only grants access; the data stays in the tool and no file changes hands.",
        },
        {
          id: "delete-batch",
          label: "Deleting 200 old records at once",
          correct: false,
          feedback: "Batch deletion is delete at scale—the data is gone, not moved.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "报价列表加一个「导出 CSV」按钮：导出全部字段，中文用 UTF-8 编码，Excel 打开不乱码。先不做导入，等下一版再说。",
    en: {
      title: "You can say this to an AI Agent",
      text: 'Add an "Export CSV" button to the quote list: export all fields, UTF-8 encoding so Excel shows Chinese correctly. Skip import until the next round.',
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-io-card"><span class="tbl">报价列表 · 200 条</span><i>→</i><span class="file">报价.csv</span><i>→</i><span class="tbl">Excel 打开</span><b>数据以文件的形式搬家</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "导出和导入各发生了什么",
      visualKind: "import-export",
    },
    {
      type: "plain-explanation",
      title: "两个方向各管什么",
      items: [
        {
          title: "导出（Export）：数据变成文件",
          text: "列表里的记录被整批写成 CSV 或 Excel 文件，下载后可以用别的软件打开、修改、存档。",
        },
        {
          title: "导入（Import）：文件变回记录",
          text: "选一个符合格式的文件，工具把里面的每一行变成一条记录。导入前要确认表头和字段对得上。",
        },
        {
          title: "它是扩展功能",
          text: "增删改查操作单条记录，导入导出搬运整批数据。跟 AI 划范围时说清楚这轮做不做，免得工具越做越大。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "导出不是分享链接：链接只是入口，文件才是数据本身。导入会新增或覆盖记录，操作前最好先备份，或让 AI 加一步「先预览要导入多少行」。解决乱码时跟 AI 说「导出用 UTF-8，带 BOM」——BOM 是文件开头的一个小标记，帮 Excel 认出这是 UTF-8。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["crud", "field"],
    },
  ],
  en: {
    quote:
      "Add an export button to the quote list that downloads all records as a CSV that opens cleanly in Excel.",
    tagline:
      "Import and export move data in bulk: export saves records into files like CSV or Excel, import turns a file back into records.",
    desc: "Export 200 quotes as a CSV for the accountant, and import the edited file back—data moves between tools as files. Both operate on whole batches, not single records. If Excel shows garbled Chinese, it is usually an encoding problem; ask the AI to re-export as UTF-8.",
    learning: {
      assumes: "You have opened a spreadsheet file and downloaded attachments.",
      outcome:
        "You know export hands you the data file itself and import loads a file back in; on garbled text you recognize the encoding problem and ask for a UTF-8 re-export.",
    },
    lessonPractice: {
      title:
        "An accountant needs all 200 customer records as a file she can edit in Excel. Which option actually gives her the data?",
      options: [
        {
          id: "csv-download",
          label: "Send her the records as a CSV file",
          correct: true,
          feedback:
            "Correct. Exporting turns the whole batch into one file you can open in Excel or another tool.",
        },
        {
          id: "share-link",
          label: "Sending the web link to a colleague",
          correct: false,
          feedback:
            "Sharing a link only grants access; the data stays in the tool and no file changes hands.",
        },
        {
          id: "delete-batch",
          label: "Deleting 200 old records at once",
          correct: false,
          feedback: "Batch deletion is delete at scale—the data is gone, not moved.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: 'Add an "Export CSV" button to the quote list: export all fields, UTF-8 encoding so Excel shows Chinese correctly. Skip import until the next round.',
    },
    modules: [
      {
        type: "concept-visual",
        title: "What happens in export and import",
        visualKind: "import-export",
      },
      {
        type: "plain-explanation",
        title: "What each direction covers",
        items: [
          {
            title: "Export: data becomes a file",
            text: "The whole list is written into one CSV or Excel file that other software can open, edit, and archive.",
          },
          {
            title: "Import: a file becomes records",
            text: "Pick a file in the right format and each row becomes a record. Confirm the headers match your fields first.",
          },
          {
            title: "It is an extra feature",
            text: "CRUD works record by record; import and export move whole batches. Tell the AI whether this round includes them so the tool does not balloon.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'Exporting is not sharing a link: a link is an entrance, a file is the data itself. Importing adds or overwrites records—back up first, or ask the AI for a "preview the rows to import" step. Garbled Chinese in Excel is usually encoding, fixed by asking for UTF-8 with BOM.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["crud", "field"],
      },
    ],
    demo: '<div class="wf-card wf-io-card"><span class="tbl">Quotes · 200</span><i>→</i><span class="file">quotes.csv</span><i>→</i><span class="tbl">Excel</span><b>data moves as files</b></div>',
    distinctions: [
      {
        targetId: "crud",
        label: "CRUD",
        text: "{c:crud} operates on records one at a time; {c:import-export} moves the whole batch as files.",
      },
      {
        targetId: "api",
        label: "API",
        text: "{c:api} moves data automatically between programs; {c:import-export} moves it manually via files.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "crud",
      label: "增删改查",
      text: "{c:crud} 一条一条地操作记录；{c:import-export} 把整批数据装进文件搬运。",
    },
    {
      targetId: "api",
      label: "API",
      text: "{c:api} 让程序之间自动传数据；{c:import-export} 靠文件手动搬运。",
    },
  ],
  prerequisites: ["crud", "table"],
});
