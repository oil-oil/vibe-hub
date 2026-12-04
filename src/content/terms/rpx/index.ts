import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rpx",
  name: "rpx",
  cn: "rpx",
  cat: "小程序",
  tagline: "随小程序窗口宽度等比缩放的尺寸单位",
  desc: "设计稿按 750 宽标注时，600rpx 的按钮在 375px 宽窗口里显示为 300px，在 450px 宽窗口里是 360px，始终占 80%。它只改变尺寸，不能自动重排分栏，也不能保证长文字不溢出。",
  demo: '<div class="record-preview"><header class="record-header"><strong>按钮尺寸换算</strong><span class="record-status">width: 600rpx</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:83.3333%"><div class="mp-width-ruler">窗口 375px = 750rpx</div><div class="mp-width-button" style="width:80%">300px</div></div></div><div class="record-row"><span>占窗口宽度</span><strong>80%</strong></div><code class="mp-equation">600 ÷ 750 × 375 = 300px</code></div></div>',
  en: {
    quote: "Why does the same button size look wider on another phone?",
    tagline: "A size unit that scales with the mini program window width",
    desc: "When a design is marked at 750 wide, a 600rpx button renders as 300px in a 375px-wide window and 360px at 450px, always 80% of the width. Relative sizing does not automatically reflow columns or prevent long text from overflowing.",
    demo: '<div class="record-preview"><header class="record-header"><strong>Button size conversion</strong><span class="record-status">width: 600rpx</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:83.3333%"><div class="mp-width-ruler">Window 375px = 750rpx</div><div class="mp-width-button" style="width:80%">300px</div></div></div><div class="record-row"><span>Share of window width</span><strong>80%</strong></div><code class="mp-equation">600 ÷ 750 × 375 = 300px</code></div></div>',
    learning: {
      assumes: "You have compared a mini program on different screen widths.",
      outcome:
        "Predict that 750rpx spans the window width, while a fixed px length keeps its pixel size.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How wide is 600rpx on two window widths?",
        visualKind: "rpx",
        example: {
          label: "Mini program teaching example",
          steps: [
            {
              id: "narrow",
              label: "375px",
              demo: '<header class="record-header"><strong>Button size conversion</strong><span class="record-status">width: 600rpx</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:83.3333%"><div class="mp-width-ruler">Window 375px = 750rpx</div><div class="mp-width-button" style="width:80%">300px</div></div></div><div class="record-row"><span>Share of window width</span><strong>80%</strong></div><code class="mp-equation">600 ÷ 750 × 375 = 300px</code></div>',
              caption:
                "750rpx spans the whole window width, so 600rpx takes 80%. The diagram encodes that proportion.",
            },
            {
              id: "wide",
              label: "450px",
              demo: '<header class="record-header"><strong>Button size conversion</strong><span class="record-status">width: 600rpx</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:100%"><div class="mp-width-ruler">Window 450px = 750rpx</div><div class="mp-width-button" style="width:80%">360px</div></div></div><div class="record-row"><span>Share of window width</span><strong>80%</strong></div><code class="mp-equation">600 ÷ 750 × 450 = 360px</code></div>',
              caption:
                "The window is wider, so the button grows from 300px to 360px while the proportion stays 80%.",
            },
            {
              id: "fixed",
              label: "300px",
              demo: '<header class="record-header"><strong>Button size conversion</strong><span class="record-status">width: 300px</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:100%"><div class="mp-width-ruler">Window 450px = 750rpx</div><div class="mp-width-button" style="width:66.6667%">300px</div></div></div><div class="record-row"><span>Share of window width</span><strong>66.7%</strong></div><code class="mp-equation">300 ÷ 450 ≈ 66.7%</code></div>',
              caption:
                "On the wider window, a fixed 300px occupies roughly two-thirds. It does not become 360px.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "How is the size calculated?",
        items: [
          {
            title: "Window width is the reference",
            text: "Displayed CSS pixels = rpx value × window width in CSS pixels ÷ 750. The reference is window width, not physical pixel density.",
          },
          {
            title: "Keep content readable",
            text: "Scaling margins and widths can help. Long labels and columns still need wrapping and layout decisions at actual device widths.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Does replacing every px with rpx make the layout fit?",
        text: "Replacing every px value with rpx does not guarantee a good layout. Text size, touch areas, and wider screens require checking separately.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["wxss", "responsive-design"],
      },
    ],
    distinctions: [
      {
        label: "px",
        text: "A fixed CSS pixel length does not convert with window width as rpx does. CSS pixels are not physical device pixels.",
      },
      {
        label: "Responsive layout",
        text: "Changes arrangement when space is insufficient. rpx scales dimensions but does not choose a new layout.",
      },
    ],
    lessonPractice: {
      title: "A window grows from 375px to 450px wide. A strip uses width: 750rpx. What happens?",
      options: [
        {
          id: "scope",
          label: "It grows to 450px and still spans the window",
          feedback: "750rpx spans the window width, so its displayed width follows the window.",
          correct: true,
        },
        {
          id: "appearance",
          label: "It remains 375px, leaving room beside it",
          feedback: "That is the behavior of a fixed 375px length, not 750rpx.",
          correct: false,
        },
        {
          id: "behavior",
          label: "It becomes 750 physical pixels on the display",
          feedback: "rpx is based on window width; it is not a count of physical pixels.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "Send this to the AI Agent in your project",
      text: "Set this mini program booking button to 600rpx, retaining centering and its label. At window widths of 375px and 450px it should occupy about 80%. Check long labels and landscape too; fix the layout if content overflows or grows too large instead of merely shrinking text.",
    },
  },
  quote: "同一个按钮尺寸，换一台手机怎么变宽了？",
  aliases: ["responsive pixel", "小程序相对单位"],
  references: [
    {
      title: "WXSS 的 rpx 尺寸单位",
      source: "WeChat Developers",
      url: "https://developers.weixin.qq.com/miniprogram/dev/framework/view/wxss.html",
      title_en: "rpx Size Unit in WXSS",
    },
    {
      title: "尺寸单位与换算",
      source: "Tencent Cloud",
      url: "https://intl.cloud.tencent.com/document/product/1219/61744",
      title_en: "Size Units and Conversion",
    },
  ],
  distinctions: [
    {
      label: "px",
      text: "固定的显示像素长度，不像 rpx 那样按窗口宽度换算；显示像素也不是屏幕物理像素。",
    },
    {
      label: "响应式布局",
      text: "空间不足时改变排列方式。rpx 只换算尺寸，不会自动把两栏变成一栏。",
    },
  ],
  prerequisites: ["wxss", "responsive-design"],
  learning: {
    assumes: "比较过不同宽度手机上的小程序画面。",
    outcome: "能判断 750rpx 对应整个窗口宽度，而固定 px 不随窗口宽度换算。",
  },
  lessonPractice: {
    title: "窗口从 375px 变宽到 450px，一条色块设为 width: 750rpx。它会怎样变化？",
    options: [
      {
        id: "scope",
        label: "变成 450px，仍铺满窗口宽度",
        feedback: "750rpx 代表整个窗口宽度，显示长度会跟着窗口宽度变化。",
        correct: true,
      },
      {
        id: "appearance",
        label: "保持 375px，旁边会多出空白",
        feedback: "这是固定 375px 的表现，750rpx 会按窗口宽度换算。",
        correct: false,
      },
      {
        id: "behavior",
        label: "变成屏幕上 750 个物理像素",
        feedback: "rpx 的基准是窗口宽度，不能按物理像素数量理解。",
        correct: false,
      },
    ],
    en: {
      title: "A window grows from 375px to 450px wide. A strip uses width: 750rpx. What happens?",
      options: [
        {
          id: "scope",
          label: "It grows to 450px and still spans the window",
          feedback: "750rpx spans the window width, so its displayed width follows the window.",
          correct: true,
        },
        {
          id: "appearance",
          label: "It remains 375px, leaving room beside it",
          feedback: "That is the behavior of a fixed 375px length, not 750rpx.",
          correct: false,
        },
        {
          id: "behavior",
          label: "It becomes 750 physical pixels on the display",
          feedback: "rpx is based on window width; it is not a count of physical pixels.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样发给项目里的 AI Agent",
    text: "请把这个小程序预约按钮的宽度改成 600rpx，保留居中和现有文字。分别在 375px、450px 的窗口宽度检查，它应占约 80%。再检查长按钮文字和横屏，发现挤出或过大时调整布局，不要只缩小字号。",
    en: {
      title: "Send this to the AI Agent in your project",
      text: "Set this mini program booking button to 600rpx, retaining centering and its label. At window widths of 375px and 450px it should occupy about 80%. Check long labels and landscape too; fix the layout if content overflows or grows too large instead of merely shrinking text.",
    },
  },
  detailKind: "foundation-concept",
  modules: [
    {
      type: "concept-visual",
      title: "600rpx 在两种宽度下占多少",
      visualKind: "rpx",
      example: {
        label: "小程序教学案例",
        steps: [
          {
            id: "narrow",
            label: "375px",
            demo: '<header class="record-header"><strong>按钮尺寸换算</strong><span class="record-status">width: 600rpx</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:83.3333%"><div class="mp-width-ruler">窗口 375px = 750rpx</div><div class="mp-width-button" style="width:80%">300px</div></div></div><div class="record-row"><span>占窗口宽度</span><strong>80%</strong></div><code class="mp-equation">600 ÷ 750 × 375 = 300px</code></div>',
            caption: "750rpx 对应整个窗口宽度，所以 600rpx 占 80%。图中长度按这个比例变化。",
          },
          {
            id: "wide",
            label: "450px",
            demo: '<header class="record-header"><strong>按钮尺寸换算</strong><span class="record-status">width: 600rpx</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:100%"><div class="mp-width-ruler">窗口 450px = 750rpx</div><div class="mp-width-button" style="width:80%">360px</div></div></div><div class="record-row"><span>占窗口宽度</span><strong>80%</strong></div><code class="mp-equation">600 ÷ 750 × 450 = 360px</code></div>',
            caption: "窗口变宽后，按钮的绝对像素从 300 变成 360，但比例仍是 80%。",
          },
          {
            id: "fixed",
            label: "300px",
            demo: '<header class="record-header"><strong>按钮尺寸换算</strong><span class="record-status">width: 300px</span></header><div class="record-content"><div class="mp-width-stage"><div class="mp-width-page" style="width:100%"><div class="mp-width-ruler">窗口 450px = 750rpx</div><div class="mp-width-button" style="width:66.6667%">300px</div></div></div><div class="record-row"><span>占窗口宽度</span><strong>66.7%</strong></div><code class="mp-equation">300 ÷ 450 ≈ 66.7%</code></div>',
            caption: "同样的宽窗口，固定 300px 只占约三分之二；它没有随窗口宽度变成 360px。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "尺寸是怎样算出来的",
      items: [
        {
          title: "以窗口宽度为基准",
          text: "显示的 px 数 = rpx 数 × 窗口显示宽度 ÷ 750。基准是窗口宽度，不是屏幕上有多少物理像素。",
        },
        {
          title: "尺寸变化后仍要检查内容",
          text: "留白和按钮宽度可以按比例适配，长文字与分栏还需要换行和重排。要在实际设备宽度上检查阅读与操作。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "把 px 全换成 rpx，就适配了吗",
      text: "把所有 px 都换成 rpx 不能保证布局合适。文字大小、点击面积和更宽设备上的显示都要单独检查。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["wxss", "responsive-design"],
    },
  ],
});
