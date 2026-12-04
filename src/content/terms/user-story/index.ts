import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "user-story",
  name: "User Story",
  cn: "用户故事",
  cat: "用户与需求",
  detailKind: "technology",
  tagline: "以“角色 + 诉求 + 价值”为结构，从真实用户视角描述功能预期的需求表达框架。",
  desc: "例如，旅行者需要保存未完成的行程，以便换一台设备后继续编辑。用户故事为需求讨论提供起点，但不会替代交互细节、验收标准或技术方案。",
  quote: "先别直接列功能，写清楚是谁遇到了什么问题，解决以后有什么用。",
  aliases: ["用户叙事", "User Stories", "故事卡"],
  references: [
    {
      title: "什么是用户故事？",
      title_en: "What are User Stories?",
      source: "Agile Alliance",
      url: "https://agilealliance.org/glossary/user-stories/",
    },
    {
      title: "用户故事模板",
      title_en: "User Story Template",
      source: "Agile Alliance",
      url: "https://agilealliance.org/glossary/user-story-template/",
    },
  ],
  learning: {
    assumes: "见过只有功能名称的需求，例如“增加保存按钮”，但不知道它服务谁或解决什么问题。",
    outcome:
      "能把一个功能想法整理成包含用户、目标和原因的用户故事，并指出仍需补充的验收条件与业务规则。",
  },
  lessonPractice: {
    title: "团队准备增加“保存行程”功能。下面哪一条最适合作为用户故事？",
    options: [
      {
        id: "traveler-goal-value",
        label: "作为正在规划多日旅行的人，我希望保存未完成的行程，以便稍后继续编辑",
        correct: true,
        feedback:
          "对。这句话说明了谁有需要、希望完成什么，以及这个能力带来的结果，可以继续讨论保存范围和验收条件。",
      },
      {
        id: "implementation-list",
        label: "新增 saveTrip() 方法、数据库表和右上角蓝色按钮",
        correct: false,
        feedback:
          "这是实现与界面清单。团队仍然不知道谁需要保存、为什么需要，也无法据此判断哪些方案合适。",
      },
      {
        id: "feature-name",
        label: "增加一个体验更好的行程保存功能",
        correct: false,
        feedback:
          "这只是功能名称和模糊评价，没有说明目标用户、使用目的，也没有给后续讨论提供明确边界。",
      },
    ],
    en: {
      title: "A team plans to add trip saving. Which option works best as a user story?",
      options: [
        {
          id: "traveler-goal-value",
          label:
            "As a traveler planning a multi-day trip, I want to save an unfinished itinerary so I can continue editing it later",
          correct: true,
          feedback:
            "Correct. It names the user, goal, and value, giving the team a useful starting point for discussing scope and acceptance criteria.",
        },
        {
          id: "implementation-list",
          label: "Add a saveTrip() method, a database table, and a blue button in the top right",
          correct: false,
          feedback:
            "That is an implementation and interface list. It does not explain who needs the feature or why.",
        },
        {
          id: "feature-name",
          label: "Add a better trip-saving experience",
          correct: false,
          feedback:
            "That is only a feature label with a vague quality claim. It does not identify the user, goal, or value.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把“保存行程”整理成用户故事，分别写清目标用户、想完成的事和原因。只使用我已经提供的事实；缺少用户依据或业务规则时列成待确认问题。整理后再补充可以直接检查的验收标准，不要提前决定按钮位置和数据库结构。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Turn “save a trip” into a user story that states the target user, goal, and reason. Use only the facts I provide, and list unsupported user claims or business rules as open questions. Then add directly checkable acceptance criteria without deciding the button position or database structure.",
    },
  },
  demo: '<div class="product-mini story-mini"><small>用户故事</small><b>旅行者需要保存未完成的行程</b><span>以便稍后继续编辑</span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "“增加保存功能”怎样变成可以讨论的用户故事",
      visualKind: "user-story",
    },
    {
      type: "plain-explanation",
      title: "用户故事需要说明什么",
      items: [
        {
          title: "先说明具体用户",
          text: "写清哪类人在什么处境中提出需求，不用“所有用户”掩盖不同人的目标和限制。",
        },
        {
          title: "把功能名称改成用户目标",
          text: "“保存按钮”是方案，“稍后继续编辑未完成的行程”才是用户希望取得的结果。",
        },
        {
          title: "补充可验证的验收标准",
          text: "故事保持简短，具体范围、异常情况和完成条件再写入 {c:acceptance-criteria} 或对应 {c:use-case}。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "{c:user-story} 是需求讨论的起点，不是完整规格。它说明用户、目标和原因；{c:use-case} 继续描述用户与系统怎样交互，{c:acceptance-criteria} 说明成果必须满足哪些条件。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["acceptance-criteria", "use-case"],
    },
  ],
  en: {
    quote:
      "Before listing features, explain who has the problem, what they need, and why it matters.",
    tagline: "A brief requirement that states who needs what and why from the user's perspective",
    desc: "A traveler may need to save an unfinished itinerary so they can continue on another device. A user story starts a requirements conversation but does not replace interaction details, acceptance criteria, or technical design.",
    demo: '<div class="product-mini story-mini"><small>User story</small><b>A traveler needs to save an unfinished trip</b><span>so they can continue editing later</span></div>',
    learning: {
      assumes:
        "You have seen feature requests such as “add a save button” without a clear user or problem.",
      outcome:
        "You can turn a feature idea into a user story with a user, goal, and reason, then identify the acceptance criteria and business rules still missing.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Turn “add saving” into a user story the team can discuss",
        visualKind: "user-story",
      },
      {
        type: "plain-explanation",
        title: "What a user story needs to state",
        items: [
          {
            title: "Name a specific user",
            text: "Describe the person and situation instead of hiding different needs behind “all users.”",
          },
          {
            title: "Replace the feature label with a goal",
            text: "A save button is a solution; continuing an unfinished itinerary later is the result the user needs.",
          },
          {
            title: "Add checkable conditions separately",
            text: "Keep the story brief, then put scope, exceptions, and completion conditions in {c:acceptance-criteria} or a {c:use-case}.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A {c:user-story} starts the conversation. A {c:use-case} describes the interaction, while {c:acceptance-criteria} state what the result must satisfy.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["acceptance-criteria", "use-case"],
      },
    ],
  },
});
