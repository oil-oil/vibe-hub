import { useState } from "react";
import {
  BrowserPane,
  CodeLine,
  Editor,
  SceneControls,
  Terminal,
  VisualStage,
} from "./shared-runtime";

function TechStackVisual() {
  const [step, setStep] = useState(0);
  const labels = ["写交互", "安排页面", "控制外观", "启动上线"];
  const files = ["components/task.tsx", "app/page.tsx", "styles/task.css", "package.json"];
  return (
    <VisualStage
      label="技术栈分工图解"
      className="stack-workbench"
      onPrevious={() => setStep(Math.max(0, step - 1))}
      onNext={() => setStep(Math.min(3, step + 1))}
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="workbench-grid three-region">
        <div className="project-tree" aria-label="项目文件">
          <strong>todo-app</strong>
          {files.map((file, index) => (
            <span className={step === index ? "active" : ""} key={file}>
              ⌁ {file}
            </span>
          ))}
        </div>
        <Editor filename={files[step]!}>
          {step === 0 && (
            <>
              <CodeLine n="1" active>
                {"const [tasks, setTasks] = useState([])"}
              </CodeLine>
              <CodeLine n="2">{'onClick={() => addTask("买牛奶")}'}</CodeLine>
            </>
          )}
          {step === 1 && (
            <>
              <CodeLine n="1" active>
                {"export default function Page() {"}
              </CodeLine>
              <CodeLine n="2">{"  return <TaskList />"}</CodeLine>
              <CodeLine n="3">{"}"}</CodeLine>
            </>
          )}
          {step === 2 && (
            <>
              <CodeLine n="1" active>
                {".task { padding: 12px; border-radius: 10px; }"}
              </CodeLine>
              <CodeLine n="2">{".addButton { color: white; }"}</CodeLine>
            </>
          )}
          {step === 3 && (
            <>
              <CodeLine n="1" active>
                {'"scripts": { "start": "next start" }'}
              </CodeLine>
              <CodeLine n="2">{'"dependencies": { ... }'}</CodeLine>
            </>
          )}
        </Editor>
        <BrowserPane url={step === 3 ? "todo.example.com" : "localhost:3000"}>
          <div className="todo-preview">
            <b>今天要做</b>
            <span>○ 买牛奶</span>
            <button type="button">新增任务</button>
          </div>
          <small className="visual-callout">
            {
              [
                "语言写下点击后要做什么",
                "框架按文件位置找到页面",
                "样式和组件决定长什么样",
                "运行命令让别人能打开",
              ][step]
            }
          </small>
        </BrowserPane>
      </div>
    </VisualStage>
  );
}

function JavaScriptVisual() {
  const [result, setResult] = useState("idle");
  const status =
    result === "idle"
      ? "还没有点击"
      : result === "loading"
        ? "正在请求 /api/task/1"
        : result === "success"
          ? "收到：done = true"
          : "网络失败：请重试";
  return (
    <VisualStage label="JavaScript 点击更新页面图解" className="js-workbench">
      <div className="workbench-grid two-region">
        <Editor filename="task.js">
          <CodeLine n="1" active={result === "idle"}>
            {'button.addEventListener("click", async () => {'}
          </CodeLine>
          <CodeLine n="2" active={result === "loading"}>
            {'  const task = await fetch("/api/task/1")'}
          </CodeLine>
          <CodeLine n="3" active={result === "success"}>
            {'  row.textContent = task.done ? "已完成" : "未完成"'}
          </CodeLine>
          <CodeLine n="4" error={result === "error"}>
            {"})"}
          </CodeLine>
        </Editor>
        <BrowserPane status={status}>
          <div className={`task-row ${result === "success" ? "done" : ""}`}>
            <span>{result === "success" ? "✓" : "○"}</span>
            <b>整理会议笔记</b>
            <button type="button" onClick={() => setResult("loading")}>
              完成
            </button>
          </div>
          <div className="scene-controls compact">
            <button type="button" onClick={() => setResult("success")}>
              返回成功
            </button>
            <button type="button" onClick={() => setResult("error")}>
              模拟失败
            </button>
            <button type="button" onClick={() => setResult("idle")}>
              重置
            </button>
          </div>
        </BrowserPane>
      </div>
    </VisualStage>
  );
}

function TypeScriptVisual() {
  const [fixed, setFixed] = useState(false);
  const field = fixed ? "name" : "nmae";
  return (
    <VisualStage label="JavaScript 和 TypeScript 同一拼写错误对比" className="ts-compare">
      <div className="compare-heading">
        <span>同一个任务：显示用户姓名</span>
        <button type="button" onClick={() => setFixed((value) => !value)}>
          {fixed ? "重新拼错" : "把 nmae 改成 name"}
        </button>
      </div>
      <div className="same-task-compare">
        <div>
          <Editor filename="profile.js" tone="js-file">
            <CodeLine n="1">{'const user = { name: "小林" }'}</CodeLine>
            <CodeLine n="2">{`title.textContent = user.${field}`}</CodeLine>
          </Editor>
          <div className={`run-result ${fixed ? "ok" : "bad"}`}>
            <small>运行网页后</small>
            <strong>{fixed ? "小林" : "undefined"}</strong>
          </div>
        </div>
        <div>
          <Editor filename="profile.ts" tone="ts-file">
            <CodeLine n="1">{'const user: User = { name: "小林" }'}</CodeLine>
            <CodeLine n="2" error={!fixed}>{`title.textContent = user.${field}`}</CodeLine>
          </Editor>
          <div className={`type-result ${fixed ? "ok" : "bad"}`}>
            <small>{fixed ? "✓ 检查通过，可以运行" : "运行前就停在这里"}</small>
            <strong>{fixed ? "没有发现名称问题" : "User 里没有 nmae，你是想写 name 吗？"}</strong>
          </div>
        </div>
      </div>
      <p className="stage-conclusion">
        TypeScript 像写代码时的拼写检查；它能提前拦住这类错误，但不会替你判断业务对不对。
      </p>
    </VisualStage>
  );
}

function PythonVisual() {
  const [ran, setRan] = useState(false);
  return (
    <VisualStage label="Python 批量读取文件并生成汇总表图解" className="python-workbench">
      <div className="workbench-grid three-region">
        <div className="project-tree">
          <strong>notes</strong>
          <span>▤ 产品计划.md</span>
          <span>▤ 用户访谈.md</span>
          <span>▤ 发布清单.md</span>
          {ran && <span className="active">▦ summary.csv</span>}
        </div>
        <Editor filename="summarize.py">
          <CodeLine n="1" active={!ran}>
            for file in Path(&quot;notes&quot;).glob(&quot;*.md&quot;):
          </CodeLine>
          <CodeLine n="2"> title = file.read_text().splitlines()[0]</CodeLine>
          <CodeLine n="3" active={ran}>
            {" "}
            rows.append([file.name, title])
          </CodeLine>
          <CodeLine n="4" active={ran}>
            write_csv(&quot;summary.csv&quot;, rows)
          </CodeLine>
        </Editor>
        <Terminal>
          {ran
            ? "$ python summarize.py\n读取 3 个文件\n写入 summary.csv\n✓ 完成"
            : "$ python summarize.py\n等待运行…"}
        </Terminal>
      </div>
      <div className="scene-controls compact">
        <button type="button" onClick={() => setRan(true)}>
          在本机运行脚本
        </button>
        <button type="button" onClick={() => setRan(false)} disabled={!ran}>
          重置
        </button>
      </div>
    </VisualStage>
  );
}

function ReactVisual() {
  const [count, setCount] = useState(0);
  return (
    <VisualStage label="React 状态更新界面图解" className="react-workbench">
      <div className="workbench-grid two-region">
        <Editor filename="Counter.jsx">
          <CodeLine n="1" active>
            {"const [count, setCount] = useState(0)"}
          </CodeLine>
          <CodeLine n="2" active={count > 0}>
            {"<button onClick={() => setCount(count + 1)}>"}
          </CodeLine>
          <CodeLine n="3">{"  已加入 {count} 件"}</CodeLine>
          <CodeLine n="4">{"</button>"}</CodeLine>
        </Editor>
        <BrowserPane status={`状态里的 count 现在是 ${count}`}>
          <div className="shop-preview">
            <span>帆布包</span>
            <b>¥ 79</b>
            <button type="button" onClick={() => setCount((value) => value + 1)}>
              已加入 <strong>{count}</strong> 件
            </button>
          </div>
        </BrowserPane>
      </div>
      <p className="stage-conclusion">
        按钮读着 count；count 改了，React 就把这块按钮文字换成新值。
      </p>
    </VisualStage>
  );
}

function VueVisual() {
  const [count, setCount] = useState(0);
  return (
    <VisualStage label="Vue ref 和模板同步图解" className="vue-workbench">
      <div className="workbench-grid two-region">
        <Editor filename="Counter.vue">
          <CodeLine n="1" active>
            {"const count = ref(0)"}
          </CodeLine>
          <CodeLine n="2" active={count > 0}>
            {'<button @click="count++">'}
          </CodeLine>
          <CodeLine n="3">{"  已加入 {{ count }} 件"}</CodeLine>
          <CodeLine n="4">{"</button>"}</CodeLine>
        </Editor>
        <BrowserPane status={`ref 里的 count.value 现在是 ${count}`}>
          <div className="shop-preview vue">
            <span>帆布包</span>
            <b>¥ 79</b>
            <button type="button" onClick={() => setCount((value) => value + 1)}>
              已加入 <strong>{count}</strong> 件
            </button>
          </div>
        </BrowserPane>
      </div>
      <p className="stage-conclusion">
        模板里的 &#123;&#123; count &#125;&#125; 一直读着这个值；ref 变了，文字就同步变。
      </p>
    </VisualStage>
  );
}

function NextVisual() {
  const [route, setRoute] = useState(0);
  const isPosts = route === 1;
  return (
    <VisualStage label="Next.js 文件路由图解" className="next-workbench">
      <SceneControls
        items={["打开 /", "打开 /posts"]}
        value={route}
        onChange={setRoute}
        label="切换网址"
      />
      <div className="workbench-grid three-region">
        <div className="project-tree">
          <strong>app</strong>
          <span className={!isPosts ? "active" : ""}>⌁ page.tsx</span>
          <span className={isPosts ? "active" : ""}>⌄ posts</span>
          <span className={isPosts ? "active indent" : "indent"}>⌁ page.tsx</span>
        </div>
        <Terminal>
          {isPosts
            ? "$ GET /posts\n命中 app/posts/page.tsx\n服务器读取 3 篇文章\n✓ 生成页面"
            : "$ GET /\n命中 app/page.tsx\n✓ 生成首页"}
        </Terminal>
        <BrowserPane url={`example.com${isPosts ? "/posts" : "/"}`}>
          {isPosts ? (
            <div className="posts-preview">
              <b>最新文章</b>
              <span>怎么给按钮加状态</span>
              <span>一次请求发生了什么</span>
              <span>从本地到上线</span>
            </div>
          ) : (
            <div className="posts-preview">
              <b>欢迎回来</b>
              <span>从上方网址打开文章列表</span>
            </div>
          )}
        </BrowserPane>
      </div>
    </VisualStage>
  );
}

function TailwindVisual() {
  const [active, setActive] = useState([true, false, false]);
  const classes = ["p-6", "rounded-xl", "border"];
  const rules = ["padding: 24px", "border-radius: 12px", "border: 1px solid"];
  const toggle = (index: number) =>
    setActive((value) => value.map((item, itemIndex) => (itemIndex === index ? !item : item)));
  return (
    <VisualStage label="Tailwind 类名改变卡片外观图解" className="tailwind-workbench">
      <div className="tailwind-code-line">
        &lt;article class=&quot;
        {classes.map((item, index) => (
          <button
            type="button"
            className={active[index] ? "on" : ""}
            onClick={() => toggle(index)}
            key={item}
          >
            {item}
          </button>
        ))}
        &quot;&gt;
      </div>
      <div className="tailwind-result">
        <div className="computed-rules">
          {rules.map((rule, index) => (
            <span className={active[index] ? "on" : ""} key={rule}>
              {active[index] ? "✓" : "○"} {rule}
            </span>
          ))}
        </div>
        <div
          className={`tailwind-card ${active[0] ? "has-padding" : ""} ${active[1] ? "has-radius" : ""} ${active[2] ? "has-border" : ""}`}
        >
          <small>产品更新</small>
          <strong>新版本已经上线</strong>
          <p>点上面的类名，观察这张卡片哪一处改变。</p>
        </div>
      </div>
    </VisualStage>
  );
}

function ShadcnVisual() {
  const [step, setStep] = useState(0);
  const labels = ["添加前", "加入 Button", "改成圆角"];
  return (
    <VisualStage
      label="shadcn 组件代码进入项目图解"
      className="shadcn-workbench"
      onPrevious={() => setStep(Math.max(0, step - 1))}
      onNext={() => setStep(Math.min(2, step + 1))}
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="workbench-grid three-region">
        <Terminal>
          {step === 0
            ? "$ ls components/ui\n（还没有 Button）"
            : "$ npx shadcn@latest add button\n✓ 写入 components/ui/button.tsx"}
        </Terminal>
        <div className="project-and-code">
          <div className="project-tree">
            <strong>components / ui</strong>
            {step > 0 && <span className="active">⌁ button.tsx</span>}
          </div>
          {step > 0 && (
            <Editor filename="button.tsx">
              <CodeLine
                n="1"
                active={step === 2}
              >{`const styles = "${step === 2 ? "rounded-full" : "rounded-md"} px-4 py-2"`}</CodeLine>
              <CodeLine n="2">{"export function Button(...) { ... }"}</CodeLine>
            </Editor>
          )}
        </div>
        <BrowserPane>
          <div className="button-preview">
            <small>页面引用的是项目里的文件</small>
            <button type="button" className={step === 2 ? "pill" : ""}>
              {step === 0 ? "普通按钮" : "保存修改"}
            </button>
          </div>
        </BrowserPane>
      </div>
    </VisualStage>
  );
}

export const STACK_FRAMEWORK_VISUALS = {
  "tech-stack": TechStackVisual,
  javascript: JavaScriptVisual,
  typescript: TypeScriptVisual,
  python: PythonVisual,
  react: ReactVisual,
  vue: VueVisual,
  nextjs: NextVisual,
  "tailwind-css": TailwindVisual,
  "shadcn-ui": ShadcnVisual,
} as const;
