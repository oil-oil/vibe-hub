import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "primary-key",
  name: "Primary Key",
  cn: "主键",
  cat: "数据库",
  aliases: ["主键", "Primary Key", "ID"],
  tagline: "一张表里用来唯一区分每一行的字段",
  desc: "users 表里若有两行邮箱相同，按 email 更新会匹配两行；按主键 id = 7 则能选中带有该唯一标识的目标行。写入前核对匹配数，更新后重读表格确认另一行没变。主键可以是一列或多列的组合，值唯一且不为空。",
  quote: "AI 说按 id 更新这条记录，这个 id 是哪里来的？",
  references: [
    {
      title: "PostgreSQL 约束：主键与唯一约束",
      title_en: "PostgreSQL constraints: Primary keys and unique constraints",
      source: "PostgreSQL Documentation",
      url: "https://www.postgresql.org/docs/17/ddl-constraints.html",
    },
  ],
  learning: {
    assumes: "见过表格数据，或 AI 回复里提到按 id 操作记录。",
    outcome: "拿到一张表，能指出哪一列能唯一确定一行，并解释其他列为什么不行。",
  },
  distinctions: [
    {
      label: "索引",
      text: "普通索引用于加速查找，不保证值唯一；唯一约束也能限制重复值，而主键是表中选定的行标识，并且值不能重复或为空。",
    },
    {
      label: "普通字段",
      text: "姓名、邮箱这类字段内容可能重复；主键的值不允许重复，也不允许为空。",
    },
  ],
  lessonPractice: {
    title: "一张用户表里想按“邮箱”更新某人的资料，但表里有两个相同邮箱。问题出在哪？",
    options: [
      {
        id: "email-not-key",
        label: "邮箱在这张表里会重复；用表中已定义的主键 id 唯一定位目标行",
        correct: true,
        feedback:
          "对。这张表的邮箱有重复值，按邮箱更新会匹配多行；id 是表中定义的主键，可唯一定位目标行。",
      },
      {
        id: "update-any",
        label: "随便更新其中一行，影响不大",
        correct: false,
        feedback: "改错行意味着改了别人的资料；定位必须唯一。",
      },
      {
        id: "delete-dup",
        label: "先把重复邮箱的记录都删掉，只留一行",
        correct: false,
        feedback: "删除数据是危险操作；先弄清为什么重复，再决定合并还是修正，而不是直接删。",
      },
    ],
    en: {
      title:
        "You want to update someone's profile by email in a user table that has two identical emails. What is the problem?",
      options: [
        {
          id: "email-not-key",
          label:
            "This table has repeated emails; use its defined primary key id to identify the target row",
          correct: true,
          feedback:
            "Correct. Emails repeat in this table, so an email condition matches multiple rows; id is this table's designated primary key and identifies the target row.",
        },
        {
          id: "update-any",
          label: "Update any one of the rows; the impact is small",
          correct: false,
          feedback: "Editing the wrong row edits someone else's data; location must be unique.",
        },
        {
          id: "delete-dup",
          label: "Delete all duplicate-email records first and keep one",
          correct: false,
          feedback:
            "Deleting data is dangerous; find out why duplicates exist and decide to merge or fix, not delete.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按主键更新这条用户记录，不要按邮箱或姓名定位。更新前先告诉我匹配到几行；如果多于一行，停下来说明情况再继续。改完后重新查询这条记录确认改动。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Update this user record by primary key, not by email or name. Before updating, tell me how many rows match; if more than one, stop and explain before continuing. After the change, query the record again to confirm.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-pk">\n    <div class="aic-pk-table">\n      <span class="aic-pk-head"><b>id</b><i>姓名</i><i>邮箱</i></span>\n      <span class="aic-pk-row on"><b>7</b><i>小林</i><i>lin@example.com</i></span>\n      <span class="aic-pk-row"><b>8</b><i>小林</i><i>lin@example.com</i></span>\n    </div>\n    <div class="aic-foot">id 唯一确定一行；邮箱不能</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "哪一列能唯一确定一行",
      visualKind: "primary-key",
      example: {
        label: "用户表里定位并核对一行",
        steps: [
          {
            id: "table-before",
            label: "先看完整表格",
            caption:
              "这张 users 表中两个账号碰巧有同一个邮箱。主键 id 各不相同，因此可以唯一选中目标行；邮箱不是本表主键。",
            demo: "<div class='record-content'><table class='record-table'><caption>users · 更新前</caption><thead><tr><th>id</th><th>name</th><th>email</th><th>city</th></tr></thead><tbody><tr><td><mark>7</mark></td><td>小林</td><td>lin@example.com</td><td>杭州</td></tr><tr><td>8</td><td>林晓</td><td>lin@example.com</td><td>苏州</td></tr><tr><td>9</td><td>陈雨</td><td>chen@example.com</td><td>厦门</td></tr></tbody></table></div>",
          },
          {
            id: "ambiguous-update",
            label: "按重复邮箱更新",
            caption:
              "如果更新条件是这个邮箱，会匹配到两行；在执行前先核对匹配行数，不能假设邮箱唯一。",
            demo: "<div class='record-content'><div class='record-header'><strong>UPDATE users SET city = 'Hangzhou'</strong><span class='record-status is-error'>WHERE email = lin@example.com</span></div><div class='record-row'><span>匹配结果</span><strong>id 7 和 id 8 · 共 2 行</strong></div><div class='record-row'><span>风险</span><strong>两个人的资料都可能被改</strong></div><div class='record-log'>检查：SELECT id FROM users WHERE email = 'lin@example.com';\n结果：7, 8 · 暂停更新，缩小条件</div></div>",
          },
          {
            id: "targeted-update",
            label: "按主键更新并复查",
            caption:
              "限定 id = 7 后，再查看受影响行数并重新读取整张表：id 7 的城市改变，id 8 保持原值。主键提供唯一标识，但是否恰好更新一行仍要看实际条件和结果。",
            demo: "<div class='record-content'><div class='record-header'><strong>users · 更新后复查</strong><span class='record-status is-success'>WHERE id = 7 · 匹配 1 行</span></div><table class='record-table'><caption>重新读取的相关行</caption><thead><tr><th>id</th><th>email</th><th>city</th></tr></thead><tbody><tr><td><mark>7</mark></td><td>lin@example.com</td><td><mark>上海</mark></td></tr><tr><td>8</td><td>lin@example.com</td><td>苏州</td></tr></tbody></table><div class='record-status is-success'>id 8 未被修改</div></div>",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "主键为什么必须是唯一的",
      items: [
        {
          title: "定位一行，而不是一批",
          text: "主键值能唯一定位行；实际更新还要检查 WHERE 条件、受影响行数和重新读取结果。重复字段作为条件可能匹配多行。",
        },
        {
          title: "普通字段会重复",
          text: "同名、同邮箱完全可能出现；主键的值不允许重复，也不允许为空。",
        },
        {
          title: "表之间的关联靠它",
          text: "订单表记录“属于哪个用户”时，存的就是用户表的主键，而不是姓名。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "主键保证唯一，不保证正确。出现两条看起来重复的数据时，先弄清为什么重复——可能是重复录入或迁移出错，而不是先删掉一条。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["database", "field", "database-write"],
    },
  ],
  en: {
    quote: "AI said to update this record by id. Where does that id come from?",
    tagline: "The field in a table used to uniquely identify each row",
    desc: "If two rows in a users table share an email, an update by email matches both; an update limited to primary key id = 7 identifies the target row. Check the matching count before writing and read the table again to confirm the other row stayed unchanged. A primary key can be one column or a group, and its value is unique and non-null.",
    learning: {
      assumes: "You have seen table data, or AI mentioning updating a record by id.",
      outcome:
        "Given a table, you can point to the column that uniquely identifies a row and explain why the others cannot.",
    },
    distinctions: [
      {
        label: "Index",
        text: "An index is a structure that speeds up lookups and does not guarantee uniqueness; a primary key guarantees uniqueness and usually has an index.",
      },
      {
        label: "Ordinary field",
        text: "Fields like name and email can contain duplicates; a primary key's values cannot repeat and cannot be empty.",
      },
    ],
    lessonPractice: {
      title:
        "You want to update someone's profile by email in a user table that has two identical emails. What is the problem?",
      options: [
        {
          id: "email-not-key",
          label:
            "This table has repeated emails; use its defined primary key id to identify the target row",
          correct: true,
          feedback:
            "Correct. Emails repeat in this table, so an email condition matches multiple rows; id is this table's designated primary key and identifies the target row.",
        },
        {
          id: "update-any",
          label: "Update any one of the rows; the impact is small",
          correct: false,
          feedback: "Editing the wrong row edits someone else's data; location must be unique.",
        },
        {
          id: "delete-dup",
          label: "Delete all duplicate-email records first and keep one",
          correct: false,
          feedback:
            "Deleting data is dangerous; find out why duplicates exist and decide to merge or fix, not delete.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Update this user record by primary key, not by email or name. Before updating, tell me how many rows match; if more than one, stop and explain before continuing. After the change, query the record again to confirm.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-pk">\n    <div class="aic-pk-table">\n      <span class="aic-pk-head"><b>id</b><i>Name</i><i>Email</i></span>\n      <span class="aic-pk-row on"><b>7</b><i>Alex</i><i>alex@example.com</i></span>\n      <span class="aic-pk-row"><b>8</b><i>Alex</i><i>alex@example.com</i></span>\n    </div>\n    <div class="aic-foot">id identifies one row; email cannot</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Which column uniquely identifies a row",
        visualKind: "primary-key",
        example: {
          label: "Locate and verify a row in a users table",
          steps: [
            {
              id: "table-before",
              label: "Read the full table first",
              caption:
                "Two accounts in this users table happen to share an email. Their primary keys, id values, differ, so each can identify one row; email is not this table’s primary key.",
              demo: "<div class='record-content'><table class='record-table'><caption>users · before update</caption><thead><tr><th>id</th><th>name</th><th>email</th><th>city</th></tr></thead><tbody><tr><td><mark>7</mark></td><td>Lin</td><td>lin@example.com</td><td>Hangzhou</td></tr><tr><td>8</td><td>Lin Xiao</td><td>lin@example.com</td><td>Suzhou</td></tr><tr><td>9</td><td>Chen Yu</td><td>chen@example.com</td><td>Xiamen</td></tr></tbody></table></div>",
            },
            {
              id: "ambiguous-update",
              label: "Update by the duplicate email",
              caption:
                "An update condition using this email matches two rows. Check the matching row count before writing; do not assume that email is unique.",
              demo: "<div class='record-content'><div class='record-header'><strong>UPDATE users SET city = 'Hangzhou'</strong><span class='record-status is-error'>WHERE email = lin@example.com</span></div><div class='record-row'><span>Matches</span><strong>id 7 and id 8 · 2 rows</strong></div><div class='record-row'><span>Risk</span><strong>Both people's records may change</strong></div><div class='record-log'>Check: SELECT id FROM users WHERE email = 'lin@example.com';\nResult: 7, 8 · stop and narrow the condition</div></div>",
            },
            {
              id: "targeted-update",
              label: "Update by primary key and recheck",
              caption:
                "After limiting the condition to id = 7, check affected rows and read the table again: id 7 changes city, while id 8 stays the same. A primary key uniquely identifies a row, but still verify the actual condition and result.",
              demo: "<div class='record-content'><div class='record-header'><strong>users · verify after update</strong><span class='record-status is-success'>WHERE id = 7 · 1 matched row</span></div><table class='record-table'><caption>Read the affected rows again</caption><thead><tr><th>id</th><th>email</th><th>city</th></tr></thead><tbody><tr><td><mark>7</mark></td><td>lin@example.com</td><td><mark>Shanghai</mark></td></tr><tr><td>8</td><td>lin@example.com</td><td>Suzhou</td></tr></tbody></table><div class='record-status is-success'>id 8 was not changed</div></div>",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Why a primary key must be unique",
        items: [
          {
            title: "Locate one row, not a batch",
            text: "A primary key uniquely identifies a row; still inspect the write condition, affected-row count, and read-back result. A repeated field can match multiple rows.",
          },
          {
            title: "Ordinary fields repeat",
            text: "Identical names and emails happen all the time; a primary key's values cannot repeat and cannot be empty.",
          },
          {
            title: "Tables link through it",
            text: "When an orders table records which user an order belongs to, it stores the users table's primary key, not the name.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A primary key guarantees uniqueness, not correctness. When two rows look duplicated, find out why first—duplicate entry or a migration error—rather than deleting one.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["database", "field", "database-write"],
      },
    ],
  },
  prerequisites: ["database"],
});
