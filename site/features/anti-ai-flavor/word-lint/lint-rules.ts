import type { LintRule } from "./lint-types.ts";

export const LINT_RULES: readonly LintRule[] = [
  /* ===================== Hard Ban: Chinese ===================== */
  {
    id: "zh-ban-very-direct",
    severity: "ban",
    lang: "zh",
    category: "empty-transitions",
    pattern: "非常直接",
    label: { zh: "空泛过渡「非常直接」", en: "Filler transition (非常直接)" },
    reason: {
      zh: "缺少实际承接的空泛过渡判断词。",
      en: "Empty transitional filler that delays the actual point.",
    },
    suggestion: {
      zh: "删去「非常直接」，把前因后果衔接清楚，或直接写出具体做法。",
      en: "Remove the filler and state the cause, step, or result directly.",
    },
  },
  {
    id: "zh-ban-specific-pain",
    severity: "ban",
    lang: "zh",
    category: "empty-transitions",
    pattern: "很具体(?:的)?(?:痛点|问题)",
    label: { zh: "空泛占位「很具体的痛点/问题」", en: "Vague placeholder (很具体的痛点/问题)" },
    reason: {
      zh: "大模型高频占位短语，说「很具体」却没有写出具体是什么。",
      en: "Claims a problem is specific without naming what actually breaks.",
    },
    suggestion: {
      zh: "直接写出具体是什么问题，删去「很具体的痛点/问题」。",
      en: "Name the exact problem instead of saying it is a specific pain point.",
    },
  },
  {
    id: "zh-ban-realistic-reason",
    severity: "ban",
    lang: "zh",
    category: "empty-transitions",
    pattern: "原因很现实|原因很真实|很现实",
    label: { zh: "凝重过渡「原因很现实」", en: "Scripted lead-in (原因很现实)" },
    reason: {
      zh: "刻意制造凝重感的 AI 过渡套话。",
      en: "Dramatic lead-in phrase that adds tone without adding facts.",
    },
    suggestion: {
      zh: "改为「原因在于」「因为」，或直接陈述具体原因。",
      en: "State the concrete reason directly.",
    },
  },
  {
    id: "zh-ban-unpack-closely",
    severity: "ban",
    lang: "zh",
    category: "empty-transitions",
    pattern: "仔细拆开(?:来)?看|仔细一拆",
    label: { zh: "套话领起「仔细拆开来看」", en: "Stock lead-in (仔细拆开来看)" },
    reason: {
      zh: "无信息量的领起语，真人通常直接列事实或数据。",
      en: "Low-information opener before listing facts.",
    },
    suggestion: {
      zh: "删掉「仔细拆开来看 / 仔细一拆」，直接写后面的事实或数据。",
      en: "Delete the opener and start directly with the facts or breakdown.",
    },
  },
  {
    id: "zh-ban-often-asked",
    severity: "ban",
    lang: "zh",
    category: "empty-transitions",
    pattern: "常被问到|经常有人问|顺带回答一个",
    label: { zh: "虚构提问过渡", en: "Invented Q&A transition (常被问到)" },
    reason: {
      zh: "没有真实来源时自造「经常有人问」，读起来像专栏套路。",
      en: "Fabricates an audience question as a transition when none exists.",
    },
    suggestion: {
      zh: "直接陈述问题、观点与依据，不虚构提问引子。",
      en: "State the question or comparison directly without inventing a questioner.",
    },
  },
  {
    id: "zh-ban-self-praise",
    severity: "ban",
    lang: "zh",
    category: "self-praise-tics",
    pattern: "大白话|通俗易懂|掰开揉碎",
    label: { zh: "自我标榜「大白话/通俗易懂」", en: "Self-praising clarity claim (大白话)" },
    reason: {
      zh: "把事讲明白即可，自我标榜「通俗易懂」「掰开揉碎」反而显得生硬。",
      en: "Announcing that an explanation is plain and easy reads stiff; just write plainly.",
    },
    suggestion: {
      zh: "删掉自我标榜词，直接用平实句子把机制或步骤讲清楚。",
      en: "Cut the self-praise and explain the mechanism directly.",
    },
  },
  {
    id: "zh-ban-shunshou",
    severity: "ban",
    lang: "zh",
    category: "self-praise-tics",
    pattern: "顺手",
    label: { zh: "高频口癖「顺手」", en: "Repetitive filler tic (顺手)" },
    reason: {
      zh: "高频重复的口癖词（如「用顺手」「顺手改一下」），容易让段落显得敷衍。",
      en: "Overused casual filler that makes instructions sound vague.",
    },
    suggestion: {
      zh: "按语境改为「用好」「好用」「直接」「一并」，或直接删掉。",
      en: "Replace with a concrete verb or delete it.",
    },
  },
  {
    id: "zh-ban-shizai",
    severity: "ban",
    lang: "zh",
    category: "self-praise-tics",
    pattern:
      "(?:最|很|非常|挺|蛮|比较)实在|(?<!其)实在(?:太|的|地|话|好用|有用|好处|原因|建议|心得)|实打实|实实在在|贴手",
    label: { zh: "空泛夸赞「实在/实打实/贴手」", en: "Empty endorsement tic (实在/实打实)" },
    reason: {
      zh: "空泛的口癖式夸赞或自我背书，没有交代具体好在哪里。",
      en: "Vague endorsement filler without observable evidence.",
    },
    suggestion: {
      zh: "删掉虚饰词，直接写出具体做法、节省的步骤或可观察的效果。",
      en: "Replace with the concrete benefit, count, or observed behavior.",
    },
  },
  {
    id: "zh-ban-anthropomorphism",
    severity: "ban",
    lang: "zh",
    category: "metaphor-slang",
    pattern: "底层脾气|摸透.{0,6}脾气|千叮咛万嘱咐|傻乎乎",
    label: { zh: "过度拟人化", en: "Over-anthropomorphism (底层脾气/傻乎乎)" },
    reason: {
      zh: "把模型、代码或工具机制过度拟人化或幼态化，掩盖真实工作原理。",
      en: "Treats software behavior as personality traits instead of mechanisms.",
    },
    suggestion: {
      zh: "落回具体机制：改为「工作方式」「默认行为」「开头写明的要求」「重新计算」。",
      en: "Describe the actual system behavior, defaults, or input constraints.",
    },
  },
  {
    id: "zh-ban-derogatory",
    severity: "ban",
    lang: "zh",
    category: "metaphor-slang",
    pattern: "脏活累活|过程垃圾|历史包袱",
    label: { zh: "情绪化贬损词", en: "Dramatic derogatory labels (脏活累活/过程垃圾)" },
    reason: {
      zh: "情绪化贬损修辞代替了具体事实，读者不知道到底指哪类负担。",
      en: "Emotional shorthand that hides what kind of overhead actually exists.",
    },
    suggestion: {
      zh: "改为具体对象：如「重复性处理任务」「中间过程记录」「遗留代码与旧接口」。",
      en: "Name the exact task, intermediate data, or legacy compatibility constraint.",
    },
  },
  {
    id: "zh-ban-extreme-mod",
    severity: "ban",
    lang: "zh",
    category: "metaphor-slang",
    pattern: "焊死在|纹丝不动",
    label: { zh: "极端夸张修饰「焊死在/纹丝不动」", en: "Overstated metaphor (焊死在/纹丝不动)" },
    reason: {
      zh: "用力过猛的夸张修辞，偏离平实准确的技术描述。",
      en: "Exaggerated physical metaphor where a plain technical state is clearer.",
    },
    suggestion: {
      zh: "改为「固定在开头」「保持不变」「不会随后续改动变化」。",
      en: "Use plain state terms like pinned, fixed, or unchanged.",
    },
  },
  {
    id: "zh-ban-stiff-metaphor",
    severity: "ban",
    lang: "zh",
    category: "metaphor-slang",
    pattern: "明白账|历史账本|撞上另一堵墙|拉产能",
    label: { zh: "生硬造词与绕弯比喻", en: "Stiff idiom or forced metaphor (明白账/拉产能)" },
    reason: {
      zh: "脱离软件真实场景的老派俗语或生硬动作词，增加理解成本。",
      en: "Forced idioms that obscure the real action or technical concept.",
    },
    suggestion: {
      zh: "直接落回软件里的对象与动作，如「踩坑 / 遇到限制 / 提速 / 缓存记录」。",
      en: "Use direct terms like hit a limit, speed up, or cached history.",
    },
  },
  {
    id: "zh-ban-hype-speed",
    severity: "ban",
    lang: "zh",
    category: "hype-buzzwords",
    pattern: "秒出|秒改|一家通吃",
    label: { zh: "神化速度与夸大推销词", en: "Hype speed/monopoly claim (秒出/一家通吃)" },
    reason: {
      zh: "夸大速度或覆盖范围的推销词，缺乏边界说明。",
      en: "Exaggerates speed or coverage without stating real limits.",
    },
    suggestion: {
      zh: "改为平实表述，如「几秒内生成」「随时可以改」「只订一个方案就够用」。",
      en: "State actual timing, editability, or scope plainly.",
    },
  },

  /* ===================== Hard Ban: English & Format ===================== */
  {
    id: "en-ban-hype-cliches",
    severity: "ban",
    lang: "en",
    category: "en-hype-cliches",
    pattern:
      "\\b(?:effortless|effortlessly|game-?changer|seamlessly|seamless|revolutionize|revolutionary|supercharge|unlock the full potential|delve into|blizzard of (?:overlapping )?jargon)\\b",
    flags: "giu",
    label: { zh: "英文高频 AI 夸大词", en: "English AI hype cliché" },
    reason: {
      zh: "高频英文 AI 营销套词，承诺很响但没有说明实际功能与效果。",
      en: "High-frequency AI hype phrasing that inflates routine capabilities without concrete detail.",
    },
    suggestion: {
      zh: "换成具体、平实的英文表达（如 easy, directly, works without extra setup, explore, wave of technical terms）。",
      en: "Replace with plain, concrete wording (e.g. easy, directly, without extra setup, explore, wave of technical terms).",
    },
  },
  {
    id: "en-ban-backtick-plural",
    severity: "ban",
    lang: "en",
    category: "en-format-structure",
    pattern: "`[A-Za-z][A-Za-z0-9_-]*`s\\b",
    flags: "gu",
    inspectInlineCode: true,
    label: {
      zh: "行内代码紧接复数 s（如 `Skill`s）",
      en: "Backtick inline-code plural (`Skill`s)",
    },
    reason: {
      zh: "在反引号外紧贴英文复数 s 读起来别扭，且容易打断正文视觉节奏。",
      en: "Attaching a bare plural 's' right after an inline code span reads awkwardly in prose.",
    },
    suggestion: {
      zh: "去掉多余反引号，直接写成常规英文复数（如 Skills、diffs、workflows）。",
      en: "Drop the backticks and write the plain English plural (e.g. Skills, diffs, workflows).",
    },
  },

  /* ===================== Context Warning: Chinese ===================== */
  {
    id: "zh-warn-lead-ins",
    severity: "warn",
    lang: "zh",
    category: "empty-transitions",
    pattern:
      "(?:原因很简单|真正重要的是|真正的关键是|这不仅仅?是|从更大的角度看|值得注意的是|需要指出的是|毋庸置疑|不可否认的是?)",
    label: { zh: "固定领起与拔高过渡", en: "Stock transition lead-in (值得注意的是/真正重要的是)" },
    reason: {
      zh: "这类领起语通常不承担真实转折或限定作用，删掉后句子更紧凑。",
      en: "Stock openers rarely add real logic or qualification and bloat the sentence.",
    },
    suggestion: {
      zh: "确认是否有真实转折作用；若没有，删掉领起语直接陈述事实或判断。",
      en: "Delete the opener unless it marks a genuine contrast, and state the point directly.",
    },
  },
  {
    id: "zh-warn-grandiose-bg",
    severity: "warn",
    lang: "zh",
    category: "grandiose-pr",
    pattern:
      "(?:在当今|在当前)[^，。！？\\n]{0,16}(?:时代|背景|环境)下|随着[^，。！？\\n]{0,16}(?:不断|持续)(?:发展|演变|变化)",
    label: { zh: "宏大时代背景开场", en: "Grandiose era opener (在当今…时代下)" },
    reason: {
      zh: "放进任何文章都成立的万能大背景，推迟了真正有用的信息。",
      en: "Generic macro-era framing that delays useful context.",
    },
    suggestion: {
      zh: "删掉宏大背景句，直接交代当前具体的产品、版本或问题场景。",
      en: "Cut the era framing and open with the concrete product, change, or problem.",
    },
  },
  {
    id: "zh-warn-pr-inflation",
    severity: "warn",
    lang: "zh",
    category: "grandiose-pr",
    pattern:
      "(?:标志着|代表着)[^，。！？\\n]{0,24}(?:重要|关键)(?:一步|时刻|转折点)|为[^，。！？\\n]{1,24}奠定(?:了)?(?:坚实的?)?基础|(?:彰显|凸显|体现)(?:了)?[^，。！？\\n]{0,20}(?:重要性|意义|价值)|(?:从而确保|进而体现|进一步彰显|反映了更深层次)|尽管[^，。！？\\n]{0,24}(?:挑战|困难)[^，。！？\\n]{0,24}(?:仍|依然|未来)|(?:未来可期|迈出(?:了)?(?:至关重要|重要|关键)的一步|开启(?:了)?(?:全新|新的?)篇章)",
    label: {
      zh: "通稿式拔高与乐观套尾",
      en: "PR inflation & stock closing (标志着/奠定基础/未来可期)",
    },
    reason: {
      zh: "公关通稿式拔高和空泛收尾，结论大于原材料支撑的事实。",
      en: "Press-release inflation that claims broader significance than the facts support.",
    },
    suggestion: {
      zh: "删去拔高与空洞结尾，改为已经确认的改动结果、已知限制或下一步安排。",
      en: "Replace with verified outcomes, known limits, or concrete next steps.",
    },
  },
  {
    id: "zh-warn-corporate-buzz",
    severity: "warn",
    lang: "zh",
    category: "hype-buzzwords",
    pattern: "(?:赋能|撬动|抓手|沉淀价值|价值落地)",
    label: { zh: "空洞商业黑话", en: "Empty corporate buzzwords (赋能/抓手)" },
    reason: {
      zh: "抽象商业黑话本身不说明具体动作，读者看不出做了什么、带来什么变化。",
      en: "Abstract business jargon that hides the concrete action and measurable output.",
    },
    suggestion: {
      zh: "写清具体动作、对象与结果，用普通动词替代「赋能 / 抓手 / 沉淀价值」。",
      en: "Name the exact action, target, and observable outcome.",
    },
  },
  {
    id: "zh-warn-battle-report",
    severity: "warn",
    lang: "zh",
    category: "hype-buzzwords",
    pattern: "(?:绝杀|降维打击|护城河|王炸|封神|炸裂|拉满|真香|血泪教训|保姆级|干货满满)",
    label: {
      zh: "夸张战报与流量热词",
      en: "Exaggerated hype & clickbait slang (绝杀/王炸/保姆级)",
    },
    reason: {
      zh: "带推销感和情绪鼓动的短视频/标题党热词，会降低技术与产品说明的可信度。",
      en: "Sensational promotional slang that undermines technical credibility.",
    },
    suggestion: {
      zh: "改写为可验证的实测表现、适用条件与限制边界。",
      en: "State tested results, trade-offs, and practical boundaries instead.",
    },
  },
  {
    id: "zh-warn-slang-template",
    severity: "warn",
    lang: "zh",
    category: "metaphor-slang",
    pattern:
      "(?:撞墙|(?:跑顺|走顺)之后|老毛病|死图|露馅|白折腾|稳稳当当|瞎画|瞎猜|干巴巴|翻车|一鱼两吃)",
    label: {
      zh: "刻意吐槽俚语与模板过渡",
      en: "Forced slang & template transition (撞墙/露馅/跑顺之后)",
    },
    reason: {
      zh: "为了显得「接地气」而刻意堆砌草根吐槽词或固定过渡短语，反而露出生硬感。",
      en: "Over-performed casual slang or scripted transitions that read unnatural in prose.",
    },
    suggestion: {
      zh: "改回标准动宾表达与具体现象，如「踩坑 / 遇到报错 / 流程稳定后 / 对不齐 / 失效」。",
      en: "Use standard, accurate descriptions of what broke or stabilized.",
    },
  },
  {
    id: "zh-warn-translationese",
    severity: "warn",
    lang: "zh",
    category: "translationese-absolute",
    pattern: "(?:随附|观感|肌理|策展|量测|无头浏览器)",
    label: { zh: "外文直译腔与生僻书面词", en: "Translationese wording (随附/肌理/策展/量测)" },
    reason: {
      zh: "英文技术文档或画廊术语直译外泄，普通中文读者需要二次翻译。",
      en: "Literal translations from English docs or design jargon that read stiff in Chinese.",
    },
    suggestion: {
      zh: "改为自然中文：自带/内置、视觉效果、质感、筛选整理、测量/分析、后台浏览器渲染。",
      en: "Use natural everyday Chinese equivalents.",
    },
  },
  {
    id: "zh-warn-absolute-claims",
    severity: "warn",
    lang: "zh",
    category: "translationese-absolute",
    pattern:
      "(?:(?:100%|百分百)\\s*(?:保证|确保|准确|正确|可靠|可用|安全|还原|解决)|永不(?:出错|失败|丢失|崩溃|失效)|绝对(?:安全|可靠|准确|有效|不会(?:出错|失败|丢失|崩溃|漏掉))|彻底解决)",
    label: {
      zh: "未经证明的绝对化承诺",
      en: "Unverified absolute claim (100%保证/永不出错/彻底解决)",
    },
    reason: {
      zh: "缺乏数学证明或硬约束校验时，绝对化判断容易失真。",
      en: "Absolute guarantees rarely hold in software without formal proof or hard guards.",
    },
    suggestion: {
      zh: "如实写出实测范围、覆盖场景和已知边界，不用「100% 保证」「永不」「彻底解决」。",
      en: "State what was actually tested and any known boundaries.",
    },
  },
  {
    id: "zh-warn-unsourced",
    severity: "warn",
    lang: "zh",
    category: "translationese-absolute",
    pattern:
      "(?:(?:业内|行业|专家|观察者)(?:普遍)?(?:认为|指出|表示)|(?:很多|不少|部分)用户(?:认为|指出|表示|反馈)|(?:有|相关|多项|大量)研究(?:均)?(?:表明|显示|指出))",
    label: {
      zh: "模糊归因与无来源引用",
      en: "Vague unsourced attribution (业内普遍认为/多项研究表明)",
    },
    reason: {
      zh: "没有具体机构、样本或链接时，「业内普遍认为」「多项研究表明」属于空头背书。",
      en: "Appeals to unnamed experts, users, or studies without citing a real source.",
    },
    suggestion: {
      zh: "补充明确的来源名称、数据与时间；若没有依据，直接删去模糊归因。",
      en: "Cite the exact study, sample, or report, or remove the claim.",
    },
  },
  {
    id: "zh-warn-chat-residue",
    severity: "warn",
    lang: "zh",
    category: "chat-residue",
    pattern:
      "(?:当然可以|这是一个(?:非常|很)?好的问题|你说得(?:完全)?正确|希望这对(?:你|您)有帮助|如需更多(?:信息|帮助)[^，。！？\\n]{0,8}(?:请)?(?:随时)?(?:告诉我|联系我))",
    label: {
      zh: "AI 聊天残留与讨好表达",
      en: "AI chat residue & sycophancy (当然可以/希望这对你有帮助)",
    },
    reason: {
      zh: "明显的对话机器人开场白、附和句或客服式结尾，不该出现在成稿或文档中。",
      en: "Chatbot greetings, flattery, and sign-offs left in finished writing.",
    },
    suggestion: {
      zh: "彻底删除聊天开场与客套结尾，直接呈现正文内容。",
      en: "Delete chatbot openings and sign-offs completely.",
    },
  },

  /* ===================== Context Warning: English ===================== */
  {
    id: "en-warn-buzz-transitions",
    severity: "warn",
    lang: "en",
    category: "en-hype-cliches",
    pattern:
      "\\b(?:tapestry|foster|leverage|elevate|in today['’]?s (?:fast-paced|rapidly evolving) (?:world|landscape|era)|it['’]?s worth noting that|needless to say|at the end of the day)\\b",
    flags: "giu",
    label: { zh: "英文抽象热词与套话过渡", en: "Abstract booster or stock opener" },
    reason: {
      zh: "常见英文 AI 过渡词与抽象动词（tapestry / leverage / elevate / In today's fast-paced world），信息密度低。",
      en: "Overused abstract verbs and stock transitions that add word count without specifics.",
    },
    suggestion: {
      zh: "改用具体动词（use, improve, build）并删去空泛开场。",
      en: "Use concrete verbs (use, improve, support) and cut generic openers.",
    },
  },
  {
    id: "en-warn-chat-residue",
    severity: "warn",
    lang: "en",
    category: "chat-residue",
    pattern:
      "\\b(?:(?:certainly|great question)!|(?:you(?:['’]re| are) (?:absolutely|completely) right|i hope this helps|let me know if you need anything else)\\b)",
    flags: "giu",
    label: { zh: "英文聊天残留与讨好句", en: "Chatbot residue & sycophancy" },
    reason: {
      zh: "直接复制自对话窗口的附和语与客服收尾。",
      en: "Conversational filler and flattery leaked from a chat reply into prose.",
    },
    suggestion: {
      zh: "删除对话开场和客套收尾，直接给结论或步骤。",
      en: "Remove conversational filler and keep only the substance.",
    },
  },
  {
    id: "en-warn-absolute",
    severity: "warn",
    lang: "en",
    category: "translationese-absolute",
    pattern:
      "\\b(?:100%\\s*(?:guaranteed?|accurate|safe|reliable)|never fails?|zero (?:bugs?|errors?|side effects?)|completely eliminates?)\\b",
    flags: "giu",
    label: { zh: "英文绝对化判断", en: "Unverified absolute claim" },
    reason: {
      zh: "缺乏严格校验支撑的绝对化表述。",
      en: "Absolute guarantees without test scope or proof.",
    },
    suggestion: {
      zh: "交代具体测试范围与已知限制，替代 100% guaranteed / never fails。",
      en: "Specify what was verified and where limits still apply.",
    },
  },

  /* ===================== Frequency & Structural Rules ===================== */
  {
    id: "zh-freq-contrast-template",
    severity: "frequency",
    lang: "zh",
    category: "chat-residue",
    pattern: "(?:不是|不去|不让|不会|并非)[^，。！？\\n]{2,28}[，,]?\\s*而是",
    minOccurrences: 2,
    label: { zh: "高频「不是……而是……」反差模板", en: "Repeated contrast template (不是…而是…)" },
    reason: {
      zh: "单次合理对比没问题，但同一篇文稿连用 2 处及以上「不是/并非……而是……」，模板感会非常明显。",
      en: "A single contrast is fine, but repeating the 'not X, but Y' pattern twice or more reads like a template.",
    },
    suggestion: {
      zh: "只保留真正纠正误解的那一处对比，其余改为直接陈述事实或做法。",
      en: "Keep at most one contrast for a real misconception; rewrite the rest as direct statements.",
    },
  },
  {
    id: "en-freq-contrast-template",
    severity: "frequency",
    lang: "en",
    category: "en-format-structure",
    pattern:
      "\\b(?:not (?:just|merely|only) [^.,!?\\n]{2,42},?\\s*but (?:also )?|it(?:['’]s| is) not [^.,!?\\n]{2,34}[—–,;]\\s*it(?:['’]s| is))\\b",
    flags: "giu",
    minOccurrences: 2,
    label: {
      zh: "英文连用 Not just…but / It's not…it's 模板",
      en: "Repeated 'not X, but Y' template",
    },
    reason: {
      zh: "单次使用无妨，英文里连续出现 2 处以上反转排比会显出典型 AI 句式。",
      en: "Using 'not just X, but Y' or 'it's not X, it's Y' repeatedly makes prose sound formulaic.",
    },
    suggestion: {
      zh: "保留最多 1 处真实纠偏对比，其余改为直接陈述。",
      en: "Keep one contrast only where it corrects a misconception; state the rest plainly.",
    },
  },
  {
    id: "zh-freq-stacked-hedges",
    severity: "frequency",
    lang: "zh",
    category: "chat-residue",
    pattern:
      "(?:可能|或许|也许|在一定程度上|在某种程度上)[^，。！？\\n]{0,8}(?:可能|或许|也许|在一定程度上|在某种程度上)",
    label: { zh: "短距叠用限定词", en: "Stacked hedging qualifiers (可能/或许/在一定程度上)" },
    reason: {
      zh: "同一短句里叠加多个限定词（如「可能在一定程度上或许」），让结论含糊啰嗦。",
      en: "Stacking multiple qualifiers in one clause weakens clarity.",
    },
    suggestion: {
      zh: "只保留一个符合事实确定度的限定词，删掉重复叠词。",
      en: "Keep one accurate qualifier and drop the rest.",
    },
  },
  {
    id: "en-freq-stacked-hedges",
    severity: "frequency",
    lang: "en",
    category: "en-format-structure",
    pattern:
      "\\b(?:perhaps|maybe|might|possibly|to some extent|in some ways)\\b[^.!?\\n]{0,18}\\b(?:perhaps|maybe|might|possibly|to some extent|in some ways)\\b",
    flags: "giu",
    label: { zh: "英文短距叠用限定词", en: "Stacked English hedging" },
    reason: {
      zh: "在很短距离内叠用 perhaps / might / possibly / to some extent，削弱表达清晰度。",
      en: "Stacking qualifiers like 'might possibly' or 'perhaps to some extent' makes claims muddy.",
    },
    suggestion: {
      zh: "合并重复限定词，只保留一个准确的程度表达。",
      en: "Keep a single qualifier that matches your actual confidence.",
    },
  },
];
