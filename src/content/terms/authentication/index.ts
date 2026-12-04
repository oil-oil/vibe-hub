import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "authentication",
  name: "Authentication",
  cn: "身份认证",
  cat: "账号与权限",
  tagline: "确认当前用户身份的检查过程",
  desc: "用户可以用密码、验证码或第三方登录证明身份；成功后，网站会保存一份登录凭证，让用户不必每个页面重新登录。密码不能直接保存为可读文字；确认身份后还要继续判断这个用户能做什么。",
  quote: "怎么证明“你是你”？我要加登录功能。",
  aliases: ["登录认证", "Auth", "JWT", "JWT 认证", "用户登录"],
  references: [
    {
      title: "HTTP 认证",
      title_en: "HTTP authentication",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication",
    },
    {
      title: "登录表单最佳实践",
      title_en: "Sign-in form best practices",
      source: "web.dev",
      url: "https://web.dev/articles/sign-in-form-best-practices",
    },
    {
      title: "身份认证安全清单",
      title_en: "Authentication Cheat Sheet",
      source: "OWASP",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
    },
    {
      title: "密码存储安全清单",
      title_en: "Password Storage Cheat Sheet",
      source: "OWASP",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
    },
  ],
  demo: '<div class="auth-demo">\n    <div class="auth-card">\n      <label><span>邮箱</span><b>you@example.com</b></label>\n      <label><span>密码</span><b>••••••••</b></label>\n      <button type="button" tabindex="-1">登录</button>\n    </div>\n    <div class="auth-flow" aria-hidden="true">\n      <span>证明身份</span><i>→</i><span class="on">服务端核对</span><i>→</i><span class="ok">登录态</span>\n    </div>\n  </div>',
  use: [
    {
      t: "优先采用成熟身份服务或框架方案，不自己发明密码系统",
      m: "auth-use-provider",
    },
    {
      t: "在 HTTPS 下为登录 Cookie 设置 Secure、HttpOnly，并按跨站需求选择 SameSite",
      m: "auth-use-cookie",
    },
    {
      t: "登录失败使用模糊提示，避免泄露账号是否存在",
      m: "auth-use-error",
    },
    {
      t: "退出登录时让服务端会话或令牌真正失效",
      m: "auth-use-logout",
    },
  ],
  dont: [
    {
      t: "数据库明文保存密码：一旦数据泄露，受影响记录的密码会直接暴露",
      m: "auth-dont-password",
      bad: true,
    },
    {
      t: "把 JWT 当加密保险箱：内容通常只是编码，仍可能被读到",
      m: "auth-dont-jwt",
      bad: true,
    },
    {
      t: "只在前端 localStorage 里写 isLoggedIn=true",
      m: "auth-dont-local",
      bad: true,
    },
    {
      t: "登录接口没有限速：容易被批量猜密码",
      m: "auth-dont-rate",
      bad: true,
    },
  ],
  scenes: ["邮箱密码登录", "短信或邮箱验证码", "使用 GitHub / Google 登录", "退出与登录过期"],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>邮箱密码</span><b>验证成功后建立登录状态</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>邮箱</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>密码</span><b>••••••••</b></label><span class="foundation-ui-action blue">登录</span><div class="foundation-boxes"><span class="foundation-box green"><small>Session</small><b>✓ 已建立</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>一次性验证码</span><b>验证码只在短时间内有效</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>6 位验证码</span><b>482 913</b></label><div class="foundation-boxes"><span class="foundation-box "><small>剩余时间</small><b>04:32</b></span><span class="foundation-box "><small>尝试次数</small><b>1 / 5</b></span></div><span class="foundation-ui-action blue">验证</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>第三方登录</span><b>把身份验证交给成熟平台</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><span class="foundation-ui-action blue">使用 GitHub 继续</span><span class="foundation-ui-action neutral">使用 Google 继续</span></div></div>\n  <div class="foundation-scene-ui-foot">平台返回身份结果，本站再建立自己的会话</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>退出与过期</span><b>会话失效后需重新认证</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">点击退出</span><span class="foundation-arrow">→</span><span class="foundation-step orange">服务端撤销 Session</span><span class="foundation-arrow">→</span><span class="foundation-step red">受保护请求 → 401</span></div></div>\n  \n</div>',
  ],
  anatomy: {
    demo: '<div class="auth-anat"><span class="ap auth-piece" data-ap="proof">身份凭证</span><i>→</i><span class="ap auth-piece on" data-ap="verify">服务端验证</span><i>→</i><span class="ap auth-piece ok" data-ap="session">登录状态</span></div>',
    parts: [
      {
        key: "proof",
        cn: "身份凭证",
        en: "Credential",
        desc: "密码、一次性验证码或第三方平台返回的身份结果",
        desc_en:
          "Password, one-time verification code or identity result returned by third-party platform",
      },
      {
        key: "verify",
        cn: "验证",
        en: "Verification",
        desc: "服务端核对凭证、限速并处理失败，不相信前端自己宣布登录成功",
        desc_en:
          "The server checks the credentials, speed limit and handles the failure. It does not believe that the front end announces that the login is successful.",
      },
      {
        key: "session",
        cn: "登录状态",
        en: "Session",
        desc: "用安全 Cookie 或受保护 Token 让后续请求能证明是同一位用户",
        desc_en:
          "Use secure cookies or protected tokens to allow subsequent requests to prove it is the same user",
      },
    ],
    demo_en:
      '<div class="auth-anat"><span class="ap auth-piece" data-ap="proof">Identity credentials</span><i>→</i><span class="ap auth-piece on" data-ap="verify">Server verification</span><i>→</i><span class="ap auth-piece ok" data-ap="session">Login status</span></div>',
  },
  variants: [
    {
      cn: "Cookie Session",
      en: "Cookie Session",
      demo: '<div class="auth-variant"><code>Set-Cookie: session=…</code></div>',
      when: "传统网站常见，浏览器自动携带 Cookie",
      when_en: "Common for web apps; browsers send the cookie automatically.",
    },
    {
      cn: "Token",
      en: "Bearer Token",
      demo: '<div class="auth-variant"><code>Authorization: Bearer …</code></div>',
      when: "移动端或独立 API 常见",
      when_en: "Common for mobile apps and standalone APIs.",
    },
    {
      cn: "第三方登录",
      en: "OAuth Login",
      demo: '<div class="auth-variant"><span>Continue with GitHub</span></div>',
      when: "把身份验证交给成熟平台",
      when_en: "Delegate identity proof to a trusted provider.",
    },
  ],
  en: {
    tagline: "Verify who is making the request",
    desc: "Authentication proves an identity through a password, passkey, one-time code, or trusted provider and then maintains a session. Store credentials safely, limit repeated attempts, and protect recovery paths. After identity is known, {c:authorization} still decides what that person may do.",
    use: [
      {
        t: "Sign a user in",
        m: "auth-use-provider",
      },
      {
        t: "Maintain a secure session",
        m: "auth-use-cookie",
      },
      {
        t: "Verify a sensitive action again",
        m: "auth-use-error",
      },
      {
        t: "Recover account access through a controlled process",
        m: "auth-use-logout",
      },
    ],
    dont: [
      {
        t: "Store plain-text passwords",
        m: "auth-dont-password",
        bad: true,
      },
      {
        t: "Treat a user ID sent by the browser as proof of identity",
        m: "auth-dont-jwt",
        bad: true,
      },
      {
        t: "Use long-lived tokens with no revocation plan",
        m: "auth-dont-local",
        bad: true,
      },
      {
        t: "Reveal whether a private account exists through detailed errors",
        m: "auth-dont-rate",
        bad: true,
      },
    ],
    scenes: ["Sign in", "Passkey", "One-time code", "Account recovery"],
    quote: "How do I verify that someone is who they say they are? I need to add sign-in.",
    demo: '<div class="auth-demo">\n    <div class="auth-card">\n      <label><span>Email</span><b>you@example.com</b></label>\n      <label><span>Password</span><b>••••••••</b></label>\n      <button type="button" tabindex="-1">Login</button>\n    </div>\n    <div class="auth-flow" aria-hidden="true">\n      <span>Prove identity</span><i>→</i><span class="on">Server verification</span><i>→</i><span class="ok">Login status</span>\n    </div>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Email password</span><b>Establish login status after successful verification</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>Password</span><b>••••••••</b></label><span class="foundation-ui-action blue">Login</span><div class="foundation-boxes"><span class="foundation-box green"><small>Session</small><b>✓ Established</b></span></div></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>One-time verification code</span><b>The verification code is only valid for a short period of time</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>6-digit verification code</span><b>482 913</b></label><div class="foundation-boxes"><span class="foundation-box "><small>Remaining time</small><b>04:32</b></span><span class="foundation-box "><small>Number of attempts</small><b>1 / 5</b></span></div><span class="foundation-ui-action blue">Verification</span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Third-party login</span><b>Leave identity verification to a mature platform</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><span class="foundation-ui-action blue">Continue using GitHub</span><span class="foundation-ui-action neutral">Continue using Google</span></div></div>\n  <div class="foundation-scene-ui-foot">The platform returns the identity result, and this site then creates its own session</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Exit and expiration</span><b>Re-authentication is required after the session expires</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">Click to exit</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Server-side revoke Session</span><span class="foundation-arrow">→</span><span class="foundation-step red">Protected request → 401</span></div></div>\n  \n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Email password</span><b>Establish login status after successful verification</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>Password</span><b>••••••••</b></label><span class="foundation-ui-action blue">Login</span><div class="foundation-boxes"><span class="foundation-box green"><small>Session</small><b>✓ Established</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>One-time verification code</span><b>The verification code is only valid for a short period of time</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>6-digit verification code</span><b>482 913</b></label><div class="foundation-boxes"><span class="foundation-box "><small>Remaining time</small><b>04:32</b></span><span class="foundation-box "><small>Number of attempts</small><b>1 / 5</b></span></div><span class="foundation-ui-action blue">Verification</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Third-party login</span><b>Leave identity verification to a mature platform</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><span class="foundation-ui-action blue">Continue using GitHub</span><span class="foundation-ui-action neutral">Continue using Google</span></div></div>\n  <div class="foundation-scene-ui-foot">The platform returns the identity result, and this site then creates its own session</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Exit and expiration</span><b>Re-authentication is required after the session expires</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">Click to exit</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Server-side revoke Session</span><span class="foundation-arrow">→</span><span class="foundation-step red">Protected request → 401</span></div></div>\n  \n</div>',
  ],
  lessonPractice: {
    title: "有人带着有效登录态访问“我的订单”。系统首先该确认什么？",
    options: [
      {
        id: "identity",
        label: "确认这次请求对应的是哪个已登录用户",
        correct: true,
        feedback: "对。身份认证回答“你是谁”；之后才能决定这个用户能看什么。",
      },
      {
        id: "button",
        label: "只要页面上显示了用户头像，就认为已经登录",
        correct: false,
        feedback: "头像是前端显示，不是服务端可验证的身份凭据。",
      },
      {
        id: "role",
        label: "先根据用户是管理员还是普通成员决定身份",
        correct: false,
        feedback: "角色属于权限判断，前提是已经可靠地识别出用户。",
      },
    ],
    en: {
      title:
        "A request with a valid session opens My Orders. What must the system establish first?",
      options: [
        {
          id: "identity",
          label: "Which signed-in user this request belongs to",
          correct: true,
          feedback:
            "Correct. Authentication answers who the requester is before the system can decide what they may see.",
        },
        {
          id: "button",
          label: "That the page displays a user avatar",
          correct: false,
          feedback: "An avatar is browser display, not server-verifiable identity.",
        },
        {
          id: "role",
          label: "Whether the user is an admin or a member",
          correct: false,
          feedback: "A role is an authorization decision made after identity is established.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "订单页目前只根据前端传来的 userId 取数据。请改为从已验证的登录态取得当前用户，再查询其订单。分别用已登录和未登录状态访问：前者只能看到自己的订单，后者应被要求登录。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The orders page currently trusts a userId sent by the browser. Change it to obtain the current user from verified sign-in state before querying orders. Test signed-in and signed-out access: the first must show only that user’s orders, and the second must require sign-in.",
    },
  },
  prerequisites: ["route", "database", "env-var"],
});
