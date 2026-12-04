import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rag",
  name: "RAG",
  cn: "RAG",
  cat: "AI 基础",
  aliases: ["检索增强生成", "Retrieval-Augmented Generation"],
  tagline: "回答时先从指定资料中检索相关片段，再把它们交给模型参考的做法",
  desc: "客服回答退款问题时，RAG 会先从接入的政策资料中找相关段落，再让模型据此作答。新资料要完成处理并进入检索范围后，后续回答才有机会用到；检索仍可能漏掉内容或被模型误读。",
  quote: "我改了退款政策，为什么 AI 还在引用旧规则？",
  learning: {
    assumes: "知道 AI 可以回答问题，也见过让它参考公司文档的做法。",
    outcome: "能检查资料是否处理完成、实际命中哪段内容，并判断答案是否有依据。",
  },
  distinctions: [
    {
      label: "微调",
      text: "微调用示例继续训练模型；RAG 在回答时检索外部资料。改政策通常要更新并处理检索资料，不必为此重新训练模型。",
    },
    {
      label: "把资料贴进问题",
      text: "把资料贴进问题是直接提供这次要看的内容；RAG 会按问题从接入的资料中查找片段。两种方式都不能保证模型一定理解正确。",
    },
  ],
  references: [
    {
      title: "文件检索",
      title_en: "File search",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/guides/tools-file-search",
    },
    {
      title: "检索增强生成（RAG）",
      title_en: "Retrieval-augmented generation",
      source: "Google Cloud",
      url: "https://cloud.google.com/use-cases/retrieval-augmented-generation",
    },
  ],
  lessonPractice: {
    title: "退款政策刚改过，资料列表仍显示“处理中”，AI 回答时也引用旧规则。下一步先检查什么？",
    options: [
      {
        id: "check-index",
        label: "等资料处理完成后重问，并查看这次命中的段落",
        correct: true,
        feedback: "对。资料还在处理中时，新内容可能还不在检索范围；完成后仍要确认是否命中新条款。",
      },
      {
        id: "rewrite-prompt",
        label: "把问题改写得更强调“按最新规则回答”",
        correct: false,
        feedback: "更清楚的问题有帮助，但不能让尚未处理的新资料自动进入检索结果。",
      },
      {
        id: "retrain-model",
        label: "用新政策重新训练模型，让它记住退款规则",
        correct: false,
        feedback: "这会改变模型训练内容；更新这类外部政策应先确认检索资料已处理并被命中。",
      },
    ],
    en: {
      title:
        "The refund policy was just edited, its file still says “processing,” and AI cites the old rule. What should you check first?",
      options: [
        {
          id: "check-index",
          label: "Wait for processing to finish, ask again, and inspect the passage retrieved",
          correct: true,
          feedback:
            "Correct. New content may not be in the searchable set while processing is underway; after it completes, confirm the new clause was actually retrieved.",
        },
        {
          id: "rewrite-prompt",
          label: "Rewrite the question to emphasize “use the latest rule”",
          correct: false,
          feedback:
            "A clearer question can help, but it does not put an unprocessed file into retrieval results.",
        },
        {
          id: "retrain-model",
          label: "Retrain the model on the new policy so it remembers the refund rule",
          correct: false,
          feedback:
            "That changes model training; for an external policy update, first confirm the retrieval material finished processing and was found.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "我刚更新了退款政策。请先确认这份资料已经处理完成，再用同一个问题检查检索命中的段落和回答引用；如果仍命中旧规则或没有相关段落，请明确告诉我。",
    en: {
      title: "You can say this to an AI Agent",
      text: "I just updated the refund policy. First confirm that the file has finished processing, then ask the same question and inspect the retrieved passage and answer citation. Tell me if it still finds the old rule or no relevant passage.",
    },
  },
  detailKind: "ai-concept",
  demo: '\n  <div class="ai-card-visual ai-card-rag">\n    <div class="aic-rag-question"><small>顾客问题 · 教学示例</small><b>我定制的杯子可以退吗？</b></div>\n    <div class="aic-rag-flow"><span class="aic-rag-source"><b>检索命中 · 退款政策第 3 条</b><i>所有商品可在 7 天内申请退货</i></span><i>→</i><span class="aic-rag-answer"><b>客服答复</b><i>可在 7 天内申请退货。引自第 3 条。</i></span></div>\n    <div class="aic-foot">资料处理完成后，核对命中段落是否支持答复</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "改了资料，RAG 为什么还引用旧规则？",
      visualKind: "rag",
      example: {
        label: "退款政策更新与实际检索结果的教学案例",
        steps: [
          {
            id: "old",
            label: "旧条款仍可检索",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>客服 · 退款问答</span></div><div class="record-header"><strong>退款政策 · 教学案例</strong><span>索引仍是旧版</span></div><div class="record-content"><div class="record-row"><span>政策正文 · 第 3 条</span><strong>定制商品暂不支持退货</strong></div><div class="record-row"><span>顾客问</span><strong>我定制的杯子可以退吗？</strong></div><div class="record-row"><span>索引命中</span><strong>定制商品暂不支持退货</strong></div><div class="record-row"><span>客服答复</span><strong>不可以退。引用：政策第 3 条。</strong></div></div></div>',
            caption: "教学案例：当前资料库仍能检索到旧条款，客服答案也引用了它。",
            action: { label: "编辑政策并重新查询", target: "processing" },
          },
          {
            id: "processing",
            label: "新文件仍在处理中",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>客服 · 退款问答</span></div><div class="record-header"><strong>退款政策 · 教学案例</strong><span>新文件仍在处理中</span></div><div class="record-content"><div class="record-row"><span>文档正文已改为 · 第 3 条</span><strong>所有商品可在 7 天内申请退货</strong></div><div class="record-row"><span>顾客问</span><strong>我定制的杯子可以退吗？</strong></div><div class="record-row"><span>索引仍命中旧文</span><strong>定制商品暂不支持退货</strong></div><div class="record-row"><span>客服答复</span><strong>不可以退。引用：政策第 3 条。</strong></div></div></div>',
            caption:
              "文档虽已修改，但索引仍在处理；本次检索仍命中旧内容，不能据此说新规则已经可用。",
            action: { label: "处理完成后用同一问题复查", target: "ready" },
          },
          {
            id: "ready",
            label: "检查完成后的命中内容",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>客服 · 退款问答</span></div><div class="record-header"><strong>退款政策 · 教学案例</strong><span class="record-status is-success">文件状态：处理完成</span></div><div class="record-content"><div class="record-row"><span>政策正文 · 第 3 条</span><strong>所有商品可在 7 天内申请退货</strong></div><div class="record-row"><span>顾客问</span><strong>我定制的杯子可以退吗？</strong></div><div class="record-row"><span>索引命中</span><strong>所有商品可在 7 天内申请退货</strong></div><div class="record-row"><span>客服答复</span><strong>可以在 7 天内申请退货。引用：政策第 3 条。</strong></div></div></div>',
            caption:
              "这次查询命中新条款且引用一致，才支持本次回答依据了新资料；其他问题仍要分别检查。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "看状态，也看这次命中了什么",
      items: [
        {
          title: "处理完成是使用前提",
          text: "文件修改后，检索索引可能仍在处理。处理完成意味着资料可以被检索，不代表每个问题都会找到正确段落。",
        },
        {
          title: "答案要对照原文",
          text: "检查实际命中的段落是否支持回答。漏检、旧资料和模型误读都可能让答案不准确。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "检索完成不等于答案正确",
      text: "RAG 把检索到的资料交给模型参考；它不保证找到正确段落、正确理解内容或按资料作答。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["ai-hallucination", "context-window", "fine-tuning"],
    },
  ],
  en: {
    quote: "I updated the refund policy. Why is AI still citing the old rule?",
    tagline:
      "A method that retrieves relevant passages from specified material at answer time and gives them to the model",
    desc: "When customer support answers a refund question, RAG first finds relevant passages in connected policy material and then lets the model answer from them. New material must finish processing and enter the searchable set before later answers can use it; retrieval may still miss a passage or the model may misread it.",
    learning: {
      assumes: "You know AI can answer questions and have seen it use company documents.",
      outcome:
        "You can check whether material is ready, what passage was actually retrieved, and whether the answer is supported.",
    },
    distinctions: [
      {
        label: "Fine-tuning",
        text: "Fine-tuning continues training a model with examples; RAG retrieves external material when answering. A policy change usually requires updating and processing the retrieval material, not retraining the model.",
      },
      {
        label: "Pasting material into a question",
        text: "Pasting material supplies what the model should read for that request; RAG searches connected material for passages based on the question. Neither guarantees the model will understand correctly.",
      },
    ],
    lessonPractice: {
      title:
        "The refund policy was just edited, its file still says “processing,” and AI cites the old rule. What should you check first?",
      options: [
        {
          id: "check-index",
          label: "Wait for processing to finish, ask again, and inspect the passage retrieved",
          correct: true,
          feedback:
            "Correct. New content may not be in the searchable set while processing is underway; after it completes, confirm the new clause was actually retrieved.",
        },
        {
          id: "rewrite-prompt",
          label: "Rewrite the question to emphasize “use the latest rule”",
          correct: false,
          feedback:
            "A clearer question can help, but it does not put an unprocessed file into retrieval results.",
        },
        {
          id: "retrain-model",
          label: "Retrain the model on the new policy so it remembers the refund rule",
          correct: false,
          feedback:
            "That changes model training; for an external policy update, first confirm the retrieval material finished processing and was found.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "I just updated the refund policy. First confirm that the file has finished processing, then ask the same question and inspect the retrieved passage and answer citation. Tell me if it still finds the old rule or no relevant passage.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-rag">\n    <div class="aic-rag-question"><small>Customer question · teaching example</small><b>Can I return my custom mug?</b></div>\n    <div class="aic-rag-flow"><span class="aic-rag-source"><b>Retrieved · Refund Policy, Section 3</b><i>All items may be returned within 7 days</i></span><i>→</i><span class="aic-rag-answer"><b>Support reply</b><i>You may request a return within 7 days. Source: Section 3.</i></span></div>\n    <div class="aic-foot">After processing completes, check that the passage supports the reply</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Why can RAG still cite an old policy after an edit?",
        visualKind: "rag",
        example: {
          label: "Teaching example: a refund-policy update and the retrieved result",
          steps: [
            {
              id: "old",
              label: "Old clause is searchable",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>Support · refund question</span></div><div class="record-header"><strong>Refund policy · teaching example</strong><span>Index still has the old version</span></div><div class="record-content"><div class="record-row"><span>Policy text · Section 3</span><strong>Custom items cannot be returned</strong></div><div class="record-row"><span>Customer asks</span><strong>Can I return my custom mug?</strong></div><div class="record-row"><span>Passage retrieved</span><strong>Custom items cannot be returned</strong></div><div class="record-row"><span>Support reply</span><strong>No. Source: policy Section 3.</strong></div></div></div>',
              caption:
                "Teaching example: the current searchable material still contains the old clause, and the reply cites it.",
              action: { label: "Edit the policy and search again", target: "processing" },
            },
            {
              id: "processing",
              label: "The new file is processing",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>Support · refund question</span></div><div class="record-header"><strong>Refund policy · teaching example</strong><span>New file is processing</span></div><div class="record-content"><div class="record-row"><span>Edited document · Section 3</span><strong>All items may be returned within 7 days</strong></div><div class="record-row"><span>Customer asks</span><strong>Can I return my custom mug?</strong></div><div class="record-row"><span>Old passage retrieved</span><strong>Custom items cannot be returned</strong></div><div class="record-row"><span>Support reply</span><strong>No. Source: policy Section 3.</strong></div></div></div>',
              caption:
                "The document changed, but indexing is still underway; this search found the old text, so the new rule is not yet confirmed for use.",
              action: { label: "Check the same query after processing", target: "ready" },
            },
            {
              id: "ready",
              label: "Inspect the result when ready",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>Support · refund question</span></div><div class="record-header"><strong>Refund policy · teaching example</strong><span class="record-status is-success">File status: complete</span></div><div class="record-content"><div class="record-row"><span>Policy text · Section 3</span><strong>All items may be returned within 7 days</strong></div><div class="record-row"><span>Customer asks</span><strong>Can I return my custom mug?</strong></div><div class="record-row"><span>Passage retrieved</span><strong>All items may be returned within 7 days</strong></div><div class="record-row"><span>Support reply</span><strong>Yes. You may request a return within 7 days. Source: policy Section 3.</strong></div></div></div>',
              caption:
                "Only this matching passage and citation support that this answer used the new material. Other questions still need checking.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Check both status and the retrieved passage",
        items: [
          {
            title: "Completion is a prerequisite",
            text: "After a file changes, its search index may still be processing. Completion makes the material available to search; it does not promise every query will find the right passage.",
          },
          {
            title: "Compare the answer with its source",
            text: "Check whether the retrieved passage supports the reply. Missed passages, outdated material, or a model misreading the source can still lead to an inaccurate answer.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Retrieval does not guarantee a correct answer",
        text: "RAG gives retrieved material to a model as a reference. It does not guarantee the right passage is found, understood, or followed.",
      },
      {
        type: "learning-path",
        title: "What to learn next",
        ids: ["ai-hallucination", "context-window", "fine-tuning"],
      },
    ],
  },
  prerequisites: ["context-window"],
});
