import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "session",
  name: "Session",
  cn: "会话",
  cat: "账号与权限",
  aliases: ["会话", "Session"],
  tagline: "服务器记住你已经登录的那段状态，靠浏览器保存的标识认出你",
  desc: "登录后刷新仍能看到账户页，是因为浏览器在条件允许时带上会话标识，服务端找到仍有效的会话。会话可能过期或被撤销，此时页面会要求重新登录；这和这次密码输错是两件事。",
  quote: "登录后刷新页面，为什么还保持登录？",
  references: [
    {
      title: "HTTP Cookie 与登录状态",
      title_en: "Using HTTP cookies",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies",
    },
  ],
  learning: {
    assumes: "用过需要登录的网站，遇到过被要求重新登录。",
    outcome: "页面要求重新登录时，能判断是会话过期、Cookie 被清，还是认证本身失败。",
  },
  distinctions: [
    {
      label: "Cookie",
      text: "Cookie 是存放标识的技术载体；会话是服务器那边保持的状态，两者配合工作但不是一回事。",
    },
    {
      label: "Token",
      text: "Token 是客户端持有并出示的凭据；会话把状态存在服务器，靠标识每次对上号。",
    },
  ],
  lessonPractice: {
    title: "用户反馈“每隔半小时就被要求重新登录”。最可能的原因是什么？",
    options: [
      {
        id: "session-expiry",
        label: "会话有效期太短，标识到期后不再被接受",
        correct: true,
        feedback: "对。短有效期会让用户频繁重新登录；调整有效期或支持记住登录可以改善。",
      },
      {
        id: "wrong-password",
        label: "用户的密码记错了，每次都是认证失败",
        correct: false,
        feedback: "能登录说明密码是对的；问题是登录状态保持不住。",
      },
      {
        id: "database-down",
        label: "数据库挂了，所有操作都失败",
        correct: false,
        feedback: "数据库故障会有更广泛的报错，不只是定时要求重新登录。",
      },
    ],
    en: {
      title:
        "A user reports being asked to sign in again every half hour. What is the most likely cause?",
      options: [
        {
          id: "session-expiry",
          label: "The session lifetime is too short, so the identifier stops being accepted",
          correct: true,
          feedback:
            "Correct. A short lifetime makes users re-sign-in frequently; adjusting the lifetime or supporting remember-me helps.",
        },
        {
          id: "wrong-password",
          label: "The user mistyped the password, so authentication fails each time",
          correct: false,
          feedback:
            "Being able to sign in proves the password is right; the issue is that the signed-in state does not persist.",
        },
        {
          id: "database-down",
          label: "The database is down, so all operations fail",
          correct: false,
          feedback:
            "A database outage causes broader failures, not just periodic re-sign-in prompts.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "用户每隔半小时被要求重新登录。请检查会话的有效期设置，说明当前值是多久；如果确实太短，调整为更合理的时长，并确认调整后连续操作一小时仍保持登录。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Users are asked to sign in again every half hour. Check the session lifetime setting and state its current value; if it is too short, adjust it to a reasonable duration and confirm an hour of continuous use stays signed in.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-session">\n    <div class="aic-session-flow"><span class="aic-session-login">登录 ✓</span><i>→</i><span>服务器记住 session_7</span><i>→</i><span>刷新仍登录</span><i>→</i><span class="fail">过期 → 重新登录</span></div>\n    <div class="aic-foot">靠标识认出同一个人</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "从登录到过期：会话怎样认出同一个人",
      visualKind: "session",
      example: {
        label: "浏览器登录页和网络请求",
        steps: [
          {
            id: "login-response",
            label: "登录响应",
            caption:
              "验证通过后，服务端创建或更新会话，并通过 Set-Cookie 让浏览器保存一个会话标识；Cookie 通常不承载完整会话资料。",
            demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>浏览器 · 登录页 / Network</span></div><div class='real-browser-page'><h3>欢迎回来</h3><p>账号 lin@example.com　密码 ••••••••</p><p class='record-status is-success'>登录成功 · 服务器保存 session_7</p><div class='record-log'>响应头\nSet-Cookie: session_id=session_7; Path=/; HttpOnly; Secure</div></div></div>",
          },
          {
            id: "later-request",
            label: "后续页面请求",
            caption: "浏览器在条件允许时会带上标识；服务端查到仍有效的会话后，页面显示已登录。",
            demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>Network · GET /account</span></div><div class='record-content'><div class='record-row'><span>请求头</span><strong>Cookie: session_id=session_7</strong></div><div class='record-row'><span>服务端查询</span><strong>找到有效会话</strong></div><div class='record-row'><span>页面结果</span><strong class='record-status is-success'>账户页 · 已登录</strong></div></div></div>",
          },
          {
            id: "expired-session",
            label: "会话已过期",
            caption:
              "标识仍可能出现在请求中，但服务端不再接受已过期或撤销的会话，因此要求重新登录；这不等同于密码验证失败。",
            demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>Network · GET /account</span></div><div class='record-content'><div class='record-row'><span>请求头</span><strong>Cookie: session_id=session_7</strong></div><div class='record-row'><span>服务端查询</span><strong class='record-status is-error'>会话已过期</strong></div><div class='record-row'><span>页面结果</span><strong>请重新登录</strong></div></div></div>",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "会话保持登录经过什么",
      items: [
        {
          title: "登录时服务器创建会话",
          text: "账号密码验证通过后，服务器为这个人创建一段会话状态，并发给浏览器一个标识。",
        },
        {
          title: "符合条件的后续请求带上标识",
          text: "浏览器在条件允许时会在后续请求中带上标识；服务器查到有效会话后，页面继续显示已登录。",
        },
        {
          title: "过期或清除后失效",
          text: "会话超过有效期，或标识被清除，服务器不再认账，页面就会要求重新登录。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "被要求重新登录不等于密码错误：会话过期是登录状态到期，认证失败是这次身份没被接受。排查时先分清是“状态没了”还是“身份不对”。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["authentication", "cookie", "oauth"],
    },
  ],
  en: {
    quote: "After signing in, why does the page stay signed in after refresh?",
    tagline:
      "State the server keeps while you are signed in, looked up using an identifier the browser holds",
    desc: "After sign-in, the browser sends a session identifier when conditions allow, and the service uses it to find a still-valid session. A session can expire or be revoked, and the page then asks you to sign in again; that is different from a wrong password this time.",
    learning: {
      assumes: "You have used sites that require sign-in, or been asked to sign in again.",
      outcome:
        "When a page asks you to sign in again, you can tell whether the session expired, the cookie was cleared, or authentication itself failed.",
    },
    distinctions: [
      {
        label: "Cookie",
        text: "A cookie is the technical carrier of the identifier; a session is the state kept server-side. They work together but are not the same thing.",
      },
      {
        label: "Token",
        text: "A token is a credential the client holds and presents; a session keeps state on the server and matches the identifier each time.",
      },
    ],
    lessonPractice: {
      title:
        "A user reports being asked to sign in again every half hour. What is the most likely cause?",
      options: [
        {
          id: "session-expiry",
          label: "The session lifetime is too short, so the identifier stops being accepted",
          correct: true,
          feedback:
            "Correct. A short lifetime makes users re-sign-in frequently; adjusting the lifetime or supporting remember-me helps.",
        },
        {
          id: "wrong-password",
          label: "The user mistyped the password, so authentication fails each time",
          correct: false,
          feedback:
            "Being able to sign in proves the password is right; the issue is that the signed-in state does not persist.",
        },
        {
          id: "database-down",
          label: "The database is down, so all operations fail",
          correct: false,
          feedback:
            "A database outage causes broader failures, not just periodic re-sign-in prompts.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Users are asked to sign in again every half hour. Check the session lifetime setting and state its current value; if it is too short, adjust it to a reasonable duration and confirm an hour of continuous use stays signed in.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-session">\n    <div class="aic-session-flow"><span class="aic-session-login">Signed in ✓</span><i>→</i><span>Server remembers session_7</span><i>→</i><span>Still signed in after refresh</span><i>→</i><span class="fail">Expired → sign in again</span></div>\n    <div class="aic-foot">Recognized by the identifier</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "From sign-in to expiry: how a session recognizes the same person",
        visualKind: "session",
        example: {
          label: "A browser sign-in page and its requests",
          steps: [
            {
              id: "login-response",
              label: "Sign-in response",
              caption:
                "After verification, the service creates or updates a session and uses Set-Cookie to store an identifier in the browser. The cookie usually does not contain the full session record.",
              demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>Browser · Sign-in / Network</span></div><div class='real-browser-page'><h3>Welcome back</h3><p>Account lin@example.com　Password ••••••••</p><p class='record-status is-success'>Signed in · server stores session_7</p><div class='record-log'>Response header\nSet-Cookie: session_id=session_7; Path=/; HttpOnly; Secure</div></div></div>",
            },
            {
              id: "later-request",
              label: "A later page request",
              caption:
                "The browser sends the identifier when conditions allow it. The service looks up a valid session and returns the signed-in page.",
              demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>Network · GET /account</span></div><div class='record-content'><div class='record-row'><span>Request header</span><strong>Cookie: session_id=session_7</strong></div><div class='record-row'><span>Service lookup</span><strong>Valid session found</strong></div><div class='record-row'><span>Page result</span><strong class='record-status is-success'>Account page · signed in</strong></div></div></div>",
            },
            {
              id: "expired-session",
              label: "Session expired",
              caption:
                "The identifier may still be sent, but the service no longer accepts an expired or revoked session and asks for sign-in again. This is different from password verification failing.",
              demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>Network · GET /account</span></div><div class='record-content'><div class='record-row'><span>Request header</span><strong>Cookie: session_id=session_7</strong></div><div class='record-row'><span>Service lookup</span><strong class='record-status is-error'>Session expired</strong></div><div class='record-row'><span>Page result</span><strong>Please sign in again</strong></div></div></div>",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What a session goes through",
        items: [
          {
            title: "The server creates a session at sign-in",
            text: "After credentials pass, the server creates a session state for this person and gives the browser an identifier.",
          },
          {
            title: "Matching requests carry the identifier",
            text: "The browser sends it on later requests when conditions allow; the service looks up the session to keep the user signed in.",
          },
          {
            title: "It fails after expiry or clearing",
            text: "When the session expires or the identifier is cleared, the server no longer recognizes it and the page asks for sign-in.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Being asked to sign in again does not mean the password is wrong: session expiry is the signed-in state ending, while authentication failure is the identity not being accepted. Separate state is gone from identity is wrong first.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["authentication", "cookie", "oauth"],
      },
    ],
  },
  prerequisites: ["authentication"],
});
