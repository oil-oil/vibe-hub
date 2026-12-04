import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "tree",
  name: "Tree",
  cn: "树形控件",
  cat: "内容展示",
  tagline: "把文件夹、部门或分类按父子关系排列，并让用户逐层展开或收起",
  desc: "例如项目文件会显示“src”文件夹，展开后才能看到里面的页面文件。它主要帮助浏览层级；需要从中勾选并提交结果时，应使用 {c:tree-select}。",
  quote: "文件夹那种一层层展开的，点小三角展开下一级。",
  lessonPractice: {
    title:
      "项目文件浏览器要展示文件夹、子文件夹和文件，用户主要是逐层查看位置，不需要提交选择结果。怎样组织？",
    options: [
      {
        id: "expandable-hierarchy-tree",
        label: "使用可展开的树形控件，保留父子缩进和每层展开状态",
        correct: true,
        feedback: "文件本身具有多层父子关系，树能在同一区域里逐级浏览并保持当前位置。",
      },
      {
        id: "flat-file-list",
        label: "把所有文件和文件夹放进一个列表，只按名称排序",
        correct: false,
        feedback: "扁平排序会丢失文件属于哪个目录，重名文件和深层位置都难以判断。",
      },
      {
        id: "submit-cascader",
        label: "每次用级联选择器选中一条路径，然后提交后才能查看内容",
        correct: false,
        feedback:
          "级联选择适合沿单一路径选值，当前任务需要持续展开和比较同级节点，而不是提交选择。",
      },
    ],
    en: {
      title:
        "A project browser shows folders, nested folders, and files. Users mainly browse location by level and do not submit a selection. How should it be organized?",
      options: [
        {
          id: "expandable-hierarchy-tree",
          label:
            "Use an expandable tree with parent-child indentation and persistent expansion state",
          correct: true,
          feedback:
            "Files naturally form a multi-level hierarchy, and a tree supports gradual browsing while preserving location.",
        },
        {
          id: "flat-file-list",
          label: "Put every file and folder in one list sorted only by name",
          correct: false,
          feedback:
            "Flattening removes directory membership, making duplicate names and deep locations difficult to understand.",
        },
        {
          id: "submit-cascader",
          label: "Choose one path in a cascader and submit before its contents can be viewed",
          correct: false,
          feedback:
            "A cascader fits selecting one path. This task needs persistent expansion and sibling comparison rather than submission.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把项目文件区做成树形浏览：文件夹可展开收起，文件不可展开，缩进和图标要能区分层级，并保留当前展开状态。测试深层目录、同名文件、键盘导航和窄屏缩进。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build the project browser as a tree: folders expand and collapse, files do not, indentation and icons expose levels, and expansion state persists. Test deep nesting, duplicate names, keyboard navigation, and narrow-screen indentation.",
    },
  },
  references: [
    {
      title: "Tree View 树视图模式",
      title_en: "Tree View Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/",
    },
  ],
  demo: '<div class="tre-live"><div class="tre-item"><input type="checkbox" id="tre1" checked><label class="tre-node" for="tre1"><span class="tre-arrow">▸</span><span class="tre-label on">设计部</span></label><div class="tre-kids"><div class="tre-item"><input type="checkbox" id="tre2"><label class="tre-node" for="tre2"><span class="tre-arrow">▸</span><span class="tre-label">UI 组</span></label><div class="tre-kids"><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">林小hu</span></div><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">oil-oil</span></div></div></div><div class="tre-item"><input type="checkbox" id="tre3"><label class="tre-node" for="tre3"><span class="tre-arrow">▸</span><span class="tre-label">用研组</span></label><div class="tre-kids"><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">阿麦</span></div></div></div></div></div><div class="tre-item"><input type="checkbox" id="tre4"><label class="tre-node" for="tre4"><span class="tre-arrow">▸</span><span class="tre-label">研发部</span></label><div class="tre-kids"><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">前端组</span></div><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">后端组</span></div></div></div></div>',
  use: [
    {
      t: "数据<b>天生有层级</b>：文件夹、分类、菜单",
      m: "tree-folder",
    },
    {
      t: "存在<b>多层父子关系</b>，需要逐级展开查看",
      m: "tree-deep",
    },
    {
      t: "<b>组织架构</b>选人：公司 → 部门 → 成员",
      m: "tree-org",
    },
    {
      t: "在层级里<b>批量勾选</b>：权限、可见范围配置",
      m: "tree-check",
    },
  ],
  dont: [
    {
      t: "层级较浅且只需沿单一路径选择时，使用 {c:cascader} 更直接",
      m: "sel-cascader",
      bad: true,
    },
    {
      t: "单层数据没有父子关系时，应使用 {c:list}",
      m: "tree-flat",
      bad: true,
    },
    {
      t: "窄屏展示深层树会让多级缩进持续压缩内容，可改用分步选择",
      m: "tree-narrow",
      bad: true,
    },
    {
      t: "默认<b>全部展开</b>，节点过多会削弱层级辨识",
      m: "tree-allopen",
      bad: true,
    },
  ],
  scenes: ["文件目录浏览", "组织架构选人", "权限配置勾选", "商品分类管理"],
  sceneUI: [
    '<div style="max-width:380px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;padding:8px 12px;background:var(--bg-soft);border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-2)"><span style="flex:1">📁 vibe-ui-guide</span><span style="color:var(--text-3)">＋</span></div>\n      <div class="tre-sc" style="padding:8px 10px">\n        <div class="tre-sc-row"><span class="arr">▾</span>📁 app</div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span>📄 globals.css</div>\n        <div class="tre-sc-row on" style="padding-left:30px"><span class="arr"></span>📄 page.tsx</div>\n        <div class="tre-sc-row"><span class="arr">▸</span>📁 site</div>\n        <div class="tre-sc-row"><span class="arr">▸</span>📁 public</div>\n      </div>\n    </div>',
    '<div style="max-width:360px;margin:0 auto;border:1px solid var(--border-light);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-card)">\n      <div style="font-size:13px;font-weight:600;margin-bottom:8px">选择审批人</div>\n      <div class="tre-sc">\n        <div class="tre-sc-row"><span class="arr">▾</span>🏢 某某科技</div>\n        <div class="tre-sc-row" style="padding-left:26px"><span class="arr">▾</span>设计部</div>\n        <div class="tre-sc-row on" style="padding-left:42px"><img src="/assets/avatar-fox.png" style="width:16px;height:16px;border-radius:50%" alt="">林小hu</div>\n        <div class="tre-sc-row" style="padding-left:26px"><span class="arr">▸</span>研发部</div>\n      </div>\n      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px"><button class="btn btn-outline" style="padding:4px 12px;font-size:12px">取消</button><button class="btn btn-primary" style="padding:4px 12px;font-size:12px">确定</button></div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;padding:14px 16px">\n      <div style="display:flex;align-items:center;margin-bottom:8px"><b style="font-size:13px;flex:1">角色权限 · 运营</b><span class="demo-tag gray">已选 3 / 6 项</span></div>\n      <div class="tre-sc">\n        <div class="tre-sc-row"><span class="arr">▾</span><i class="tre-sc-box on"></i>内容管理</div>\n        <div class="tre-sc-row" style="padding-left:32px"><i class="tre-sc-box on"></i>发布文章</div>\n        <div class="tre-sc-row" style="padding-left:32px"><i class="tre-sc-box"></i>删除他人文章</div>\n        <div class="tre-sc-row"><span class="arr">▸</span><i class="tre-sc-box on"></i>数据看板</div>\n      </div>\n      <div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="btn btn-primary" style="padding:4px 14px;font-size:12px">保存配置</button></div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:10px"><b style="font-size:14px;flex:1">商品分类</b><button class="btn btn-primary" style="padding:4px 12px;font-size:12px">＋ 新增分类</button></div>\n      <div class="tre-sc" style="border:1px solid var(--border-light);border-radius:10px;padding:8px 10px">\n        <div class="tre-sc-row"><span class="arr">▾</span><span style="flex:1">数码家电</span><span style="font-size:12px;color:var(--text-3)">128 件</span><span class="btn btn-text" style="padding:2px 6px;font-size:12px">编辑</span></div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span><span style="flex:1">耳机音箱</span><span style="font-size:12px;color:var(--text-3)">46 件</span></div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span><span style="flex:1">智能穿戴</span><span style="font-size:12px;color:var(--text-3)">32 件</span></div>\n        <div class="tre-sc-row"><span class="arr">▸</span><span style="flex:1">家居生活</span><span style="font-size:12px;color:var(--text-3)">96 件</span></div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><span class="tr-demo"><span class="tr-node"><span class="ap" data-ap="arrow"><span class="tr-arrow">▾</span></span><span class="ap" data-ap="label"><span class="tr-label on">设计部</span></span></span><span class="ap" data-ap="children"><span class="tr-children"><span class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">UI 组</span></span></span></span></span></span>',
    parts: [
      {
        key: "root",
        cn: "树形控件",
        en: "Tree",
        desc: "整棵树的容器",
        desc_en: "The container for the whole tree",
      },
      {
        key: "arrow",
        cn: "展开箭头",
        en: "Switcher",
        desc: "有子节点才有，点击展开 / 收起",
        desc_en: "Shown only for parent nodes; click to expand or collapse",
      },
      {
        key: "label",
        cn: "节点",
        en: "Node",
        desc: "节点名称，可高亮选中",
        desc_en: "The node name; it can be highlighted",
      },
      {
        key: "children",
        cn: "子节点",
        en: "Children",
        desc: "缩进一级，表示从属关系",
        desc_en: "Indent one level to show the parent-child relationship",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><span class="tr-demo"><span class="tr-node"><span class="ap" data-ap="arrow"><span class="tr-arrow">▾</span></span><span class="ap" data-ap="label"><span class="tr-label on">Design Department</span></span></span><span class="ap" data-ap="children"><span class="tr-children"><span class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">UI Group</span></span></span></span></span></span>',
  },
  variants: [
    {
      cn: "可勾选",
      en: "Checkable",
      demo: '<div class="tr-demo"><div class="tr-node"><span class="tr-arrow">▾</span><i class="tr-box on"></i><span class="tr-label">页面权限</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow"></span><i class="tr-box on"></i><span class="tr-label">查看</span></div><div class="tr-node"><span class="tr-arrow"></span><i class="tr-box"></i><span class="tr-label">编辑</span></div></div></div>',
      when: "要在层级里批量选择，比如配权限",
      when_en: "To select items by hierarchy, such as when assigning permissions",
      demo_en:
        '<div class="tr-demo"><div class="tr-node"><span class="tr-arrow">▾</span><i class="tr-box on"></i><span class="tr-label">Page permissions</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow"></span><i class="tr-box on"></i><span class="tr-label">View</span></div><div class="tr-node"><span class="tr-arrow"></span><i class="tr-box"></i><span class="tr-label">Edit</span></div></div></div>',
    },
    {
      cn: "带连接线",
      en: "ShowLine",
      demo: '<div class="tr-demo tr-line"><div class="tr-node"><span class="tr-arrow">▾</span><span class="tr-label">设计部</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">UI 组</span></div><div class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">用研组</span></div></div></div>',
      when: "需要加强父子节点归属辨识时",
      when_en: "When parent-child relationships need to be easier to scan",
      demo_en:
        '<div class="tr-demo tr-line"><div class="tr-node"><span class="tr-arrow">▾</span><span class="tr-label">Design Department</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">UI Group</span></div><div class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">User Research Group</span></div></div></div>',
    },
    {
      cn: "目录树",
      en: "Directory",
      demo: '<div class="tr-demo"><div class="tr-node"><span class="tr-arrow">▾</span><span class="tr-label">📁 设计资源</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow"></span><span class="tr-label">📄 首页.sketch</span></div><div class="tr-node"><span class="tr-arrow"></span><span class="tr-label">📄 图标.sketch</span></div></div></div>',
      when: "展示文件目录，配文件夹图标更直观",
      when_en: "Use folder icons to make a file hierarchy easier to scan",
      demo_en:
        '<div class="tr-demo"><div class="tr-node"><span class="tr-arrow">▾</span><span class="tr-label">📁 Design resources</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow"></span><span class="tr-label">📄 Home.sketch</span></div><div class="tr-node"><span class="tr-arrow"></span><span class="tr-label">📄 icon.sketch</span></div></div></div>',
    },
  ],
  en: {
    quote: "Make it work like folders: click the little arrow to expand the next level.",
    tagline: "Expand and browse data with parent-child levels",
    desc: "A tree reveals folders, departments, categories, and other hierarchies by expanding and collapsing levels. It may support browsing, selection, or dragging. For permissions and selection, explain clearly how parent and child nodes affect each other.",
    scenes: ["File browser", "Department tree", "Category manager", "Permission editor"],
    demo: '<div class="tre-live"><div class="tre-item"><input type="checkbox" id="tre1" checked><label class="tre-node" for="tre1"><span class="tre-arrow">▸</span><span class="tre-label on">Design Department</span></label><div class="tre-kids"><div class="tre-item"><input type="checkbox" id="tre2"><label class="tre-node" for="tre2"><span class="tre-arrow">▸</span><span class="tre-label">UI group</span></label><div class="tre-kids"><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">Alex Chen</span></div><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">maya-lee</span></div></div></div><div class="tre-item"><input type="checkbox" id="tre3"><label class="tre-node" for="tre3"><span class="tre-arrow">▸</span><span class="tre-label">User Research Group</span></label><div class="tre-kids"><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">Amai</span></div></div></div></div></div><div class="tre-item"><input type="checkbox" id="tre4"><label class="tre-node" for="tre4"><span class="tre-arrow">▸</span><span class="tre-label">R&D Department</span></label><div class="tre-kids"><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">Front-end group</span></div><div class="tre-leaf"><span class="tre-arrow"></span><span class="tre-label">Backend Group</span></div></div></div></div>',
    sceneUI: [
      '<div style="max-width:380px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;padding:8px 12px;background:var(--bg-soft);border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-2)"><span style="flex:1">📁 vibe-ui-guide</span><span style="color:var(--text-3)">＋</span></div>\n      <div class="tre-sc" style="padding:8px 10px">\n        <div class="tre-sc-row"><span class="arr">▾</span>📁 app</div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span>📄 globals.css</div>\n        <div class="tre-sc-row on" style="padding-left:30px"><span class="arr"></span>📄 page.tsx</div>\n        <div class="tre-sc-row"><span class="arr">▸</span>📁 site</div>\n        <div class="tre-sc-row"><span class="arr">▸</span>📁 public</div>\n      </div>\n    </div>',
      '<div style="max-width:360px;margin:0 auto;border:1px solid var(--border-light);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-card)">\n      <div style="font-size:13px;font-weight:600;margin-bottom:8px">Select approver</div>\n      <div class="tre-sc">\n        <div class="tre-sc-row"><span class="arr">▾</span>🏢 XX Technology</div>\n        <div class="tre-sc-row" style="padding-left:26px"><span class="arr">▾</span>Design Department</div>\n        <div class="tre-sc-row on" style="padding-left:42px"><img src="/assets/avatar-fox.png" style="width:16px;height:16px;border-radius:50%" alt="">Alex Chen</div>\n        <div class="tre-sc-row" style="padding-left:26px"><span class="arr">▸</span>R&D Department</div>\n      </div>\n      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px"><button class="btn btn-outline" style="padding:4px 12px;font-size:12px">Cancel</button><button class="btn btn-primary" style="padding:4px 12px;font-size:12px">OK</button></div>\n    </div>',
      '<div style="max-width:400px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;padding:14px 16px">\n      <div style="display:flex;align-items:center;margin-bottom:8px"><b style="font-size:13px;flex:1">Role permissions · Operation</b><span class="demo-tag gray">3 / 6 items selected</span></div>\n      <div class="tre-sc">\n        <div class="tre-sc-row"><span class="arr">▾</span><i class="tre-sc-box on"></i>Content management</div>\n        <div class="tre-sc-row" style="padding-left:32px"><i class="tre-sc-box on"></i>Publish article</div>\n        <div class="tre-sc-row" style="padding-left:32px"><i class="tre-sc-box"></i>Delete other people’s articles</div>\n        <div class="tre-sc-row"><span class="arr">▸</span><i class="tre-sc-box on"></i>Data dashboard</div>\n      </div>\n      <div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="btn btn-primary" style="padding:4px 14px;font-size:12px">Save configuration</button></div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:10px"><b style="font-size:14px;flex:1">Product Category</b><button class="btn btn-primary" style="padding:4px 12px;font-size:12px">+ Add new category</button></div>\n      <div class="tre-sc" style="border:1px solid var(--border-light);border-radius:10px;padding:8px 10px">\n        <div class="tre-sc-row"><span class="arr">▾</span><span style="flex:1">Digital home appliances</span><span style="font-size:12px;color:var(--text-3)">128 items</span><span class="btn btn-text" style="padding:2px 6px;font-size:12px">Edit</span></div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span><span style="flex:1">Headphone Speaker</span><span style="font-size:12px;color:var(--text-3)">46 items</span></div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span><span style="flex:1">Smart Wear</span><span style="font-size:12px;color:var(--text-3)">32 items</span></div>\n        <div class="tre-sc-row"><span class="arr">▸</span><span style="flex:1">Home Life</span><span style="font-size:12px;color:var(--text-3)">96 items</span></div>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "To select items by hierarchy, such as when assigning permissions",
        demo: '<div class="tr-demo"><div class="tr-node"><span class="tr-arrow">▾</span><i class="tr-box on"></i><span class="tr-label">Page permissions</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow"></span><i class="tr-box on"></i><span class="tr-label">View</span></div><div class="tr-node"><span class="tr-arrow"></span><i class="tr-box"></i><span class="tr-label">Edit</span></div></div></div>',
      },
      {
        when: "When parent-child relationships need to be easier to scan",
        demo: '<div class="tr-demo tr-line"><div class="tr-node"><span class="tr-arrow">▾</span><span class="tr-label">Design Department</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">UI Group</span></div><div class="tr-node"><span class="tr-arrow">▸</span><span class="tr-label">User Research Group</span></div></div></div>',
      },
      {
        when: "Use folder icons to make a file hierarchy easier to scan",
        demo: '<div class="tr-demo"><div class="tr-node"><span class="tr-arrow">▾</span><span class="tr-label">📁 Design resources</span></div><div class="tr-children"><div class="tr-node"><span class="tr-arrow"></span><span class="tr-label">📄 Home.sketch</span></div><div class="tr-node"><span class="tr-arrow"></span><span class="tr-label">📄 icon.sketch</span></div></div></div>',
      },
    ],
    use: [
      {
        t: "Folder browser",
        m: "tree-folder",
      },
      {
        t: "Organization chart",
        m: "tree-deep",
      },
      {
        t: "Nested category list",
        m: "tree-org",
      },
      {
        t: "Any data with meaningful parent-child levels",
        m: "tree-check",
      },
    ],
    dont: [
      {
        t: "Turn a simple flat list into a tree",
        m: "sel-cascader",
        bad: true,
      },
      {
        t: "Open a very large tree without search or lazy loading",
        m: "tree-flat",
        bad: true,
      },
      {
        t: "Hide the current selection when branches collapse",
        m: "tree-narrow",
        bad: true,
      },
      {
        t: "Leave parent-child selection behavior unexplained",
        m: "tree-allopen",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:380px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;padding:8px 12px;background:var(--bg-soft);border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-2)"><span style="flex:1">📁 vibe-ui-guide</span><span style="color:var(--text-3)">＋</span></div>\n      <div class="tre-sc" style="padding:8px 10px">\n        <div class="tre-sc-row"><span class="arr">▾</span>📁 app</div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span>📄 globals.css</div>\n        <div class="tre-sc-row on" style="padding-left:30px"><span class="arr"></span>📄 page.tsx</div>\n        <div class="tre-sc-row"><span class="arr">▸</span>📁 site</div>\n        <div class="tre-sc-row"><span class="arr">▸</span>📁 public</div>\n      </div>\n    </div>',
    '<div style="max-width:360px;margin:0 auto;border:1px solid var(--border-light);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-card)">\n      <div style="font-size:13px;font-weight:600;margin-bottom:8px">Select approver</div>\n      <div class="tre-sc">\n        <div class="tre-sc-row"><span class="arr">▾</span>🏢 XX Technology</div>\n        <div class="tre-sc-row" style="padding-left:26px"><span class="arr">▾</span>Design Department</div>\n        <div class="tre-sc-row on" style="padding-left:42px"><img src="/assets/avatar-fox.png" style="width:16px;height:16px;border-radius:50%" alt="">Alex Chen</div>\n        <div class="tre-sc-row" style="padding-left:26px"><span class="arr">▸</span>R&D Department</div>\n      </div>\n      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px"><button class="btn btn-outline" style="padding:4px 12px;font-size:12px">Cancel</button><button class="btn btn-primary" style="padding:4px 12px;font-size:12px">OK</button></div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;padding:14px 16px">\n      <div style="display:flex;align-items:center;margin-bottom:8px"><b style="font-size:13px;flex:1">Role permissions · Operation</b><span class="demo-tag gray">3 / 6 items selected</span></div>\n      <div class="tre-sc">\n        <div class="tre-sc-row"><span class="arr">▾</span><i class="tre-sc-box on"></i>Content management</div>\n        <div class="tre-sc-row" style="padding-left:32px"><i class="tre-sc-box on"></i>Publish article</div>\n        <div class="tre-sc-row" style="padding-left:32px"><i class="tre-sc-box"></i>Delete other people’s articles</div>\n        <div class="tre-sc-row"><span class="arr">▸</span><i class="tre-sc-box on"></i>Data dashboard</div>\n      </div>\n      <div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="btn btn-primary" style="padding:4px 14px;font-size:12px">Save configuration</button></div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:10px"><b style="font-size:14px;flex:1">Product Category</b><button class="btn btn-primary" style="padding:4px 12px;font-size:12px">+ Add new category</button></div>\n      <div class="tre-sc" style="border:1px solid var(--border-light);border-radius:10px;padding:8px 10px">\n        <div class="tre-sc-row"><span class="arr">▾</span><span style="flex:1">Digital home appliances</span><span style="font-size:12px;color:var(--text-3)">128 items</span><span class="btn btn-text" style="padding:2px 6px;font-size:12px">Edit</span></div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span><span style="flex:1">Headphone Speaker</span><span style="font-size:12px;color:var(--text-3)">46 items</span></div>\n        <div class="tre-sc-row" style="padding-left:30px"><span class="arr"></span><span style="flex:1">Smart Wear</span><span style="font-size:12px;color:var(--text-3)">32 items</span></div>\n        <div class="tre-sc-row"><span class="arr">▸</span><span style="flex:1">Home Life</span><span style="font-size:12px;color:var(--text-3)">96 items</span></div>\n      </div>\n    </div>',
  ],
});
