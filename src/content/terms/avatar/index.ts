import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "avatar",
  name: "Avatar",
  cn: "头像",
  cat: "内容展示",
  tagline: "头像是用于识别用户、团队或组织的图像、首字或标志组件",
  desc: "成员列表和评论区可用头像帮助快速认人。应同时展示姓名，不能只靠头像辨认身份；使用照片还要尊重隐私设置。",
  quote: "评论区得看到是谁在说话，带上头像。",
  lessonPractice: {
    title: "评论区里多人头像相似，还有用户没有上传照片。怎样让每条评论的作者仍然容易识别？",
    options: [
      {
        id: "avatar-name-fallback",
        label: "头像旁持续显示姓名，缺少图片时用姓名首字作兜底",
        correct: true,
        feedback: "头像帮助快速扫读，姓名负责明确身份，稳定的首字兜底还能覆盖图片缺失情况。",
      },
      {
        id: "photo-only",
        label: "只显示圆形照片，把完整姓名放进鼠标悬停提示",
        correct: false,
        feedback: "相似照片难以区分，触屏和键盘用户也不能稳定依赖悬停提示确认身份。",
      },
      {
        id: "initials-only",
        label: "所有人统一显示姓名首字，评论区域不再重复显示姓名",
        correct: false,
        feedback: "首字可能重复，只适合作为缺图兜底；没有姓名时仍无法确认具体作者。",
      },
    ],
    en: {
      title:
        "Several commenters have similar profile photos and some uploaded no photo. How can each author remain easy to identify?",
      options: [
        {
          id: "avatar-name-fallback",
          label:
            "Keep the name beside the avatar and fall back to name initials when the image is missing",
          correct: true,
          feedback:
            "The avatar speeds scanning, the name confirms identity, and a stable initials fallback covers missing images.",
        },
        {
          id: "photo-only",
          label: "Show only circular photos and put the full name in a hover tooltip",
          correct: false,
          feedback:
            "Similar photos are hard to distinguish, and touch or keyboard users cannot reliably depend on hover for identity.",
        },
        {
          id: "initials-only",
          label: "Use initials for everyone and remove repeated names from the comment area",
          correct: false,
          feedback:
            "Initials can collide and work only as an image fallback. Without names, the specific author remains unclear.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让评论作者始终显示头像和姓名；没有图片或加载失败时，用姓名首字作为兜底，但不要隐藏姓名。用相同首字、相似头像和超长姓名分别验证身份仍可区分。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Always show each comment author's avatar and name. Fall back to name initials when the image is missing or fails, but never hide the name. Test duplicate initials, similar photos, and very long names for clear identification.",
    },
  },
  demo: '<span class="avatar-d lg" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n  <span class="avatar-d" style="background:#165dff">林</span>\n  <span class="avatar-d square" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n  <span class="avatar-group-d"><span class="avatar-d sm" style="background:#165dff">林</span><span class="avatar-d sm" style="background:#722ed1">油</span><span class="avatar-d sm" style="background:#626c7a">+5</span></span>',
  use: [
    {
      t: "<b>评论区、动态</b>里标识这话是谁说的",
      m: "avatar-comment",
    },
    {
      t: "<b>团队成员</b>列表、协作者头像组",
      m: "avatar-group",
    },
    {
      t: "<b>个人中心</b>的大号头像",
      m: "avatar-profile",
    },
    {
      t: "用户没传图时用<b>名字首字符</b>兜底",
      m: "avatar-initial",
    },
  ],
  dont: [
    {
      t: "<b>只给头像不给名字</b>，相似头像难以对应到具体成员",
      m: "avatar-noname",
      bad: true,
    },
    {
      t: "圆形展示的风景图或插画仍属于 {c:image}，不应当作头像",
      m: "avatar-deco",
      bad: true,
    },
    {
      t: "<b>证件照</b>要完整信息，圆形裁切会裁掉关键部分",
      m: "avatar-crop",
      bad: true,
    },
    {
      t: "同一屏<b>反复出现同一个人</b>的大头像",
      m: "avatar-repeat",
      bad: true,
    },
  ],
  scenes: ["评论区", "团队成员列表", "个人中心", "协作者展示"],
  sceneUI: [
    '<div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">全部评论 (2)</div>\n      <div style="display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--border-light)">\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px"><b style="color:var(--text)">林小hu</b> <span style="color:var(--text-3);font-size:12px">2 分钟前</span></div>\n        <div style="font-size:12px;color:var(--text-2);margin-top:2px">评论内容示例</div>\n        </div>\n      </div>\n      <div style="display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--border-light)">\n        <span class="avatar-d sm" style="background:#722ed1">油</span>\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px"><b style="color:var(--text)">阿油</b> <span style="color:var(--text-3);font-size:12px">1 小时前</span></div>\n        <div style="font-size:12px;color:var(--text-2);margin-top:2px">评论内容示例</div>\n        </div>\n      </div>\n    </div>',
    '<div class="list-demo" style="max-width:none">\n      <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">林小hu</span><span class="l-sub">you@example.com</span></span>\n        <span class="demo-tag blue">负责人</span></div>\n      <div class="list-item"><span class="avatar-d sm" style="background:#722ed1">油</span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">阿油</span><span class="l-sub">ayou@example.com</span></span>\n        <span class="demo-tag gray">成员</span></div>\n      <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">构建机器人</span><span class="l-sub">bot@example.com</span></span>\n        <span class="demo-tag gray">成员</span></div>\n    </div>',
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0">\n      <span class="avatar-d lg" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n      <b style="font-size:15px;color:var(--text)">林小hu</b>\n      <span style="font-size:12px;color:var(--text-3)">角色与公开资料</span>\n      <div style="display:flex;gap:24px;margin-top:6px">\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">12</b><span style="display:block;font-size:12px;color:var(--text-3)">作品</span></span>\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">348</b><span style="display:block;font-size:12px;color:var(--text-3)">粉丝</span></span>\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">56</b><span style="display:block;font-size:12px;color:var(--text-3)">关注</span></span>\n      </div>\n    </div>',
    '<div style="display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--bg);border:1px solid var(--border);border-radius:10px">\n      <div style="flex:1;min-width:0">\n        <b style="font-size:13px;color:var(--text)">《AI 图鉴》产品文档</b>\n        <div style="font-size:12px;color:var(--text-3);margin-top:2px">协作者人数与展示范围</div>\n      </div>\n      <span class="avatar-group-d">\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <span class="avatar-d sm" style="background:var(--brand);color:var(--on-brand)">林</span>\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n        <span class="avatar-d sm" style="background:#626c7a">+5</span>\n      </span>\n      <button class="btn btn-outline">邀请</button>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><span class="avatar-d lg" style="overflow:hidden"><span class="ap" data-ap="face" style="position:absolute;inset:0;border-radius:50%;background:url(\'/assets/avatar-fox.png\') center/cover"></span><span class="ap" data-ap="status"><span class="a-status"></span></span></span></span>',
    parts: [
      {
        key: "root",
        cn: "头像",
        en: "Avatar",
        desc: "圆形或方形的容器",
        desc_en: "A round or square container",
      },
      {
        key: "face",
        cn: "头像内容",
        en: "Content",
        desc: "用户图片，缺省时用名字首字",
        desc_en: "A user photo, or initials by default",
      },
      {
        key: "status",
        cn: "状态点",
        en: "Status",
        desc: "可选，表示在线 / 离线",
        desc_en: "Optional, indicates online/offline",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><span class="avatar-d lg" style="overflow:hidden"><span class="ap" data-ap="face" style="position:absolute;inset:0;border-radius:50%;background:url(\'/assets/avatar-fox.png\') center/cover"></span><span class="ap" data-ap="status"><span class="a-status"></span></span></span></span>',
  },
  variants: [
    {
      cn: "圆形",
      en: "Circle",
      demo: '<span class="avatar-d" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>',
      when: "代表真实用户的默认形状",
      when_en: "Default shape that represents real users",
      demo_en:
        '<span class="avatar-d" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>',
    },
    {
      cn: "方形",
      en: "Square",
      demo: '<span class="avatar-d square" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>',
      when: "代表团队、应用等非个人对象",
      when_en: "Represents non-personal objects such as teams and applications",
      demo_en:
        '<span class="avatar-d square" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>',
    },
    {
      cn: "多尺寸",
      en: "Sizes",
      demo: '<span class="avatar-d lg" style="background:#722ed1">油</span><span class="avatar-d" style="background:#722ed1">油</span><span class="avatar-d sm" style="background:#722ed1">油</span>',
      when: "按信息层级区分尺寸，例如个人中心使用较大头像，评论区使用较小头像",
      when_en:
        "Match the avatar size to its context—for example, use a larger avatar on a profile page and a smaller one beside a comment.",
      demo_en:
        '<span class="avatar-d lg" style="background:#722ed1">M</span><span class="avatar-d" style="background:#722ed1">M</span><span class="avatar-d sm" style="background:#722ed1">M</span>',
    },
    {
      cn: "头像组",
      en: "Group",
      demo: '<span class="avatar-group-d"><span class="avatar-d" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span><span class="avatar-d" style="background:#165dff">林</span><span class="avatar-d" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span><span class="avatar-d" style="background:#626c7a">+5</span></span>',
      when: "展示参与者范围，并提供完整名单入口",
      when_en: "Show the range of participants and provide access to the complete list",
      demo_en:
        '<span class="avatar-group-d"><span class="avatar-d" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span><span class="avatar-d" style="background:#165dff">A</span><span class="avatar-d" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span><span class="avatar-d" style="background:#626c7a">+5</span></span>',
    },
  ],
  en: {
    quote: "Show an avatar in the comments so people can see who's speaking.",
    tagline: "Represent a person, team, or organization visually",
    desc: "An avatar may be a photo, initials, illustration, or logo; it does not have to be a circular face. Member lists and comments should usually show a name as well, because an image alone is not a reliable identity.",
    scenes: ["Comment thread", "Team list", "Account menu", "Collaborator group"],
    demo: '<span class="avatar-d lg" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n  <span class="avatar-d" style="background:#165dff">Lin</span>\n  <span class="avatar-d square" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n  <span class="avatar-group-d"><span class="avatar-d sm" style="background:#165dff">Lin</span><span class="avatar-d sm" style="background:#722ed1">M</span><span class="avatar-d sm" style="background:#626c7a">+5</span></span>',
    sceneUI: [
      '<div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">All comments (2)</div>\n      <div style="display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--border-light)">\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px"><b style="color:var(--text)">Alex Chen</b> <span style="color:var(--text-3);font-size:12px">2 minutes ago</span></div>\n        <div style="font-size:12px;color:var(--text-2);margin-top:2px">Example of comment content</div>\n        </div>\n      </div>\n      <div style="display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--border-light)">\n        <span class="avatar-d sm" style="background:#722ed1">M</span>\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px"><b style="color:var(--text)">Maya Lee</b> <span style="color:var(--text-3);font-size:12px">1 hour ago</span></div>\n        <div style="font-size:12px;color:var(--text-2);margin-top:2px">Example of comment content</div>\n        </div>\n      </div>\n    </div>',
      '<div class="list-demo" style="max-width:none">\n      <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">Alex Chen</span><span class="l-sub">you@example.com</span></span>\n        <span class="demo-tag blue">Owner</span></div>\n      <div class="list-item"><span class="avatar-d sm" style="background:#722ed1">M</span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">Maya Lee</span><span class="l-sub">ayou@example.com</span></span>\n        <span class="demo-tag gray">Member</span></div>\n      <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">Build a bot</span><span class="l-sub">bot@example.com</span></span>\n        <span class="demo-tag gray">Member</span></div>\n    </div>',
      '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0">\n      <span class="avatar-d lg" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n      <b style="font-size:15px;color:var(--text)">Alex Chen</b>\n      <span style="font-size:12px;color:var(--text-3)">Characters and public information</span>\n      <div style="display:flex;gap:24px;margin-top:6px">\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">12</b><span style="display:block;font-size:12px;color:var(--text-3)">Works</span></span>\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">348</b><span style="display:block;font-size:12px;color:var(--text-3)">Fans</span></span>\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">56</b><span style="display:block;font-size:12px;color:var(--text-3)">Follow</span></span>\n      </div>\n    </div>',
      '<div style="display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--bg);border:1px solid var(--border);border-radius:10px">\n      <div style="flex:1;min-width:0">\n        <b style="font-size:13px;color:var(--text)">VibeHub Product Brief</b>\n        <div style="font-size:12px;color:var(--text-3);margin-top:2px">Collaborators and access</div>\n      </div>\n      <span class="avatar-group-d">\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <span class="avatar-d sm" style="background:var(--brand);color:var(--on-brand)">Lin</span>\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n        <span class="avatar-d sm" style="background:#626c7a">+5</span>\n      </span>\n      <button class="btn btn-outline">Invite</button>\n    </div>',
    ],
    variants: [
      {
        when: "Default shape that represents real users",
        demo: '<span class="avatar-d" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>',
      },
      {
        when: "Represents non-personal objects such as teams and applications",
        demo: '<span class="avatar-d square" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>',
      },
      {
        when: "Match the avatar size to its context—for example, use a larger avatar on a profile page and a smaller one beside a comment.",
        demo: '<span class="avatar-d lg" style="background:#722ed1">M</span><span class="avatar-d" style="background:#722ed1">M</span><span class="avatar-d sm" style="background:#722ed1">M</span>',
      },
      {
        when: "Show the range of participants and provide access to the complete list",
        demo: '<span class="avatar-group-d"><span class="avatar-d" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span><span class="avatar-d" style="background:#165dff">A</span><span class="avatar-d" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span><span class="avatar-d" style="background:#626c7a">+5</span></span>',
      },
    ],
    use: [
      {
        t: "Identify a person in a conversation",
        m: "avatar-comment",
      },
      {
        t: "Show a team or organization",
        m: "avatar-group",
      },
      {
        t: "Display a compact account control",
        m: "avatar-profile",
      },
      {
        t: "Group several collaborators",
        m: "avatar-initial",
      },
    ],
    dont: [
      {
        t: "Use the image as the only way to identify someone",
        m: "avatar-noname",
        bad: true,
      },
      {
        t: "Stretch photos into the wrong aspect ratio",
        m: "avatar-deco",
        bad: true,
      },
      {
        t: "Show broken images without a fallback",
        m: "avatar-crop",
        bad: true,
      },
      {
        t: "Use a decorative character where a real identity is required",
        m: "avatar-repeat",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">All comments (2)</div>\n      <div style="display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--border-light)">\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px"><b style="color:var(--text)">Alex Chen</b> <span style="color:var(--text-3);font-size:12px">2 minutes ago</span></div>\n        <div style="font-size:12px;color:var(--text-2);margin-top:2px">Example of comment content</div>\n        </div>\n      </div>\n      <div style="display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--border-light)">\n        <span class="avatar-d sm" style="background:#722ed1">M</span>\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px"><b style="color:var(--text)">Maya Lee</b> <span style="color:var(--text-3);font-size:12px">1 hour ago</span></div>\n        <div style="font-size:12px;color:var(--text-2);margin-top:2px">Example of comment content</div>\n        </div>\n      </div>\n    </div>',
    '<div class="list-demo" style="max-width:none">\n      <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">Alex Chen</span><span class="l-sub">you@example.com</span></span>\n        <span class="demo-tag blue">Owner</span></div>\n      <div class="list-item"><span class="avatar-d sm" style="background:#722ed1">M</span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">Maya Lee</span><span class="l-sub">ayou@example.com</span></span>\n        <span class="demo-tag gray">Member</span></div>\n      <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n        <span class="l-main"><span class="l-title" style="font-weight:500">Build a bot</span><span class="l-sub">bot@example.com</span></span>\n        <span class="demo-tag gray">Member</span></div>\n    </div>',
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0">\n      <span class="avatar-d lg" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n      <b style="font-size:15px;color:var(--text)">Alex Chen</b>\n      <span style="font-size:12px;color:var(--text-3)">Characters and public information</span>\n      <div style="display:flex;gap:24px;margin-top:6px">\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">12</b><span style="display:block;font-size:12px;color:var(--text-3)">Works</span></span>\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">348</b><span style="display:block;font-size:12px;color:var(--text-3)">Fans</span></span>\n        <span style="text-align:center"><b style="font-size:14px;color:var(--text)">56</b><span style="display:block;font-size:12px;color:var(--text-3)">Follow</span></span>\n      </div>\n    </div>',
    '<div style="display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--bg);border:1px solid var(--border);border-radius:10px">\n      <div style="flex:1;min-width:0">\n        <b style="font-size:13px;color:var(--text)">VibeHub Product Brief</b>\n        <div style="font-size:12px;color:var(--text-3);margin-top:2px">Collaborators and access</div>\n      </div>\n      <span class="avatar-group-d">\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n        <span class="avatar-d sm" style="background:var(--brand);color:var(--on-brand)">Lin</span>\n        <span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n        <span class="avatar-d sm" style="background:#626c7a">+5</span>\n      </span>\n      <button class="btn btn-outline">Invite</button>\n    </div>',
  ],
});
