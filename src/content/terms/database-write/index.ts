import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "database-write",
  name: "Database Write",
  cn: "写入数据库",
  cat: "数据库",
  tagline: "把新增或修改的数据写入数据库并完成提交。",
  desc: "例如用户点击保存资料后，后端执行写入并确认提交，刷新页面时才能从数据库读回新昵称。接口返回成功不一定证明写入已经完成；写入也不等于备份、复制到其他节点，或所有读取都立即可见。",
  demo: '<div style="max-width:560px;margin:0 auto;font-size:14px"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:140px"><b>保存请求</b><div style="margin-top:7px">nickname: 阿机</div></div><span>→</span><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:140px"><b>执行写入</b><div style="margin-top:7px">profiles.u_23</div></div><span>→</span><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:140px"><b style="color:var(--green)">提交后可读 ✓</b><div style="margin-top:7px">刷新仍显示“阿机”</div></div></div></div>',
  quote: "接口说保存成功，但刷新后昵称又没了；请确认这次修改真的写进数据库并提交了。",
  aliases: ["落库", "写库", "数据库写入", "数据持久化"],
  distinctions: [
    {
      targetId: "transaction",
      label: "事务",
      text: "{c:database-write} 关注单次数据持久化并提交是否完成；{c:transaction} 则把多个相关的写入与修改操作绑定为不可分割的整体。",
    },
  ],
  references: [
    {
      title: "INSERT",
      source: "PostgreSQL",
      url: "https://www.postgresql.org/docs/current/sql-insert.html",
      title_en: "INSERT",
    },
    {
      title: "COMMIT",
      source: "PostgreSQL",
      url: "https://www.postgresql.org/docs/current/sql-commit.html",
      title_en: "COMMIT",
    },
  ],
  learning: {
    assumes: "见过页面保存数据后需要刷新再次读取的流程。",
    outcome: "能区分页面提示成功和数据库写入完成，并用数据库记录与刷新结果一起验收。",
  },
  detailKind: "foundation-concept",
  lessonPractice: {
    title: "接口返回 200，但刷新后昵称仍是旧值。先用什么证据排查？",
    options: [
      {
        id: "db-and-read",
        label: "核对写入是否完成并提交，再查刷新请求读取的是否是同一条记录",
        feedback: "对。数据库记录能证明是否写入，刷新查询目标能证明页面是否读回了同一条数据。",
        correct: true,
      },
      {
        id: "local-state",
        label: "只把保存按钮后的本地昵称改成新值，让页面先看起来正确",
        feedback: "这只能改变当前页面，刷新后仍要依赖真实写入，无法证明数据库有新值。",
      },
      {
        id: "delay-response",
        label: "把成功响应延迟几秒，再刷新观察旧值是否偶尔消失",
        feedback: "延迟不能证明写入是否完成，也不能找出查询错记录、未提交或写入失败的原因。",
      },
    ],
    en: {
      title:
        "The API returns 200, but refreshing the page still shows the old nickname. What evidence should you check first?",
      options: [
        {
          id: "db-and-read",
          label:
            "Verify the write and commit completed, then check whether refresh reads the same record",
          feedback:
            "Correct. The database record proves whether the write happened, and the refresh target proves the page requested that same data.",
          correct: true,
        },
        {
          id: "local-state",
          label:
            "Only update the local nickname after clicking save so the page looks correct first",
          feedback:
            "That changes only the current page; refresh still depends on a real write and proves nothing about the database.",
        },
        {
          id: "delay-response",
          label:
            "Delay the success response for a few seconds and see whether refresh sometimes changes",
          feedback:
            "A delay proves neither that writing finished nor whether the read used the wrong record or an uncommitted value.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "页面收到 200 但刷新后昵称恢复旧值。请沿着请求检查权限校验、数据库写入、提交完成和返回时机，并确认刷新查询的是同一条记录。修好后保存一次、刷新一次，再直接核对数据库记录和接口响应；不要只改本地状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The API returns 200 but the old nickname returns after refresh. Trace validation, the database write, commit completion, and response timing, and confirm refresh reads the same record. Fix it, save once, refresh once, and inspect both the database row and API response; do not only change local state.",
    },
  },
  modules: [
    {
      type: "concept-visual",
      title: "页面说保存成功，怎样确认数据真的写进去了？",
      visualKind: "database-write",
    },
    {
      type: "plain-explanation",
      title: "这个案例怎样从失败变成可验收结果",
      items: [
        {
          title: "问题与关键机制",
          text: "页面提前显示保存成功不能证明数据库已完成写入；在检查输入与权限后，执行目标记录写入并等待提交完成，再把实际结果返回页面。",
        },
        {
          title: "怎样观察改善",
          text: "写入完成后再返回成功，失败时返回具体原因，不能用提前更新的本地状态冒充成功。刷新页面后，用同一个标识查询并显示刚才保存的昵称。",
        },
        {
          title: "发布成绩也要确认写入",
          text: "老师发布成绩后，要确认成绩记录已写入并提交；重新打开学生成绩页仍能读到新分数，才证明写入完成。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "写入数据库不等于备份、复制到所有节点或所有读取立刻可见；这些是另外的可靠性与数据分发问题。",
    },
  ],
  en: {
    quote:
      "The API says saved, but the nickname returns to its old value after refresh. Confirm the write really committed.",
    tagline: "Writing new or updated data to a database and committing the change",
    desc: "After a user changes a nickname, the backend must complete and confirm the database write so refresh can read it back. A successful response alone does not prove that, and a write is not the same as backup, replication, or immediate visibility everywhere.",
    demo: '<div style="max-width:560px;margin:0 auto;font-size:14px"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:140px"><b>Save request</b><div style="margin-top:7px">nickname: Aji</div></div><span>→</span><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:140px"><b>Execute write</b><div style="margin-top:7px">profiles.u_23</div></div><span>→</span><div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg);flex:1;min-width:140px"><b style="color:var(--green)">Readable after commit ✓</b><div style="margin-top:7px">Refresh still shows “Aji”</div></div></div></div>',
    learning: {
      assumes: "You have used a page that saves data and reads it again after refresh.",
      outcome:
        "You can distinguish a success message from a completed database write and verify both the record and the refresh read.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "The page says saved. How do you verify the data was really written?",
        visualKind: "database-write",
      },
      {
        type: "plain-explanation",
        title: "How the case moves from failure to a verifiable result",
        items: [
          {
            title: "Problem and key mechanism",
            text: "A page showing save success early does not prove the database write completed; after checking input and permission, write the target record and wait for commit before returning the actual result.",
          },
          {
            title: "How to observe the improvement",
            text: "Return success only after the write completes, or return the specific failure instead of relying on early local state. After refresh, query with the same id and show the saved nickname.",
          },
          {
            title: "Publishing grades also requires a confirmed write",
            text: "After a teacher publishes a grade, the grade record must be written and committed. Reopening the student's grade page and reading the new score confirms the write completed.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "Writing to a database is not the same as backing up, replicating to every node, or making every read immediately see the value.",
      },
    ],
    distinctions: [
      {
        targetId: "transaction",
        label: "Transaction",
        text: "{c:database-write} focuses on single data persistence and commits; a {c:transaction} groups multiple writes into an indivisible commit or rollback boundary.",
      },
    ],
  },
});
