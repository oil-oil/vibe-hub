import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "file",
  name: "File",
  cn: "文件项",
  cat: "内容展示",
  aliases: ["文件卡片", "文件列表项"],
  distinctions: [
    {
      targetId: "upload",
      label: "上传",
      text: "{c:file} 展示一个已经存在或待处理的文件；{c:upload} 包含选择、传输和处理文件的完整流程。",
    },
  ],
  tagline: "文件项是展示单个文档、图片或附件名称、状态和操作的界面单元",
  desc: "上传完成列表可显示“项目计划.pdf、2.4 MB、已上传”。文件名应最显眼，类型和状态作补充；不能只放一个图标让用户猜文件内容。",
  quote: "传上来的附件得能看到文件名和大小，还能删掉。",
  lessonPractice: {
    title:
      "用户已经选择三份附件，其中一份正在上传、一份失败、一份已完成。上传区域接下来应该显示什么？",
    options: [
      {
        id: "file-items-with-status",
        label: "逐项显示文件名、大小、处理状态，以及适用的重试或删除操作",
        correct: true,
        feedback: "文件项让用户确认具体对象和当前结果，操作也能准确作用在对应附件上。",
      },
      {
        id: "paperclip-count",
        label: "收起文件信息，只显示回形针图标和“已选择 3 个文件”",
        correct: false,
        feedback: "总数不能说明哪个文件失败或正在处理，用户也无法确认是否选对文件。",
      },
      {
        id: "upload-entry-again",
        label: "继续只显示“选择文件”按钮，全部完成后再一次性列出附件",
        correct: false,
        feedback: "传输过程中没有单项状态，用户无法发现失败、取消错误文件或判断是否需要等待。",
      },
    ],
    en: {
      title:
        "A user selected three attachments: one is uploading, one failed, and one completed. What should the upload area show next?",
      options: [
        {
          id: "file-items-with-status",
          label: "Show each file's name, size, state, and the relevant retry or remove action",
          correct: true,
          feedback:
            "File items let users confirm each object and its result, while actions target the correct attachment.",
        },
        {
          id: "paperclip-count",
          label: "Hide file details and show only a paperclip with 3 files selected",
          correct: false,
          feedback:
            "A total count cannot identify the failed or active file, and users cannot verify what they selected.",
        },
        {
          id: "upload-entry-again",
          label:
            "Keep only the Choose files button and list attachments after every upload finishes",
          correct: false,
          feedback:
            "Without per-file progress, users cannot notice failure, remove a mistaken file, or know whether to wait.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在附件选择后立即生成文件项，显示完整文件名、易读大小、上传状态和单项操作。失败项提供重试，处理中允许取消，完成项可删除；用同名文件、超长文件名和失败上传验收。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Create file items immediately after selection with readable names, sizes, upload states, and per-file actions. Failed items can retry, active ones can cancel, and completed ones can be removed. Test duplicate names, long names, and failed uploads.",
    },
  },
  demo: '<div class="catalog-file"><b>📄</b><span>项目计划.pdf<small>2.4 MB · PDF</small></span><i>⋯</i></div>',
  demoDetail:
    '<div class="catalog-file-list"><div class="catalog-file"><b>🖼</b><span>首页设计稿.png<small>4.8 MB · 已上传</small></span><em>✓</em></div><div class="catalog-file"><b>📄</b><span>项目计划.pdf<small>2.4 MB · 上传中</small></span><em>66%</em></div></div>',
  use: [
    {
      t: "<b>已上传附件</b>：让用户确认已选择的文件",
      m: "media-file",
    },
    {
      t: "<b>项目资料列表</b>：按类型和更新时间浏览文件",
      m: "media-file",
    },
    {
      t: "<b>聊天中的文件</b>：显示可下载的名称和大小",
      m: "media-file",
    },
  ],
  dont: [
    {
      t: "尚未选择文件：使用 {c:upload} 提供上传入口",
      m: "media-file",
      bad: true,
    },
    {
      t: "只显示文件图标，未提供可读文件名",
      m: "media-file",
      bad: true,
    },
    {
      t: "将文件状态或删除操作隐藏得难以找到",
      m: "media-file",
      bad: true,
    },
  ],
  scenes: ["上传完成列表", "项目资料区", "聊天附件"],
  sceneUI: [
    '<div class="catalog-file-list"><div class="catalog-file"><b>📄</b><span>需求文档.pdf<small>昨天 14:20 · 1.8 MB</small></span><i>↓</i></div></div>',
    '<div class="catalog-file-list"><div class="catalog-file"><b>🖼</b><span>首页设计稿.png<small>版本 3 · 4.8 MB</small></span><i>⋯</i></div></div>',
    '<div class="catalog-file-list"><div class="catalog-file"><b>📎</b><span>会议纪要.docx<small>林小hu · 12:30</small></span><i>↓</i></div></div>',
  ],
  anatomy: {
    demo: '<div class="catalog-file"><span class="ap" data-ap="type"><b>📄</b></span><span class="ap" data-ap="name">项目计划.pdf<small>2.4 MB · PDF</small></span><span class="ap" data-ap="action"><i>↓</i></span></div>',
    parts: [
      {
        key: "type",
        cn: "类型提示",
        en: "Type",
        desc: "图标和文字一起帮用户识别文件",
        desc_en: "Use an icon and text together to identify the type",
      },
      {
        key: "name",
        cn: "文件信息",
        en: "Name",
        desc: "名称优先，大小和状态作辅助",
        desc_en: "Prioritize the name; size and status support it",
      },
      {
        key: "action",
        cn: "操作",
        en: "Action",
        desc: "下载、预览或更多操作清楚可达",
        desc_en: "Keep download, preview, or more actions reachable",
      },
    ],
    demo_en:
      '<div class="catalog-file"><span class="ap" data-ap="type"><b>📄</b></span><span class="ap" data-ap="name">project-plan.pdf<small>2.4 MB · PDF</small></span><span class="ap" data-ap="action"><i>↓</i></span></div>',
  },
  variants: [
    {
      cn: "紧凑行",
      en: "Compact",
      demo: '<div class="catalog-file"><b>📄</b><span>计划.pdf</span></div>',
      when: "聊天和窄列表",
      when_en: "In chat or a narrow list",
      demo_en: '<div class="catalog-file"><b>📄</b><span>plan.pdf</span></div>',
    },
    {
      cn: "带上传状态",
      en: "Status",
      demo: '<div class="catalog-file"><b>📄</b><span>计划.pdf<small>上传中 66%</small></span></div>',
      when: "传输正在进行时",
      when_en: "While transfer is in progress",
      demo_en:
        '<div class="catalog-file"><b>📄</b><span>plan.pdf<small>Uploading 66%</small></span></div>',
    },
    {
      cn: "卡片",
      en: "Card",
      demo: '<div class="catalog-file" style="width:150px;display:block"><b>🖼</b><span>封面.png<small>4.8 MB</small></span></div>',
      when: "图片或文件需要预览时",
      when_en: "When an image or file needs a preview",
      demo_en:
        '<div class="catalog-file" style="width:150px;display:block"><b>🖼</b><span>cover.png<small>4.8 MB</small></span></div>',
    },
  ],
  en: {
    quote: "For uploaded attachments, show the filename and size and let people remove them.",
    tagline: "A UI row or card that shows one document, image, or attachment and its status",
    desc: "An upload list might show `project-plan.pdf`, 2.4 MB, and Uploaded. Make the filename most prominent and use type and status as support; an icon alone does not identify the file.",
    demo: '<div class="catalog-file"><b>📄</b><span>project-plan.pdf<small>2.4 MB · PDF</small></span><i>⋯</i></div>',
    demoDetail:
      '<div class="catalog-file-list"><div class="catalog-file"><b>🖼</b><span>homepage-design.png<small>4.8 MB · Uploaded</small></span><em>✓</em></div><div class="catalog-file"><b>📄</b><span>project-plan.pdf<small>2.4 MB · Uploading</small></span><em>66%</em></div></div>',
    scenes: ["Completed upload", "Project files", "Chat attachment"],
    sceneUI: [
      '<div class="catalog-file-list"><div class="catalog-file"><b>📄</b><span>requirements.pdf<small>Yesterday, 2:20 PM · 1.8 MB</small></span><i>↓</i></div></div>',
      '<div class="catalog-file-list"><div class="catalog-file"><b>🖼</b><span>homepage-design.png<small>Version 3 · 4.8 MB</small></span><i>⋯</i></div></div>',
      '<div class="catalog-file-list"><div class="catalog-file"><b>📎</b><span>meeting-notes.docx<small>Alex · 12:30 PM</small></span><i>↓</i></div></div>',
    ],
    distinctions: [
      {
        targetId: "upload",
        label: "Upload",
        text: "{c:file} displays a file that exists or is being processed. {c:upload} covers the full flow of choosing, transferring, and processing a file.",
      },
    ],
    variants: [
      {
        when: "In chat or a narrow list",
        demo: '<div class="catalog-file"><b>📄</b><span>plan.pdf</span></div>',
      },
      {
        when: "While transfer is in progress",
        demo: '<div class="catalog-file"><b>📄</b><span>plan.pdf<small>Uploading 66%</small></span></div>',
      },
      {
        when: "When an image or file needs a preview",
        demo: '<div class="catalog-file" style="width:150px;display:block"><b>🖼</b><span>cover.png<small>4.8 MB</small></span></div>',
      },
    ],
    use: [
      {
        t: "Uploaded attachments",
        m: "media-file",
      },
      {
        t: "Project-file browsing",
        m: "media-file",
      },
      {
        t: "Chat attachments",
        m: "media-file",
      },
    ],
    dont: [
      {
        t: "No file selected: use {c:upload}",
        m: "media-file",
        bad: true,
      },
      {
        t: "An icon with no readable filename",
        m: "media-file",
        bad: true,
      },
      {
        t: "A hidden status or delete action",
        m: "media-file",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="catalog-file-list"><div class="catalog-file"><b>📄</b><span>requirements.pdf<small>Yesterday, 2:20 PM · 1.8 MB</small></span><i>↓</i></div></div>',
    '<div class="catalog-file-list"><div class="catalog-file"><b>🖼</b><span>homepage-design.png<small>Version 3 · 4.8 MB</small></span><i>⋯</i></div></div>',
    '<div class="catalog-file-list"><div class="catalog-file"><b>📎</b><span>meeting-notes.docx<small>Alex · 12:30 PM</small></span><i>↓</i></div></div>',
  ],
});
