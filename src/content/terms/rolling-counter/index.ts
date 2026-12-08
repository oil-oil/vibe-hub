import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rolling-counter",
  name: "Rolling Counter",
  cn: "数值滚动变化",
  cat: "动画",
  quote: "数据更新的时候，能不能让数字像里程表一样顺滑滚到新值，不要一下子生硬地跳过去？",
  tagline: "数字发生变化时，平滑过渡到新数值而不是瞬间跳变的动效。",
  desc: "看板里的活跃用户、营收或完成率刷新时，让数字顺滑滚动一下，人眼一眼就能看出涨了还是跌了。做这个效果有个很重要的细节：一定要打开等宽数字（tabular-nums），否则 1 和 8 宽度不同，滚动时整行数字和后面的单位会一直左右晃。另外，每秒刷好几次的实时表格别加滚动动画，系统开启减少动效时直接显示结果就行。",
  aliases: ["Tabular Counter", "数字滚动动画", "滚轮计数器", "里程表数字", "Number Ticker"],
  prerequisites: ["transition", "easing"],
  references: [
    {
      title: "CSS font-variant-numeric 与等宽数字（tabular-nums）",
      title_en: "CSS font-variant-numeric (tabular-nums)",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric",
    },
    {
      title: "Window.requestAnimationFrame() 帧同步动画",
      title_en: "Window: requestAnimationFrame() method",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame",
    },
  ],
  distinctions: [
    {
      targetId: "statistic",
      label: "统计数值",
      text: "{c:statistic} 是展示关键指标和趋势的数据卡片本身；{c:rolling-counter} 是让里面的数字从旧值平滑滚到新值的动效。",
    },
    {
      targetId: "transition",
      label: "过渡",
      text: "{c:transition} 通常用在颜色、位移、透明度这些样式变化上；{c:rolling-counter} 专门针对数字本身，让数值一步步滚到新结果。",
    },
  ],
  learning: {
    assumes: "见过仪表盘或里程表里数字顺滑滚动递增的效果。",
    outcome: "知道怎么让数字滚动得顺滑又不左右抖动，也知道哪些场景不该加这个动画。",
  },
  lessonPractice: {
    title:
      "看板里的营收数字从 12,480 滚动到 12,608 时，整行数字和后面的「元」一直在左右晃。最直接的解决办法是什么？",
    options: [
      {
        id: "enable-tabular-nums",
        label: "开启等宽数字（tabular-nums），统一字宽",
        feedback:
          "对。普通字体里 1 比 8 窄，滚起来整行就会跟着抖；开启等宽数字后，整行就纹丝不动了。",
        correct: true,
      },
      {
        id: "slow-down-counter",
        label: "把滚动时间拉长到 3 秒，让晃动变慢一点",
        feedback: "拉长时间只会让数字晃得更久，还会拖慢用户看清结果的速度。",
        correct: false,
      },
      {
        id: "add-blur-filter",
        label: "滚动的时候给数字加模糊效果，遮住抖动",
        feedback: "变模糊只会让数字看不清，并没有解决字宽不一致的问题。",
        correct: false,
      },
    ],
    en: {
      title:
        "While a revenue number rolls from 12,480 to 12,608, the whole line and its trailing unit jitter horizontally. What is the direct fix?",
      options: [
        {
          id: "enable-tabular-nums",
          label: "Turn on tabular numbers (tabular-nums) so every digit takes the same width",
          feedback:
            "Correct. In proportional fonts, 1 is narrower than 8, so the line shifts every frame; tabular numbers lock every digit to the same width.",
          correct: true,
        },
        {
          id: "slow-down-counter",
          label: "Stretch the animation to 3 seconds so the wobble feels slower",
          feedback:
            "A slower animation just drags out the jitter and makes people wait to read the real number.",
          correct: false,
        },
        {
          id: "add-blur-filter",
          label: "Blur the digits while rolling to hide the shifting edges",
          feedback: "Blurring hurts legibility without fixing the changing digit widths.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给顶部的核心指标数字加上平滑滚动效果：数据更新时前快后慢地滚到新数值，记得开启等宽数字（tabular-nums）防止滚动时左右抖动；如果用户开启了减少动效，就直接显示最终数字。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a smooth rolling counter to the top metric numbers: ease quickly into the new value when data updates, and enable tabular numerals so digits never jitter horizontally while rolling. Jump straight to the final number when reduced motion is turned on.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-rolling"><div class="wm-rolling-top"><span class="wm-rolling-label">月活用户</span><span class="wm-rolling-delta">+128</span></div><div class="wm-rolling-digits" aria-hidden="true"><span class="wm-digit">2</span><span class="wm-digit">4</span><span class="wm-digit-sep">,</span><span class="wm-digit">8</span><span class="wm-digit is-drum"><i>5</i><b>6</b><i>7</i></span><span class="wm-digit is-drum"><i>9</i><b>0</b><i>1</i></span></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点一下切换数据，试试开和关等宽防抖的区别",
      visualKind: "rolling-counter",
      example: {
        label: "数值滚动变化与等宽防抖对比",
        steps: [
          {
            id: "rolling-counter__tabular",
            label: "开启等宽防抖",
            demo: '<header class="record-header"><strong>等宽数字 · 稳稳对齐</strong><span class="record-status is-success">推荐</span></header><div class="record-content"><div class="record-row"><span>效果</span><strong class="is-success">每个数字一样宽，滚动时单位和小数点纹丝不动</strong></div></div>',
            caption: "开了等宽数字后，不管滚过 1 还是 8，整行宽度不变，看着非常利落。",
            action: {
              label: "关掉等宽看抖动",
              target: "rolling-counter__proportional",
            },
          },
          {
            id: "rolling-counter__proportional",
            label: "关闭等宽防抖",
            demo: '<header class="record-header"><strong>普通字宽 · 左右晃动</strong><span class="record-status is-error">容易抖</span></header><div class="record-content"><div class="record-row"><span>效果</span><strong class="is-error">1 比 8 窄，滚起来整行和单位一直左右跳</strong></div></div>',
            caption: "没开等宽数字时，数字一滚整行就会发抖，显得粗糙又晃眼。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做好数字滚动的三件小事",
      items: [
        {
          title: "一定要开等宽数字",
          text: "让 0 到 9 占一样的横向宽度，小数点、逗号和后面的单位才不会跟着左右乱晃。",
        },
        {
          title: "前快后慢，半秒左右停稳",
          text: "动画别拖太久，半秒上下最利落——开头快一点、快到终点时轻轻减速停住，既看得出变化又不让人干等。",
        },
        {
          title: "读屏只念最终结果",
          text: "屏幕阅读器只需要读出最终的新数字，别把中间闪过的几十帧数字全念出来。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "高频刷新的表格别加滚动动画",
      text: "行情看板、实时监控这种每秒刷新好几次的表格，如果每个格子都在滚，画面会乱成一团。直接更新数字即可，系统开启 `{c:prefers-reduced-motion}` 时也要跳过动画直接显示结果。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["statistic", "easing", "micro-interaction", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "When our numbers update, can they roll smoothly to the new value like an odometer instead of snapping abruptly?",
    tagline:
      "An animation that smoothly rolls digits to a new value instead of snapping instantly.",
    desc: "Rolling counters make KPI changes immediately noticeable on dashboards and metric cards. Always enable tabular numbers (tabular-nums) so differing digit widths never make the line jitter horizontally. Skip rolling animations on high-frequency tables, and jump straight to the final figure under reduced motion.",
    demo: '<div class="wm-card wm-rolling"><div class="wm-rolling-top"><span class="wm-rolling-label">Monthly Active</span><span class="wm-rolling-delta">+128</span></div><div class="wm-rolling-digits" aria-hidden="true"><span class="wm-digit">2</span><span class="wm-digit">4</span><span class="wm-digit-sep">,</span><span class="wm-digit">8</span><span class="wm-digit is-drum"><i>5</i><b>6</b><i>7</i></span><span class="wm-digit is-drum"><i>9</i><b>0</b><i>1</i></span></div></div>',
    learning: {
      assumes: "You have seen dashboard counters or odometers roll smoothly between values.",
      outcome:
        "Make rolling numbers feel crisp without horizontal jitter, and know when to skip the animation.",
    },
    distinctions: [
      {
        targetId: "statistic",
        label: "Statistic",
        text: "{c:statistic} is the card displaying a key metric and trend. {c:rolling-counter} is the motion that rolls the number from its old value to the new one.",
      },
      {
        targetId: "transition",
        label: "Transition",
        text: "{c:transition} smoothly animates styles like color or position. {c:rolling-counter} specifically animates a number stepping from one value to another.",
      },
    ],
    lessonPractice: {
      title:
        "While a revenue number rolls from 12,480 to 12,608, the whole line and its trailing unit jitter horizontally. What is the direct fix?",
      options: [
        {
          id: "enable-tabular-nums",
          label: "Turn on tabular numbers (tabular-nums) so every digit takes the same width",
          feedback:
            "Correct. In proportional fonts, 1 is narrower than 8, so the line shifts every frame; tabular numbers lock every digit to the same width.",
          correct: true,
        },
        {
          id: "slow-down-counter",
          label: "Stretch the animation to 3 seconds so the wobble feels slower",
          feedback:
            "A slower animation just drags out the jitter and makes people wait to read the real number.",
          correct: false,
        },
        {
          id: "add-blur-filter",
          label: "Blur the digits while rolling to hide the shifting edges",
          feedback: "Blurring hurts legibility without fixing the changing digit widths.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a smooth rolling counter to the top metric numbers: ease quickly into the new value when data updates, and enable tabular numerals so digits never jitter horizontally while rolling. Jump straight to the final number when reduced motion is turned on.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Update the numbers and toggle tabular alignment to see the difference",
        visualKind: "rolling-counter",
        example: {
          label: "Rolling counter stability comparison",
          steps: [
            {
              id: "rolling-counter__tabular",
              label: "Tabular on",
              demo: '<header class="record-header"><strong>Tabular numbers</strong><span class="record-status is-success">Rock steady</span></header><div class="record-content"><div class="record-row"><span>Result</span><strong class="is-success">Equal digit width keeps punctuation and units still</strong></div></div>',
              caption:
                "With tabular numbers on, rolling past 1s and 8s never shifts the line horizontally.",
              action: {
                label: "Turn off tabular numbers",
                target: "rolling-counter__proportional",
              },
            },
            {
              id: "rolling-counter__proportional",
              label: "Tabular off",
              demo: '<header class="record-header"><strong>Proportional digits</strong><span class="record-status is-error">Visible jitter</span></header><div class="record-content"><div class="record-row"><span>Result</span><strong class="is-error">Changing widths shake the trailing unit every frame</strong></div></div>',
              caption:
                "Without tabular numbers, narrow digits like 1 cause the whole line to wobble.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three small details that make it feel right",
        items: [
          {
            title: "Always turn on tabular numbers",
            text: "Giving 0–9 identical width keeps commas, decimals, and units completely steady while numbers roll.",
          },
          {
            title: "Keep it brief and ease out",
            text: "Around half a second is the sweet spot—brisk at the start, gently settling onto the final digit.",
          },
          {
            title: "Announce only the final value",
            text: "Screen readers should read the settled final figure rather than every intermediate frame.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Skip rolling animations on high-frequency tables",
        text: "Live tickers or monitoring tables that update multiple times a second get messy when dozens of cells roll at once. Swap values directly there, and bypass rolling under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["statistic", "easing", "micro-interaction", "prefers-reduced-motion"],
      },
    ],
  },
});
