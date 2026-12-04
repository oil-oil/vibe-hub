import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "python",
  name: "Python",
  cn: "Python",
  cat: "编程语言",
  detailKind: "technology",
  tagline: "Python 是常用于自动化、数据处理和服务器程序的通用编程语言",
  desc: "例如，脚本可读取多份 Markdown 笔记并生成 summary.csv；这是 Python 的一个常见用途，不是它的完整定义。运行前确认会读写哪些路径及是否覆盖文件；普通网页不能直接执行你电脑上的 Python。",
  quote: "我想写个脚本自动处理表格和文件，大家推荐的那个语言叫什么？",
  lessonPractice: {
    title:
      "要用 Python 把 200 份 Markdown 汇总成 CSV，原文件不能被覆盖。运行脚本前最重要的准备是什么？",
    options: [
      {
        id: "explicit-safe-file-plan",
        label: "确认输入目录、输出文件和覆盖规则，先用少量副本试运行",
        correct: true,
        feedback: "文件自动化的主要风险是作用范围和写入结果，先明确并试运行可以避免批量损坏。",
      },
      {
        id: "run-on-production-files",
        label: "直接对 200 份正式文件运行，若结果不对再从编辑器撤销",
        correct: false,
        feedback:
          "批量脚本可能跨文件写入，编辑器撤销不一定覆盖整个过程；应先用副本验证范围和输出。",
      },
      {
        id: "syntax-only-check",
        label: "只确认脚本能够启动，不检查输出列、编码和异常文件的处理方式",
        correct: false,
        feedback: "能够启动只说明语法和环境基本可用，不能证明批量输入、输出和异常路径安全。",
      },
    ],
    en: {
      title:
        "A Python script will summarize 200 Markdown files into CSV without overwriting sources. What preparation matters most before running?",
      options: [
        {
          id: "explicit-safe-file-plan",
          label:
            "Confirm input directory, output file, and overwrite rules, then test with a small copied sample",
          correct: true,
          feedback:
            "File automation risk comes from scope and writes, so explicit targets and a trial prevent batch damage.",
        },
        {
          id: "run-on-production-files",
          label:
            "Run it directly on all 200 production files and use editor Undo if the result is wrong",
          correct: false,
          feedback:
            "Batch scripts may write across files, and editor Undo may not cover the process; test scope and output on copies first.",
        },
        {
          id: "syntax-only-check",
          label:
            "Check only that the script starts, without verifying output columns, encoding, or malformed files",
          correct: false,
          feedback:
            "Starting proves only that syntax and runtime basically work, not that batch input, output, and error paths are safe.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先列出 Python 脚本将读取和写入的准确路径，默认不覆盖任何 Markdown。先复制 3 份文件试运行，展示将生成的 CSV 和错误报告；我确认后再处理完整目录。",
    en: {
      title: "You can say this to an AI Agent",
      text: "List the exact paths the Python script will read and write and overwrite no Markdown by default. Trial it on three copied files, show the resulting CSV and error report, and wait for confirmation before processing the full directory.",
    },
  },
  references: [
    {
      title: "Python 术语解释",
      title_en: "Python - MDN Glossary",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Glossary/Python",
    },
    {
      title: "Python 教程",
      title_en: "The Python Tutorial",
      source: "Python",
      url: "https://docs.python.org/3/tutorial/",
    },
  ],
  aliases: ["Py"],
  learning: {
    assumes: "知道文件夹里可以有多个文件。",
    outcome: "能判断一个 Python 脚本是在本机还是服务器上运行，并说出它会读写哪些文件。",
  },
  demo: '\n  <div class="tech-card-visual tc-python">\n    <div class="tc-python-files"><span>产品计划.md</span><span>用户访谈.md</span><span>发布清单.md</span></div>\n    <div class="tc-python-script"><code>summarize.py</code><small>读取标题 · 按同一规则整理</small></div>\n    <i>→</i><div class="tc-python-output"><b>summary.csv</b><small>✓ 写入 3 行</small></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "三份笔记怎样变成一张汇总表？",
      visualKind: "python",
    },
    {
      type: "plain-explanation",
      title: "脚本怎样把文件整理成汇总表",
      items: [
        {
          title: "指定要读的文件",
          text: "脚本找到三个 .md 文件，并逐个读出里面的文字。",
        },
        {
          title: "按同一规则整理",
          text: "例如每份笔记取第一行当标题，再排成一行汇总记录。",
        },
        {
          title: "把结果写回磁盘",
          text: "最后生成 summary.csv；这个文件会出现在运行脚本的电脑或服务器上。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "运行前先确认脚本读哪些路径、会不会覆盖已有文件；网页按钮本身不能直接替你运行本机脚本。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["javascript", "api", "json"],
    },
  ],
  en: {
    quote:
      "What's the language everyone recommends for automating spreadsheets and files with a script?",
    tagline: "A programming language often used to automate work on a computer or server",
    desc: "A Python script can read three Markdown notes and write their titles into `summary.csv`. It runs on a local machine or server; an ordinary web page does not execute a local Python script by itself.",
    demo: '\n  <div class="tech-card-visual tc-python">\n    <div class="tc-python-files"><span>plan.md</span><span>interviews.md</span><span>release.md</span></div>\n    <div class="tc-python-script"><code>summarize.py</code><small>Read titles · apply one rule</small></div>\n    <i>→</i><div class="tc-python-output"><b>summary.csv</b><small>✓ 3 rows written</small></div>\n  </div>',
    learning: {
      assumes: "You know a folder can contain several files.",
      outcome:
        "You can identify where a Python script runs and which files it will read and write.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Turn three notes into one summary file",
        visualKind: "python",
      },
      {
        type: "plain-explanation",
        title: "How a script organizes several files",
        items: [
          {
            title: "Choose the files",
            text: "The script finds the `.md` files and reads their text.",
          },
          {
            title: "Apply one rule",
            text: "For example, it can use the first line of each note as a title.",
          },
          {
            title: "Write the result",
            text: "It creates `summary.csv` on the machine or server that ran it.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Before running a script, check its paths and whether it can overwrite files. A page button cannot directly run a script on your own computer.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["javascript", "api", "json"],
      },
    ],
  },
  prerequisites: ["terminal"],
});
