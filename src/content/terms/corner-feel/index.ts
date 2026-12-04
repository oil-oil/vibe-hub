import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "corner-feel",
  name: "Corner Feel",
  cn: "圆角的气质",
  cat: "外观",
  tagline: "圆角的气质是指不同圆角大小在界面中带来的视觉感受和一致性规则",
  desc: "较小圆角常显得克制，较大圆角常显得柔和，可为按钮、卡片和输入框建立少量{c:border-radius}档位。它们是设计经验，不是固定语义；相同角色应保持一致，具体数值仍要结合组件尺寸、品牌和场景测试。",
  quote: "全站的圆角统一一下，别有的方有的圆，看着乱。",
  lessonPractice: {
    title: "全站卡片有的接近直角、有的像胶囊，按钮和输入框也各用不同数值。怎样统一“圆角气质”？",
    options: [
      {
        id: "role-based-corner-system",
        label: "按卡片、输入和操作等角色建立少量档位，同类组件保持一致",
        correct: true,
        feedback: "圆角感受来自整套角色关系，少量规则能形成一致气质，也保留必要层级。",
      },
      {
        id: "maximum-rounding",
        label: "把所有元素统一成最大圆角，确保整个网站都显得柔和",
        correct: false,
        feedback: "同一显著圆角会抹平组件角色，长方形内容还可能变成不合适的胶囊或椭圆。",
      },
      {
        id: "visual-one-offs",
        label: "保留现状，遇到不协调的组件就单独微调一个新数值",
        correct: false,
        feedback: "逐项修补会继续扩大规则数量，下一次新增组件仍无法知道该使用哪个档位。",
      },
    ],
    en: {
      title:
        "Some cards are nearly square and others pill-like, while buttons and inputs each use different values. How can the site's corner feel become coherent?",
      options: [
        {
          id: "role-based-corner-system",
          label:
            "Create a small set of role-based levels for cards, inputs, and actions and keep peers consistent",
          correct: true,
          feedback:
            "Corner feel emerges from role relationships, so a small system creates coherence while retaining necessary hierarchy.",
        },
        {
          id: "maximum-rounding",
          label: "Apply maximum rounding to every element so the whole site feels soft",
          correct: false,
          feedback:
            "One strong radius erases component roles and may turn rectangular content into inappropriate pills or ellipses.",
        },
        {
          id: "visual-one-offs",
          label:
            "Keep the current system and introduce a new value whenever one component feels wrong",
          correct: false,
          feedback:
            "One-off fixes continue expanding the rule set and leave future components without a clear choice.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先按组件角色盘点圆角，再定义少量 small、medium、large 或等价 token。相同角色必须复用，胶囊只给明确的小型操作或标签；在真实卡片、输入框和按钮组合中比较整体气质。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Audit radii by component role, then define a small set of equivalent small, medium, and large tokens. Require reuse within roles, reserve pills for explicit compact actions or tags, and compare the system in real card, input, and button combinations.",
    },
  },
  references: [
    {
      title: "border-radius 属性",
      title_en: "border-radius",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius",
    },
  ],
  demo: '<div class="corner-demo">\n    <span class="corner-item"><span class="corner-btn" style="border-radius:0">按钮</span>直角 · 边缘清楚</span>\n    <span class="corner-item"><span class="corner-btn" style="border-radius:6px">按钮</span>较小圆角</span>\n    <span class="corner-item"><span class="corner-btn" style="border-radius:12px">按钮</span>较大圆角</span>\n    <span class="corner-item"><span class="corner-btn" style="border-radius:999px">按钮</span>胶囊轮廓</span>\n  </div>',
  use: [
    {
      t: "先按<b>组件角色建立圆角档位</b>：卡片、输入框、按钮可不同，但相同角色保持一致",
      m: "corner-subtle",
    },
    {
      t: "用<b>尺寸比例</b>检查圆角：小组件的大圆角会显得更强，胶囊通常适合高度较小的标签或按钮",
      m: "corner-pill",
    },
    {
      t: "在真实页面中<b>对照边框、阴影和密度</b>：圆角的感受来自组合，不由某个数值或行业决定",
      m: "corner-friendly",
    },
  ],
  dont: [
    {
      t: "同类元素的<b>圆角规则不一致</b>：相同角色看起来像来自不同系统",
      m: "corner-mess",
      bad: true,
    },
    {
      t: "某个控件的<b>轮廓与页面系统差异过大</b>：应结合品牌、任务风险和其他控件一起评估",
      m: "corner-mismatch",
      bad: true,
    },
    {
      t: "所有层级<b>使用相同显著圆角</b>：卡片、输入框与按钮的角色可能不易区分",
      m: "corner-overdose",
      bad: true,
    },
    {
      t: "<b>随意增加圆角数值</b>：没有对应组件角色或 token，后续难以维护",
      m: "corner-random",
      bad: true,
    },
  ],
  scenes: ["金融与工程工具", "企业 SaaS 界面", "消费级 App", "儿童与社交产品"],
  sceneUI: [
    '<div style="background:var(--bg);border:1px solid var(--border);border-radius:0;padding:12px 14px">\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:13px;flex:1;color:var(--text)">大额转账复核</b>\n        <span class="demo-tag gray" style="border-radius:0">待确认</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-2);display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid var(--border-light)"><span>收款方</span><span style="color:var(--text)">恒晟贸易有限公司</span></div>\n      <div style="font-size:12px;color:var(--text-2);display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid var(--border-light)"><span>金额</span><span style="color:var(--text);font-weight:600">¥ 500,000.00</span></div>\n      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">\n        <button class="btn btn-outline" style="border-radius:0">驳回</button>\n        <button class="btn btn-primary" style="border-radius:0">复核通过</button>\n      </div>\n    </div>',
    '<div style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:12px 14px;max-width:340px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:13px;flex:1;color:var(--text)">新建报销单</b>\n        <span class="icon-btn" style="border-radius:4px">×</span>\n      </div>\n      <input class="demo-input" style="width:100%;border-radius:4px;margin-bottom:8px" value="差旅费 · 上海出差">\n      <span class="custom-select" data-custom-select style="width:100%;margin-bottom:10px">\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false" style="border-radius:4px">\n      <span class="custom-select-value" data-custom-select-value>部门：产品设计部</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="部门：产品设计部">\n        <span>部门：产品设计部</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="部门：产品部">\n        <span>部门：产品部</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="部门：工程部">\n        <span>部门：工程部</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>\n      <div style="display:flex;justify-content:flex-end;gap:8px">\n        <button class="btn btn-outline" style="border-radius:4px">存草稿</button>\n        <button class="btn btn-primary" style="border-radius:4px">提交审批</button>\n      </div>\n    </div>',
    '<div style="display:flex;gap:10px">\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:12px;overflow:hidden">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:56px;object-fit:cover;display:block" alt="">\n        <div style="padding:10px 12px">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">周末徒步 · 云海线</div>\n          <div style="font-size:12px;color:var(--text-3);margin:3px 0 8px">2.3 万人想去 · 难度 ★★</div>\n          <button class="btn btn-primary" style="border-radius:12px;width:100%">加入行程</button>\n        </div>\n      </div>\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:12px;overflow:hidden">\n        <img src="/assets/cover-workspace.png" style="width:100%;height:56px;object-fit:cover;display:block" alt="">\n        <div style="padding:10px 12px">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">理想工位大赏</div>\n          <div style="font-size:12px;color:var(--text-3);margin:3px 0 8px">8,412 人看过 · 家居</div>\n          <button class="btn btn-outline" style="border-radius:12px;width:100%">收藏</button>\n        </div>\n      </div>\n    </div>',
    '<div style="background:var(--bg-soft);border-radius:16px;padding:12px 14px">\n      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">\n        <img src="/assets/avatar-fox.png" style="width:34px;height:34px;border-radius:50%;object-fit:cover" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">小豆丁</div>\n          <div style="font-size:12px;color:var(--text-3)">3 分钟前 · 亲子乐园</div>\n        </div>\n        <span class="demo-tag green" style="border-radius:999px">Lv.6</span>\n      </div>\n      <div style="background:var(--bg);border-radius:16px;padding:10px 12px;font-size:12px;color:var(--text-2)">今天拼完了一整座恐龙城堡，太有成就感啦！</div>\n      <div style="display:flex;gap:8px;margin-top:10px">\n        <button class="btn btn-primary" style="border-radius:999px">👍 夸夸他</button>\n        <button class="btn btn-outline" style="border-radius:999px">一起玩</button>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="corner-anat"><span class="ap" data-ap="sharp"><span class="corner-anat-s" style="border-radius:0"></span></span><span class="ap" data-ap="subtle"><span class="corner-anat-s" style="border-radius:6px"></span></span><span class="ap" data-ap="friendly"><span class="corner-anat-s" style="border-radius:12px"></span></span><span class="ap" data-ap="pill"><span class="corner-anat-s" style="width:56px;border-radius:999px"></span></span></span>',
    parts: [
      {
        key: "sharp",
        cn: "直角",
        en: "Sharp",
        desc: "半径为 0；可与边框、字重和间距共同形成更硬朗的轮廓",
        desc_en: "Radius is 0; works with border, weight, and spacing to create a stronger outline",
      },
      {
        key: "subtle",
        cn: "小圆角",
        en: "Subtle",
        desc: "相对组件尺寸较小的半径，适合需要保留边缘感的界面元素",
        desc_en:
          "A smaller radius relative to component size, suitable for interface elements that need to retain a sense of edge",
      },
      {
        key: "friendly",
        cn: "中圆角",
        en: "Medium",
        desc: "半径占尺寸的比例更高；和组件比例、间距一起检查",
        desc_en:
          "Radius is a higher proportion of size; check with component proportions and spacing",
      },
      {
        key: "pill",
        cn: "胶囊",
        en: "Pill",
        desc: "半径至少接近高度的一半，形成两端圆弧的形状",
        desc_en:
          "The radius is at least close to half the height, forming the shape of arcs at both ends",
      },
    ],
    demo_en:
      '<span class="corner-anat"><span class="ap" data-ap="sharp"><span class="corner-anat-s" style="border-radius:0"></span></span><span class="ap" data-ap="subtle"><span class="corner-anat-s" style="border-radius:6px"></span></span><span class="ap" data-ap="friendly"><span class="corner-anat-s" style="border-radius:12px"></span></span><span class="ap" data-ap="pill"><span class="corner-anat-s" style="width:56px;border-radius:999px"></span></span></span>',
  },
  variants: [
    {
      cn: "直角",
      en: "Sharp",
      demo: '<span class="corner-v" style="border-radius:0"></span>',
      when: "需要清楚边缘或与既有直角系统保持一致时",
      when_en: "When edges need to be clear or consistent with an existing right angle system",
      demo_en: '<span class="corner-v" style="border-radius:0"></span>',
    },
    {
      cn: "较小圆角",
      en: "Subtle",
      demo: '<span class="corner-v" style="border-radius:6px"></span>',
      when: "需要保留边缘感，同时略微柔化轮廓时",
      when_en: "When you need to preserve the edge while slightly softening the outline",
      demo_en: '<span class="corner-v" style="border-radius:6px"></span>',
    },
    {
      cn: "较大圆角",
      en: "Rounded",
      demo: '<span class="corner-v" style="border-radius:12px"></span>',
      when: "组件尺寸允许更明显圆弧，且与系统其他角色协调时",
      when_en:
        "Component size allows for more pronounced arcs when coordinated with other roles in the system",
      demo_en: '<span class="corner-v" style="border-radius:12px"></span>',
    },
    {
      cn: "胶囊",
      en: "Pill",
      demo: '<span class="corner-v" style="width:64px;border-radius:999px"></span>',
      when: "长条标签或按钮需要两端完整圆弧时",
      when_en: "When long labels or buttons require complete arcs at both ends",
      demo_en: '<span class="corner-v" style="width:64px;border-radius:999px"></span>',
    },
  ],
  en: {
    quote:
      "Make the corner rounding consistent across the site—some parts are square and some are round.",
    tagline: "Use corner shape to support the product's visual tone",
    desc: "Sharp, softly rounded, and pill-shaped corners can make a page feel different, but the effect comes from consistent use across the system. Choose a small radius scale that fits control sizes and content instead of rounding every object the same way.",
    scenes: ["Design system", "Buttons and inputs", "Cards and dialogs", "Tags and pills"],
    demo: '<div class="corner-demo">\n    <span class="corner-item"><span class="corner-btn" style="border-radius:0">Button</span> Right angle · Clear edge</span>\n    <span class="corner-item"><span class="corner-btn" style="border-radius:6px">Button</span> Smaller rounded corners</span>\n    <span class="corner-item"><span class="corner-btn" style="border-radius:12px">Button</span> Larger rounded corners</span>\n    <span class="corner-item"><span class="corner-btn" style="border-radius:999px">Button</span>Capsule outline</span>\n  </div>',
    sceneUI: [
      '<div style="background:var(--bg);border:1px solid var(--border);border-radius:0;padding:12px 14px">\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:13px;flex:1;color:var(--text)">Review of large transfer</b>\n        <span class="demo-tag gray" style="border-radius:0">To be confirmed</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-2);display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid var(--border-light)"><span>Payee</span><span style="color:var(--text)">Hengsheng Trading Co., Ltd.</span></div>\n      <div style="font-size:12px;color:var(--text-2);display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid var(--border-light)"><span>Amount</span><span style="color:var(--text);font-weight:600">¥ 500,000.00</span></div>\n      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">\n        <button class="btn btn-outline" style="border-radius:0">Reject</button>\n        <button class="btn btn-primary" style="border-radius:0">Review passed</button>\n      </div>\n    </div>',
      '<div style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:12px 14px;max-width:340px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:13px;flex:1;color:var(--text)">New reimbursement form</b>\n        <span class="icon-btn" style="border-radius:4px">×</span>\n      </div>\n      <input class="demo-input" style="width:100%;border-radius:4px;margin-bottom:8px" value="Travel expenses · Business trip to Shanghai">\n      <span class="custom-select" data-custom-select style="width:100%;margin-bottom:10px">\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false" style="border-radius:4px">\n      <span class="custom-select-value" data-custom-select-value>Department: Product Design Department</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="Department: Product Design Department">\n        <span>Department: Product Design Department</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Department: Product Department">\n        <span>Department: Product Department</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Department: Engineering Department">\n        <span>Department: Engineering Department</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>\n      <div style="display:flex;justify-content:flex-end;gap:8px">\n        <button class="btn btn-outline" style="border-radius:4px">Save draft</button>\n        <button class="btn btn-primary" style="border-radius:4px">Submit for approval</button>\n      </div>\n    </div>',
      '<div style="display:flex;gap:10px">\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:12px;overflow:hidden">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:56px;object-fit:cover;display:block" alt="">\n        <div style="padding:10px 12px">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">Weekend Hiking · Unkai Line</div>\n          <div style="font-size:12px;color:var(--text-3);margin:3px 0 8px">23,000 people want to go · Difficulty ★★</div>\n          <button class="btn btn-primary" style="border-radius:12px;width:100%">Add to itinerary</button>\n        </div>\n      </div>\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:12px;overflow:hidden">\n        <img src="/assets/cover-workspace.png" style="width:100%;height:56px;object-fit:cover;display:block" alt="">\n        <div style="padding:10px 12px">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">Ideal Workplace Award</div>\n          <div style="font-size:12px;color:var(--text-3);margin:3px 0 8px">8,412 people viewed · Home </div>\n          <button class="btn btn-outline" style="border-radius:12px;width:100%">Collection</button>\n        </div>\n      </div>\n    </div>',
      '<div style="background:var(--bg-soft);border-radius:16px;padding:12px 14px">\n      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">\n        <img src="/assets/avatar-fox.png" style="width:34px;height:34px;border-radius:50%;object-fit:cover" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">Bean</div>\n          <div style="font-size:12px;color:var(--text-3)">3 minutes ago · Parent-child paradise</div>\n        </div>\n        <span class="demo-tag green" style="border-radius:999px">Lv.6</span>\n      </div>\n      <div style="background:var(--bg);border-radius:16px;padding:10px 12px;font-size:12px;color:var(--text-2)">I finished building an entire dinosaur castle today, which feels so fulfilling! </div>\n      <div style="display:flex;gap:8px;margin-top:10px">\n        <button class="btn btn-primary" style="border-radius:999px">👍 Praise him</button>\n        <button class="btn btn-outline" style="border-radius:999px">Play together</button>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "When edges need to be clear or consistent with an existing right angle system",
        demo: '<span class="corner-v" style="border-radius:0"></span>',
      },
      {
        when: "When you need to preserve the edge while slightly softening the outline",
        demo: '<span class="corner-v" style="border-radius:6px"></span>',
      },
      {
        when: "Component size allows for more pronounced arcs when coordinated with other roles in the system",
        demo: '<span class="corner-v" style="border-radius:12px"></span>',
      },
      {
        when: "When long labels or buttons require complete arcs at both ends",
        demo: '<span class="corner-v" style="width:64px;border-radius:999px"></span>',
      },
    ],
    use: [
      {
        t: "Define a product-wide corner scale",
        m: "corner-subtle",
      },
      {
        t: "Differentiate compact controls from large surfaces",
        m: "corner-pill",
      },
      {
        t: "Support a precise or approachable tone",
        m: "corner-friendly",
      },
    ],
    dont: [
      {
        t: "Mix sharp, round, and pill shapes without a reason",
        m: "corner-mess",
        bad: true,
      },
      {
        t: "Use the same large radius on every box",
        m: "corner-mismatch",
        bad: true,
      },
      {
        t: "Let nested rounded corners collide",
        m: "corner-overdose",
        bad: true,
      },
      {
        t: "Use corner shape as a substitute for information hierarchy",
        m: "corner-random",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="background:var(--bg);border:1px solid var(--border);border-radius:0;padding:12px 14px">\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:13px;flex:1;color:var(--text)">Review of large transfer</b>\n        <span class="demo-tag gray" style="border-radius:0">To be confirmed</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-2);display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid var(--border-light)"><span>Payee</span><span style="color:var(--text)">Hengsheng Trading Co., Ltd.</span></div>\n      <div style="font-size:12px;color:var(--text-2);display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid var(--border-light)"><span>Amount</span><span style="color:var(--text);font-weight:600">¥ 500,000.00</span></div>\n      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">\n        <button class="btn btn-outline" style="border-radius:0">Reject</button>\n        <button class="btn btn-primary" style="border-radius:0">Review passed</button>\n      </div>\n    </div>',
    '<div style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:12px 14px;max-width:340px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:13px;flex:1;color:var(--text)">New reimbursement form</b>\n        <span class="icon-btn" style="border-radius:4px">×</span>\n      </div>\n      <input class="demo-input" style="width:100%;border-radius:4px;margin-bottom:8px" value="Travel expenses · Business trip to Shanghai">\n      <span class="custom-select" data-custom-select style="width:100%;margin-bottom:10px">\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false" style="border-radius:4px">\n      <span class="custom-select-value" data-custom-select-value>Department: Product Design Department</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="Department: Product Design Department">\n        <span>Department: Product Design Department</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Department: Product Department">\n        <span>Department: Product Department</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Department: Engineering Department">\n        <span>Department: Engineering Department</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>\n      <div style="display:flex;justify-content:flex-end;gap:8px">\n        <button class="btn btn-outline" style="border-radius:4px">Save draft</button>\n        <button class="btn btn-primary" style="border-radius:4px">Submit for approval</button>\n      </div>\n    </div>',
    '<div style="display:flex;gap:10px">\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:12px;overflow:hidden">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:56px;object-fit:cover;display:block" alt="">\n        <div style="padding:10px 12px">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">Weekend Hiking · Unkai Line</div>\n          <div style="font-size:12px;color:var(--text-3);margin:3px 0 8px">23,000 people want to go · Difficulty ★★</div>\n          <button class="btn btn-primary" style="border-radius:12px;width:100%">Add to itinerary</button>\n        </div>\n      </div>\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:12px;overflow:hidden">\n        <img src="/assets/cover-workspace.png" style="width:100%;height:56px;object-fit:cover;display:block" alt="">\n        <div style="padding:10px 12px">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">Ideal Workplace Award</div>\n          <div style="font-size:12px;color:var(--text-3);margin:3px 0 8px">8,412 people viewed · Home </div>\n          <button class="btn btn-outline" style="border-radius:12px;width:100%">Collection</button>\n        </div>\n      </div>\n    </div>',
    '<div style="background:var(--bg-soft);border-radius:16px;padding:12px 14px">\n      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">\n        <img src="/assets/avatar-fox.png" style="width:34px;height:34px;border-radius:50%;object-fit:cover" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;font-weight:600;color:var(--text)">Bean</div>\n          <div style="font-size:12px;color:var(--text-3)">3 minutes ago · Parent-child paradise</div>\n        </div>\n        <span class="demo-tag green" style="border-radius:999px">Lv.6</span>\n      </div>\n      <div style="background:var(--bg);border-radius:16px;padding:10px 12px;font-size:12px;color:var(--text-2)">I finished building an entire dinosaur castle today, which feels so fulfilling! </div>\n      <div style="display:flex;gap:8px;margin-top:10px">\n        <button class="btn btn-primary" style="border-radius:999px">👍 Praise him</button>\n        <button class="btn btn-outline" style="border-radius:999px">Play together</button>\n      </div>\n    </div>',
  ],
});
