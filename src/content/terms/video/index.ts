import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "video",
  name: "Video",
  cn: "视频",
  cat: "内容展示",
  aliases: ["视频播放器", "嵌入视频"],
  distinctions: [
    {
      targetId: "image",
      label: "图片",
      text: "{c:video} 有时间轴、播放控制和声音等持续内容；{c:image} 只展示一个静态画面。",
    },
  ],
  tagline: "视频是可在页面中播放、包含连续画面和时间进度的媒体内容",
  desc: "产品操作演示或课程讲解可通过视频呈现动态步骤，例如“用 2 分钟创建项目”。封面应说明内容和时长，并提供字幕、声音控制和加载失败提示；关键说明不能只留在视频里。",
  quote: "我想在页面里放个视频，用户点一下就能看。",
  lessonPractice: {
    title: "帮助页用两分钟视频演示创建项目，步骤是完成任务所必需的信息。怎样提供更完整？",
    options: [
      {
        id: "controlled-captioned-video",
        label: "提供封面、时长、播放控制、字幕和文字步骤，并处理加载失败",
        correct: true,
        feedback:
          "视频展示动态过程，字幕和文字步骤确保静音、无法播放或需要快速查阅时仍能完成任务。",
      },
      {
        id: "autoplay-with-sound",
        label: "页面打开后自动有声播放，并把暂停和字幕入口收到设置里",
        correct: false,
        feedback: "自动声音会打断用户并消耗资源，也没有解决字幕和替代说明的需要。",
      },
      {
        id: "video-only-instructions",
        label: "只放视频播放器，把所有关键步骤从页面文字中删除",
        correct: false,
        feedback: "无法播放、听不清或只想定位一步的用户会失去完成任务所需的信息。",
      },
    ],
    en: {
      title:
        "A help page uses a two-minute video to demonstrate project creation, and the steps are necessary to complete the task. What is a complete delivery?",
      options: [
        {
          id: "controlled-captioned-video",
          label:
            "Provide a poster, duration, controls, captions, written steps, and a load-failure state",
          correct: true,
          feedback:
            "Video shows motion, while captions and written steps preserve the task for muted playback, failure, and quick reference.",
        },
        {
          id: "autoplay-with-sound",
          label: "Autoplay with sound on page open and place pause and captions inside settings",
          correct: false,
          feedback:
            "Automatic sound interrupts users and consumes resources, while still failing to provide captions or alternatives.",
        },
        {
          id: "video-only-instructions",
          label: "Keep only the player and remove every required step from the surrounding page",
          correct: false,
          feedback:
            "Users who cannot play or hear it, or who need one step quickly, lose the information required to complete the task.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请嵌入创建项目的教学视频，显示封面、时长、播放和声音控制，默认不自动有声播放。补充准确字幕和同等信息的文字步骤，并验证视频加载失败时用户仍能完成任务。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Embed the project-creation tutorial with a poster, duration, playback, and volume controls, without sound autoplay. Add accurate captions and equivalent written steps, and verify users can complete the task if the video fails.",
    },
  },
  references: [
    {
      title: "<video> 视频嵌入元素",
      title_en: "<video>: The Video Embed element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video",
    },
  ],
  demo: '<div class="catalog-video"><div>▶</div><span>产品演示 · 02:18</span></div>',
  demoDetail:
    '<div class="catalog-video"><div>▶</div><span>用 2 分钟完成项目设置</span><small>02:18 · 中文字幕</small></div>',
  use: [
    {
      t: "<b>产品操作演示</b>：展示一段动态流程",
      m: "video-demo",
    },
    {
      t: "<b>课程和教程</b>：提供时长、字幕和继续观看入口",
      m: "video-course",
    },
    {
      t: "<b>品牌故事</b>：在首屏后补充背景与情绪",
      m: "video-story",
    },
  ],
  dont: [
    {
      t: "关键说明只放在视频中：同时提供文字说明或字幕",
      m: "video-text",
      bad: true,
    },
    {
      t: "页面打开时自动播放带声音的视频",
      m: "video-autoplay",
      bad: true,
    },
    {
      t: "缺少封面、时长或加载失败提示",
      m: "video-missing",
      bad: true,
    },
  ],
  scenes: ["产品演示", "教程课程", "品牌介绍"],
  sceneUI: [
    '<div class="catalog-video"><div>▶</div><span>用 2 分钟创建第一个项目<small>02:18</small></span></div>',
    '<div class="catalog-video"><div>▶</div><span>第 3 课：设置权限<small>08:40 · 已看 60%</small></span></div>',
    '<div class="catalog-video"><div>▶</div><span>我们如何做这款产品<small>01:32</small></span></div>',
  ],
  anatomy: {
    demo: '<div class="catalog-video"><span class="ap" data-ap="poster"><div>▶</div></span><span class="ap" data-ap="title">产品演示</span><span class="ap" data-ap="meta"><small>02:18 · 中文字幕</small></span></div>',
    parts: [
      {
        key: "poster",
        cn: "封面和播放入口",
        en: "Poster",
        desc: "让用户先判断是否播放",
        desc_en: "Lets people decide whether to play",
      },
      {
        key: "title",
        cn: "标题",
        en: "Title",
        desc: "简要说明视频内容",
        desc_en: "Briefly explains the video",
      },
      {
        key: "meta",
        cn: "时长与辅助信息",
        en: "Meta",
        desc: "显示时长、字幕或观看进度",
        desc_en: "Shows duration, captions, or viewing progress",
      },
    ],
    demo_en:
      '<div class="catalog-video"><span class="ap" data-ap="poster"><div>▶</div></span><span class="ap" data-ap="title">Product demo</span><span class="ap" data-ap="meta"><small>02:18 · English captions</small></span></div>',
  },
  variants: [
    {
      cn: "封面卡片",
      en: "Poster card",
      demo: '<div class="catalog-video"><div>▶</div><span>产品演示</span></div>',
      when: "作为列表或文章中的播放入口",
      when_en: "As a play entry in a list or article",
      demo_en: '<div class="catalog-video"><div>▶</div><span>Product demo</span></div>',
    },
    {
      cn: "行内播放器",
      en: "Inline player",
      demo: '<div class="catalog-video"><div>❚❚</div><span>01:12 / 02:18</span></div>',
      when: "用户已开始观看时",
      when_en: "After someone starts watching",
      demo_en: '<div class="catalog-video"><div>❚❚</div><span>01:12 / 02:18</span></div>',
    },
    {
      cn: "课程进度",
      en: "Course",
      demo: '<div class="catalog-video"><div>▶</div><span>第 3 课<small>已看 60%</small></span></div>',
      when: "需要继续学习时",
      when_en: "When the learner needs to resume",
      demo_en:
        '<div class="catalog-video"><div>▶</div><span>Lesson 3<small>60% watched</small></span></div>',
    },
  ],
  en: {
    quote: "Put a video on the page that people can play with one click.",
    tagline: "Media with moving images and a duration that plays on a page",
    desc: "Video can demonstrate a product action or teach a course, such as “Create a project in two minutes.” The poster should state the topic and length, and the player needs captions, sound controls, and a clear failure state.",
    demo: '<div class="catalog-video"><div>▶</div><span>Product demo · 02:18</span></div>',
    demoDetail:
      '<div class="catalog-video"><div>▶</div><span>Set up a project in two minutes</span><small>02:18 · English captions</small></div>',
    scenes: ["Product demo", "Tutorial", "Brand introduction"],
    sceneUI: [
      '<div class="catalog-video"><div>▶</div><span>Create your first project in two minutes<small>02:18</small></span></div>',
      '<div class="catalog-video"><div>▶</div><span>Lesson 3: Set permissions<small>08:40 · 60% watched</small></span></div>',
      '<div class="catalog-video"><div>▶</div><span>How we made this product<small>01:32</small></span></div>',
    ],
    distinctions: [
      {
        targetId: "image",
        label: "Image",
        text: "{c:video} has time-based content, playback controls, and often sound. {c:image} shows a single static frame.",
      },
    ],
    variants: [
      {
        when: "As a play entry in a list or article",
        demo: '<div class="catalog-video"><div>▶</div><span>Product demo</span></div>',
      },
      {
        when: "After someone starts watching",
        demo: '<div class="catalog-video"><div>❚❚</div><span>01:12 / 02:18</span></div>',
      },
      {
        when: "When the learner needs to resume",
        demo: '<div class="catalog-video"><div>▶</div><span>Lesson 3<small>60% watched</small></span></div>',
      },
    ],
    use: [
      {
        t: "Product walkthrough",
        m: "video-demo",
      },
      {
        t: "Course or tutorial",
        m: "video-course",
      },
      {
        t: "Brand story after the hero",
        m: "video-story",
      },
    ],
    dont: [
      {
        t: "Essential information only in video",
        m: "video-text",
        bad: true,
      },
      {
        t: "Autoplaying sound on page load",
        m: "video-autoplay",
        bad: true,
      },
      {
        t: "No poster, duration, or load-failure message",
        m: "video-missing",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="catalog-video"><div>▶</div><span>Create your first project in two minutes<small>02:18</small></span></div>',
    '<div class="catalog-video"><div>▶</div><span>Lesson 3: Set permissions<small>08:40 · 60% watched</small></span></div>',
    '<div class="catalog-video"><div>▶</div><span>How we made this product<small>01:32</small></span></div>',
  ],
});
