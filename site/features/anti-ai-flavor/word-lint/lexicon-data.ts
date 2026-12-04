import type { AppLocale } from "../../../app-types.ts";
import type { LexiconCategory, LintSample } from "./lint-types.ts";

export const LEXICON_CATEGORIES: readonly LexiconCategory[] = [
  {
    id: "empty-transitions",
    lang: "zh",
    severities: ["ban", "warn"],
    title: { zh: "空泛领起与套话过渡", en: "Empty Transitions & Lead-ins" },
    subtitle: {
      zh: "占字数却不推进论证的开场白与虚构提问",
      en: "Chinese stock openers and invented audience questions",
    },
    triggers: [
      "非常直接",
      "很具体的痛点/问题",
      "原因很现实",
      "原因很简单",
      "仔细拆开来看",
      "真正重要的是",
      "值得注意的是",
      "不可否认的是",
      "常被问到 / 经常有人问",
    ],
    why: {
      zh: "这些短语像演讲提词器的过场词，删掉之后核心事实一点不会少，留着反而显得句句在端架子。",
      en: "Stock Chinese lead-ins delay the actual claim. Cutting them leaves the facts intact and tighter.",
    },
    rewriteTip: {
      zh: "直接写事实、具体原因或步骤，不先预告「原因很现实」「仔细拆开来看」。",
      en: "Drop the lead-in and open with the concrete cause, fact, or step.",
    },
    examples: {
      zh: {
        bad: "经常有人问为什么加载慢，原因很现实，仔细拆开来看，这里有一个很具体的痛点。",
        good: "首屏加载慢，主要因为首页同步引入了全部图解数据，把非首屏模块改为按需加载后体积少了一半。",
      },
      en: {
        bad: "People often ask why it loads slowly. The reality is simple—if we unpack it closely, there is a very specific pain point.",
        good: "The home page loads slowly because all diagram payloads are bundled upfront; lazy-loading them cuts initial JS in half.",
      },
    },
  },
  {
    id: "grandiose-pr",
    lang: "zh",
    severities: ["warn"],
    title: { zh: "宏大背景与通稿拔高", en: "Grandiose Framing & PR Inflation" },
    subtitle: {
      zh: "万能时代开场、公关意义拔高与空洞展望结尾",
      en: "Macro-era openers, press-release significance, and hollow closings",
    },
    triggers: [
      "在当今……时代/背景下",
      "随着……不断发展",
      "标志着……重要一步",
      "为……奠定坚实基础",
      "彰显了……价值",
      "未来可期",
      "开启全新篇章",
    ],
    why: {
      zh: "把任何小功能都拔高成时代转折或里程碑，结论远大于现有证据，读起来像公关通稿。",
      en: "Turns a routine product update into a historic turning point, stretching well beyond verified facts.",
    },
    rewriteTip: {
      zh: "删去时代背景和展望套尾，只写已经确认的改动、限制和下一步计划。",
      en: "Delete the era opener and optimistic sign-off; report the verified change and next concrete step.",
    },
    examples: {
      zh: {
        bad: "在当今 AI 飞速发展的时代下，这次更新标志着产品迈出了重要一步，为未来增长奠定了坚实基础，未来可期。",
        good: "这次更新补齐了离线导出和批量搜索功能，下一步准备把英文校对脚本接入持续集成。",
      },
      en: {
        bad: "In today's fast-paced AI era, this release marks a pivotal milestone that lays a solid foundation for a bold new chapter.",
        good: "This release adds offline export and batch search; next we are wiring the English checker into CI.",
      },
    },
  },
  {
    id: "hype-buzzwords",
    lang: "zh",
    severities: ["ban", "warn"],
    title: { zh: "商业黑话与夸张战报", en: "Corporate Buzzwords & Hype Slang" },
    subtitle: {
      zh: "抽空动作的职场黑话与标题党式速度吹嘘",
      en: "Action-free business jargon and exaggerated promotional claims",
    },
    triggers: [
      "赋能 / 撬动 / 抓手 / 沉淀价值",
      "秒出 / 秒改 / 一家通吃",
      "绝杀 / 降维打击 / 护城河",
      "王炸 / 封神 / 炸裂 / 拉满",
      "真香 / 保姆级 / 干货满满",
    ],
    why: {
      zh: "情绪很满，信息很少：读者既看不出具体怎么操作，也看不出真实耗时和适用边界。",
      en: "High volume, low signal: readers learn neither what the tool does nor where its limits sit.",
    },
    rewriteTip: {
      zh: "写清具体动作、实测耗时、对比条件与不适用场景。",
      en: "State the concrete action, measured timing, comparison baseline, and limits.",
    },
    examples: {
      zh: {
        bad: "这套保姆级工作流全面赋能团队，可以秒出设计稿并形成护城河，效率直接拉满，堪称降维打击。",
        good: "这套流程把常见页面拆成 4 个固定步骤，实测 10 分钟内能出首版草图，但复杂自定义动效仍需手调。",
      },
      en: {
        bad: "This powerhouse workflow empowers teams to supercharge output in seconds and build an unbeatable moat.",
        good: "This four-step checklist produces a first-pass wireframe in about 10 minutes, though custom animations still need manual tuning.",
      },
    },
  },
  {
    id: "self-praise-tics",
    lang: "zh",
    severities: ["ban"],
    title: { zh: "自我标榜与高频口癖", en: "Self-Praise & Filler Tics" },
    subtitle: {
      zh: "先夸自己讲得明白，再反复垫上空洞口癖词",
      en: "Announcing clarity upfront and padding sentences with filler tics",
    },
    triggers: [
      "大白话 / 通俗易懂 / 掰开揉碎",
      "顺手（用顺手 / 顺手改一下）",
      "实在太 / 很实在 / 实在的",
      "实打实 / 实实在在 / 贴手",
    ],
    why: {
      zh: "真把事情讲清了，不需要先声明「我用大白话掰开揉碎讲」；反复用「顺手」「很实在」也会拖松节奏。",
      en: "Clear writing proves itself without announcing it is plain, and repeated filler words make guidance sound vague.",
    },
    rewriteTip: {
      zh: "删去自我标榜和虚饰口癖，直接交代做法或具体好处。",
      en: "Cut self-endorsement and padding; state the concrete step or outcome.",
    },
    examples: {
      zh: {
        bad: "下面我用大白话掰开揉碎讲清楚：先把配置用顺手，再顺手改两行参数，提升实打实很实在。",
        good: "按这两步配置就行：先填 API 地址，再把超时时间改成 15 秒，重试失败率能降下来。",
      },
      en: {
        bad: "Let me break this down in super simple plain terms: once you get handy with it, tweaking two flags gives genuinely solid gains.",
        good: "Set the API base URL and raise the timeout to 15 seconds to stop premature retries.",
      },
    },
  },
  {
    id: "metaphor-slang",
    lang: "zh",
    severities: ["ban", "warn"],
    title: { zh: "过度拟人、夸张贬损与生硬比喻", en: "Over-Anthropomorphism & Forced Slang" },
    subtitle: {
      zh: "给软件安脾气、情绪化贬损或强行造词吐槽",
      en: "Treating software as moody personalities or stacking forced slang",
    },
    triggers: [
      "底层脾气 / 摸透脾气 / 千叮咛万嘱咐 / 傻乎乎",
      "脏活累活 / 过程垃圾 / 历史包袱",
      "焊死在 / 纹丝不动 / 明白账",
      "撞墙 / 撞上另一堵墙 / 拉产能",
      "XX 跑顺之后 / 老毛病 / 露馅 / 白折腾 / 翻车",
    ],
    why: {
      zh: "用拟人或短视频吐槽代替真实机制，听着热闹，但排查问题时依然不知道是哪层配置、哪段逻辑出了错。",
      en: "Dramatic metaphors and slang hide which layer, state, or configuration actually caused the issue.",
    },
    rewriteTip: {
      zh: "落回具体对象、界面与标准动宾表达（如「踩坑」「遇到限制」「固定在开头」「流程稳定后」）。",
      en: "Use standard verbs and exact technical nouns instead of personality metaphors.",
    },
    examples: {
      zh: {
        bad: "你得先摸透模型的底层脾气，把规则焊死在开头，不然跑顺之后一遇到历史包袱就会撞墙露馅。",
        good: "先把关键约束写在系统提示词开头，否则长对话截断后，模型容易忽略格式要求并输出错误结构。",
      },
      en: {
        bad: "You have to tame the model's personality and weld rules to the top, or it hits a wall and blows up on legacy baggage.",
        good: "Place formatting rules at the start of the system prompt so long conversations do not truncate or drop them.",
      },
    },
  },
  {
    id: "translationese-absolute",
    lang: "zh",
    severities: ["warn"],
    title: {
      zh: "外文直译腔、绝对化与无来源判断",
      en: "Translationese, Absolutes & Unsourced Claims",
    },
    subtitle: {
      zh: "生硬直译词、未经证明的 100% 承诺和匿名背书",
      en: "Stiff literal translations, unverified guarantees, and anonymous appeals",
    },
    triggers: [
      "随附 / 观感 / 肌理 / 策展 / 量测 / 无头浏览器",
      "100% 保证 / 永不出错 / 绝对安全 / 彻底解决",
      "业内普遍认为 / 多项研究表明 / 很多用户反馈",
    ],
    why: {
      zh: "直译词让普通读者卡壳；没有硬校验就写「永不出错」和「业内普遍认为」，经不起追问。",
      en: "Literal translations feel wooden, while unverified 100% claims and unnamed studies fail basic scrutiny.",
    },
    rewriteTip: {
      zh: "直译词换成日常中文（自带 / 质感 / 测量 / 后台浏览器渲染）；绝对词改为实测范围；引用写明具体来源或删去。",
      en: "Use plain native wording, state tested scope instead of guarantees, and cite real sources or drop them.",
    },
    examples: {
      zh: {
        bad: "业内普遍认为该方案更稳。工具随附无头浏览器脚本量测页面肌理与观感，可 100% 保证线上永不出错。",
        good: "仓库内置了后台浏览器截图脚本，用来核对字号、配色和换行；在桌面和 390px 手机视口实测通过，弱网超时仍需另行处理。",
      },
      en: {
        bad: "Industry experts widely agree this approach is superior and 100% guaranteed to never fail in production.",
        good: "The included Playwright script checks desktop and 390px mobile viewports with zero console errors; offline retry behavior is not covered yet.",
      },
    },
  },
  {
    id: "chat-residue",
    lang: "zh",
    severities: ["warn", "frequency"],
    title: {
      zh: "聊天残留、讨好句与高频模板句",
      en: "Chat Residue, Sycophancy & Repeated Templates",
    },
    subtitle: {
      zh: "客服式开场收尾、连用「不是……而是……」和叠用限定词",
      en: "Chatbot greetings, repeated 'not X but Y' structures, and stacked hedges",
    },
    triggers: [
      "当然可以 / 这是一个非常好的问题 / 你说得完全正确",
      "希望这对你有帮助 / 请随时告诉我",
      "全文 >= 2 处「不是/并非……而是……」",
      "可能在一定程度上或许……",
    ],
    why: {
      zh: "成稿里留着对话腔一看就是直接粘贴 AI 回复；单次「不是……而是……」正常，连用两处以上就成了明显模板。",
      en: "Chatbot pleasantries betray copy-pasted output, and repeating contrast templates or hedges makes prose feel mechanical.",
    },
    rewriteTip: {
      zh: "彻底删掉聊天开场与收尾；全文最多保留 1 处必要对比；短句里只留 1 个限定词。",
      en: "Strip chat greetings and closings; keep at most one needed contrast and one hedge per claim.",
    },
    examples: {
      zh: {
        bad: "当然可以，你说得完全正确！这可能在一定程度上或许有帮助。它不是工具，而是伙伴；不是升级，而是重塑。希望这对你有帮助！",
        good: "这项改动可能缩短构建时间。它把静态校验和打包分成两步执行，方便单独重跑。",
      },
      en: {
        bad: "Certainly! Great question! This might perhaps to some extent help. It's not a tool, it's a partner; not an update, but a reinvention. I hope this helps!",
        good: "This change may shorten build times by splitting static validation and bundling into separate steps.",
      },
    },
  },
  {
    id: "en-hype-cliches",
    lang: "en",
    severities: ["ban", "warn"],
    title: { zh: "英文 AI 高频夸大词（English Hype & Clichés）", en: "English AI Hype & Clichés" },
    subtitle: {
      zh: "英文技术与产品文案里最容易暴露 AI 味儿的吹捧词",
      en: "Overused hype words and abstract boosters that flatten technical English",
    },
    triggers: [
      "effortless / effortlessly",
      "game-changer / seamless / seamlessly",
      "revolutionize / supercharge",
      "unlock the full potential",
      "delve into / blizzard of jargon",
      "tapestry / foster / leverage / elevate",
    ],
    why: {
      zh: "这些词在英文大模型输出里出现频率极高，换成简单直白的动词和名词后，信息更准确、读起来也更像真人写的文档。",
      en: "These boosters appear far more often in LLM drafts than in clear documentation. Plain verbs say what actually happens.",
    },
    rewriteTip: {
      zh: "替换为平实具体的英文词：easy / directly / without extra setup / explore / use / improve / wave of technical terms。",
      en: "Swap for plain words: easy, directly, works without extra setup, explore, use, improve, wave of technical terms.",
    },
    examples: {
      zh: {
        bad: "Delve into our seamless, game-changing toolkit to supercharge your workflow and unlock the full potential of your team.",
        good: "Explore the CLI commands to automate lint checks and cut manual review steps across your repo.",
      },
      en: {
        bad: "Delve into our seamless, game-changing toolkit to supercharge your workflow and unlock the full potential of your team.",
        good: "Use these three CLI commands to automate lint checks and remove manual review steps across your repo.",
      },
    },
  },
  {
    id: "en-format-structure",
    lang: "en",
    severities: ["ban", "frequency"],
    title: { zh: "英文格式细节与模板句频次", en: "English Format Details & Structural Frequency" },
    subtitle: {
      zh: "行内代码紧贴复数 s（如 `Skill`s）、连用反转句和叠用限定词",
      en: "Awkward backtick plurals (`Skill`s), repeated 'not just X, but Y', and stacked hedges",
    },
    triggers: [
      "`Skill`s / `diff`s / `hook`s",
      "2+ × 'not just X, but Y' / 'it's not X, it's Y'",
      "might possibly / perhaps to some extent",
    ],
    why: {
      zh: "在反引号外紧贴复数 s 在英文正文里很别扭；频繁反转和叠用限定词同样会暴露 AI 模板痕迹。",
      en: "Trailing 's' outside backticks breaks reading flow, and stacked hedges or repeated contrast clauses sound formulaic.",
    },
    rewriteTip: {
      zh: "普通复数去掉反引号直接写 Skills、diffs；全文反差对比克制到 1 处以内；限定词每句只留一个。",
      en: "Write plain plurals (Skills, diffs) without backticks, keep contrast clauses rare, and use one qualifier per sentence.",
    },
    examples: {
      zh: {
        bad: "Review your `Skill`s and `diff`s. It's not just a linter, but a mindset. It's not a script, it's a system. It might possibly help.",
        good: "Review your Skills and diffs. The linter checks naming and formatting rules before each commit.",
      },
      en: {
        bad: "Review your `Skill`s and `diff`s. It's not just a linter, but a mindset. It's not a script, it's a system. It might possibly help.",
        good: "Review your Skills and diffs. The linter checks naming and formatting rules before each commit.",
      },
    },
  },
];

export const LINT_SAMPLES: readonly LintSample[] = [
  {
    id: "zh-press-draft",
    lang: "zh",
    label: { zh: "中文通稿样本", en: "Chinese PR sample" },
    text: [
      "在当今 AI 飞速发展的时代下，团队经常遇到一个很具体的痛点。",
      "原因很现实，仔细拆开来看，这套工具全面赋能开发流程，可以秒出页面并形成护城河，效率直接拉满。",
      "它不是普通的文档站，而是开发者的效率引擎；不是简单的词表，而是重塑协作的新范式。",
      "业内普遍认为这种方法可以 100% 保证永不出错，未来可期。希望这对你有帮助！",
    ].join("\n"),
  },
  {
    id: "zh-tech-blog",
    lang: "zh",
    label: { zh: "技术分享样本", en: "Chinese tech blog sample" },
    text: [
      "经常有人问这个脚本怎么配，下面我用大白话掰开揉碎讲清楚。",
      "你得先摸透模型的底层脾气，把配置焊死在开头，再顺手改一下参数，用起来实打实很实在。",
      "工具随附无头浏览器来量测页面观感，可能在一定程度上或许能减少返工。",
      "",
      "```ts",
      "// 代码块与 URL 会自动跳过，不误报",
      'const note = "非常直接 effortless `Skill`s";',
      "```",
      "参考文档：https://example.com/seamless-game-changer",
    ].join("\n"),
  },
  {
    id: "en-launch-copy",
    lang: "en",
    label: { zh: "英文 Hype 样本", en: "English launch copy" },
    text: [
      "Certainly! In today's fast-paced world, let's delve into a game-changer that will revolutionize your `Skill`s and `diff`s.",
      "It seamlessly integrates to supercharge workflows and unlock the full potential of every team.",
      "It is not just a linter, but a creative partner. It's not a checklist, it's a new way to write.",
      "This setup might possibly be 100% guaranteed to never fail. I hope this helps!",
      "",
      "```bash",
      "# Fenced code blocks and URLs are skipped automatically",
      'echo "effortless `Skill`s https://example.com/delve-into"',
      "```",
    ].join("\n"),
  },
];

export function buildWordLintPrompt(locale: AppLocale): string {
  if (locale === "en") {
    return [
      "# Writing & Anti-AI-Slop Lint Rules",
      "",
      "Follow these rules when drafting or revising documentation, blog posts, changelogs, or product copy:",
      "",
      "## 1. Hard Bans (Rewrite Immediately)",
      "- Cut hype clichés: effortless/effortlessly, game-changer, seamless/seamlessly, revolutionize/revolutionary, supercharge, unlock the full potential, delve into, blizzard of jargon.",
      "- Fix inline-code plurals: never write `` `Skill`s `` or `` `diff`s ``; write plain plurals (`Skills`, `diffs`).",
      "- For Chinese drafts, remove stock tics and forced metaphors: 非常直接, 很具体的痛点/问题, 原因很现实, 仔细拆开来看, 大白话/通俗易懂/掰开揉碎, 顺手, 很实在/实打实/贴手, 底层脾气/傻乎乎, 脏活累活/过程垃圾, 焊死在/纹丝不动, 秒出/秒改/一家通吃.",
      "",
      "## 2. Context Review (Verify or Cut)",
      "- Cut grandiose openers & PR inflation: 'In today's fast-paced world', 'marks a milestone', 'lays a solid foundation', 'tapestry', 'foster', 'leverage', 'elevate'.",
      "- Remove chatbot residue & sycophancy: 'Certainly!', 'Great question!', 'You're absolutely right', 'I hope this helps'.",
      "- Replace unverified absolutes ('100% guaranteed', 'never fails', 'zero side effects') with actual test scope and known limits.",
      "- Replace vague attribution ('experts agree', 'studies show', 'many users say') with a named source or delete the claim.",
      "",
      "## 3. Document-Wide Frequency Checks",
      "- Keep 'not just X, but Y' / 'it's not X, it's Y' (and Chinese '不是/并非……而是……') to at most once per article, only when correcting a real misconception.",
      "- Never stack qualifiers in one clause (e.g. 'might possibly', 'perhaps to some extent'). Keep one accurate qualifier.",
      "- Skip fenced code blocks and URLs when running automated checks.",
    ].join("\n");
  }

  return [
    "# 写作防 AI 味儿词汇 Lint 规范",
    "",
    "起草或润色文档、文章、产品介绍与更新说明时，按以下两层规则逐项核对：",
    "",
    "## 一、硬拦截（命中即改写）",
    "- 空泛过渡与虚构提问：禁用「非常直接」「很具体的痛点/问题」「原因很现实」「仔细拆开来看」「常被问到 / 经常有人问」，直接写事实、原因或步骤。",
    "- 自我标榜与高频口癖：禁用「大白话 / 通俗易懂 / 掰开揉碎」「顺手」「实在太 / 很实在 / 实打实 / 实实在在 / 贴手」。",
    "- 过度拟人、夸张贬损与生硬比喻：禁用「底层脾气 / 摸透脾气 / 千叮咛万嘱咐 / 傻乎乎」「脏活累活 / 过程垃圾 / 历史包袱」「焊死在 / 纹丝不动」「明白账 / 撞上另一堵墙 / 拉产能」。",
    "- 夸大速度与英文套词：禁用「秒出 / 秒改 / 一家通吃」；英文中禁用 effortless, game-changer, seamless, revolutionize, supercharge, unlock the full potential, delve into。",
    "- 格式细节：英文正文禁止反引号紧接复数 s（如 `` `Skill`s ``、`` `diff`s ``），去掉反引号直接写 Skills、diffs。",
    "",
    "## 二、语境复核（逐条确认是否删改）",
    "- 宏大背景与通稿拔高：核查「在当今……时代下」「随着……不断发展」「标志着……重要一步」「为……奠定坚实基础」「彰显了……价值」「未来可期 / 开启全新篇章」，删去无依据拔高。",
    "- 商业黑话与战报词：核查「赋能 / 撬动 / 抓手 / 沉淀价值」「绝杀 / 降维打击 / 护城河 / 王炸 / 封神 / 炸裂 / 拉满 / 真香 / 保姆级 / 干货满满」，改为具体动作、实测数据与边界。",
    "- 刻意吐槽与直译腔：核查「撞墙 / 跑顺之后 / 老毛病 / 露馅 / 白折腾 / 翻车」以及「随附 / 观感 / 肌理 / 策展 / 量测 / 无头浏览器」，改回日常中文与标准动宾表达。",
    "- 绝对化承诺与模糊归因：核查「100% 保证 / 永不出错 / 绝对安全 / 彻底解决」与「业内普遍认为 / 多项研究表明 / 很多用户反馈」，改为实测范围或写明具体来源。",
    "- 聊天残留：彻底删除「当然可以 / 这是一个非常好的问题 / 你说得完全正确 / 希望这对你有帮助 / 请随时告诉我」。",
    "",
    "## 三、全文频次检查",
    "- 同一篇内容中「不是/并非……而是……」反差对仗模板出现 >= 2 处时，只保留真正纠偏的一处，其余改为直接陈述。",
    "- 短句内不叠用限定词（如「可能在一定程度上或许」），每处只保留一个准确限定词。",
  ].join("\n");
}
