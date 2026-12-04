import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "object-storage",
  name: "Object Storage",
  cn: "对象存储",
  cat: "数据库",
  aliases: ["对象存储", "Object Storage"],
  tagline: "专门存放图片、视频和附件等整份文件的服务，页面通过地址读取",
  desc: "上传文章封面时，图片文件本身存入对象存储，数据库保存文章标题、归属和对应的图片地址。页面先读文章记录，再按地址请求图片；地址可能受权限或时效限制，不代表所有人都能永久打开。",
  quote: "用户上传的头像到底存到哪里？",
  references: [
    {
      title: "Amazon S3：上传对象",
      title_en: "Uploading objects",
      source: "Amazon Web Services",
      url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html",
    },
  ],
  learning: {
    assumes: "见过上传图片或文件的功能，或听说过云存储。",
    outcome: "能解释本例中封面文件、文章记录和对象地址怎样关联，并知道具体存储方案要看项目需求。",
  },
  distinctions: [
    {
      label: "数据库",
      text: "本例把可查询的文章字段和文件归属放在数据库，把文件本体放在对象存储；也有系统把文件内容放进数据库，需按查询、事务、体量和访问需求判断。",
    },
    {
      label: "浏览器存储",
      text: "浏览器本地存储属于当前浏览器环境；对象存储位于服务端或云端。对象是否能通过地址读取仍受权限、网络和地址有效期影响。",
    },
  ],
  lessonPractice: {
    title: "文章列表要按标题搜索，并单独加载封面。本例怎样安排这两种内容？",
    options: [
      {
        id: "split-storage",
        label: "封面放对象存储，标题和图片位置存数据库",
        correct: true,
        feedback:
          "对。本例把封面文件放对象存储，把标题等可查询字段和对象键放数据库。其他项目也可以采用不同方案，应按文件访问、事务和体量需求判断。",
      },
      {
        id: "all-in-db",
        label: "把封面和标题拼在一起，存进同一个字段",
        correct: false,
        feedback:
          "这会把图片字节和标题文字混在同一字段，不符合本例按业务字段查询并单独请求封面的设计。也有系统把文件内容存数据库，需结合访问、事务和体量评估，不能只凭文件大小判断性能。",
      },
      {
        id: "all-in-browser",
        label: "封面和标题放本机浏览器，供所有人查看",
        correct: false,
        feedback: "本地存储只在这一台设备上，换设备或清缓存就没了。",
      },
    ],
    en: {
      title:
        "An article list searches by title and loads cover images separately. How are the two stored in this example?",
      options: [
        {
          id: "split-storage",
          label: "Store the cover as an object, and its title and key in an article record",
          correct: true,
          feedback:
            "Correct. In this example, the cover file goes to object storage while queryable fields and its object key go in the database record. Other designs may fit other needs; consider access, transactions, and file size.",
        },
        {
          id: "all-in-db",
          label: "Combine the cover bytes and title in the same database field",
          correct: false,
          feedback:
            "This would combine image bytes and the title in one field, unlike this example, which queries article fields and requests the cover separately. Some systems store file contents in a database; assess access, transactions, and volume rather than assuming file size alone decides performance.",
        },
        {
          id: "all-in-browser",
          label: "Keep both in this browser for everyone to view",
          correct: false,
          feedback:
            "Local storage exists only on this device; it is gone after switching devices or clearing cache.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "本例采用对象存储保存文章封面，在文章记录里保存标题、归属、状态和关联对象键或地址。先检查项目现有的权限设计，再上传一张封面，确认刷新后仍能按预期显示。",
    en: {
      title: "You can say this to an AI Agent",
      text: "For this article example, store the uploaded cover as an object and keep the title, ownership, status, and object key or address in the database record. Check the project's existing access-control design, then upload a cover and confirm it still displays after refresh.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-object-storage">\n    <div class="aic-os-split">\n      <span class="aic-os-file"><b>cover.png</b><i>文件 → 对象存储</i></span>\n      <span class="aic-os-db"><b>标题、地址</b><i>文字 → 数据库</i></span>\n    </div>\n    <div class="aic-foot">文件和结构化数据分工存放</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一张封面的两个部分，分别存在哪里",
      visualKind: "object-storage",
      example: {
        label: "封面文件、记录和浏览器地址",
        steps: [
          {
            id: "uploaded-file",
            label: "上传的图片文件",
            caption:
              "对象存储里有一份完整文件对象：文件本体以对象键（对象存储里的文件路径）保存，数据库里的文章记录是另一份数据。",
            demo: "<div class='record-content'><div class='record-header'><strong>上传完成 · 封面文件对象</strong><span class='record-status is-success'>cover-7.jpg · 248 KB</span></div><div class='record-row'><span>对象键</span><strong>covers/7/cover-7.jpg</strong></div><div class='record-row'><span>文件本体</span><strong>图片字节保存在对象存储</strong></div></div>",
          },
          {
            id: "database-row",
            label: "数据库文章记录",
            caption:
              "文章记录保存标题、归属和关联的图片地址；这行数据库记录不等于图片文件，也不一定保存文件本体。",
            demo: "<div class='record-content'><div class='record-header'><strong>数据库 · articles 表</strong><span>id = 7</span></div><table class='record-table'><caption>文章记录</caption><thead><tr><th>id</th><th>title</th><th>cover_url</th></tr></thead><tbody><tr><td><mark>7</mark></td><td>夏日游记</td><td>https://assets.example.com/covers/7/cover-7.jpg</td></tr></tbody></table><div class='record-status'>地址指向对象键对应的文件</div></div>",
          },
          {
            id: "browser-image",
            label: "浏览器按地址显示图片",
            caption:
              "页面读取记录中的地址，再请求图片文件。地址可能需要登录、访问签名或有有效期；拿到 URL 不代表任何人都能永久访问。",
            demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>https://assets.example.com/covers/7/cover-7.jpg</span></div><div class='real-browser-page'><h3>夏日游记</h3><p class='record-status is-success'>图片请求已返回 · cover-7.jpg</p><div class='record-log'>文件对象：covers/7/cover-7.jpg\n数据库：articles.id = 7 → cover_url\n浏览器：按该地址请求图片</div></div></div>",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "对象存储和数据库怎样分工",
      items: [
        {
          title: "整块文件进对象存储",
          text: "本例把图片、视频和附件等文件作为对象存入对象存储；文章记录保存相关对象键或地址，访问方式由项目权限配置决定。",
        },
        {
          title: "结构化文字进数据库",
          text: "本例把文章标题、作者、状态等可查询字段和关联对象键放在数据库记录中；读取文章后再按项目配置请求封面文件。",
        },
        {
          title: "本例中的存储分工",
          text: "本例把要按标题、作者或状态查询的文章字段放进数据库，把封面文件作为对象存入对象存储；其他架构要按查询、事务和文件访问需求判断。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "本例用文章记录保存归属、状态和对象键，方便业务查询；读取封面时仍按项目的访问控制判断权限。其他架构可以用不同方式组织这些数据。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["database", "browser-storage", "file"],
    },
  ],
  en: {
    quote: "Where do user-uploaded profile pictures actually go?",
    tagline:
      "A service for storing whole files such as images, videos, and attachments, read by address",
    desc: "For an article cover, the image file itself is stored in object storage, while the database stores the article title, ownership, and related image address. The page reads the article record and requests the image by address; access may be permission-controlled or time-limited, so a URL is not necessarily permanent or public.",
    learning: {
      assumes: "You have seen image or file upload features, or heard of cloud storage.",
      outcome:
        "You can explain how the cover file, article record, and object address relate in this example, and know that a storage design depends on project needs.",
    },
    distinctions: [
      {
        label: "Database",
        text: "In this example, the database stores queryable article fields and file ownership while object storage holds the file. Some systems store file contents in a database; choose based on query, transaction, volume, and access needs.",
      },
      {
        label: "Browser storage",
        text: "Browser storage belongs to the current browser environment; object storage lives on a server or cloud service. Access by address still depends on permissions, network reachability, and URL lifetime.",
      },
    ],
    lessonPractice: {
      title:
        "An article list searches by title and loads cover images separately. How are the two stored in this example?",
      options: [
        {
          id: "split-storage",
          label: "Store the cover as an object, and its title and key in an article record",
          correct: true,
          feedback:
            "Correct. In this example, the cover file goes to object storage while queryable fields and its object key go in the database record. Other designs may fit other needs; consider access, transactions, and file size.",
        },
        {
          id: "all-in-db",
          label: "Combine the cover bytes and title in the same database field",
          correct: false,
          feedback:
            "This would combine image bytes and the title in one field, unlike this example, which queries article fields and requests the cover separately. Some systems store file contents in a database; assess access, transactions, and volume rather than assuming file size alone decides performance.",
        },
        {
          id: "all-in-browser",
          label: "Keep both in this browser for everyone to view",
          correct: false,
          feedback:
            "Local storage exists only on this device; it is gone after switching devices or clearing cache.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "For this article example, store the uploaded cover as an object and keep the title, ownership, status, and object key or address in the database record. Check the project's existing access-control design, then upload a cover and confirm it still displays after refresh.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-object-storage">\n    <div class="aic-os-split">\n      <span class="aic-os-file"><b>cover.png</b><i>File → object storage</i></span>\n      <span class="aic-os-db"><b>Title, address</b><i>Text → database</i></span>\n    </div>\n    <div class="aic-foot">Files and structured data are stored separately</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "One cover image, two parts, stored separately",
        visualKind: "object-storage",
        example: {
          label: "The cover file, database record, and browser address",
          steps: [
            {
              id: "uploaded-file",
              label: "Uploaded image file",
              caption:
                "Object storage holds a complete file object under an object key (its path in object storage). The article row in the database is separate data.",
              demo: "<div class='record-content'><div class='record-header'><strong>Upload complete · cover file object</strong><span class='record-status is-success'>cover-7.jpg · 248 KB</span></div><div class='record-row'><span>Object key</span><strong>covers/7/cover-7.jpg</strong></div><div class='record-row'><span>File body</span><strong>Image bytes in object storage</strong></div></div>",
            },
            {
              id: "database-row",
              label: "Article row in the database",
              caption:
                "The article record stores title, ownership, and a link to the image. This database row is not the image file and does not necessarily contain its bytes.",
              demo: "<div class='record-content'><div class='record-header'><strong>Database · articles table</strong><span>id = 7</span></div><table class='record-table'><caption>Article record</caption><thead><tr><th>id</th><th>title</th><th>cover_url</th></tr></thead><tbody><tr><td><mark>7</mark></td><td>Summer journal</td><td>https://assets.example.com/covers/7/cover-7.jpg</td></tr></tbody></table><div class='record-status'>Address points to the file at the object key</div></div>",
            },
            {
              id: "browser-image",
              label: "Browser displays the image by its address",
              caption:
                "The page reads the address from the record and requests the image file. The URL may require sign-in or a time-limited signature; possession of a URL does not guarantee permanent public access.",
              demo: "<div class='real-browser'><div class='real-browser-bar'><i></i><span>https://assets.example.com/covers/7/cover-7.jpg</span></div><div class='real-browser-page'><h3>Summer journal</h3><p class='record-status is-success'>Image request returned · cover-7.jpg</p><div class='record-log'>File object: covers/7/cover-7.jpg\nDatabase: articles.id = 7 → cover_url\nBrowser: requests the image at that address</div></div></div>",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "How object storage and the database divide the work",
        items: [
          {
            title: "Whole files go to object storage",
            text: "In this example, images, videos, and attachments are stored as objects; the article record keeps a related object key or address, while access depends on the project's permission setup.",
          },
          {
            title: "Structured text goes to the database",
            text: "In this example, the database record holds queryable article fields such as title, author, and status along with the related object key; the page then requests the cover according to the project's access setup.",
          },
          {
            title: "Storage split in this example",
            text: "This example keeps article fields that need queries in the database and stores the cover file as an object. Other architectures should be chosen based on query, transaction, and file-access needs.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it does not do",
        text: "In this example, the article record stores ownership, status, and the related object key for business queries; file access still follows the project's access-control path. Other architectures may organize this data differently.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["database", "browser-storage", "file"],
      },
    ],
  },
  prerequisites: ["database"],
});
