import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "stack-trace",
  name: "Stack Trace",
  cn: "报错与调用栈",
  cat: "上线与排错",
  aliases: ["调用栈", "错误堆栈", "Stack Trace"],
  tagline: "程序报错时列出的函数调用位置，通常从抛错帧开始，再列调用者",
  desc: "JavaScript 抛出异常时，调用栈通常先列离抛错点最近的函数，再列它的调用者。先在顶部附近找属于自己文件的帧，再结合代码和数据检查原因；栈给出位置线索，不单独证明根因。",
  quote: "终端里报了一大段错，我该把哪一行发给 AI？",
  learning: {
    assumes: "见过终端里出现的报错文字，或 AI 回复里提到某一行出错。",
    outcome: "能在报错堆栈里从顶部附近找到自己文件的帧，并把它当作排查位置线索。",
  },
  distinctions: [
    {
      label: "服务端日志",
      text: "日志记录运行期间发生了什么，按时间顺序留下多条记录；调用栈只描述出错那一刻的调用位置，不记录这次请求的完整过程。",
    },
    {
      label: "页面上的错误提示",
      text: "页面上给用户看的提示是产品自己写的一句话；调用栈是程序内部打印的原始位置信息，通常只出现在终端、日志或 AI 的排查过程里。",
    },
  ],
  references: [
    {
      title: "什么是堆栈跟踪？",
      title_en: "What is a stack trace?",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Glossary/Stack_frame",
    },
    {
      title: "Node.js 错误与调用栈",
      title_en: "Node.js Errors: Error stack traces",
      source: "Node.js",
      url: "https://nodejs.org/api/errors.html#error-stack-traces",
    },
  ],
  lessonPractice: {
    title:
      "运行项目后报错：TypeError: Cannot read properties of undefined，栈顶是 node 内部文件，中间有 at loadRows (save.js:24:21)。下一步怎么做？",
    options: [
      {
        id: "find-own-frame",
        label: "在栈里找到属于自己文件 save.js:24 的那一帧，先看那一行的代码",
        correct: true,
        feedback:
          "栈顶可能是 Node 或第三方库的内部调用；自己文件里的帧才对应你写的代码，是排查的起点。",
      },
      {
        id: "read-top-only",
        label: "只看最上面一行，因为报错总是从最上面开始",
        correct: false,
        feedback: "最上面一帧只是出错时正在执行的函数，可能属于运行环境内部，与你的代码无关。",
      },
      {
        id: "paste-all-to-ai",
        label: "把整段报错原样发给 AI，不做任何判断",
        correct: false,
        feedback:
          "完整报错可以一起发给 AI，但自己先指出自己文件的那一帧，能确认 AI 的修改落在正确位置。",
      },
    ],
    en: {
      title:
        "Running the project reports TypeError: Cannot read properties of undefined. The top frame is a Node internal file, and the middle shows at loadRows (save.js:24:21). What should happen next?",
      options: [
        {
          id: "find-own-frame",
          label: "Find the frame in your own file, save.js:24, and read that line first",
          correct: true,
          feedback:
            "The top frame can be Node or a third-party library internals. A frame in your own file corresponds to code you wrote and is where investigation starts.",
        },
        {
          id: "read-top-only",
          label: "Read only the topmost line because errors always start there",
          correct: false,
          feedback:
            "The topmost frame is just the function running when it failed; it can belong to the runtime and have nothing to do with your code.",
        },
        {
          id: "paste-all-to-ai",
          label: "Send the whole error to AI without judging anything",
          correct: false,
          feedback:
            "Sending the full trace to AI is fine, but identifying your own file's frame first confirms AI fixes the right location.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "运行 node save.js 报 TypeError，堆栈指向我自己的 loadRows (save.js:24:21)。请从这一帧附近检查代码，并沿调用者追查输入数据，说明最早在哪一步出现 undefined；修复后重新运行并确认结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Running node save.js reports a TypeError, and the stack points to my loadRows (save.js:24:21). Start near that frame, then trace its caller and input data to find where undefined first appears; rerun after the fix and verify the result.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-stack-card"><div class="wf-stack-mini"><div class="wf-stack-mini-head"><b>node save.js</b><code>TypeError</code></div><div class="wf-stack-mini-lines"><span>at loadRows <i>(save.js:24:21)</i></span><span>at handleSave <i>(save.js:5:20)</i></span><span class="muted">at processTicks… <i>(node:internal)</i></span></div></div><small>在栈里找到属于自己文件的那一帧</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点击每一帧，看它对应你代码的哪一行",
      visualKind: "stack-trace",
    },
    {
      type: "plain-explanation",
      title: "调用栈怎样读",
      items: [
        {
          title: "最上面是出错那一刻的位置",
          text: "栈顶附近通常是抛错位置，下面依次是它的调用者；运行环境或第三方库帧也可能排在最前面。",
        },
        {
          title: "只找你自己的文件",
          text: "栈里可能混有运行环境或第三方库的内部帧。属于你自己文件的帧才对应你写过的代码，是修改的起点。",
        },
        {
          title: "类型信息指向变量",
          text: "TypeError: Cannot read properties of undefined 表示代码试图读取 undefined 的属性；结合出错行与实际数据检查哪个值是 undefined。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "调用栈告诉你出错在哪里，不告诉你为什么错。同一段报错可能由数据为空、参数写错或上游改动引起，仍要结合代码和实际数据判断原因。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["server-log", "terminal", "browser-devtools"],
    },
  ],
  en: {
    quote: "The terminal printed a long error. Which line should I send to the AI?",
    tagline:
      "The position list printed when a program fails, ordered from the failure point back to the entry",
    desc: "In JavaScript and Node.js, a stack trace commonly lists the frame nearest the throw near the top, followed by its callers. Start near the top and find a frame in your own file; it gives a location clue, not proof of the root cause.",
    learning: {
      assumes: "You have seen error text in a terminal or an AI mentioning a failing line.",
      outcome:
        "You can find a frame from your own file near the top of an error stack and use it as a location clue.",
    },
    distinctions: [
      {
        label: "Server logs",
        text: "Logs record what happened over time, keeping many entries. A stack trace describes only the call positions at the moment of failure, not the full request history.",
      },
      {
        label: "On-page error text",
        text: "The message a user sees is a sentence the product writes. A stack trace is raw position output from inside the program, usually visible only in a terminal, logs, or an AI investigation.",
      },
    ],
    lessonPractice: {
      title:
        "Running the project reports TypeError: Cannot read properties of undefined. The top frame is a Node internal file, and the middle shows at loadRows (save.js:24:21). What should happen next?",
      options: [
        {
          id: "find-own-frame",
          label: "Find the frame in your own file, save.js:24, and read that line first",
          correct: true,
          feedback:
            "The top frame can be Node or a third-party library internals. A frame in your own file corresponds to code you wrote and is where investigation starts.",
        },
        {
          id: "read-top-only",
          label: "Read only the topmost line because errors always start there",
          correct: false,
          feedback:
            "The topmost frame is just the function running when it failed; it can belong to the runtime and have nothing to do with your code.",
        },
        {
          id: "paste-all-to-ai",
          label: "Send the whole error to AI without judging anything",
          correct: false,
          feedback:
            "Sending the full trace to AI is fine, but identifying your own file's frame first confirms AI fixes the right location.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Running node save.js reports a TypeError, and the stack points to my loadRows (save.js:24:21). Start near that frame, then trace its caller and input data to find where undefined first appears; rerun after the fix and verify the result.",
    },
    demo: '<div class="wf-card wf-stack-card"><div class="wf-stack-mini"><div class="wf-stack-mini-head"><b>node save.js</b><code>TypeError</code></div><div class="wf-stack-mini-lines"><span>at loadRows <i>(save.js:24:21)</i></span><span>at handleSave <i>(save.js:5:20)</i></span><span class="muted">at processTicks… <i>(node:internal)</i></span></div></div><small>Find the frame that belongs to your own file</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Click each frame to see which line of your code it points to",
        visualKind: "stack-trace",
      },
      {
        type: "plain-explanation",
        title: "How to read a stack trace",
        items: [
          {
            title: "The frame near the throw is usually near the top",
            text: "The frame nearest the throw is usually near the top, followed by its callers; a runtime or third-party frame may appear first.",
          },
          {
            title: "Look for your own files only",
            text: "The trace can mix in runtime and third-party library internals. Only frames from your own files correspond to code you wrote and can be a starting point for a fix.",
          },
          {
            title: "The error type points at a value",
            text: "TypeError: Cannot read properties of undefined means code tried to read a property from undefined; check the failing line and actual data to find which value was undefined.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it does not tell you",
        text: "A stack trace says where it failed, not why. The same error can come from empty data, a wrong argument, or an upstream change, so the cause still needs code and real data to confirm.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["server-log", "terminal", "browser-devtools"],
      },
    ],
  },
  prerequisites: ["terminal"],
});
