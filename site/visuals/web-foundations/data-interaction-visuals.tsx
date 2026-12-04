"use client";

import { useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import { text, useLocale } from "./shared";

export function CrudVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "创建 Create", "Create"),
    text(locale, "读取 Read", "Read"),
    text(locale, "更新 Update", "Update"),
    text(locale, "删除 Delete", "Delete"),
  ];
  const rows = [
    { client: "星辰咖啡", amount: "¥ 12,000", status: "已成交" },
    { client: "拾光书店", amount: "¥ 8,500", status: "跟进中" },
    ...(step === 0
      ? [{ client: "山野民宿", amount: "¥ 15,000", status: "跟进中", isNew: true }]
      : []),
    ...(step >= 3
      ? [{ client: "拾光书店", amount: "¥ 8,500", status: "跟进中", isGone: true }]
      : []),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "同一张报价列表，四种操作各自动了哪里",
        "One quote list—what each operation touches",
      )}
      className="wf-stage wf-crud-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-crud-table step-${step}`}>
        <div className="wf-crud-head">
          <span>{text(locale, "客户", "Client")}</span>
          <span>{text(locale, "金额", "Amount")}</span>
          <span>{text(locale, "状态", "Status")}</span>
        </div>
        {rows.map((row) => (
          <div
            key={row.client}
            className={row.isNew ? "is-new" : row.isGone ? "is-gone" : undefined}
          >
            <span>{row.client}</span>
            <span>
              {row.isGone ? (
                <>
                  <del>¥ 8,500</del>
                  <b>{text(locale, "已删除", "deleted")}</b>
                </>
              ) : row.client === "星辰咖啡" && step === 2 ? (
                <>
                  <del>¥ 12,000</del>
                  <b className="is-updated">¥ 13,200</b>
                </>
              ) : (
                row.amount
              )}
            </span>
            <span>{row.status}</span>
          </div>
        ))}
        {step === 1 ? (
          <div className="wf-crud-reading">
            {text(locale, "正在读取全部记录", "reading all records")}
          </div>
        ) : null}
      </div>
      <div className="wf-crud-result">
        <strong>
          {step === 0
            ? text(locale, "创建：列表多出一条新记录", "Create: one new record appears")
            : step === 1
              ? text(locale, "读取：把记录摆出来看", "Read: show the records")
              : step === 2
                ? text(
                    locale,
                    "更新：改已有记录里的信息",
                    "Update: change info in an existing record",
                  )
                : text(locale, "删除：移除一整条记录", "Delete: remove a whole record")}
        </strong>
        <small>
          {text(
            locale,
            "导出报表、统计图表是这四种之外的扩展功能。",
            "Exports and charts are extra features beyond these four.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function FieldVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "客户名", "Client name"),
    text(locale, "金额", "Amount"),
    text(locale, "日期", "Date"),
    text(locale, "状态", "Status"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "表单里填的每一项，都变成记录里的一个字段",
        "Each form item becomes one field in the record",
      )}
      className="wf-stage wf-field-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-field-map step-${step}`}>
        <div className="wf-field-form">
          <small>{text(locale, "新建报价表单", "New quote form")}</small>
          {[
            { label: text(locale, "客户名", "Client name"), value: "星辰咖啡" },
            { label: text(locale, "金额", "Amount"), value: "¥ 12,000" },
            { label: text(locale, "日期", "Date"), value: "2026-03-12" },
            {
              label: text(locale, "状态", "Status"),
              value: text(locale, "跟进中", "Following up"),
            },
          ].map((item, index) => (
            <label key={item.label} className={step === index ? "is-active" : undefined}>
              <small>{item.label}</small>
              <b>{item.value}</b>
            </label>
          ))}
        </div>
        <span aria-hidden="true">→</span>
        <div className="wf-field-record">
          <small>{text(locale, "保存后的记录", "The saved record")}</small>
          {[
            [text(locale, "客户名", "client_name"), "星辰咖啡"],
            [text(locale, "金额", "amount"), "¥ 12,000"],
            [text(locale, "日期", "date"), "2026-03-12"],
            [text(locale, "状态", "status"), text(locale, "跟进中", "following_up")],
          ].map(([name, value], index) => (
            <div key={name} className={step === index ? "is-active" : undefined}>
              <small>{name}</small>
              <b>{value}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(
            locale,
            "字段是信息本身；输入框只是填写它的控件",
            "The field is the information; the input is just the control",
          )}
        </strong>
        <small>
          {text(
            locale,
            "清单里有四个字段，表单就只有四项要填。",
            "Four fields on the list means the form asks for exactly four things.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function DataTypeVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "金额存成文字", "Amount as text"),
    text(locale, "金额存成数字", "Amount as number"),
    text(locale, "日期存成文字 vs 日期类型", "Date as text vs date"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "金额字段是数字还是文字，差别在哪",
        "What changes when the amount field is a number versus text",
      )}
      className="wf-stage wf-dtype-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-dtype-demo step-${step}`}>
        <div className="wf-dtype-field">
          <small>{text(locale, "金额字段", "Amount field")}</small>
          {step === 0 ? (
            <>
              <code>¥1,2o0 元</code>
              <em className="is-bad">
                {text(locale, "求和失败：混进了字母 o", "Sum fails: the letter o slipped in")}
              </em>
            </>
          ) : (
            <>
              <b>1200</b>
              <em className="is-ok">
                {text(
                  locale,
                  "数字键盘输入，三条记录合计 ¥ 33,500",
                  "Numeric input; three records total ¥33,500",
                )}
              </em>
            </>
          )}
        </div>
        <div className="wf-dtype-field">
          <small>{text(locale, "日期字段", "Date field")}</small>
          {step === 2 ? (
            <>
              <b>2026-03-12</b>
              <em className="is-ok">
                {text(
                  locale,
                  "日期选择器输入，按时间排序正确",
                  "Date picker input; chronological sorting works",
                )}
              </em>
            </>
          ) : (
            <>
              <code>3月12号 下午</code>
              <em className="is-bad">
                {text(locale, "文字没法排序，格式各写各的", "Text cannot sort and formats drift")}
              </em>
            </>
          )}
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(
            locale,
            "判断标准：以后要不要对它做计算或排序",
            "The test: will you compute or sort on it later",
          )}
        </strong>
        <small>
          {text(
            locale,
            "手机号像数字但不需要求和，用文字类型反而省事。",
            "A phone number looks numeric but is never summed—text serves better.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function SortVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "默认：按日期", "Default: by date"),
    text(locale, "金额降序", "Amount ↓"),
    text(locale, "金额升序", "Amount ↑"),
  ];
  const rows = [
    { client: "星辰咖啡", amount: 12000, date: "03-12" },
    { client: "拾光书店", amount: 8500, date: "03-15" },
    { client: "山野民宿", amount: 15000, date: "03-08" },
  ];
  const sorted =
    step === 0
      ? [...rows].sort((a, b) => b.date.localeCompare(a.date))
      : step === 1
        ? [...rows].sort((a, b) => b.amount - a.amount)
        : [...rows].sort((a, b) => a.amount - b.amount);
  return (
    <VisualStage
      label={text(
        locale,
        "点一下「金额」列头——记录一条不少，只是换了位置",
        "Tap the amount header—every record stays, only the order changes",
      )}
      className="wf-stage wf-sort-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-sort-table step-${step}`}>
        <div className="wf-sort-head">
          <span>{text(locale, "客户", "Client")}</span>
          <span className={step > 0 ? "is-active" : undefined}>
            {text(locale, "金额", "Amount")}
            <i>{step === 1 ? "↓" : step === 2 ? "↑" : ""}</i>
          </span>
          <span className={step === 0 ? "is-active" : undefined}>
            {text(locale, "日期", "Date")}
            <i>{step === 0 ? "↓" : ""}</i>
          </span>
        </div>
        {sorted.map((row) => (
          <div key={row.client}>
            <span>{row.client}</span>
            <span>¥ {row.amount.toLocaleString()}</span>
            <span>{row.date}</span>
          </div>
        ))}
      </div>
      <div className="wf-crud-result">
        <strong>
          {step === 0
            ? text(
                locale,
                "排序只换先后，三条记录都在",
                "Sorting only reorders—all three records stay",
              )
            : text(
                locale,
                "金额大的排到前面，数量还是三条",
                "Largest amounts move up—still three records",
              )}
        </strong>
        <small>
          {text(
            locale,
            "筛选是把不要的藏起来、列表变短；排序一条也不少。",
            "Filtering hides records and shortens the list; sorting loses none.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function ImportExportVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "工具里的列表", "List in the tool"),
    text(locale, "导出成文件", "Export to a file"),
    text(locale, "别的软件打开", "Opened elsewhere"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "导出：数据变成文件；导入反过来",
        "Export: data becomes a file; import reverses it",
      )}
      className="wf-stage wf-io-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-io-flow step-${step}`}>
        <div className={step === 0 ? "on" : ""}>
          <small>{text(locale, "报价列表 · 200 条", "Quote list · 200")}</small>
          <div className="wf-io-table">
            <b>{text(locale, "客户 · 金额 · 日期 · 状态", "Client · Amount · Date · Status")}</b>
            <i>···</i>
            <i>···</i>
            <i>···</i>
          </div>
        </div>
        <span>→</span>
        <div className={step === 1 ? "on" : ""}>
          <small>{text(locale, "导出", "Export")}</small>
          <div className="wf-io-file">
            <b>报价.csv</b>
            <span>{text(locale, "UTF-8 · Excel 可开", "UTF-8 · opens in Excel")}</span>
          </div>
        </div>
        <span>→</span>
        <div className={step === 2 ? "on" : ""}>
          <small>{text(locale, "Excel 打开", "In Excel")}</small>
          <div className="wf-io-table is-excel">
            <b>A</b>
            <b>B</b>
            <b>C</b>
            <b>D</b>
          </div>
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(
            locale,
            "拿到的是数据文件本身，不是链接",
            "You get the data file itself, not a link",
          )}
        </strong>
        <small>
          {text(
            locale,
            "导入是反方向：把文件一行行变回记录。",
            "Import runs the other way: each file row becomes a record.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function PlaceholderVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "空着时", "Empty"),
    text(locale, "开始输入", "Typing"),
    text(locale, "只做占位没做标签", "Placeholder-only"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "输入框空着、正在打字、只做占位——三种情况",
        "Empty, typing, and placeholder-only—three cases",
      )}
      className="wf-stage wf-ph-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-ph-demo step-${step}`}>
        <div className="wf-ph-form">
          <small>
            {text(locale, "有标签 + 有占位（正确做法）", "Label + placeholder (correct)")}
          </small>
          <div className="wf-ph-field">
            <label>{text(locale, "邮箱", "Email")}</label>
            <div className="wf-ph-box">
              {step === 0 ? <i>you@example.com</i> : <b>linxia@example.com</b>}
            </div>
          </div>
          <span>
            {step === 0
              ? text(locale, "灰色示例在示范格式", "Gray example shows the format")
              : text(
                  locale,
                  "占位消失，标签还在说这是邮箱",
                  "Placeholder gone, label still says Email",
                )}
          </span>
        </div>
        <div className="wf-ph-form is-bad">
          <small>{text(locale, "只有占位、没有标签", "Placeholder only, no label")}</small>
          <div className="wf-ph-box">
            {step < 2 ? <i>you@example.com</i> : <b>linxia@example.com</b>}
          </div>
          <span>
            {step < 2
              ? text(locale, "看起来还行……", "Looks fine…")
              : text(
                  locale,
                  "输入之后：这是什么框来着？",
                  "After typing: what was this box again?",
                )}
          </span>
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(
            locale,
            "标签一直在，占位只负责开场",
            "The label stays; the placeholder only opens",
          )}
        </strong>
        <small>
          {text(
            locale,
            "占位文字不能代替标签，也不能承载「必填」规则。",
            'Placeholder text cannot replace the label or carry "required" rules.',
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function UndoVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "输入了一条报价", "A quote is entered"),
    text(locale, "误删", "Deleted by mistake"),
    text(locale, "Ctrl+Z 撤销", "Ctrl+Z undo"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "撤销恢复的是动手之前的样子，不是重做一遍",
        "Undo restores the before-state, not a redo",
      )}
      className="wf-stage wf-undo-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-undo-demo step-${step}`}>
        <div className="wf-undo-table">
          <div className="wf-crud-head">
            <span>{text(locale, "客户", "Client")}</span>
            <span>{text(locale, "金额", "Amount")}</span>
          </div>
          <div>
            <span>{text(locale, "星辰咖啡", "Star Coffee")}</span>
            <span>¥ 12,000</span>
          </div>
          {step !== 1 ? (
            <div className={step === 2 ? "is-restored" : undefined}>
              <span>{text(locale, "山野民宿", "Hillside Inn")}</span>
              <span>¥ 15,000</span>
            </div>
          ) : (
            <div className="is-gone">
              <span>
                <del>{text(locale, "山野民宿", "Hillside Inn")}</del>
              </span>
              <span>
                <del>¥ 15,000</del>
                <b>{text(locale, "已删除", "deleted")}</b>
              </span>
            </div>
          )}
        </div>
        <div className="wf-undo-keys">
          <kbd className={step === 2 ? "is-active" : undefined}>Ctrl + Z</kbd>
          <small>
            {step === 2
              ? text(
                  locale,
                  "撤销生效：记录原样回来，连日期都没变",
                  "Undo works: the row returns exactly, date included",
                )
              : text(
                  locale,
                  "撤销只退最近几步，刷新后就没了",
                  "Undo covers recent steps only; refresh clears history",
                )}
          </small>
        </div>
      </div>
    </VisualStage>
  );
}
