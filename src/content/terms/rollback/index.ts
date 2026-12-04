import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rollback",
  name: "Rollback",
  cn: "回滚",
  cat: "上线与排错",
  quote: "新版本让预订失败率升高，先切回上一版，并确认版本号和错误率真的恢复。",
  tagline: "回滚是把系统或配置恢复到先前已知可用状态，以停止新版本造成的影响。",
  desc: "例如 v2 上线后错误率明显上升，可以把流量切回 v1，再检查线上版本和关键指标是否恢复。修好代码后发布 v3 属于向前修复；关闭功能开关也不一定改变部署版本。",
  references: [
    {
      title: "Kubernetes Deployment 回滚",
      title_en: "Kubernetes Deployment rollback",
      source: "Kubernetes",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment",
    },
  ],
  learning: {
    assumes: "知道发布后可能出现需要立即止损的问题。",
    outcome: "能区分回滚与向前修复，并要求版本和健康信号两份回滚成功证据。",
  },
  lessonPractice: {
    title: "v2 发布后登录错误率升高，团队把镜像切回 v1。接下来哪项才算完成回滚验证？",
    options: [
      {
        id: "version-and-health",
        label: "确认线上实际运行 v1，并确认登录错误率和登录成功结果恢复",
        correct: true,
        feedback: "对。既要证明切换目标已运行，也要证明用户受影响的信号已恢复。",
      },
      {
        id: "command-only",
        label: "命令显示成功就结束，不需要看线上指标",
        correct: false,
        feedback: "命令成功不保证流量已经用到目标版本，也不保证异常已经消失。",
      },
      {
        id: "new-fix-only",
        label: "立刻开始修 v2，不再关心当前线上状态",
        correct: false,
        feedback: "向前修复可以后续进行，但当前需要先证实影响已经被止住。",
      },
    ],
    en: {
      title:
        "After v2 raises login error rate, the team switches the image back to v1. What completes rollback verification?",
      options: [
        {
          id: "version-and-health",
          label:
            "Confirm production is actually running v1 and that login error rate and login success recover",
          correct: true,
          feedback:
            "Correct. Prove both that the target is running and that the user-impact signal recovered.",
        },
        {
          id: "command-only",
          label: "End when the command reports success, without checking production metrics",
          correct: false,
          feedback:
            "A successful command does not guarantee traffic uses the target version or the anomaly disappeared.",
        },
        {
          id: "new-fix-only",
          label: "Immediately start fixing v2 and ignore the current live state",
          correct: false,
          feedback: "A forward fix can follow, but first prove the present impact has stopped.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "若登录错误率超过阈值，请把生产从 v2 回滚到上一个已知可用的 v1。完成后同时确认实际运行版本是 v1，且登录错误率和成功率恢复；把两项证据告诉我。",
    en: {
      title: "You can say this to an AI Agent",
      text: "If login error rate crosses its threshold, roll production back from v2 to the last known-good v1. Afterward, confirm both that v1 is actually running and that login error and success rates recovered; report both pieces of evidence.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-rollback"><div class="tdv-rollback"><p><span>v2.14.0</span><em>0% 流量</em></p><p class="is-live"><span>v2.13.4</span><em>100% 流量</em></p><footer>错误率 6.8% → <b>0.2%</b></footer></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "版本 v2 出现异常后怎样切回已知可用的 v1",
      visualKind: "rollback",
    },
    {
      type: "plain-explanation",
      title: "回滚成功要看两份证据",
      items: [
        {
          title: "先恢复已知可用状态以缩小影响",
          text: "当新版本造成明显用户影响时，切回已验证的版本或配置能快速停止扩散。回滚目标应明确，不能只说“恢复一下”而不知道回的是哪一份版本。",
        },
        {
          title: "切换完成不等于健康恢复",
          text: "回滚后先确认实际运行版本已经变回目标版本，再看登录成功率、错误率或关键操作是否恢复。若指标未恢复，问题可能不只在这次版本。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "回滚不是修好代码后再发布一个新版本，那叫向前修复。它也不同于关闭功能开关：开关只停用一条新路径，回滚会恢复整个版本或配置到先前状态。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["monitoring", "feature-flag"],
    },
  ],
  en: {
    quote:
      "When a new version sends login error rate sharply up, roll back to the last known-good version; then confirm both running version and metrics recover.",
    tagline:
      "Rollback restores a system or configuration to a previous known-good state to stop current impact.",
    desc: "If v2 causes abnormal login errors, switch the running image or configuration back to v1 and check the live version, login result, and error rate recover. It aims to reduce impact first. Fixing the issue and shipping a new version later is a forward fix, not rollback.",
    demo: '<div class="testing-delivery-preview tdv-rollback"><div class="tdv-rollback"><p><span>v2.14.0</span><em>0% traffic</em></p><p class="is-live"><span>v2.13.4</span><em>100% traffic</em></p><footer>Errors 6.8% → <b>0.2%</b></footer></div></div>',
    learning: {
      assumes: "You know a release can create a problem that needs immediate impact reduction.",
      outcome:
        "You can distinguish rollback from a forward fix and require both version and health signals as rollback evidence.",
    },
    lessonPractice: {
      title:
        "After v2 raises login error rate, the team switches the image back to v1. What completes rollback verification?",
      options: [
        {
          id: "version-and-health",
          label:
            "Confirm production is actually running v1 and that login error rate and login success recover",
          correct: true,
          feedback:
            "Correct. Prove both that the target is running and that the user-impact signal recovered.",
        },
        {
          id: "command-only",
          label: "End when the command reports success, without checking production metrics",
          correct: false,
          feedback:
            "A successful command does not guarantee traffic uses the target version or the anomaly disappeared.",
        },
        {
          id: "new-fix-only",
          label: "Immediately start fixing v2 and ignore the current live state",
          correct: false,
          feedback: "A forward fix can follow, but first prove the present impact has stopped.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "If login error rate crosses its threshold, roll production back from v2 to the last known-good v1. Afterward, confirm both that v1 is actually running and that login error and success rates recovered; report both pieces of evidence.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How abnormal v2 returns to known-good v1",
        visualKind: "rollback",
      },
      {
        type: "plain-explanation",
        title: "Rollback success needs two kinds of evidence",
        items: [
          {
            title: "Restore a known-good state to reduce impact",
            text: "When a new version materially affects people, returning to a verified version or configuration can stop spread quickly. State the target clearly rather than saying only “restore it.”",
          },
          {
            title: "A completed switch is not recovered health",
            text: "First confirm the target version is actually running, then inspect login success, error rate, or key action recovery. If metrics do not recover, the problem may extend beyond this version.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Rollback is not fixing code and shipping another version; that is a forward fix. It also differs from disabling a feature flag: a flag stops one new path, while rollback restores a whole version or configuration to a prior state.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["monitoring", "feature-flag"],
      },
    ],
    distinctions: [
      {
        targetId: "feature-flag",
        label: "Feature flag",
        text: "{c:rollback} restores a system or configuration to a previously known-good state. A {c:feature-flag} can disable one code path without necessarily changing the deployed version.",
      },
    ],
  },
  aliases: ["Rollback", "版本回滚", "回退"],
  distinctions: [
    {
      targetId: "feature-flag",
      label: "功能开关",
      text: "{c:rollback} 把系统或配置恢复到先前已知可用状态；{c:feature-flag} 可以关闭一条功能路径，但不一定改变当前部署版本。",
    },
  ],
  prerequisites: ["deployment", "monitoring"],
});
