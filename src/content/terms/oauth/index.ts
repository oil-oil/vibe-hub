import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "oauth",
  name: "OAuth",
  cn: "OAuth 授权",
  cat: "账号与权限",
  aliases: ["OAuth", "OAuth 2.0", "授权框架"],
  tagline: "让你授权某个网站访问另一项服务里的指定内容，而不用交出密码",
  desc: "点“用微信登录”时，微信先让你确认它可以把哪些资料交给网站；网站拿到的是一张有时效的访问凭据，而不是“这个人是谁”的证明。要让用户真正登录，还要用 OpenID Connect 或提供方明确的身份接口确认身份，再映射到本站账号。",
  quote: "页面上放个“用微信登录”按钮，怎么弄？",
  learning: {
    assumes: "见过“用微信 / Google 登录”按钮，或自己用过第三方登录。",
    outcome: "能区分 OAuth 的访问授权与第三方账号登录所需的身份验证。",
  },
  distinctions: [
    {
      label: "身份认证",
      text: "认证是确认用户身份；OAuth 负责授权网站访问资料，不单独定义通用的用户登录身份。用第三方登录通常要用 OpenID Connect 或提供方的身份机制。",
    },
    {
      label: "账号密码登录",
      text: "账号密码由本站直接验证；OAuth 是去第三方拿授权，登录身份通常还要靠 OpenID Connect 等机制补充。",
    },
  ],
  references: [
    {
      title: "OAuth 2.0 授权框架 (RFC 6749)",
      title_en: "RFC 6749: The OAuth 2.0 Authorization Framework",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc6749.html",
    },
    {
      title: "OpenID Connect Core 1.0",
      title_en: "OpenID Connect Core 1.0",
      source: "OpenID Foundation",
      url: "https://openid.net/specs/openid-connect-core-1_0.html",
    },
  ],
  lessonPractice: {
    title: "产品要加第三方账号登录，同时保留邮箱注册。接入前要确认什么？",
    options: [
      {
        id: "both-work",
        label: "授权之外还要确认提供方身份机制，并把身份映射到本站用户",
        correct: true,
        feedback:
          "对。OAuth 授权不单独证明用户是谁；登录还要验证提供方身份，并映射到本站用户。邮箱注册可以并存。",
      },
      {
        id: "oauth-replaces-all",
        label: "接了 OAuth 就不需要任何账号系统了",
        correct: false,
        feedback: "网站仍需自己的用户记录来识别“是谁”；OAuth 只负责授权确认这一步。",
      },
      {
        id: "wechat-password",
        label: "用户把微信密码告诉网站即可登录",
        correct: false,
        feedback: "OAuth 的意义正是网站不接触第三方密码；授权后只拿到结果，不拿到密码。",
      },
    ],
    en: {
      title:
        "The product wants third-party sign-in but will keep email registration. What should be confirmed first?",
      options: [
        {
          id: "both-work",
          label:
            "Confirm the provider identity mechanism as well as authorization, then map that identity to the site user",
          correct: true,
          feedback:
            "Correct. OAuth authorization alone does not prove who the user is; sign-in also needs provider identity verification and a mapping to the site user. Email registration can coexist.",
        },
        {
          id: "oauth-replaces-all",
          label: "Once OAuth is added, no account system is needed at all",
          correct: false,
          feedback:
            "The site still needs its own user records to identify who is who; OAuth only handles the authorization confirmation step.",
        },
        {
          id: "wechat-password",
          label: "The user tells the site their WeChat password to sign in",
          correct: false,
          feedback:
            "The point of OAuth is that the site never touches third-party passwords; after authorization it only gets the result.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在登录页增加第三方登录入口。先确认提供方使用 OpenID Connect 还是官方身份接口；配置授权回调后验证身份，再匹配或创建本站用户。邮箱注册保持不变，并说明如何验收登录结果与失败提示。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a third-party sign-in option. First confirm whether the provider uses OpenID Connect or its official identity API; configure the authorization callback, verify the identity, and then match or create a site user. Keep email registration unchanged and explain how to verify successful sign-in and failure messages.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-oauth">\n    <div class="aic-oauth-rows">\n      <div class="aic-oauth-row"><b>OAuth 授权</b><span>拿到访问凭据，还不知道你是谁</span></div>\n      <div class="aic-oauth-row login"><b>登录</b><span>再确认提供方身份，才进入本站</span></div>\n    </div>\n    <div class="aic-foot">授权不等于登录身份</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "自己注册和第三方授权，两条登录路径",
      visualKind: "oauth",
      example: {
        label: "授权与登录返回的结果",
        steps: [
          {
            id: "oauth-access",
            label: "OAuth：访问资源授权",
            caption:
              "OAuth 让用户允许网站按范围读取资料；网站拿到的是一张访问凭据（access token），不是“这个人是谁”的证明。",
            demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>files.example.com · 授权页</span></div><div class='real-browser-page'><h3>允许“照片整理站”查看相册？</h3><p>权限范围：读取相册　　不允许：删除照片</p><div class='record-status is-success'>用户同意 · 返回访问凭据（access token）</div></div></div>",
          },
          {
            id: "oauth-not-login",
            label: "OAuth 本身不证明用户身份",
            caption: "网站获得的是访问授权，不等于已经知道用户是谁。不能把访问凭据当成登录身份。",
            demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>照片整理站 · 返回页</span></div><div class='record-content'><div class='record-row'><span>收到</span><strong>访问凭据（access token）</strong></div><div class='record-row'><span>可用于</span><strong>按获准范围访问相册</strong></div><div class='record-row'><span>用户身份</span><strong class='record-status is-error'>不能仅凭访问凭据判断</strong></div></div></div>",
          },
          {
            id: "oidc-login",
            label: "用 OpenID Connect 登录",
            caption:
              "网站要用提供方账号登录时，通常使用构建在 OAuth 2.0 之上的 OpenID Connect；验证身份信息后，网站仍需映射到自己的用户记录。",
            demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>accounts.example.com · OpenID Connect</span></div><div class='record-content'><div class='record-row'><span>返回凭据</span><strong>ID token · 身份声明</strong></div><div class='record-row'><span>本站处理</span><strong>验证后查找或建立本站用户</strong></div><div class='record-row'><span>结果</span><strong class='record-status is-success'>用户进入本站账户</strong></div></div></div>",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "OAuth 授权后网站拿到什么",
      items: [
        {
          title: "跳到第三方确认",
          text: "点击“用微信登录”后跳到微信的授权页；用户在自己熟悉的平台确认同意。",
        },
        {
          title: "带着结果回到本站",
          text: "同意后跳回网站，网站拿到的是授权结果；整个过程不接触用户的微信密码。",
        },
        {
          title: "本站仍要识别用户",
          text: "网站用自己的用户记录认出“是谁”；OAuth 负责授权访问，不等于身份认证，也不替代本站账号系统。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "OAuth 不是登录身份协议。要接第三方登录，需确认提供方的身份机制和本站用户映射；授权撤回或服务故障时，按产品需要提供其他登录方式。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["authentication", "api-key"],
    },
  ],
  en: {
    quote: "How do I add a sign in with WeChat button to the page?",
    tagline:
      "Lets you authorize a site to access selected content in another service without giving it your password",
    desc: "When you click “Sign in with WeChat”, WeChat first asks you to approve which data the site may receive. The site gets a time-limited access credential, not proof of who you are. To actually sign someone in, the site also needs OpenID Connect or the provider’s explicit identity mechanism, then maps that identity to its own account.",
    learning: {
      assumes:
        "You have seen sign in with WeChat / Google buttons, or used third-party sign-in yourself.",
      outcome:
        "You can distinguish OAuth access authorization from the identity verification needed for third-party sign-in.",
    },
    distinctions: [
      {
        label: "Authentication",
        text: "Authentication confirms a user's identity; OAuth authorizes a site to access data and does not by itself define a generic sign-in identity. Third-party sign-in commonly uses OpenID Connect or a provider identity mechanism.",
      },
      {
        label: "Password sign-in",
        text: "The site verifies the password itself; OAuth obtains authorization from a third party, and sign-in identity usually needs OpenID Connect or a similar mechanism.",
      },
    ],
    lessonPractice: {
      title:
        "The product wants third-party sign-in but will keep email registration. What should be confirmed first?",
      options: [
        {
          id: "both-work",
          label:
            "Confirm the provider identity mechanism as well as authorization, then map that identity to the site user",
          correct: true,
          feedback:
            "Correct. OAuth authorization alone does not prove who the user is; sign-in also needs provider identity verification and a mapping to the site user. Email registration can coexist.",
        },
        {
          id: "oauth-replaces-all",
          label: "Once OAuth is added, no account system is needed at all",
          correct: false,
          feedback:
            "The site still needs its own user records to identify who is who; OAuth only handles the authorization confirmation step.",
        },
        {
          id: "wechat-password",
          label: "The user tells the site their WeChat password to sign in",
          correct: false,
          feedback:
            "The point of OAuth is that the site never touches third-party passwords; after authorization it only gets the result.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a third-party sign-in option. First confirm whether the provider uses OpenID Connect or its official identity API; configure the authorization callback, verify the identity, and then match or create a site user. Keep email registration unchanged and explain how to verify successful sign-in and failure messages.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-oauth">\n    <div class="aic-oauth-rows">\n      <div class="aic-oauth-row"><b>OAuth</b><span>Gets an access credential, not who you are</span></div>\n      <div class="aic-oauth-row login"><b>Sign-in</b><span>Verify provider identity, then enter the site</span></div>\n    </div>\n    <div class="aic-foot">Authorization is not sign-in identity</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Self-registration and third-party authorization: two sign-in paths",
        visualKind: "oauth",
        example: {
          label: "What authorization and sign-in return",
          steps: [
            {
              id: "oauth-access",
              label: "OAuth: authorize access",
              caption:
                "OAuth lets a user allow a site to read data within a scope. The site receives an access credential (access token), not proof of who the user is.",
              demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>files.example.com · Authorization</span></div><div class='real-browser-page'><h3>Allow Photo Organizer to view your albums?</h3><p>Scope: read albums　　Not allowed: delete photos</p><div class='record-status is-success'>User approves · access credential returned (access token)</div></div></div>",
            },
            {
              id: "oauth-not-login",
              label: "OAuth alone does not prove identity",
              caption:
                "The site receives authorization to access data, not knowledge of who the user is. Do not treat the access credential as a sign-in identity.",
              demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>Photo Organizer · Return page</span></div><div class='record-content'><div class='record-row'><span>Received</span><strong>Access credential (access token)</strong></div><div class='record-row'><span>Can use it to</span><strong>Read the album within the approved scope</strong></div><div class='record-row'><span>User identity</span><strong class='record-status is-error'>Cannot be inferred from the access credential alone</strong></div></div></div>",
            },
            {
              id: "oidc-login",
              label: "Sign in with OpenID Connect",
              caption:
                "A site that signs in through a provider account commonly uses OpenID Connect, built on OAuth 2.0. After validating identity claims, the site still maps the person to its own user record.",
              demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>accounts.example.com · OpenID Connect</span></div><div class='record-content'><div class='record-row'><span>Returned credential</span><strong>ID token · identity claims</strong></div><div class='record-row'><span>Site action</span><strong>Validate, then find or create its own user</strong></div><div class='record-row'><span>Result</span><strong class='record-status is-success'>User enters the site's account</strong></div></div></div>",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What the site receives after OAuth authorization",
        items: [
          {
            title: "Jump to the third party to confirm",
            text: "Clicking sign in with WeChat jumps to WeChat's authorization page; the user approves on a platform they know.",
          },
          {
            title: "Return with the result",
            text: "After approval you return to the site with an authorization result; the whole flow never touches the user's WeChat password.",
          },
          {
            title: "The site still identifies the user",
            text: "The site uses its own user records to recognize who this is; OAuth grants access, but it is not authentication and does not replace the site's account system.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it does not guarantee",
        text: "OAuth is not a sign-in identity protocol. For provider sign-in, confirm the provider identity mechanism and map it to the site user; provide another sign-in path if the product requires it when authorization is revoked or the provider is unavailable.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["authentication", "api-key"],
      },
    ],
  },
  prerequisites: ["authentication"],
});
