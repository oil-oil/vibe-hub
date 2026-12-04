export const cssLayoutCopy = {
  "模块间距按层级、密度和相邻内容关系设定":
    "Set spacing between modules based on hierarchy, density, and their relationship to nearby content.",
  "margin: 0 auto，定宽块自动居中": "margin: 0 auto centers a fixed-width block.",
  "统一用 margin-bottom，间距只朝一个方向":
    "Use margin-bottom uniformly, and the spacing is only in one direction.",
  收藏: "Save",
  "先检查行高和对齐规则；确有光学偏差时再局部微调":
    "Check line height and alignment rules first; only make local adjustments for a genuine optical misalignment.",
  "块 A · margin-bottom: 20": "Block A · margin-bottom: 20",
  "↕ 合并成 20（不是 32）": "↕ Combined into 20 (not 32)",
  "块 B · margin-top: 12": "Block B · margin-top: 12",
  "margin ↔ 拉开外部距离": "margin ↔ adds space outside",
  "padding ↔ 增加内部留白": "padding ↔ adds space inside",
  内容: "Content",
  "负 margin 让元素与前一部分重叠":
    "A negative margin makes an element overlap the section before it.",
  "仅用于制造间距的空 div": "An empty div used only to create spacing",
  过小: "Too small",
  合适: "Appropriate",
  "padding 会影响按钮尺寸和可点击区域": "Padding affects a button’s size and hit area.",
  间距过小: "Spacing is too small",
  保留内边距: "Keep padding",
  "容器四边统一 padding，内容不顶边":
    "Use consistent padding on all four sides so content does not touch the edges.",
  "内边距过小，内容紧贴容器边界":
    "The padding is too small and the content is close to the container boundary.",
  第一行: "First line",
  第二行: "Second line",
  "段落行距应使用 line-height，而不是逐行增加 padding":
    "Paragraph spacing should use line-height instead of increasing padding line by line.",
  "padding 过大，内容可用空间不足":
    "The padding is too large and there is insufficient space available for the content.",
  "输入控件：control token": "Input control: control token",
  "内容容器：surface token": "Content container: surface token",
  "正方形 + 50% = 正圆头像": "Square + 50% = perfect circle avatar",
  胶囊标签: "Pill label",
  胶囊按钮: "Pill button",
  小档: "Small",
  中档: "Mid-range",
  大档: "Large",
  "多个无语义档位混用，组件关系不一致":
    "Mixing several unlabeled sizes makes component relationships inconsistent.",
  "长方形 + 50% = 椭圆，不是胶囊": "A rectangle + 50% = an oval, not a pill.",
  "容器有圆角，但子内容仍超出圆角边界":
    "The container has rounded corners, but its child content still spills past them.",
  "各角半径没有明确规则，组件外观难以保持一致":
    "Without clear rules for corner radii, components are hard to keep visually consistent.",
  悬停时用轻微阴影增强可操作反馈:
    "Use a subtle shadow on hover to reinforce that the element is interactive.",
  浮层可用更明显的阴影区分前后层级:
    "A floating layer can use a stronger shadow to distinguish it from the surface behind it.",
  内阴影可以表现向内凹陷的表面: "Inset shadows can make a surface appear recessed.",
  "阴影过深过重，层级显得突兀": "Overly dark, heavy shadows make layers feel abrupt.",
  "所有元素使用同等阴影，会失去层级区分":
    "Using the same shadow on every element erases the hierarchy.",
  "阴影方向不一致，层级关系不清晰":
    "Inconsistent shadow directions make the layer relationships unclear.",
  正文加了投影: "Body text with a drop shadow",
  过重的文字阴影会降低字形清晰度: "Heavy text shadows reduce letterform clarity.",
  首页: "Home",
  组件: "Components",
  术语: "Term",
  "display: flex 默认沿水平方向排列直接子元素":
    "By default, display: flex lays out direct children horizontally.",
  姓名: "Name",
  邮箱: "Email",
  "flex-direction: column 改为垂直排列": "flex-direction: column changes the layout to vertical.",
  "主轴与交叉轴都设为 center": "Set both the main and cross axes to center.",
  项目动态: "Project news",
  查看全部: "View all",
  "space-between：标题靠左，操作靠右": "space-between: title on the left, action on the right",
  左浮动: "float left",
  右浮动: "float right",
  用于常规排列时还需额外清除浮动: "Using floats for ordinary layout also requires clearing them.",
  "需要同时控制行列关系时，Grid 通常更直接":
    "Grid is usually more direct when you need to control rows and columns together.",
  "固定宽度且禁止换行时，子元素可能溢出容器":
    "When the width is fixed and line wrapping is prohibited, child elements may overflow the container.",
  标签一: "Label one",
  标签二: "Label two",
  标签三: "Label three",
  标签四: "Tag four",
  标签五: "Tag five",
  标签六: "Tag six",
  "未设置 flex-wrap，标签空间不足而压缩":
    "Without flex-wrap, labels shrink when there is not enough room.",
  "三列等分：repeat(3, 1fr)": "Three equal columns: repeat(3, 1fr)",
  "auto-fill 会按最小列宽在容器中创建可容纳的列":
    "auto-fill creates as many columns as fit at the minimum column width.",
  "Grid 可直接定义侧栏与主要内容的列宽关系":
    "Grid can directly define the width relationship between a sidebar and the main content.",
  "gap 统一管格距，不用逐个写 margin":
    "Use gap to control spacing consistently instead of setting margin on every item.",
  "手写百分比栅格，调整间距时需要额外计算":
    "A hand-written percentage grid needs extra calculations whenever spacing changes.",
  固定列数与列宽可能在窄屏溢出: "Fixed column counts and widths can overflow on narrow screens.",
  "逐项使用 margin 会增加边缘间距的单独处理":
    "Adding margins item by item means handling edge spacing separately.",
  "导航 · z-index: 100": "Navigation · z-index: 100",
  "在同一层叠规则里，让导航高于滚动内容":
    "Within the same stacking context, keep the navigation above scrolling content.",
  "下拉浮在内容上，不被裁不被盖":
    "The dropdown sits above the content without being clipped or covered.",
  "内容 1": "Content 1",
  "吸顶 100": "Sticky header 100",
  "浮层 1000": "Overlay 1000",
  "弹窗 10000": "Dialog 10000",
  "定几个固定档位，全项目统一用":
    "Define a few fixed size steps and use them consistently across the project.",
  "z-index: 99 但没设 position": "z-index: 99, but no position is set",
  "static 元素上 z-index 无效": "z-index has no effect on a static element",
  "用更大数值覆盖问题，层级规则难以维护":
    "Using ever-larger values to cover problems makes layer rules hard to maintain.",
  "父级 z-index: 1": "Parent z-index: 1",
  "子级 9999": "Child 9999",
  "子级再大，也翻不出父级的层级": "No child z-index can escape its parent’s stacking level.",
  代码中较早出现的内容: "Content that appears earlier in the code",
  "用 z-index 强行改变遮盖顺序": "Use z-index to force a different stacking order",
  "若视觉顺序应与文档顺序一致，应先调整 DOM 结构":
    "If the visual order should match the document order, adjust the DOM structure first.",
  可用: "Available",
  禁用: "Disabled",
  "禁用态：opacity 降到 0.4 左右": "Disabled state: opacity drops to about 0.4",
  "次要图标淡一点，悬停恢复 1": "Dim secondary icons slightly; restore full opacity on hover.",
  "遮罩半透明，页面还隐约可见": "The overlay is translucent, so the page remains faintly visible.",
  "配合 transition，淡入淡出最常用": "With transition, fades are the most common effect.",
  "左边连文字一起淡，右边只淡背景":
    "On the left, the text fades too; on the right, only the background fades.",
  "正文透明度过低，文字对比度不足。": "Body text is too transparent, so its contrast is too low.",
  "这里有个 opacity: 0 的按钮，还点得到": "This opacity: 0 button is still clickable.",
  "多层透明度会叠加，实际颜色更难预测":
    "Opacity compounds across layers, making the resulting color harder to predict.",
};
