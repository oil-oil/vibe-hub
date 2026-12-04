import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "prompt-caching",
  name: "Prompt Caching",
  cn: "提示词缓存",
  cat: "性能与成本",
  detailKind: "ai-concept",
  aliases: ["Prompt Cache", "前缀缓存", "Prefix Caching", "KV 缓存复用"],
  quote: "每次提问开头都带着同一份长规则，为什么账单里有一项“缓存命中”便宜这么多？",
  tagline: "复用多次请求开头完全相同的提示词前缀计算结果，减少重复输入费用与首字等待的机制",
  desc: "客服接口每次请求都附带同一份产品手册和系统规则，只在末尾拼入不同用户问题时，提示词缓存可以跳过前半段重复计算。只有开头前缀逐字一致且达到模型最小缓存长度才会命中；把当前时间或随机编号放在最前面会让整段前缀失效。",
  learning: {
    assumes: "知道每次请求都会发送系统规则、历史对话或参考资料，且按 Token 计费。",
    outcome: "能把稳定内容排在提示词前面、动态内容放到末尾，并通过缓存命中字段核对是否真正省钱。",
  },
  distinctions: [
    {
      label: "响应缓存 / HTTP 缓存",
      targetId: "cache",
      text: "{c:cache} 会直接返回之前存好的完整结果；{c:prompt-caching} 只复用前面相同输入前缀的中间计算状态，模型仍会根据后面的新问题生成全新回答。",
    },
    {
      label: "Token 用量与成本",
      targetId: "token-cost",
      text: "{c:token-cost} 说明多轮输入输出如何累计计费；{c:prompt-caching} 解释其中可复用的相同前缀为何按更低的缓存读取价结算，但写入与命中都受前缀顺序和有效期限制。",
    },
  ],
  prerequisites: ["token", "token-cost", "system-prompt"],
  references: [
    {
      title: "提示词缓存指南",
      title_en: "Prompt caching",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/guides/prompt-caching",
    },
    {
      title: "Prompt Caching 文档",
      title_en: "Prompt caching",
      source: "Anthropic",
      url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching",
    },
  ],
  lessonPractice: {
    title:
      "你的问答接口在提示词最开头写入了当前时间戳，后面是两万字产品手册和用户问题，账单显示缓存命中量为 0。下一步应该怎么改？",
    options: [
      {
        id: "move-dynamic-to-end",
        label: "把时间戳移到提示词末尾，让规则与手册保持稳定前缀并核对命中数",
        correct: true,
        feedback:
          "对。提示词缓存按开头前缀逐字匹配，把每次都会变的时间戳移到末尾后，前面的长规则与手册才可能命中缓存。",
      },
      {
        id: "shorten-user-question",
        label: "把末尾的用户问题压缩到一句话，但保留开头的时间戳不动",
        correct: false,
        feedback:
          "开头第一个字符就变化时，后面的整段手册仍会全部失配，压缩末尾问题无法恢复前缀缓存命中。",
      },
      {
        id: "return-old-reply",
        label: "把所有用户的回答直接存成静态页面，完全不再调用模型生成",
        correct: false,
        feedback:
          "静态复用回答属于响应缓存，无法针对不同用户的新问题生成回答，也偏离了优化提示词前缀的目标。",
      },
    ],
    en: {
      title:
        "Your Q&A API puts the current timestamp at the very top of the prompt, followed by a long product manual and the user question, and billing shows zero cached tokens. What should you change?",
      options: [
        {
          id: "move-dynamic-to-end",
          label:
            "Move the timestamp to the end so rules and manual form a stable prefix, then check cache hits",
          correct: true,
          feedback:
            "Correct. Prompt caching matches an identical leading prefix, so moving per-request values to the end lets the stable rules and manual reuse cached state.",
        },
        {
          id: "shorten-user-question",
          label: "Shorten the user question at the end while keeping the timestamp at the top",
          correct: false,
          feedback:
            "When the very beginning changes on every request, the entire following manual still misses the prefix cache.",
        },
        {
          id: "return-old-reply",
          label: "Serve one saved static answer to every user and stop calling the model",
          correct: false,
          feedback:
            "Reusing a fixed reply is response caching and cannot answer different user questions; it does not fix prefix layout.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查我们的模型请求组装顺序，把不变的系统提示词、工具定义和长参考资料放在最前面，把当前时间、请求 ID 和用户输入移到末尾。改完后连续发起两次不同问题的请求，打印接口返回的 cached_tokens 与输入总量给我核对。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect how we assemble our model requests: place the static system prompt, tool definitions, and long reference material at the start, and move timestamps, request IDs, and user input to the end. Then send two consecutive requests with different questions and log cached_tokens alongside total input tokens for verification.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-prompt-caching">\n    <div class="aic-pc-head"><small>第 2 轮 · 16,075 Token</small><b class="ok">命中 99.5%</b></div>\n    <div class="aic-pc-bar"><span class="sys">规则 1.2k</span><span class="manual">产品手册 14.8k · 复用缓存</span><span class="ask">75</span></div>\n    <div class="aic-pc-meter"><span>已缓存 <b>16,000</b></span><span>新算 <b>75</b></span><em class="ok">TTFT 0.5s</em></div>\n    <div class="aic-foot">稳定前缀放开头，时间戳与新问题放末尾</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "把动态字段放在开头还是末尾，为什么差这么多？",
      visualKind: "prompt-caching",
    },
    {
      type: "plain-explanation",
      title: "前缀一致，缓存才起作用",
      items: [
        {
          title: "稳定内容排在最前",
          text: "系统规则、工具说明和长参考文档在多轮请求里几乎不变，排在最前面才能形成连续相同的缓存前缀。",
        },
        {
          title: "变动内容放在末尾",
          text: "当前时间、用户名、会话追踪号和本轮提问每次都不同，放到最后就不会把前面的整段长前缀一起打断。",
        },
        {
          title: "看返回字段验收",
          text: "不要凭感觉以为开启了缓存；直接核对模型接口返回里的缓存读取 Token 数量，确认二次请求确实命中。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不是任何重复文本都能命中",
      text: "不同模型平台对最小缓存长度、过期时间（TTL）和是否需要显式标记缓存断点有不同规则；前缀里哪怕改动一个标点，该位置之后的内容都要重新计算。它也不会替你复用上一轮的回答文本。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["response-speed", "context-compaction", "rate-limit"],
    },
  ],
  en: {
    quote:
      "Every request starts with the same long rules. Why does my bill show a much cheaper cached-input line?",
    tagline:
      "A mechanism that reuses pre-computed model state for identical leading prompt prefixes to cut input cost and first-token wait",
    desc: "When a support API sends the same product manual and system rules before each user question, prompt caching skips recomputing that shared prefix. It only hits when the leading prefix matches byte-for-byte and meets the provider's minimum length; putting a timestamp or random ID at the top invalidates the whole prefix.",
    learning: {
      assumes:
        "You know each model call sends rules, history, or reference material and bills by tokens.",
      outcome:
        "You can place static material before dynamic fields and verify real hits through cached-token usage fields.",
    },
    distinctions: [
      {
        label: "Response / HTTP cache",
        targetId: "cache",
        text: "{c:cache} returns a previously saved complete response; {c:prompt-caching} reuses only the computed state of a matching leading input prefix while still generating a fresh answer for the new question.",
      },
      {
        label: "Token usage & cost",
        targetId: "token-cost",
        text: "{c:token-cost} tracks how input and output tokens add up across turns; {c:prompt-caching} explains why a repeated prefix can be billed at a discounted cache-read rate when order and lifetime rules match.",
      },
    ],
    demo: '\n  <div class="ai-card-visual ai-card-prompt-caching">\n    <div class="aic-pc-head"><small>Turn 2 · 16,075 tokens</small><b class="ok">99.5% hit</b></div>\n    <div class="aic-pc-bar"><span class="sys">Rules 1.2k</span><span class="manual">Manual 14.8k · cached</span><span class="ask">75</span></div>\n    <div class="aic-pc-meter"><span>Cached <b>16,000</b></span><span>Fresh <b>75</b></span><em class="ok">TTFT 0.5s</em></div>\n    <div class="aic-foot">Static prefix first, timestamps & new asks last</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Why does placing dynamic fields at the top break caching?",
        visualKind: "prompt-caching",
      },
      {
        type: "plain-explanation",
        title: "Caching depends on an unbroken leading prefix",
        items: [
          {
            title: "Put stable instructions first",
            text: "System rules, tool schemas, and reference documents rarely change across turns, so placing them first builds a reusable prefix.",
          },
          {
            title: "Move changing values to the end",
            text: "Timestamps, user names, trace IDs, and the latest question vary per request and belong at the tail so they do not break earlier prefix blocks.",
          },
          {
            title: "Verify with usage fields",
            text: "Do not assume caching is active; inspect cached-token fields returned by the API on a follow-up request to confirm hits.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Not every repeated text hits the cache",
        text: "Providers set different minimum prefix lengths, expiration windows (TTL), and explicit cache breakpoints. Changing even one character invalidates everything after it, and prompt caching never reuses an old generated answer.",
      },
      {
        type: "learning-path",
        title: "What to learn next",
        ids: ["response-speed", "context-compaction", "rate-limit"],
      },
    ],
  },
});
