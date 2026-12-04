import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "technical-debt",
  name: "Technical Debt",
  cn: "技术债",
  cat: "产品规划",
  aliases: ["技术债", "Technical Debt", "代码债"],
  tagline: "能正常工作、但会让后续修改更费劲的实现方式",
  desc: "五个页面各自保存了一份登录按钮样式时，想统一改颜色就得改五处，漏掉一处会让页面看起来不一致。这类重复会让后续改动更容易遗漏；将样式收进一个共享组件后，还要逐页检查按钮外观。技术债描述的是需要权衡的维护负担，不代表每种重复都必须立刻重写，也不保证拖久一定更贵。",
  quote: "改一个按钮颜色要动五个文件，还漏了一个，这种重复要现在处理吗？",
  learning: {
    assumes: "见过项目里重复代码多、改动牵连面大，或 AI 建议以后重构。",
    outcome: "能从重复改动和漏改结果辨认维护负担，再按影响决定要不要处理。",
  },
  distinctions: [
    {
      label: "Bug",
      text: "Bug 是当前行为不符合预期；技术债是累积的维护负担。功能可以正常工作时，也可能有技术债。",
    },
    {
      label: "重构",
      text: "重构是还债的动作；技术债是债本身。记录债和还债是两件事。",
    },
  ],
  lessonPractice: {
    title: "五份按钮样式改成蓝色后，四页已变色但文档页仍灰。这次漏改说明什么？",
    options: [
      {
        id: "shared-and-check",
        label: "按钮有五份独立定义；相同改动必须逐处更新，一处漏改就会不一致",
        correct: true,
        feedback: "对。五个独立来源让相同样式需要同步多处；页面复查发现一处还停留在旧值。",
      },
      {
        id: "edit-one-copy",
        label: "按钮其实共用一个来源，只是文档页还缓存着旧页面",
        correct: false,
        feedback: "示例明确有五份独立定义；浏览器缓存不能解释这些副本为什么需要逐个修改。",
      },
      {
        id: "rewrite-every-page",
        label: "文档页的灰色是刻意设计的权限状态，不需要对照改动记录",
        correct: false,
        feedback: "示例里没有权限或设计差异的依据；文档页漏掉了本次明确的颜色改动。",
      },
    ],
    en: {
      title:
        "Five button styles were changed to blue, but four pages are blue while Docs is still gray. What does this miss show?",
      options: [
        {
          id: "shared-and-check",
          label:
            "There are five independent definitions; the same change must be applied at each source, so one can be missed",
          correct: true,
          feedback:
            "Correct. Five separate sources mean the same style change must be synchronized in several places; checking the pages exposed one stale value.",
        },
        {
          id: "edit-one-copy",
          label: "The button has one shared source, but Docs is still showing a cached page",
          correct: false,
          feedback:
            "The example has five independent definitions; browser cache does not explain why those copies need separate edits.",
        },
        {
          id: "rewrite-every-page",
          label:
            "The gray Docs button is an intentional permission state, so ignore the change record",
          correct: false,
          feedback:
            "The example gives no evidence for a permission or design difference; Docs missed the explicitly requested color change.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "示例里同一个登录按钮样式在五页重复，而且文档页漏改。请按项目现有结构收进共享组件，再逐页确认按钮都变蓝、其他页面内容没有意外变化，并告诉我该在哪里继续改样式。",
    en: {
      title: "You can say this to an AI Agent",
      text: "In this example, the same login-button style is repeated on five pages and Docs was missed. Follow the project's existing structure to move it into a shared component, then check each page for blue buttons and unexpected changes. Tell me where to edit the style next time.",
    },
  },
  detailKind: "foundation-concept",
  references: [
    {
      title: "技术债概念简介",
      title_en: "Introduction to the Technical Debt Concept",
      source: "Agile Alliance",
      url: "https://agilealliance.org/introduction-to-the-technical-debt-concept/",
    },
  ],
  demo: `<div class="product-card product-card-technical-debt" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <div class="real-editor"><div class="real-editor-head"><span></span><span></span><span></span><b>五处复制</b></div><div class="real-code"><div><i>1</i><code>home.css .login{background:#165dff}</code></div><div><i>2</i><code>pricing.css .login{background:#165dff}</code></div><div><i>3</i><code>blog.css .login{background:#165dff}</code></div><div class="error"><i>4</i><code>docs.css .login{background:#555}</code></div><div><i>5</i><code>app.css .login{background:#165dff}</code></div></div></div>
  <div class="real-editor"><div class="real-editor-head"><span></span><span></span><span></span><b>一个来源</b></div><div class="real-code"><div><i>1</i><code>LoginButton.tsx</code></div><div><i>2</i><code>className="login"</code></div><div><i>3</i><code>.login{background:#165dff}</code></div><div><i>4</i><code>home · pricing · blog · docs · app</code></div><div><i>5</i><code>all five pages use LoginButton</code></div></div></div>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">重复定义要逐处更新；一个共享来源让页面使用同一实现</p>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "从五份重复样式到共享组件：改动怎样避免漏一页",
      visualKind: "technical-debt",
      example: {
        label: "重复按钮样式的前后对照",
        steps: [
          {
            id: "copies",
            label: "五份样式",
            demo: '<header class="record-header"><strong>登录按钮 · 五个页面各写一份</strong></header><div class="record-content"><div class="record-log">home.css      .login { background: var(--text-3); }\npricing.css   .login { background: var(--text-3); }\nblog.css      .login { background: var(--text-3); }\ndocs.css      .login { background: var(--text-3); }\napp.css       .login { background: var(--text-3); }</div><table class="record-table"><caption>页面上看到的按钮</caption><tbody><tr><td>首页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">登录</span></td></tr><tr><td>价格页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">登录</span></td></tr><tr><td>博客</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">登录</span></td></tr><tr><td>文档页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">登录</span></td></tr><tr><td>应用页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">登录</span></td></tr></tbody></table></div>',
            caption: "示例：同一种按钮样式重复在五个文件里。要统一改颜色，需要找到并更新每一份。",
            action: { label: "看一次改漏的结果", target: "missed" },
          },
          {
            id: "missed",
            label: "漏掉一页",
            demo: '<header class="record-header"><strong>改色后 · 文档页仍是灰色</strong></header><div class="record-content"><div class="record-log">home.css      .login { background: #165dff; }\npricing.css   .login { background: #165dff; }\nblog.css      .login { background: #165dff; }\ndocs.css       .login { background: var(--text-3); }  ← 漏改\napp.css       .login { background: #165dff; }</div><table class="record-table"><caption>页面上的实际结果</caption><tbody><tr><td>首页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录</span></td></tr><tr><td>价格页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录</span></td></tr><tr><td>博客</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录</span></td></tr><tr><td>文档页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">登录</span></td></tr><tr><td>应用页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录</span></td></tr></tbody></table></div>',
            caption: "四页变蓝，一页还灰；打开实际使用按钮的页面，才能看见漏改结果。",
            action: { label: "看共享后的样式", target: "shared" },
          },
          {
            id: "shared",
            label: "一个共享来源",
            demo: '<header class="record-header"><strong>shared/LoginButton.css · 五个页面引用</strong></header><div class="record-content"><div class="record-log">.login { background: #165dff; }\n\n首页 ─┐\n价格页 ├── 使用同一个 LoginButton\n博客 ─┤\n文档页 ┤\n应用页 ┘</div><p>按钮颜色现在只有一个样式来源。</p></div>',
            caption: "把重复样式收进项目现有的共享按钮组件；五个页面都从这里取样式。",
            action: { label: "逐页复查按钮", target: "verified" },
          },
          {
            id: "verified",
            label: "逐页复查",
            demo: '<header class="record-header"><strong>五个页面 · 复查结果</strong><span class="record-status is-success">符合预期</span></header><div class="record-content"><table class="record-table"><caption>打开页面检查实际按钮</caption><tbody><tr><td>首页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录 · 蓝色</span></td></tr><tr><td>价格页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录 · 蓝色</span></td></tr><tr><td>博客</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录 · 蓝色</span></td></tr><tr><td>文档页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录 · 蓝色</span></td></tr><tr><td>应用页</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">登录 · 蓝色</span></td></tr></tbody></table></div>',
            caption:
              "重新打开五个页面确认按钮都符合预期。共享实现减少了修改来源，但使用它的页面仍要复查。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "重复实现带来什么改动负担",
      items: [
        {
          title: "失败前：五个文件分别保存样式",
          text: "要统一改按钮颜色，就得找到五处定义；漏掉文档页时，那里的按钮仍是灰色。",
        },
        {
          title: "改动来源：共享组件",
          text: "按项目现有结构把按钮样式放在一个共享组件，五个页面都从这里取得样式。",
        },
        {
          title: "反馈与边界",
          text: "改完重新打开五个页面，确认按钮都变蓝且没有其它显示回归；是否继续整理，要看实际改动负担，不是所有重复代码都要立刻重写。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "重复代码不一定都要合并；当这次改色已经漏掉一个页面、以后每次仍要逐个找五份来源时，维护负担就有了具体表现。共享之前也要确认页面差异不是有意保留的。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["component", "quality-gate"],
    },
  ],
  en: {
    quote:
      "Changing one button color means editing five files, and I still missed one. Should I deal with this duplication now?",
    tagline: "A working implementation choice that makes later changes harder",
    desc: "When five pages each keep a copy of the login-button style, changing its color means editing five places; missing one leaves the pages inconsistent. This duplication makes later edits easier to miss. After moving the style into one shared component, you still need to check every page. Technical debt describes a maintenance burden to weigh; it does not mean every duplicate must be rewritten now or will inevitably cost more over time.",
    learning: {
      assumes:
        "You have seen duplicated code with wide change impact, or AI suggesting a later refactor.",
      outcome:
        "You can recognize a maintenance burden from repeated edits and missed changes, then decide whether to address it based on impact.",
    },
    distinctions: [
      {
        label: "Bug",
        text: "A bug is incorrect behavior to fix; technical debt is a maintenance burden that can exist even while the feature works.",
      },
      {
        label: "Refactoring",
        text: "Refactoring is the act of paying off debt; technical debt is the debt itself. Recording debt and paying it are two things.",
      },
    ],
    lessonPractice: {
      title:
        "Five button styles were changed to blue, but four pages are blue while Docs is still gray. What does this miss show?",
      options: [
        {
          id: "shared-and-check",
          label:
            "There are five independent definitions; the same change must be applied at each source, so one can be missed",
          correct: true,
          feedback:
            "Correct. Five separate sources mean the same style change must be synchronized in several places; checking the pages exposed one stale value.",
        },
        {
          id: "edit-one-copy",
          label: "The button has one shared source, but Docs is still showing a cached page",
          correct: false,
          feedback:
            "The example has five independent definitions; browser cache does not explain why those copies need separate edits.",
        },
        {
          id: "rewrite-every-page",
          label:
            "The gray Docs button is an intentional permission state, so ignore the change record",
          correct: false,
          feedback:
            "The example gives no evidence for a permission or design difference; Docs missed the explicitly requested color change.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "In this example, the same login-button style is repeated on five pages and Docs was missed. Follow the project's existing structure to move it into a shared component, then check each page for blue buttons and unexpected changes. Tell me where to edit the style next time.",
    },
    demo: `<div class="product-card product-card-technical-debt" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <div class="real-editor"><div class="real-editor-head"><span></span><span></span><span></span><b>Five copies</b></div><div class="real-code"><div><i>1</i><code>home.css .login{background:#165dff}</code></div><div><i>2</i><code>pricing.css .login{background:#165dff}</code></div><div><i>3</i><code>blog.css .login{background:#165dff}</code></div><div class="error"><i>4</i><code>docs.css .login{background:#555}</code></div><div><i>5</i><code>app.css .login{background:#165dff}</code></div></div></div>
  <div class="real-editor"><div class="real-editor-head"><span></span><span></span><span></span><b>One source</b></div><div class="real-code"><div><i>1</i><code>LoginButton.tsx</code></div><div><i>2</i><code>className="login"</code></div><div><i>3</i><code>.login{background:#165dff}</code></div><div><i>4</i><code>home · pricing · blog · docs · app</code></div><div><i>5</i><code>all five pages use LoginButton</code></div></div></div>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">Repeated definitions require separate edits; a shared source gives pages one implementation</p>
</div>`,
    modules: [
      {
        type: "concept-visual",
        title: "From five repeated styles to one shared component",
        visualKind: "technical-debt",
        example: {
          label: "Compare repeated button styles before and after sharing",
          steps: [
            {
              id: "copies",
              label: "Five style copies",
              demo: '<header class="record-header"><strong>Login button · five pages, five copies</strong></header><div class="record-content"><div class="record-log">home.css      .login { background: var(--text-3); }\npricing.css   .login { background: var(--text-3); }\nblog.css      .login { background: var(--text-3); }\ndocs.css      .login { background: var(--text-3); }\napp.css       .login { background: var(--text-3); }</div><table class="record-table"><caption>Buttons shown on each page</caption><tbody><tr><td>Home</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">Log in</span></td></tr><tr><td>Pricing</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">Log in</span></td></tr><tr><td>Blog</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">Log in</span></td></tr><tr><td>Docs</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">Log in</span></td></tr><tr><td>App</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">Log in</span></td></tr></tbody></table></div>',
              caption:
                "Example: the same button style lives in five files. Updating its color means finding and changing each copy.",
              action: { label: "See the missed page", target: "missed" },
            },
            {
              id: "missed",
              label: "One page missed",
              demo: '<header class="record-header"><strong>After the color edit · Docs is still gray</strong></header><div class="record-content"><div class="record-log">home.css      .login { background: #165dff; }\npricing.css   .login { background: #165dff; }\nblog.css      .login { background: #165dff; }\ndocs.css       .login { background: var(--text-3); }  ← missed\napp.css       .login { background: #165dff; }</div><table class="record-table"><caption>What the pages actually show</caption><tbody><tr><td>Home</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in</span></td></tr><tr><td>Pricing</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in</span></td></tr><tr><td>Blog</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in</span></td></tr><tr><td>Docs</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:var(--text-3);color:var(--bg)">Log in</span></td></tr><tr><td>App</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in</span></td></tr></tbody></table></div>',
              caption:
                "Four pages are blue, but Docs is gray. Only opening each page reveals the missed edit.",
              action: { label: "See the shared style", target: "shared" },
            },
            {
              id: "shared",
              label: "One shared source",
              demo: '<header class="record-header"><strong>shared/LoginButton.css · used by five pages</strong></header><div class="record-content"><div class="record-log">.login { background: #165dff; }\n\nHome ─┐\nPricing ├── use the same LoginButton\nBlog ─┤\nDocs ─┤\nApp ──┘</div><p>The button color now has one source.</p></div>',
              caption:
                "Move the repeated style into a shared button component that fits the project's existing structure; all five pages use it.",
              action: { label: "Recheck each page", target: "verified" },
            },
            {
              id: "verified",
              label: "Check all five pages",
              demo: '<header class="record-header"><strong>Five pages · verification</strong><span class="record-status is-success">As expected</span></header><div class="record-content"><table class="record-table"><caption>Open each page and inspect its button</caption><tbody><tr><td>Home</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in · blue</span></td></tr><tr><td>Pricing</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in · blue</span></td></tr><tr><td>Blog</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in · blue</span></td></tr><tr><td>Docs</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in · blue</span></td></tr><tr><td>App</td><td><span style="padding:7px 12px;border:0;border-radius:5px;background:#165dff;color:#fff">Log in · blue</span></td></tr></tbody></table></div>',
              caption:
                "Reopen all five pages to confirm the color is right and no other page behavior changed. A shared source reduces edit points; pages still need review.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What repeated code can change",
        items: [
          {
            title: "Before: five files keep separate copies",
            text: "Changing the button color means finding five definitions; miss Docs and its button stays gray.",
          },
          {
            title: "The change: a shared component",
            text: "Following the project's existing structure, put the button style in one shared component and let all five pages use it.",
          },
          {
            title: "Feedback and boundary",
            text: "Reopen all five pages and confirm the buttons are blue without changing other page behavior. Whether to consolidate more depends on the actual maintenance burden; not every repeated line needs rewriting.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Not every repeated line needs consolidation. When a color update has already missed one page and still means finding five sources, the maintenance burden is visible. Before sharing an implementation, check whether any page needs its own style.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["component", "quality-gate"],
      },
    ],
  },
  prerequisites: ["component"],
});
