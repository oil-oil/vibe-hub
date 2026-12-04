import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "pointer-events",
  name: "CSS pointer-events",
  cn: "指针穿透",
  cat: "鼠标",
  quote:
    "我在封面图上盖了一层渐变装饰遮罩，结果底下的播放按钮突然点不动了，AI 说要加 pointer-events: none？",
  tagline:
    "控制元素是否响应鼠标悬停、点击和触屏命中测试的 CSS 属性，常用于让覆盖层放行点击到下层控件。",
  desc: "图片上的装饰渐变、全屏水印或正在淡出消失的轻提示层叠在按钮上方时，如果保持默认 `pointer-events: auto` 就会把点击截走；设成 `pointer-events: none` 后指针就会直接穿透命中下层按钮。注意它只管鼠标和触屏命中，不能代替原生 `disabled` 来禁用按钮——键盘 Tab 聚焦后按回车依然能触发它。",
  aliases: [
    "pointer-events",
    "pointer-events: none",
    "鼠标穿透",
    "点击穿透",
    "Hit Testing",
    "命中测试",
  ],
  prerequisites: ["hover", "disabled", "z-index"],
  references: [
    {
      title: "CSS pointer-events 属性",
      title_en: "CSS pointer-events",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/pointer-events",
    },
    {
      title: "Pointer Events（DOM 指针事件 API，注意与 CSS 属性区分）",
      title_en: "Pointer events (Web API)",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events",
    },
  ],
  distinctions: [
    {
      targetId: "disabled",
      label: "禁用",
      text: "{c:pointer-events} 设成 `none` 只是让鼠标和触屏点击穿透，不会阻止键盘 Tab 聚焦和回车提交；真正禁止操作必须使用原生 {c:disabled} 状态。",
    },
    {
      targetId: "z-index",
      label: "层级",
      text: "{c:z-index} 决定多个重叠元素谁画在上面、谁画在下面；{c:pointer-events} 决定画在上面的那一层要不要拦住点击，还是把点击让给下层。",
    },
  ],
  learning: {
    assumes: "遇到过按钮明明看得见却怎么点都没反应，或了解过页面图层叠加。",
    outcome:
      "能用 `pointer-events: none` 排查并修复透明遮罩挡点击的问题，同时避免用它假冒禁用按钮导致键盘误触发。",
  },
  lessonPractice: {
    title:
      "提交订单按钮在请求中为了防重复提交，只给按钮加了 `pointer-events: none` 并变灰，但测试用键盘 Tab 切过去按回车还是重复提交了。应该怎样改？",
    options: [
      {
        id: "use-native-disabled",
        label: "改用原生 `disabled` 属性并配合提交中状态拦截，不靠 `pointer-events` 假禁用",
        feedback:
          "对。`pointer-events: none` 只拦指针点击，挡不住键盘和辅助技术触发；原生 `disabled` 加逻辑校验才能真正防重复提交。",
        correct: true,
      },
      {
        id: "raise-overlay-zindex",
        label: "在按钮上方再盖一层更高的透明遮罩，并把遮罩设成 `pointer-events: auto`",
        feedback: "透明遮罩同样拦不住键盘 Tab 聚焦下层按钮，还增加了无意义的覆盖层维护风险。",
        correct: false,
      },
      {
        id: "hide-cursor-style",
        label: "同时把按钮的 `cursor` 改成 `not-allowed`，这样浏览器就会自动禁止回车触发",
        feedback: "修改鼠标指针形状只是视觉提示，不会阻止按钮接收点击或键盘回车事件。",
        correct: false,
      },
    ],
    en: {
      title:
        "During checkout, a submit button uses only `pointer-events: none` and gray styling to block double submits, yet pressing Tab + Enter still submits twice. How should it be fixed?",
      options: [
        {
          id: "use-native-disabled",
          label:
            "Use the native `disabled` attribute and a submitting guard instead of relying on `pointer-events`",
          feedback:
            "Correct. `pointer-events: none` only ignores pointer hits and cannot stop keyboard or assistive activation; native `disabled` plus a state guard actually blocks duplicate submits.",
          correct: true,
        },
        {
          id: "raise-overlay-zindex",
          label:
            "Place a higher-`z-index` transparent overlay with `pointer-events: auto` above the button",
          feedback:
            "A visual overlay still cannot prevent keyboard Tab focus from reaching and activating the button underneath.",
          correct: false,
        },
        {
          id: "hide-cursor-style",
          label:
            "Add `cursor: not-allowed` to the button so the browser also blocks Enter key presses",
          feedback:
            "Cursor styling is purely visual and never disables mouse clicks or keyboard activation.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请排查这个卡片上底部的“查看详情”按钮为什么点不动：把盖在上面的渐变装饰层和淡出中的提示层设为 `pointer-events: none`，让点击能正常穿透到按钮；但如果覆盖层里有需要点击的关闭图标，单独给关闭图标设 `pointer-events: auto`。另外检查项目里有没有只靠 `pointer-events: none` 实现的“禁用按钮”，有的话改成原生 `disabled`。改完后用鼠标点击和键盘 Tab + 回车分别验证。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check why the View Details button under this card overlay does not respond to clicks: set `pointer-events: none` on the decorative gradient and fading toast layers so hits pass through, while setting `pointer-events: auto` on any interactive close button inside the overlay. Also replace any fake-disabled buttons that rely only on `pointer-events: none` with native `disabled`. Verify with both mouse clicks and keyboard Tab + Enter.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mex-card mex-pe"><div class="mex-pe-card"><div class="mex-pe-video"><span class="mex-pe-badge-hd">HD</span><span class="mex-pe-play-btn" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M5.5 3.6 12.6 8 5.5 12.4Z" fill="currentColor"/></svg></span><span class="mex-pe-dur">01:42</span><span class="mex-pe-prog"><i></i></span></div><div class="mex-pe-mask"><span class="mex-pe-mask-tag">遮罩 · none</span></div><svg class="mex-pe-pierce" viewBox="0 0 280 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M222 22 C194 26 168 38 147 50" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/><circle cx="140" cy="52" r="22" fill="none" stroke="#60a5fa" stroke-width="1.8" class="mex-pe-pulse"/><path d="M222 14 L236 23 L228 25 L226 32 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/></svg></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "亲自点一下被遮罩盖住的按钮，对比 auto 拦住、none 穿透和假禁用陷阱",
      visualKind: "pointer-events",
      example: {
        label: "指针穿透与命中测试交互实验",
        steps: [
          {
            id: "pointer-events__blocked",
            label: "默认 auto（挡住点击）",
            demo: '<header class="record-header"><strong>装饰遮罩 · pointer-events: auto</strong><span class="record-status is-error">点击被截走</span></header><div class="record-content"><div class="record-row"><span>点击下层按钮</span><strong class="is-error">被上层透明遮罩吃掉，按钮无反应</strong></div></div>',
            caption:
              "哪怕遮罩是半透明甚至完全透明的，只要 `pointer-events` 是默认的 `auto`，就会拦住底下按钮的悬停和点击。",
            action: {
              label: "把遮罩设为 pointer-events: none",
              target: "pointer-events__passthrough",
            },
          },
          {
            id: "pointer-events__passthrough",
            label: "穿透 none（放行点击）",
            demo: '<header class="record-header"><strong>装饰遮罩 · pointer-events: none</strong><span class="record-status is-success">穿透命中下层</span></header><div class="record-content"><div class="record-row"><span>点击下层按钮</span><strong class="is-success">指针穿过遮罩，直接触发按钮点击和悬停</strong></div></div>',
            caption:
              "给装饰遮罩加上 `pointer-events: none` 后，画面层次不变，但鼠标和手指点击会直接穿透给底下的按钮。",
            action: {
              label: "测试“只用 none 假禁用”的陷阱",
              target: "pointer-events__fake-disabled",
            },
          },
          {
            id: "pointer-events__fake-disabled",
            label: "假禁用陷阱（键盘仍触发）",
            demo: '<header class="record-header"><strong>按钮只写 pointer-events: none</strong><span class="record-status is-error">键盘回车仍会提交</span></header><div class="record-content"><div class="record-row"><span>真正禁用做法</span><strong class="is-success">使用原生 disabled 属性，同时阻断鼠标与键盘</strong></div></div>',
            caption:
              "`pointer-events: none` 只屏蔽指针命中；键盘 Tab 聚焦后按回车仍然能触发点击回调，所以绝不能代替 `disabled`。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "使用 CSS pointer-events 的三个实用规律",
      items: [
        {
          title: "装饰层和退场层默认加 none",
          text: "封面渐变暗角、全屏水印、引导高亮框、正在淡出（`opacity: 0`）的浮层，本身不需要接点击时应设 `pointer-events: none`，避免“透明隐形墙”挡住页面控件。",
        },
        {
          title: "父层 none、子按钮可以单独改回 auto",
          text: "例如一个透明全屏容器用来定位角落悬浮按钮时，可以把容器设成 `pointer-events: none` 不挡整页，再只给里面的按钮设 `pointer-events: auto` 恢复可点。",
        },
        {
          title: "别和 DOM 的 Pointer Events 事件混淆",
          text: "本页讲的是控制点击是否命中的 CSS 属性 `pointer-events`；JavaScript 里还有一套同名的浏览器事件接口（`pointerdown`/`pointermove`），用来把鼠标、触屏和手写笔输入统一成一套事件监听。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "pointer-events: none 也会让 cursor 失效且不防键盘",
      text: "一旦元素设了 `pointer-events: none`，写在它身上的 `{c:hover}` 样式和 `{c:cursor}`（如 `not-allowed`）也会一起失效，因为浏览器不再把指针命中算到它头上；需要禁用控件并显示禁用态时，始终使用原生 `{c:disabled}`。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["disabled", "cursor", "z-index", "fade"],
    },
  ],
  en: {
    quote:
      "I placed a decorative gradient overlay on top of the cover image, and now the Play button underneath stopped responding—AI told me to add `pointer-events: none`?",
    tagline:
      "A CSS property that controls whether an element participates in mouse, touch, and hover hit-testing—commonly set to `none` so overlays let clicks pass through.",
    desc: "Decorative gradients, watermarks, or fading toasts stacked over a button intercept clicks by default (`pointer-events: auto`); setting `pointer-events: none` lets hits pass straight through to the control beneath. It only affects pointer hit-testing and never replaces native `disabled`—keyboard Tab and Enter can still activate a button styled with `pointer-events: none`.",
    demo: '<div class="mex-card mex-pe"><div class="mex-pe-card"><div class="mex-pe-video"><span class="mex-pe-badge-hd">HD</span><span class="mex-pe-play-btn" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M5.5 3.6 12.6 8 5.5 12.4Z" fill="currentColor"/></svg></span><span class="mex-pe-dur">01:42</span><span class="mex-pe-prog"><i></i></span></div><div class="mex-pe-mask"><span class="mex-pe-mask-tag">Overlay · none</span></div><svg class="mex-pe-pierce" viewBox="0 0 280 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M222 22 C194 26 168 38 147 50" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/><circle cx="140" cy="52" r="22" fill="none" stroke="#60a5fa" stroke-width="1.8" class="mex-pe-pulse"/><path d="M222 14 L236 23 L228 25 L226 32 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/></svg></div></div>',
    learning: {
      assumes:
        "You have seen a visible button fail to respond to clicks or worked with overlapping UI layers.",
      outcome:
        "Use `pointer-events: none` to fix invisible overlay click-blocking while avoiding fake-disabled buttons that keyboard users can still trigger.",
    },
    distinctions: [
      {
        targetId: "disabled",
        label: "Disabled",
        text: "Setting {c:pointer-events} to `none` only ignores mouse and touch hit-testing and still allows keyboard Tab + Enter activation. Real disabling requires the native {c:disabled} state.",
      },
      {
        targetId: "z-index",
        label: "Z-Index",
        text: "{c:z-index} controls visual stacking order (which layer paints on top). {c:pointer-events} controls whether that top layer captures pointer hits or lets them pass underneath.",
      },
    ],
    lessonPractice: {
      title:
        "During checkout, a submit button uses only `pointer-events: none` and gray styling to block double submits, yet pressing Tab + Enter still submits twice. How should it be fixed?",
      options: [
        {
          id: "use-native-disabled",
          label:
            "Use the native `disabled` attribute and a submitting guard instead of relying on `pointer-events`",
          feedback:
            "Correct. `pointer-events: none` only ignores pointer hits and cannot stop keyboard or assistive activation; native `disabled` plus a state guard actually blocks duplicate submits.",
          correct: true,
        },
        {
          id: "raise-overlay-zindex",
          label:
            "Place a higher-`z-index` transparent overlay with `pointer-events: auto` above the button",
          feedback:
            "A visual overlay still cannot prevent keyboard Tab focus from reaching and activating the button underneath.",
          correct: false,
        },
        {
          id: "hide-cursor-style",
          label:
            "Add `cursor: not-allowed` to the button so the browser also blocks Enter key presses",
          feedback:
            "Cursor styling is purely visual and never disables mouse clicks or keyboard activation.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check why the View Details button under this card overlay does not respond to clicks: set `pointer-events: none` on the decorative gradient and fading toast layers so hits pass through, while setting `pointer-events: auto` on any interactive close button inside the overlay. Also replace any fake-disabled buttons that rely only on `pointer-events: none` with native `disabled`. Verify with both mouse clicks and keyboard Tab + Enter.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Click the covered button to test blocking, pass-through, and the fake-disabled trap",
        visualKind: "pointer-events",
        example: {
          label: "CSS pointer-events hit-testing sandbox",
          steps: [
            {
              id: "pointer-events__blocked",
              label: "auto (blocks clicks)",
              demo: '<header class="record-header"><strong>Overlay · pointer-events: auto</strong><span class="record-status is-error">Click intercepted</span></header><div class="record-content"><div class="record-row"><span>Click button below</span><strong class="is-error">Absorbed by the translucent layer; button never fires</strong></div></div>',
              caption:
                "Even a fully transparent overlay absorbs clicks and hovers whenever `pointer-events` stays at its default `auto`.",
              action: {
                label: "Set overlay to pointer-events: none",
                target: "pointer-events__passthrough",
              },
            },
            {
              id: "pointer-events__passthrough",
              label: "none (pass-through)",
              demo: '<header class="record-header"><strong>Overlay · pointer-events: none</strong><span class="record-status is-success">Clicks pass through</span></header><div class="record-content"><div class="record-row"><span>Click button below</span><strong class="is-success">Pointer bypasses overlay and triggers hover &amp; click</strong></div></div>',
              caption:
                "With `pointer-events: none`, the overlay keeps its visual appearance while letting clicks hit the button below.",
              action: {
                label: "Test the fake-disabled keyboard trap",
                target: "pointer-events__fake-disabled",
              },
            },
            {
              id: "pointer-events__fake-disabled",
              label: "Fake-disabled trap",
              demo: '<header class="record-header"><strong>Button with only pointer-events: none</strong><span class="record-status is-error">Keyboard Enter still fires</span></header><div class="record-content"><div class="record-row"><span>Proper disabling</span><strong class="is-success">Use native disabled to block both pointer and keyboard</strong></div></div>',
              caption:
                "`pointer-events: none` does not block keyboard focus or Enter activation, so never use it as a substitute for `disabled`.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three practical rules for CSS pointer-events",
        items: [
          {
            title: "Put `none` on decorative and exiting layers",
            text: "Image vignettes, watermarks, spotlight guides, and invisible fading overlays (`opacity: 0`) should use `pointer-events: none` so they never act as invisible walls.",
          },
          {
            title: "Re-enable interactive children with `auto`",
            text: "A full-screen positioning wrapper can set `pointer-events: none` so the page remains clickable while a floating toolbar inside it sets `pointer-events: auto`.",
          },
          {
            title: "Do not confuse it with DOM Pointer Events",
            text: "This page covers the CSS hit-testing property `pointer-events`. JavaScript also defines a DOM Pointer Events API (`pointerdown`, `pointermove`) that unifies mouse, touch, and stylus input events.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It also disables hover/cursor and does not block keyboard",
        text: "When an element has `pointer-events: none`, its own `{c:hover}` and `{c:cursor}` styles stop firing because hits never land on it. Whenever an action must be truly unavailable, use native `{c:disabled}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["disabled", "cursor", "z-index", "fade"],
      },
    ],
  },
});
