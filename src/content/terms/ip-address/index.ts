import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "ip-address",
  name: "IP Address",
  cn: "IP 地址",
  cat: "网络与地址",
  aliases: ["IP 地址", "IP Address", "IP"],
  tagline: "设备在网络上的数字地址，数据靠它找到该送到哪台机器",
  desc: "本地开发时，127.0.0.1 永远指当前这台设备自己；局域网地址只在相应网络范围内可达。把 localhost 发给同事，打开的仍是同事自己的电脑。公网 IP 也不等于任何人都能连上：还要有可达路由、开放端口、服务监听和允许访问的配置。",
  quote: "为什么我电脑上能打开，别人打不开我的页面？",
  references: [
    {
      title: "专用网络地址分配 (RFC 1918)",
      title_en: "Address Allocation for Private Internets (RFC 1918)",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc1918.html",
    },
    {
      title: "IPv4 文档示例地址 (RFC 5737)",
      title_en: "IPv4 Address Blocks Reserved for Documentation (RFC 5737)",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc5737.html",
    },
  ],
  learning: {
    assumes: "见过 localhost 或一串数字地址，或听说过别人访问不到自己的服务。",
    outcome: "能判断一个地址指向的是本机、局域网还是公网。",
  },
  distinctions: [
    {
      label: "域名",
      text: "域名是给人记的名字，需要先转成 IP 才能访问；IP 是设备在网络上的数字地址。",
    },
    {
      label: "端口",
      text: "IP 定位到哪台设备，端口区分同一台设备上的不同服务；两者一起构成完整地址。",
    },
  ],
  lessonPractice: {
    title: "本地项目跑在 localhost:3000，想让同事访问你的开发服务。地址该怎么给？",
    options: [
      {
        id: "not-localhost",
        label: "localhost 只指向对方自己的电脑；要用局域网地址或部署到公网",
        correct: true,
        feedback: "对。localhost 是每台电脑对自己的称呼；同事访问需要局域网地址或公网地址。",
      },
      {
        id: "give-localhost",
        label: "直接给 localhost:3000，地址一样就能访问",
        correct: false,
        feedback: "localhost 在同事电脑上指向他自己，访问不到你的服务。",
      },
      {
        id: "give-port-only",
        label: "只给端口 3000 就够了",
        correct: false,
        feedback: "端口只是同一设备上的入口，没有 IP 或域名无法定位到哪台设备。",
      },
    ],
    en: {
      title:
        "Your project runs on localhost:3000 and a colleague wants to access your dev server. What address should you give?",
      options: [
        {
          id: "not-localhost",
          label:
            "localhost points only at their own computer; use a LAN address or deploy publicly",
          correct: true,
          feedback:
            "Correct. localhost is each machine's name for itself; a colleague needs a LAN or public address.",
        },
        {
          id: "give-localhost",
          label: "Just give localhost:3000; the same address should work",
          correct: false,
          feedback: "localhost on the colleague's machine points at themselves, not your service.",
        },
        {
          id: "give-port-only",
          label: "The port 3000 alone is enough",
          correct: false,
          feedback:
            "A port is only an entry on one device; without an IP or domain, no device can be located.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "本地服务跑在 localhost:3000，同事访问不了。请告诉我本机的局域网地址，并确认开发服务监听的是局域网地址，而不是只监听本机；如果需要在公网访问，说明该部署到哪里。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The local service runs on localhost:3000 and my colleague cannot reach it. Tell me this machine's LAN address and confirm the dev server listens on that LAN address, not only on localhost; if public access is needed, explain where to deploy.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-ip">\n    <div class="aic-ip-rows">\n      <span class="local">127.0.0.1 <i>本机</i></span>\n      <span class="lan">192.168.1.20 <i>局域网</i></span>\n      <span class="public">203.0.113.7 <i>文档示例地址</i></span>\n    </div>\n    <div class="aic-foot">127.0.0.1 和 192.168.1.20 是示例；可达性还看路由与服务配置</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "三类地址各自能被谁访问",
      visualKind: "ip-address",
    },
    {
      type: "plain-explanation",
      title: "地址范围决定谁能访问",
      items: [
        {
          title: "127.0.0.1：当前这台设备自己",
          text: "localhost 和 127.0.0.1 永远指向发起请求的设备自己；别人使用这个地址，访问的是他们自己的设备。",
        },
        {
          title: "局域网地址：通常在相应网络内可达",
          text: "192.168.x.x、10.x.x.x 这类私有地址通常在对应局域网内路由；能否连上仍要看服务监听、防火墙和网络配置。",
        },
        {
          title: "公网地址：可经互联网路由，仍受配置限制",
          text: "公网地址可能经互联网路由到主机，但仍需有服务监听并允许访问；域名是便于记忆的名称，会解析到 IP 地址。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "服务监听地址和访问地址是两回事：只监听本机时，即使告诉同事局域网地址也连不上。排查“别人访问不了”时，先看服务监听范围，再看地址类型。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["domain", "dns", "port", "web-hosting"],
    },
  ],
  en: {
    quote: "Why can I open the page on my computer but others cannot?",
    tagline: "A device's numeric address on a network, used to route data to the right machine",
    desc: "In local development, 127.0.0.1 always means the device making the request; a LAN address is reachable only within its network. Sharing localhost with a coworker opens their own computer. A public IP alone does not mean anyone can connect: routing, open ports, service listening, and access rules also matter.",
    learning: {
      assumes:
        "You have seen localhost or numeric addresses, or heard that others cannot reach your service.",
      outcome:
        "You can tell whether an address points at localhost, the LAN, or the public internet.",
    },
    distinctions: [
      {
        label: "Domain",
        text: "A domain is a human-friendly name resolved to an IP before access; an IP is a device's numeric address on the network.",
      },
      {
        label: "Port",
        text: "An IP locates which device; a port distinguishes services on the same device. Together they form a complete address.",
      },
    ],
    lessonPractice: {
      title:
        "Your project runs on localhost:3000 and a colleague wants to access your dev server. What address should you give?",
      options: [
        {
          id: "not-localhost",
          label:
            "localhost points only at their own computer; use a LAN address or deploy publicly",
          correct: true,
          feedback:
            "Correct. localhost is each machine's name for itself; a colleague needs a LAN or public address.",
        },
        {
          id: "give-localhost",
          label: "Just give localhost:3000; the same address should work",
          correct: false,
          feedback: "localhost on the colleague's machine points at themselves, not your service.",
        },
        {
          id: "give-port-only",
          label: "The port 3000 alone is enough",
          correct: false,
          feedback:
            "A port is only an entry on one device; without an IP or domain, no device can be located.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "The local service runs on localhost:3000 and my colleague cannot reach it. Tell me this machine's LAN address and confirm the dev server listens on that LAN address, not only on localhost; if public access is needed, explain where to deploy.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-ip">\n    <div class="aic-ip-rows">\n      <span class="local">127.0.0.1 <i>This machine</i></span>\n      <span class="lan">192.168.1.20 <i>LAN</i></span>\n      <span class="public">203.0.113.7 <i>Documentation example</i></span>\n    </div>\n    <div class="aic-foot">These are examples; reachability also depends on routing and service settings</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Who can reach each kind of address",
        visualKind: "ip-address",
      },
      {
        type: "plain-explanation",
        title: "Address scope decides who can reach it",
        items: [
          {
            title: "127.0.0.1: only this machine",
            text: "localhost and 127.0.0.1 mean this very computer; anyone else using the address reaches their own machine.",
          },
          {
            title: "LAN address: routed within a network",
            text: "Private addresses such as 192.168.x.x and 10.x.x.x can be routed within their network; the service must also listen on a reachable interface, and firewall and network rules must allow the connection.",
          },
          {
            title: "A public address: potentially reachable from the internet",
            text: "A public address can be routed from the internet, but connections still depend on ports, service listening, firewalls, and other access rules; a domain name resolves to an address.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Listening address and access address are two things: if the service listens on localhost only, even giving a colleague the LAN address fails. When others cannot reach it, check the listening scope first, then the address type.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["domain", "dns", "port", "web-hosting"],
      },
    ],
  },
  prerequisites: ["port"],
});
