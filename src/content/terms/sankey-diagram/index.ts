import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "sankey-diagram",
  name: "Sankey Diagram",
  cn: "桑基图",
  cat: "数据可视化",
  aliases: ["桑基流向图", "流量分配图", "Sankey Flow"],
  prerequisites: ["chart", "conversion-funnel"],
  quote: "我想看清预算和访客从入口一路分流到各个去向的比例，线条越粗代表占比越大。",
  tagline: "用连线宽窄直接表示数量多少，用来展示流量、资金或资源如何分流与汇总的流向图。",
  desc: "做用户来源转化、公司收支拆解或能源消耗分析时，普通漏斗只能看“总共有多少留下来”，看不清流失的人去了哪里、各渠道又汇进了哪个页面。桑基图把每一股流向画成宽窄成比例的丝带，粗细一眼分出大头和小头。节点和连线别超过三四层，否则丝带互相打结反而读不出重点。",
  distinctions: [
    {
      targetId: "conversion-funnel",
      label: "转化漏斗",
      text: "{c:conversion-funnel} 是一条单线从上往下看每步剩下多少；{c:sankey-diagram} 能同时看清多条分支如何分叉、合并与流向不同终点。",
    },
  ],
  learning: {
    assumes: "见过单一路径的转化漏斗，想展示多来源、多去向之间的比例分配。",
    outcome: "知道什么场景该用桑基图，并能让 AI 控制层级数量、支持悬停高亮单条路径。",
  },
  references: [
    {
      title: "D3 Sankey Documentation",
      title_en: "D3 Sankey Documentation",
      source: "Observable / D3",
      url: "https://observablehq.com/@d3/sankey/2",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M15 33C88 33 99 76 185 76" fill="none" stroke="var(--brand)" stroke-width="33"/><path d="M15 75Q70 75 106 42T185 26" fill="none" stroke="currentColor" stroke-width="16"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "选一个来源，看看访客去了哪里",
      visualKind: "sankey-diagram",
      example: {
        label: "桑基图",
        steps: [
          {
            id: "sankey-diagram__0",
            label: "宽度就是数值本身",
            demo: "<div>宽度就是数值本身</div>",
            caption: "读者不用挨个读百分比，靠丝带粗细就能立刻抓住占大头的主路径。",
            action: {
              label: "悬停聚焦能救复杂连线",
              target: "sankey-diagram__1",
            },
          },
          {
            id: "sankey-diagram__1",
            label: "悬停聚焦能救复杂连线",
            demo: "<div>悬停聚焦能救复杂连线</div>",
            caption:
              "多对多流向难免交叉，加上鼠标移到某个来源就只亮起它的下游路径，阅读负担立刻减半。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "宽度就是数值本身",
          text: "读者不用挨个读百分比，靠丝带粗细就能立刻抓住占大头的主路径。",
        },
        {
          title: "悬停聚焦能救复杂连线",
          text: "多对多流向难免交叉，加上鼠标移到某个来源就只亮起它的下游路径，阅读负担立刻减半。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果你只关心同一指标随时间的涨跌（比如每天营收），别用桑基图，折线图或柱状图更直接；节点超过 15 个时应先把细碎小项合并成“其他”。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart", "conversion-funnel"],
    },
  ],
  lessonPractice: {
    title:
      "你用桑基图画公司月度支出，细分了 25 个小类目，结果画面上几十条细线互相交叉。怎么改最有效？",
    options: [
      {
        id: "group-small",
        label: "保留占比最大的前几个主类目，把零散小项合并为“其他”，并加上悬停高亮单条路径",
        feedback: "对。桑基图靠主次粗细讲故事，合并长尾项并加聚焦交互才能读清。",
        correct: true,
      },
      {
        id: "equal-width",
        label: "把所有连线改成一样粗，这样细线也能看清，不再按人数区分",
        feedback: "连线一样粗就失去了桑基图用宽度表达比例的核心意义。",
        correct: false,
      },
      {
        id: "add-3d",
        label: "给每条丝带加上 3D 渐变和发光特效",
        feedback: "特效只会加重交叉区域的视觉混乱。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your company expense Sankey splits spending into 25 tiny categories, creating a tangle of thin crossing ribbons. What fixes it best?",
      options: [
        {
          id: "group-small",
          label:
            "Keep the top major categories, group small ones into 'Other', and highlight one path on hover",
          feedback:
            "Correct. Sankey diagrams shine when main flows stand out and long-tail categories are grouped.",
          correct: true,
        },
        {
          id: "equal-width",
          label: "Make every ribbon the exact same thickness so tiny flows are easier to see",
          feedback: "Equal widths destroy the proportional encoding that defines a Sankey diagram.",
          correct: false,
        },
        {
          id: "add-3d",
          label: "Add 3D bevels and glowing gradients to every band",
          feedback: "Visual effects make overlapping ribbons harder to trace, not easier.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "用桑基图展示从 3 个流量来源到落地页、注册、付费与流失的分流去向：连线宽度按人数比例缩放，鼠标悬停任意节点或流向时只高亮相关路径，其余变淡，避免线条交错看不清。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build a clean Sankey diagram showing traffic flowing from 3 acquisition sources through landing, signup, paid, and drop-off: scale ribbon width proportionally, and dim unrelated flows when hovering any node or band.",
    },
  },
  en: {
    quote:
      "Show how visitors split from each channel into signups, purchases, and drop-offs, using thicker bands for bigger shares.",
    tagline:
      "A flow chart where ribbon width directly represents quantity, showing how traffic, money, or resources split and merge across stages.",
    desc: "Unlike a single-path funnel, a Sankey diagram reveals both where volume comes from and where each branch goes. Keep it to 3 or 4 stages, merge tiny tail categories into 'Other', and highlight connected ribbons on hover so crossings stay effortless to trace.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M15 33C88 33 99 76 185 76" fill="none" stroke="var(--brand)" stroke-width="33"/><path d="M15 75Q70 75 106 42T185 26" fill="none" stroke="currentColor" stroke-width="16"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Where do visitors from each source go?",
        visualKind: "sankey-diagram",
        example: {
          label: "Sankey Diagram",
          steps: [
            {
              id: "sankey-diagram__0",
              label: "Read the width",
              demo: "<div>Read the width</div>",
              caption: "A ribbon twice as wide carries twice as many visitors.",
              action: {
                label: "Follow one route",
                target: "sankey-diagram__1",
              },
            },
            {
              id: "sankey-diagram__1",
              label: "Follow one route",
              demo: "<div>Follow one route</div>",
              caption: "Highlight one source and dim the rest to trace each branch.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Read the width",
            text: "A ribbon twice as wide carries twice as many visitors.",
          },
          {
            title: "Follow one route",
            text: "Highlight one source and dim the rest to trace each branch.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Use a line for daily revenue. Combine small sources when a flow has more than fifteen nodes.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart", "conversion-funnel"],
      },
    ],
    lessonPractice: {
      title:
        "Your company expense Sankey splits spending into 25 tiny categories, creating a tangle of thin crossing ribbons. What fixes it best?",
      options: [
        {
          id: "group-small",
          label:
            "Keep the top major categories, group small ones into 'Other', and highlight one path on hover",
          feedback:
            "Correct. Sankey diagrams shine when main flows stand out and long-tail categories are grouped.",
          correct: true,
        },
        {
          id: "equal-width",
          label: "Make every ribbon the exact same thickness so tiny flows are easier to see",
          feedback: "Equal widths destroy the proportional encoding that defines a Sankey diagram.",
          correct: false,
        },
        {
          id: "add-3d",
          label: "Add 3D bevels and glowing gradients to every band",
          feedback: "Visual effects make overlapping ribbons harder to trace, not easier.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build a clean Sankey diagram showing traffic flowing from 3 acquisition sources through landing, signup, paid, and drop-off: scale ribbon width proportionally, and dim unrelated flows when hovering any node or band.",
    },
    learning: {
      assumes:
        "Show how visitors split from each channel into signups, purchases, and drop-offs, using thicker bands for bigger shares.",
      outcome:
        "Where do visitors from each source go? A ribbon twice as wide carries twice as many visitors.",
    },
    distinctions: [
      {
        targetId: "conversion-funnel",
        label: "Conversion Funnel",
        text: "{c:conversion-funnel} tracks drop-off through a sequence. A flow chart where ribbon width directly represents quantity, showing how traffic, money, or resources split and merge across stages.",
      },
    ],
  },
});
