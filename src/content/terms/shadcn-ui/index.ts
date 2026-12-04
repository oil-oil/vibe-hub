import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "shadcn-ui",
  name: "shadcn/ui",
  cn: "shadcn/ui",
  cat: "CSS 与组件",
  detailKind: "technology",
  tagline: "shadcn/ui 是一套可复制到项目里、由项目自己维护的按钮、表单和弹窗代码。",
  desc: "例如加入按钮后，项目里会多出一份按钮代码；修改这份代码，网站里的对应按钮也会改变。它不是在线组件服务，后续更新和修复都由项目自己负责。",
  quote: "有没有一套好看的现成组件，代码直接复制进项目就能改？",
  references: [
    {
      title: "shadcn CLI",
      title_en: "CLI",
      source: "shadcn/ui",
      url: "https://ui.shadcn.com/docs/cli",
    },
  ],
  aliases: ["shadcn"],
  learning: {
    assumes: "知道项目里有文件，也见过按钮。",
    outcome: "能判断 shadcn/ui 添加后的 Button 代码在项目内，修改后需要由项目自己维护。",
  },
  lessonPractice: {
    title: "运行 shadcn/ui 的 Button 添加命令后，团队应该怎样理解这个组件？",
    options: [
      {
        id: "project-owned-code",
        label: "Button 代码已经写进项目，页面引用这份文件，后续修改和升级由项目自己维护",
        correct: true,
        feedback: "对。shadcn/ui 交付的是进入项目的组件源码，不是只能远程调用的黑盒服务。",
      },
      {
        id: "remote-service",
        label: "Button 仍托管在 shadcn/ui 服务器，项目只能调整调用参数，不能修改组件文件",
        correct: false,
        feedback: "添加命令会把代码写进项目，项目可以直接修改，也要承担后续维护。",
      },
      {
        id: "automatic-upgrades",
        label: "Button 会自动跟随所有上游更新，不需要检查本地改动或兼容性",
        correct: false,
        feedback: "本地组件不会自动安全升级；更新时仍要审查项目自己的修改和使用位置。",
      },
    ],
    en: {
      title:
        "After running the shadcn/ui command to add Button, how should the team understand the component?",
      options: [
        {
          id: "project-owned-code",
          label:
            "Button code now lives in the project, pages import that file, and the project owns future changes and upgrades",
          correct: true,
          feedback:
            "Correct. shadcn/ui provides component source that enters the project, not a remote black-box service.",
        },
        {
          id: "remote-service",
          label:
            "Button remains hosted by shadcn/ui, so the project can only change call parameters and cannot edit the component file",
          correct: false,
          feedback:
            "The add command writes code into the project, where it can be edited and must be maintained.",
        },
        {
          id: "automatic-upgrades",
          label:
            "Button automatically follows every upstream update without reviewing local changes or compatibility",
          correct: false,
          feedback:
            "A local component does not upgrade safely by itself; updates still require review of project changes and usage.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "先检查项目是否已经初始化 shadcn/ui，以及是否已有 Button 组件；已有就直接复用，不要重复生成。若 shadcn/ui 已初始化但缺少 Button，请在项目根目录运行 `npx shadcn@latest add button`，然后在一个现有页面引用生成的 Button。完成后告诉我组件文件写到了哪里，并运行项目检查、打开页面确认按钮样式和点击行为正常。",
    en: {
      title: "You can say this to an AI Agent",
      text: "First check whether this project has initialized shadcn/ui and already contains a Button component. Reuse an existing Button instead of generating a duplicate. If shadcn/ui is initialized but Button is missing, run `npx shadcn@latest add button` from the project root, then use the generated Button on an existing page. Tell me where the component file was written, run the project checks, and open the page to verify its appearance and click behavior.",
    },
  },
  demo: '\n  <div class="tech-card-visual tc-shadcn">\n    <div class="tc-shadcn-command"><small>终端</small><code>npx shadcn@latest add button</code></div>\n    <i>写入 →</i>\n    <div class="tc-shadcn-file"><small>你的项目</small><code>components/ui/button.tsx</code><span>可以直接修改</span></div>\n    <div class="tc-shadcn-preview"><small>页面使用项目里的代码</small><button>保存更改</button></div>\n    <div class="tc-foot">代码进入项目 · 后续由项目维护</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "运行命令后，Button 代码去了哪里？",
      visualKind: "shadcn-ui",
    },
    {
      type: "plain-explanation",
      title: "添加命令怎样把组件代码放进项目",
      items: [
        {
          title: "命令添加文件",
          text: "添加 Button 后，组件文件会写进当前项目的目录。",
        },
        {
          title: "文件就是你能修改的部分",
          text: "打开项目里的 Button 文件，可以改文字样式、大小或按钮行为。",
        },
        {
          title: "预览读的是这份代码",
          text: "保存修改后，页面重新使用项目里的 Button，所以预览会变化。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "添加前先找项目里有没有已有 Button；添加后不要把它当成不会变的外部黑盒，升级和改动都要看自己的文件。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["react", "tailwind-css", "button", "form", "modal"],
    },
  ],
  en: {
    quote: "Is there a set of good-looking components I can copy into my project and customize?",
    tagline: "A collection of editable UI component code that you add to a React project",
    desc: "Adding Button puts component files in your project, so changing those files changes the buttons on your site. It is not an online component service; your project owns the maintenance after you add it.",
    demo: '\n  <div class="tech-card-visual tc-shadcn">\n    <div class="tc-shadcn-command"><small>Terminal</small><code>npx shadcn@latest add button</code></div>\n    <i>writes →</i>\n    <div class="tc-shadcn-file"><small>Your project</small><code>components/ui/button.tsx</code><span>Editable here</span></div>\n    <div class="tc-shadcn-preview"><small>The page uses the project code</small><button>Save changes</button></div>\n    <div class="tc-foot">Code enters the project · the project maintains it</div>\n  </div>',
    learning: {
      assumes: "You know a project contains files and includes buttons.",
      outcome:
        "You can tell that a shadcn/ui Button lives in the project and must be maintained there.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where does Button code go after the command runs?",
        visualKind: "shadcn-ui",
      },
      {
        type: "plain-explanation",
        title: "How adding a component puts code in the project",
        items: [
          {
            title: "The command adds files",
            text: "Adding Button writes component files into the current project.",
          },
          {
            title: "The files are yours to change",
            text: "Open the Button file to change its style, size, or behavior.",
          },
          {
            title: "The preview uses that code",
            text: "After you save, the page uses the updated project component.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Before adding a component, check whether the project already has one. Afterward, it is not an untouched external black box: review upgrades and changes in your files.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["react", "tailwind-css", "button", "form", "modal"],
      },
    ],
  },
  prerequisites: ["react", "tailwind-css", "npm"],
});
