import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "embedding",
  name: "Embedding",
  cn: "文本向量",
  cat: "AI 基础",
  detailKind: "ai-concept",
  aliases: ["Embeddings", "词向量", "语义向量", "向量表示", "嵌入向量"],
  quote: "用户搜“买了能退吗”，文档里写的是“7 天退换政策”，怎么不用完全一样的字也能搜到？",
  tagline: "把一段文字转换成一串表示语义位置的数字数组，用于按意思相近程度搜索、聚类或去重",
  desc: "做帮助中心或知识库搜索时，先用 Embedding 模型把每段文档和用户问题分别转成向量，意思接近的句子在数字空间里距离更近，因此换个说法也能找到相关段落。不同 Embedding 模型生成的向量无法互相比较，更换模型后必须全量重新生成；语义相近也不保证事实一定匹配。",
  learning: {
    assumes: "用过站内搜索，见过输入不同措辞时传统关键词搜索找不到结果的情况。",
    outcome: "能区分按字面匹配与按语义向量检索，并知道更换向量模型后要重建已有索引。",
  },
  distinctions: [
    {
      label: "RAG",
      targetId: "rag",
      text: "{c:embedding} 负责把文本转成可比较相似度的数字向量，常用来做语义召回；{c:rag} 是先检索相关片段再交给生成模型回答的整套流程，检索环节不一定只靠向量。",
    },
    {
      label: "搜索",
      targetId: "search",
      text: "传统关键词 {c:search} 精准匹配字面词项、订单号和报错码；{c:embedding} 擅长找意思相近但用词不同的内容，实际产品常把两者结合使用。",
    },
  ],
  prerequisites: ["token", "search"],
  references: [
    {
      title: "Embeddings 指南",
      title_en: "Vector embeddings",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/guides/embeddings",
    },
    {
      title: "Gemini Embeddings 文档",
      title_en: "Embeddings",
      source: "Google AI for Developers",
      url: "https://ai.google.dev/gemini-api/docs/embeddings",
    },
  ],
  lessonPractice: {
    title:
      "你们刚把知识库的 Embedding 模型从模型 A 换成模型 B，只对新上传的文档用模型 B 生成了向量，结果旧文档几乎搜不到了。原因和改法是什么？",
    options: [
      {
        id: "reindex-all-with-model-b",
        label: "不同模型的向量空间不兼容，需要用模型 B 把旧文档全部重新生成向量索引",
        correct: true,
        feedback:
          "对。模型 B 给查询算出的向量只能和同一模型生成的文档向量比较相似度，更换模型后必须全量重建。",
      },
      {
        id: "raise-similarity-threshold",
        label: "把检索的相似度门槛调低一些，让模型 B 的查询也能顺带匹配模型 A 的旧向量",
        correct: false,
        feedback:
          "两个模型的坐标体系完全不同，调低门槛只会召回毫不相干的噪音，无法修复跨模型不可比的问题。",
      },
      {
        id: "rewrite-old-docs",
        label: "把旧文档标题改成和用户搜索完全一致的字面关键词，但保留旧向量不重算",
        correct: false,
        feedback:
          "不重新计算向量时，索引里存的仍是模型 A 的旧数值，改字面标题也不能让模型 B 的向量正确匹配。",
      },
    ],
    en: {
      title:
        "You switched your knowledge base from Embedding Model A to Model B and only embedded newly uploaded docs with Model B. Now older docs barely show up in search. What is wrong and how do you fix it?",
      options: [
        {
          id: "reindex-all-with-model-b",
          label:
            "Vectors from different models are incompatible, so re-embed all older docs with Model B",
          correct: true,
          feedback:
            "Correct. A query vector from Model B can only be compared against document vectors from the same model, so switching requires a full re-index.",
        },
        {
          id: "raise-similarity-threshold",
          label: "Lower the similarity threshold so Model B queries can also match Model A vectors",
          correct: false,
          feedback:
            "Different models produce unrelated coordinate spaces; lowering the threshold only pulls in irrelevant noise.",
        },
        {
          id: "rewrite-old-docs",
          label:
            "Edit old titles to repeat exact user keywords while keeping the old Model A vectors",
          correct: false,
          feedback:
            "Without recomputing vectors, the index still holds Model A numbers that cannot be meaningfully compared with Model B queries.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给帮助中心实现混合搜索：先用固定的 Embedding 模型把文档分段生成向量，同时保留关键词匹配以准确命中错误码和产品编号。请把所用 Embedding 模型名称记录在索引配置里，并提供一键重建全部文档向量的脚本，再用“买了能退吗”和“ERR_402”两条查询测试结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build hybrid search for the help center: embed document chunks with one fixed Embedding model while keeping keyword matching for exact error codes and product IDs. Store the Embedding model name with the index config, add a script to re-embed all docs, and test both “can I return this?” and “ERR_402”.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-embedding">\n    <div class="aic-em-query"><small>用户搜</small><b>“买了能退吗”</b><code>[0.82, -0.14, …]</code></div>\n    <div class="aic-em-matches"><span class="is-near"><b>7 天退换政策</b><em>语义近 0.91</em><i class="bar-near"></i></span><span class="is-far"><b>账号绑定说明</b><em>语义远 0.18</em><i class="bar-far"></i></span></div>\n    <div class="aic-foot">按意思距离找相关内容 · 换模型须重建向量</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "换个说法也能搜到，文本向量靠什么判断“意思接近”？",
      visualKind: "embedding",
    },
    {
      type: "plain-explanation",
      title: "什么时候该用向量，什么时候还要留关键词",
      items: [
        {
          title: "换说法找内容靠向量",
          text: "用户口语提问（如“买了能退吗”）和正式文档标题（“退换政策”）字面不同，向量相似度能把它们拉近。",
        },
        {
          title: "查精确编号仍要关键词",
          text: "订单号、报错码（如 ERR_402）或人名讲究逐字精确，单靠向量容易漏掉，实际项目常做向量加关键词混合检索。",
        },
        {
          title: "模型版本要始终对齐",
          text: "建索引和发起查询必须使用同一个 Embedding 模型；一旦换模型或改维度，旧向量都要重新计算。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "语义相近不代表就是正确答案",
      text: "“支持 7 天无理由退货”和“不支持 7 天无理由退货”在向量空间里往往非常接近。向量只负责缩小候选范围，具体条款和正反结论仍需核对原文。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["rag", "postgresql", "ai-hallucination"],
    },
  ],
  en: {
    quote:
      "Users search “can I get my money back?” while our doc says “7-day return policy.” How can search still find it without matching the exact words?",
    tagline:
      "A numeric array representing the meaning of a piece of text so software can search, cluster, or deduplicate by semantic similarity",
    desc: "For help-center or knowledge-base search, an Embedding model turns each document passage and user query into vectors so phrases with similar meaning sit close together even with different wording. Vectors from different Embedding models cannot be compared—switching models requires re-embedding stored docs—and high similarity still does not guarantee factual match.",
    learning: {
      assumes:
        "You have used site search and seen exact-keyword search miss relevant results phrased differently.",
      outcome:
        "You can distinguish literal keyword matching from semantic vector search and know when changing models requires re-indexing.",
    },
    distinctions: [
      {
        label: "RAG",
        targetId: "rag",
        text: "{c:embedding} converts text into numeric vectors for similarity lookup; {c:rag} is the full retrieve-then-answer pipeline, and its retrieval step does not rely on vectors alone.",
      },
      {
        label: "Search",
        targetId: "search",
        text: "Keyword {c:search} matches exact terms, order IDs, and error codes; {c:embedding} finds semantically similar text phrased differently, and products often combine both.",
      },
    ],
    demo: '\n  <div class="ai-card-visual ai-card-embedding">\n    <div class="aic-em-query"><small>Query</small><b>“Can I return this?”</b><code>[0.82, -0.14, …]</code></div>\n    <div class="aic-em-matches"><span class="is-near"><b>7-day refund policy</b><em>Close 0.91</em><i class="bar-near"></i></span><span class="is-far"><b>Account linking</b><em>Far 0.18</em><i class="bar-far"></i></span></div>\n    <div class="aic-foot">Match by meaning · Re-index if model changes</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "How do embeddings find matching meaning with different words?",
        visualKind: "embedding",
      },
      {
        type: "plain-explanation",
        title: "When to use embeddings and when to keep keyword search",
        items: [
          {
            title: "Use embeddings for phrasing differences",
            text: "Casual queries like “can I get my money back?” and formal titles like “Return policy” share few words yet sit close as vectors.",
          },
          {
            title: "Keep keywords for exact codes",
            text: "Error codes (like ERR_402), invoice numbers, and product SKUs need exact character matches, so hybrid search combines both.",
          },
          {
            title: "Keep the embedding model consistent",
            text: "Indexing and querying must use the exact same Embedding model; changing the model or dimension requires rebuilding stored vectors.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Close in meaning does not guarantee the right answer",
        text: "“Eligible for a 7-day refund” and “Not eligible for a 7-day refund” often produce very similar vectors. Embeddings narrow down candidates, while exact rules still need checking against the source text.",
      },
      {
        type: "learning-path",
        title: "What to learn next",
        ids: ["rag", "postgresql", "ai-hallucination"],
      },
    ],
  },
});
