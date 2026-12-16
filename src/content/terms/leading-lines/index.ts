import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "leading-lines",
  name: "Leading Lines",
  cn: "引导线构图",
  cat: "色彩与构图",
  aliases: ["汇聚线构图", "透视引导线", "视觉动线"],
  prerequisites: ["rule-of-thirds", "focal-length-perspective"],
  quote:
    "让笔直的木栈桥和两侧护栏从画面左下角、右下角一路向远方汇聚，把观众目光笔直引向湖心薄雾里的小木屋。",
  tagline:
    "利用画面中真实存在的栈桥、道路、走廊或栏杆线条向远方汇聚，像箭头一样把视线一路牵引到主角身上。",
  desc: "人的眼睛天生会沿着清晰的线条走。“引导线构图”就是顺水推舟：把笔直的木栈道、林荫小路、走廊墙角或海浪岸线安排从画框底部斜斜伸向画面深处，并在所有线条最终交汇的地方放上真正的主角——哪怕主角只占画面很小一块，观众的目光也会在半秒内顺着线条精准滑过去，空间纵深感和沉浸感极强。点开下方参考线即可直观看到汇聚路径。",
  distinctions: [
    {
      targetId: "frame-within-a-frame",
      label: "框中框构图",
      text: "{c:frame-within-a-frame} 靠四周封闭的门窗框“围出”主体；{c:leading-lines} 靠由近及远延展汇聚的透视线条把视线一路“带向”主体。",
    },
    {
      targetId: "dolly-zoom",
      label: "滑动变焦",
      text: "{c:dolly-zoom} 是动态视频里通过推拉镜头扭曲透视制造眩晕压迫感；{c:leading-lines} 是静态或动态构图里用清晰空间线条温和有力地牵引目光。",
    },
  ],
  learning: {
    assumes: "想让风景照、建筑走廊或叙事插画更有纵深代入感，让观众视线自动落到你想突出的终点。",
    outcome: "利用路面、护栏、建筑屋檐等天然线条从底角伸向主角，并避免线条把视线带出画框外。",
  },
  en: {
    quote:
      "Let the straight wooden pier planks and railings sweep from the bottom corners straight toward the lone boathouse in morning mist.",
    tagline:
      "Using natural lines in a scene—paths, piers, corridors, or railings—to pull the viewer's gaze directly toward the main subject.",
    desc: "Human eyes instinctively travel along clear architectural or natural lines. Start your lines near the bottom corners and anchor your focal subject right where they converge—toggle the guide lines below to see the pull.",
    learning: {
      assumes:
        "Let the straight wooden pier planks and railings sweep from the bottom corners straight toward the lone boathouse in morning mist.",
      outcome:
        "Converging pier planks and railings draw the eye smoothly from the foreground straight to the boathouse.",
    },
    distinctions: [
      {
        label: "Frame Within a Frame",
        targetId: "frame-within-a-frame",
        text: "A frame surrounds the subject.",
      },
      {
        label: "Dolly Zoom",
        targetId: "dolly-zoom",
        text: "A dolly zoom changes perspective over time.",
      },
    ],
    demo: '<img src="/images/terms/leading-lines.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "leading-lines", title: "Leading Lines" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          { title: "Check the endpoint", text: "Follow both rails and see where your eyes land." },
          {
            title: "Start near the corners",
            text: "A broad foreground invites the viewer onto the walkway.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Competing diagonals can pull attention away from the subject.",
      },
      { type: "learning-path", title: "Learn next", ids: ["frame-within-a-frame", "dolly-zoom"] },
    ],
    lessonPractice: {
      title:
        "You want to photograph a silhouette at the far end of a long wooden pier at sunset using leading lines. How should you position the camera?",
      options: [
        {
          id: "pier-converging-to-subject",
          label:
            "Stand centered and slightly low on the pier so both railings and deck planks sweep from the bottom corners directly to the distant silhouette",
          feedback:
            "Correct. Centering slightly low turns the planks and railings into strong converging paths straight to your subject.",
          correct: true,
        },
        {
          id: "shoot-sideways-perpendicular",
          label:
            "Walk far down the beach and shoot the pier flat from the side so it forms a thin horizontal bar with zero depth",
          feedback: "Shooting flat from the side eliminates converging perspective depth.",
          correct: false,
        },
        {
          id: "empty-end-person-corner",
          label:
            "Aim the pier lines toward empty gray water while tucking the person out of sight in the far bottom-left corner",
          feedback:
            "Leading lines pull viewers toward the vanishing point, so leaving it empty pulls attention away from your subject.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist dawn landscape with unmistakable leading lines: a straight wooden pier and clean parallel railings stretch symmetrically from the lower corners straight toward a solitary boathouse resting on misty mirror-like water.",
    },
  },
  references: [
    {
      title: "Leading Lines in Photography",
      title_en: "Leading Lines in Photography",
      source: "Adobe Photography Guide",
      url: "https://www.adobe.com/creativecloud/photography/discover/leading-lines-photography.html",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/leading-lines.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "leading-lines", title: "引导线构图" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "线条终点一定要放「真正的主角」",
          text: "如果所有道路和栏杆汇聚到最后是个空荡荡的垃圾桶或电线杆，观众视线滑过去就会立刻泄气。",
        },
        {
          title: "从画框底部两角出发最稳、最有代入感",
          text: "线条起于画面下方两角，会让人产生“自己正走在这条路上”的沉浸临场感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果画面里同时出现多组方向互相冲突的杂乱斜线（如纵横交错的电线和杂乱人群），视线会被扯散，反而失去引导效果。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["frame-within-a-frame", "dolly-zoom"] },
  ],
  lessonPractice: {
    title: "你在海边长长的木栈桥上想拍远端夕阳下的人物剪影，怎样站位最能发挥「引导线构图」的威力？",
    options: [
      {
        id: "pier-converging-to-subject",
        label:
          "站在栈桥中轴线上稍微放低机位，让左右木栏杆和木板接缝从底部两角笔直汇聚向远端夕阳下的人物剪影",
        feedback: "对。放低机位居中拍摄会让两侧栏杆形成极强的汇聚透视，把视线稳稳送向人物。",
        correct: true,
      },
      {
        id: "shoot-sideways-perpendicular",
        label:
          "走到远处海滩上横向平拍栈桥侧面，让木桥变成一根横穿画面中央、没有任何纵深透视的细水平线",
        feedback: "横向侧拍会让汇聚纵深完全消失，变成一条普通横线，失去向主角牵引的力量。",
        correct: false,
      },
      {
        id: "empty-end-person-corner",
        label: "让栈桥一直汇聚向空无一物的灰色海面，而把人物藏在画面最左下角栏杆外面不起眼的地方",
        feedback: "引导线把视线全都拉向空海面，反而让藏在角落的人物被彻底忽略。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want to photograph a silhouette at the far end of a long wooden pier at sunset using leading lines. How should you position the camera?",
      options: [
        {
          id: "pier-converging-to-subject",
          label:
            "Stand centered and slightly low on the pier so both railings and deck planks sweep from the bottom corners directly to the distant silhouette",
          feedback:
            "Correct. Centering slightly low turns the planks and railings into strong converging paths straight to your subject.",
          correct: true,
        },
        {
          id: "shoot-sideways-perpendicular",
          label:
            "Walk far down the beach and shoot the pier flat from the side so it forms a thin horizontal bar with zero depth",
          feedback: "Shooting flat from the side eliminates converging perspective depth.",
          correct: false,
        },
        {
          id: "empty-end-person-corner",
          label:
            "Aim the pier lines toward empty gray water while tucking the person out of sight in the far bottom-left corner",
          feedback:
            "Leading lines pull viewers toward the vanishing point, so leaving it empty pulls attention away from your subject.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简晨雾风景摄影，采用清晰的引导线构图：一条笔直的木质栈桥与对称护栏从画面左下角和右下角笔直向前延伸汇聚，将观众视线精准引向湖心镜面雾气中一座安静的小木屋，纵深宁静。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist dawn landscape with unmistakable leading lines: a straight wooden pier and clean parallel railings stretch symmetrically from the lower corners straight toward a solitary boathouse resting on misty mirror-like water.",
    },
  },
});
