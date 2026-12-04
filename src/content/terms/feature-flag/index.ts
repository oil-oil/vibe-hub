import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "feature-flag",
  name: "Feature Flag",
  cn: "功能开关",
  cat: "上线与排错",
  quote: "新行程编辑器先只给内部同事看，出问题时不用重新部署就能立刻关闭。",
  tagline: "功能开关是运行时按配置或用户条件启用、停用代码路径的机制。",
  desc: "例如同一版本已经包含新编辑器，但开关只让内部账号进入新路径，其他用户继续看到旧页面。它把代码部署与功能开放分开；长期不用的开关仍要清理，也不能代替版本回滚和数据恢复。",
  references: [
    {
      title: "功能开关简介",
      title_en: "Feature flagging introduction",
      source: "OpenFeature",
      url: "https://openfeature.dev/docs/reference/intro/",
    },
  ],
  learning: {
    assumes: "知道一个新功能不一定要同时开放给所有用户。",
    outcome: "能判断何时应按用户范围渐进开放，以及关闭开关能止住哪一部分影响。",
  },
  lessonPractice: {
    title:
      "新推荐页已部署，但团队想先让内部员工试用，出现错误能立即让大家回旧页且不重新部署。最适合的是？",
    options: [
      {
        id: "flag-rollout",
        label: "给新推荐路径加功能开关，只对内部员工开启；异常时关闭开关",
        correct: true,
        feedback: "对。开关能控制谁进入已部署的新路径，并快速停止这条路径。",
      },
      {
        id: "full-rollback",
        label: "每次只想调整试用范围都回滚整个版本",
        correct: false,
        feedback: "回滚影响整个版本，不能细致控制同一版本中谁看新功能。",
      },
      {
        id: "delete-code",
        label: "先把旧页代码永久删除，等出问题再恢复",
        correct: false,
        feedback: "这会失去快速回到旧路径的能力，也不是渐进开放。",
      },
    ],
    en: {
      title:
        "The new recommendation page is deployed, but the team wants only employees to try it first and everyone to return to the old page immediately on error without redeploying. What fits best?",
      options: [
        {
          id: "flag-rollout",
          label:
            "Add a feature flag for the new path, enable it only for employees, and disable it on anomaly",
          correct: true,
          feedback:
            "Correct. A flag controls who enters an already-deployed new path and can stop that path quickly.",
        },
        {
          id: "full-rollback",
          label: "Roll back the entire version whenever the trial audience needs adjustment",
          correct: false,
          feedback:
            "Rollback affects a whole version and cannot finely control who sees one feature in it.",
        },
        {
          id: "delete-code",
          label: "Permanently delete old-page code first, then restore it if there is a problem",
          correct: false,
          feedback:
            "That removes the ability to return quickly to the old path and is not gradual exposure.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给新推荐页加功能开关：默认只对内部员工开启，其他用户继续走旧页。上线后监控新路径错误率；超过阈值就关闭开关，并确认所有用户已回到旧路径，不要因此回滚整个版本。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a feature flag for the new recommendation page: enable it for employees only by default and keep other users on the old page. Monitor the new-path error rate after release; above threshold, disable the flag and confirm everyone returns to the old path without rolling back the entire version.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-feature-flag"><div class="tdv-flag"><header>smart-itinerary <b>ON</b></header><section><p><small>员工</small>AI 智能排程</p><p><small>普通用户</small>经典行程</p></section></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一份代码怎样让内部用户看到新功能、其他人走旧路径",
      visualKind: "feature-flag",
    },
    {
      type: "plain-explanation",
      title: "开关把什么分开",
      items: [
        {
          title: "部署与开放可以不是同一时刻",
          text: "代码可以已随版本部署，但开关只让内部人员、少量用户或满足条件的人进入新路径。团队先观察真实信号，再逐步扩大范围，而不必等到代码重新发布才开始控制。",
        },
        {
          title: "关闭开关是针对路径的快速止损",
          text: "新推荐功能异常时，关闭开关会让用户回到旧路径；随后仍要查看监控、修复根因并验证。开关本身不会修复数据问题，也不自动恢复整个版本。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "功能开关不是版本回滚。关闭开关通常只停用一条功能路径，其他同版改动仍在运行；回滚恢复的是整个版本或配置。它也不是永久删除功能代码，长期不用的开关应在确认后清理。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["monitoring", "rollback"],
    },
  ],
  en: {
    quote:
      "Open the new recommendation feature to employees first; if error rate rises, turn off the new path immediately without redeploying.",
    tagline:
      "A feature flag enables or disables a code path at runtime according to configuration or user conditions.",
    desc: "The same deployed code can send employees to a new recommendation page while other people stay on the old path; closing the flag stops the new path on anomaly. It separates deploying code from deciding who gets a feature. Permanently deleting code or restoring a whole old version is not a feature flag itself.",
    demo: '<div class="testing-delivery-preview tdv-feature-flag"><div class="tdv-flag"><header>smart-itinerary <b>ON</b></header><section><p><small>Staff</small>AI smart itinerary</p><p><small>Customers</small>Classic itinerary</p></section></div></div>',
    learning: {
      assumes: "You know a new feature does not have to open to every user at once.",
      outcome:
        "You can tell when to expose a feature gradually by user scope and what portion of impact disabling a flag can stop.",
    },
    lessonPractice: {
      title:
        "The new recommendation page is deployed, but the team wants only employees to try it first and everyone to return to the old page immediately on error without redeploying. What fits best?",
      options: [
        {
          id: "flag-rollout",
          label:
            "Add a feature flag for the new path, enable it only for employees, and disable it on anomaly",
          correct: true,
          feedback:
            "Correct. A flag controls who enters an already-deployed new path and can stop that path quickly.",
        },
        {
          id: "full-rollback",
          label: "Roll back the entire version whenever the trial audience needs adjustment",
          correct: false,
          feedback:
            "Rollback affects a whole version and cannot finely control who sees one feature in it.",
        },
        {
          id: "delete-code",
          label: "Permanently delete old-page code first, then restore it if there is a problem",
          correct: false,
          feedback:
            "That removes the ability to return quickly to the old path and is not gradual exposure.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a feature flag for the new recommendation page: enable it for employees only by default and keep other users on the old page. Monitor the new-path error rate after release; above threshold, disable the flag and confirm everyone returns to the old path without rolling back the entire version.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How the same code shows a new feature to employees and the old path to others",
        visualKind: "feature-flag",
      },
      {
        type: "plain-explanation",
        title: "What a flag separates",
        items: [
          {
            title: "Deployment and exposure can happen at different times",
            text: "Code can already be deployed, while a flag sends only employees, a small group, or qualifying people to the new path. Observe real signals, then expand without waiting for another code release to control access.",
          },
          {
            title: "Turning a flag off quickly stops one path",
            text: "When new recommendations misbehave, turning off the flag returns people to the old path; monitoring, root-cause repair, and verification still follow. A flag does not repair data or restore a whole version.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A feature flag is not a version rollback. Disabling one normally stops only one feature path while other same-version changes keep running; rollback restores a whole prior version or configuration. It is also not permanent code deletion; retire unused flags after confirmation.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["monitoring", "rollback"],
      },
    ],
    distinctions: [
      {
        targetId: "rollback",
        label: "Rollback",
        text: "A {c:feature-flag} controls which people enter a code path at runtime. A {c:rollback} restores a system, configuration, or version to a known-good state.",
      },
      {
        targetId: "quality-gate",
        label: "Quality Gate",
        text: "A {c:feature-flag} controls access to code paths dynamically at runtime; a {c:quality-gate} enforces test-passing and linting thresholds before code is merged or released.",
      },
    ],
  },
  aliases: ["Feature Flag", "Feature Toggle", "Feature Gate", "功能旗标", "特性开关", "功能门禁"],
  distinctions: [
    {
      targetId: "rollback",
      label: "回滚",
      text: "{c:feature-flag} 用运行时配置控制哪些用户进入新代码路径；{c:rollback} 恢复的是系统、配置或版本的已知可用状态。",
    },
    {
      targetId: "quality-gate",
      label: "质量门禁",
      text: "{c:feature-flag} 在软件运行时按用户身份或租户条件动态控制能否使用某项功能；{c:quality-gate} 在开发与发布阶段用自动化测试卡住不合格的代码，阻断坏版本流入生产。",
    },
  ],
  prerequisites: ["deployment", "state"],
});
