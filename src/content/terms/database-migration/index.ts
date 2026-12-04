import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "database-migration",
  name: "Database Migration",
  cn: "数据库迁移",
  cat: "数据库",
  detailKind: "foundation-concept",
  tagline: "把数据库结构或必要的数据转换写成有顺序、可版本化、可追踪的变更步骤。",
  desc: "例如 users 表已经有真实用户，现在要新增必填的 status 字段。安全的迁移方案会先增加可兼容的字段、回填旧记录，检查空值已经归零，再收紧为必填，而不是直接把新约束压到旧数据上。迁移工具会记录哪些版本已执行，但迁移文件不是数据备份，也不保证每次变更都能无损回退。",
  quote:
    "用户表里已经有真实数据了，我要再加一个必填状态字段，应该按什么顺序改才不会让旧数据立刻报错？",
  aliases: ["DB Migration", "Schema Migration", "数据库版本管理", "数据库表迁移"],
  references: [
    {
      title: "Django 数据库迁移指南",
      title_en: "Django Migrations Documentation",
      source: "Django",
      url: "https://docs.djangoproject.com/en/dev/topics/migrations/",
    },
    {
      title: "Prisma 迁移概念",
      title_en: "Prisma Migrate Concepts",
      source: "Prisma",
      url: "https://www.prisma.io/docs/orm/prisma-migrate/understanding-prisma-migrate/overview",
    },
  ],
  distinctions: [
    {
      targetId: "database",
      label: "数据库",
      text: "{c:database} 是存储和组织持久化数据的系统实体；{c:database-migration} 则是用于安全修改数据库结构与版本的增量演进脚本和工具。",
    },
    {
      targetId: "rollback",
      label: "系统回滚",
      text: "{c:database-migration} 记录数据库怎样从旧状态演进到新状态；{c:rollback} 是把应用或系统退回先前版本。应用回滚不等于数据库自动恢复，删列或数据转换还可能需要新的修复迁移与备份。",
    },
  ],
  learning: {
    assumes: "知道数据库用表和字段存储业务数据，且生产环境已经存有真实数据。",
    outcome:
      "能看懂迁移的执行顺序，在已有数据上要求“先兼容、再回填、最后收紧约束”，并用版本记录和空值检查验收。",
  },
  lessonPractice: {
    title:
      "准备给已有真实数据的用户表增加一个必填字段 status（不能为空）。最稳妥的工程做法是什么？",
    options: [
      {
        id: "safe-migration-steps",
        label: "分步迁移：先加可空字段，按业务规则回填老数据，空值归零后再收紧为必填",
        correct: true,
        feedback: "对。先兼容旧记录，再完成数据转换，最后增加约束；每一步都有可检查的结果。",
      },
      {
        id: "drop-and-recreate",
        label: "直接删掉生产用户表并重新建表，通知所有老用户重新注册并录入个人信息",
        correct: false,
        feedback: "不对。重建生产表会删除现有记录，不是增加字段所需的迁移方案。",
      },
      {
        id: "manual-gui-edit",
        label: "登录生产数据库的可视化管理界面直接点点加列，只要在线上生效就无需提交代码",
        correct: false,
        feedback: "不对。只在线上手改无法让其他环境复现，也没有进入项目的版本记录和审核流程。",
      },
    ],
    en: {
      title:
        "You need to add a required column status (NOT NULL) to an existing user table with live data. What is the safest migration strategy?",
      options: [
        {
          id: "safe-migration-steps",
          label:
            "Staged migration: add a nullable column first, backfill existing rows, and enforce NOT NULL after verifying zero NULLs",
          correct: true,
          feedback:
            "Correct. Keep old rows compatible, complete the data conversion, verify it, and only then enforce the constraint.",
        },
        {
          id: "drop-and-recreate",
          label:
            "Drop the live user table and recreate it from scratch, asking existing users to sign up and re-enter data",
          correct: false,
          feedback:
            "Incorrect. Recreating the production table deletes existing records and is not a migration plan for adding one field.",
        },
        {
          id: "manual-gui-edit",
          label:
            "Manually add the column via a database GUI in production without checking any migration files into git",
          correct: false,
          feedback:
            "Incorrect. A production-only manual edit cannot be reproduced in other environments or reviewed through the project's versioned workflow.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "users 表已经有真实数据，我要新增必填的 status 字段。请先确认项目使用的迁移工具、现有取值和旧版应用是否兼容，再按“先加可空字段、回填合法状态、确认 NULL 数量为 0、最后加 NOT NULL”的顺序生成迁移。先在测试环境执行，并告诉我迁移版本、回填行数、空值检查和旧版读写结果；不要把 down 脚本当成备份。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The users table already has live rows and needs a required status column. First inspect the migration tool, current values, and old-app compatibility. Then add a nullable column, backfill valid values, verify NULL count is zero, and finally enforce NOT NULL. Run it in staging and report the version, affected rows, NULL check, and old/new app read-write results. Do not treat a down migration as a backup.",
    },
  },
  demo: '<div class="product-mini bm-migration"><span>0002_add_status_nullable.sql</span><i>→</i><span>0003_backfill_status.sql</span><b>NULL = 0 后再加 NOT NULL</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "数据库迁移按版本变更结构的全过程",
      visualKind: "database-migration",
    },
    {
      type: "plain-explanation",
      title: "已有数据时，必填字段要怎样加进去",
      items: [
        {
          title: "直接加必填约束，旧记录可能不满足",
          text: "users 表中的旧记录原本没有 status。直接要求 status NOT NULL，迁移可能因为旧行仍为空而失败；即使数据库允许同时填默认值，也要先确认这个默认值符合业务含义，不能随便猜一个状态。",
        },
        {
          title: "先兼容，再回填，最后收紧",
          text: "第一步先新增允许为空的 status，让新旧版本应用都能继续运行；第二步按明确规则为旧记录回填合法状态，并记录处理行数；第三步确认 NULL 数量为 0，再增加 NOT NULL 约束。",
        },
        {
          title: "用数据结果和新旧应用共同验收",
          text: "同时查看迁移版本、执行日志、回填行数和空值查询；只要仍有 status 为空，就不能收紧约束。还要在测试环境确认旧用户可读取、新用户能写入合法状态，并检查过渡期的新旧应用。迁移记录不是数据备份，破坏性转换前仍要准备恢复方案。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "迁移文件不是数据备份",
      text: "迁移文件保存变更步骤，不保存生产库里的真实数据副本。删列、合并字段等操作可能不可逆；执行前仍要独立备份并演练恢复。应用版本能回滚，也不代表数据库结构和被删除的数据会自动回来。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["database", "transaction", "rollback"],
    },
  ],
  en: {
    quote:
      "I need to add a phone column to our user table, but production already has tens of thousands of rows. How do we update the schema without losing data or causing downtime?",
    tagline:
      "An ordered, versioned, and traceable set of steps for changing database structure or required data.",
    desc: "Suppose users already contains live rows and a required status column is needed. A safe migration adds a compatible column, backfills old rows, verifies that no NULL values remain, and only then enforces the constraint. The migration tool records applied versions, but migration files are not data backups and do not guarantee lossless reversal.",
    learning: {
      assumes:
        "You know databases store business data in tables and columns, and live databases hold real records.",
      outcome:
        "You can require a compatible-add, backfill, verify, and constrain sequence, then accept it using migration history and data checks.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "The users table already has live rows and needs a required status column. First inspect the migration tool, current values, and old-app compatibility. Then create steps to add a nullable column, backfill valid values, verify NULL count is zero, and finally enforce NOT NULL. Run it in staging and report the migration version, affected rows, NULL check, and old/new app read-write results. Do not treat a down migration as a backup.",
    },
    demo: '<div class="product-mini bm-migration"><span>001_init.sql</span><i>→</i><span>002_add_phone.sql</span><b>Status: Up to date (v2)</b></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How database migrations safely evolve schema across versions",
        visualKind: "database-migration",
      },
      {
        type: "plain-explanation",
        title: "How to add a required field when rows already exist",
        items: [
          {
            title: "Existing rows may not satisfy a new required constraint",
            text: "Old rows in users have no status value. Enforcing status NOT NULL immediately can fail while those rows remain empty. Even if the database supports a default during the change, the value must reflect a real business rule rather than a guess.",
          },
          {
            title: "Stay compatible, backfill, then tighten",
            text: "First add a nullable status column so old and new application versions can keep running. Next backfill valid values under an explicit rule and record the affected rows. Only after NULL count reaches zero should the migration enforce NOT NULL.",
          },
          {
            title: "Verify data results and old/new application behavior",
            text: "Check the migration version, log, affected-row count, and remaining NULL values; any NULL means enforcement must wait. In staging, also confirm existing users can be read, new users receive valid status values, and both application versions work during transition. Migration history is not a backup, so destructive changes still need a recovery plan.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Migrations are not backups",
        text: "Migration files contain change steps, not a copy of live data. Dropping or merging data can be irreversible, so destructive work still needs an independent backup and a tested recovery path. Rolling back application code does not automatically restore the database.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["database", "transaction", "rollback"],
      },
    ],
    distinctions: [
      {
        targetId: "database",
        label: "Database",
        text: "{c:database} is the system that stores persistent data; {c:database-migration} is the versioned script set used to safely evolve that database's structure over time.",
      },
      {
        targetId: "rollback",
        label: "System Rollback",
        text: "A {c:database-migration} records how the database evolves; a {c:rollback} returns an application or system to an earlier version. Application rollback does not automatically restore schema or deleted data.",
      },
    ],
  },
  prerequisites: ["database", "sql", "deployment"],
});
