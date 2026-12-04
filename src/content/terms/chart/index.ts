import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "chart",
  name: "Chart",
  cn: "图表",
  cat: "内容展示",
  quote: "用图表比较这六个月的订单变化，但不要让人只看颜色猜数值。",
  tagline: "图表是用位置、长度、大小或颜色等视觉编码来比较和理解数据的展示方式。",
  desc: "例如折线图可看订单随月份的变化，柱状图可比较不同渠道的数量；图表让趋势和差异更容易被看见。它不是数据本身，也不适合代替用户需要逐项核对的精确表格或证明因果关系。",
  references: [
    {
      title: "数据可视化",
      title_en: "Data visualization",
      source: "W3C",
      url: "https://www.w3.org/WAI/tutorials/images/complex/",
    },
  ],
  learning: {
    assumes: "看过柱状图、折线图或仪表盘。",
    outcome:
      "能从问题出发选择用于比较的数据图表，并检查标题、坐标、图例、数值和替代说明是否让结果可理解。",
  },
  lessonPractice: {
    title: "需要比较 4 个渠道本月分别带来了多少订单。怎样展示更容易比较？",
    options: [
      {
        id: "bar-comparison",
        label: "使用柱状图，并标清渠道名称、单位和数值",
        correct: true,
        feedback: "对。柱的长度让类别数量容易比较，标签和数值让结果可核对。",
      },
      {
        id: "decorative-pie",
        label: "使用饼图显示四个渠道的占比，只在悬停时查看具体订单数",
        correct: false,
        feedback:
          "饼图能看构成，但相近扇区不容易精确比较；题目要比较四个独立类别的数量，柱长更直接。",
      },
      {
        id: "causal-claim",
        label: "使用折线图，把四个渠道当成四个连续点连接起来",
        correct: false,
        feedback: "四个渠道不是连续时间点，连线会暗示不存在的顺序和趋势，无法准确表达类别比较。",
      },
    ],
    en: {
      title:
        "Operations wants to compare this month's order counts from four channels. Which display fits best?",
      options: [
        {
          id: "bar-comparison",
          label:
            "Use a bar chart with clear channel names, units, and values to compare the four channels, adding a data table when needed",
          correct: true,
          feedback:
            "Correct. Bar length makes category counts easy to compare, while labels and values keep the result checkable.",
        },
        {
          id: "decorative-pie",
          label:
            "Use only a colorful ring with no legend or values and rely on color to feel the difference",
          correct: false,
          feedback: "People cannot reliably tell what each color means or the precise difference.",
        },
        {
          id: "causal-claim",
          label:
            "Draw a trend line then state that ads caused orders to grow without other evidence",
          correct: false,
          feedback:
            "A chart can show changes happening together; it cannot prove causation on its own.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把四个渠道本月订单数做成柱状图，明确标题、月份、单位、渠道名和每根柱的数值；不要只靠颜色区分。改完后检查键盘或屏幕阅读器用户能获得同等关键信息，并保留可核对的数据表。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Turn this month's order counts from four channels into a bar chart with a clear title, month, unit, channel names, and a value for each bar; do not rely on color alone. Verify that keyboard or screen-reader users can get the same key information and retain a checkable data table.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-chart">\n    <div class="fc-chart-head"><b>近 6 个月订单</b><small>单位：单</small></div>\n    <div class="fc-chart-bars"><span style=\"--v:42%\"><i></i><small>1月</small></span><span style=\"--v:61%\"><i></i><small>2月</small></span><span style=\"--v:54%\"><i></i><small>3月</small></span><span style=\"--v:78%\"><i></i><small>4月</small></span><span style=\"--v:69%\"><i></i><small>5月</small></span><span class=\"max\" style=\"--v:91%\"><b>91</b><i></i><small>6月</small></span></div>\n    <div class="fc-foot">柱长显示差异 · 数值保留精确结果</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "六个月订单数据怎样变成可比较的趋势",
      visualKind: "chart",
    },
    {
      type: "plain-explanation",
      title: "图表帮人更快看见什么",
      items: [
        {
          title: "编码应贴合比较任务",
          text: "比较类别大小常用柱状图，观察时间变化常用折线图。选择前先问用户要比较什么，而不是先挑一个看起来最炫的图形。",
        },
        {
          title: "读图需要足够语境",
          text: "标题、时间范围、单位、坐标和图例要说明数据在讲什么；重要精确值可提供标签、提示或对应表格，颜色不能是唯一线索。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "图表不是报表的全部，也不能自动说明原因。它把数据关系可视化，仍需数据来源、时间范围和必要文字解释；用户要逐项核对金额或导出时，表格往往更合适。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["table", "statistic"],
    },
  ],
  en: {
    quote:
      "Use a chart to compare order changes over these six months, but do not make people guess values from color alone.",
    tagline:
      "A chart is a way to compare and understand data through visual encodings such as position, length, size, or color.",
    desc: "A line chart can show orders changing by month, while a bar chart compares counts across channels. Charts make trends and differences easier to notice. They are not the data itself and do not replace a precise table people must check item by item or prove causation.",
    learning: {
      assumes: "You have seen a bar chart, line chart, or dashboard.",
      outcome:
        "You can choose a chart for a comparison question and check that its title, axes, legend, values, and alternative explanation make the result understandable.",
    },
    lessonPractice: {
      title:
        "Operations wants to compare this month's order counts from four channels. Which display fits best?",
      options: [
        {
          id: "bar-comparison",
          label:
            "Use a bar chart with clear channel names, units, and values to compare the four channels, adding a data table when needed",
          correct: true,
          feedback:
            "Correct. Bar length makes category counts easy to compare, while labels and values keep the result checkable.",
        },
        {
          id: "decorative-pie",
          label:
            "Use only a colorful ring with no legend or values and rely on color to feel the difference",
          correct: false,
          feedback: "People cannot reliably tell what each color means or the precise difference.",
        },
        {
          id: "causal-claim",
          label:
            "Draw a trend line then state that ads caused orders to grow without other evidence",
          correct: false,
          feedback:
            "A chart can show changes happening together; it cannot prove causation on its own.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Turn this month's order counts from four channels into a bar chart with a clear title, month, unit, channel names, and a value for each bar; do not rely on color alone. Verify that keyboard or screen-reader users can get the same key information and retain a checkable data table.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How six months of orders become a comparable trend",
        visualKind: "chart",
      },
      {
        type: "plain-explanation",
        title: "What a chart helps people see faster",
        items: [
          {
            title: "Encoding should fit the comparison",
            text: "Bar charts commonly compare category sizes; line charts commonly show change over time. Ask what people need to compare before choosing a visually exciting shape.",
          },
          {
            title: "Reading a chart needs context",
            text: "Title, time range, unit, axes, and legend tell people what data says. Provide labels, tooltips, or a table for important exact values; color cannot be the only cue.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A chart is not the whole report and cannot automatically explain why something happened. It visualizes data relationships but still needs a source, time range, and necessary explanation. A table is often better for checking each amount or exporting.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["table", "statistic"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-chart">\n    <div class="fc-chart-head"><b>Orders · 6 months</b><small>unit: orders</small></div>\n    <div class="fc-chart-bars"><span style=\"--v:42%\"><i></i><small>Jan</small></span><span style=\"--v:61%\"><i></i><small>Feb</small></span><span style=\"--v:54%\"><i></i><small>Mar</small></span><span style=\"--v:78%\"><i></i><small>Apr</small></span><span style=\"--v:69%\"><i></i><small>May</small></span><span class=\"max\" style=\"--v:91%\"><b>91</b><i></i><small>Jun</small></span></div>\n    <div class="fc-foot">Bar length shows difference · labels preserve exact values</div>\n  </div>',
    distinctions: [
      {
        targetId: "table",
        label: "Table",
        text: "A {c:chart} uses position, length, or color to reveal trends and differences. A {c:table} preserves exact fields in rows and columns for record-by-record comparison.",
      },
    ],
  },
  aliases: ["数据图表", "可视化图表", "Data Visualization"],
  distinctions: [
    {
      targetId: "table",
      label: "表格",
      text: "{c:chart} 用位置、长度或颜色帮助看出趋势和差异；{c:table} 按行列保留精确字段，适合逐条查找和比较。",
    },
  ],
  prerequisites: ["statistic"],
});
