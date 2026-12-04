"use client";

import type { CSSProperties, Dispatch, KeyboardEvent, ReactNode, SetStateAction } from "react";

export type Locale = "zh" | "en";
export type VisualProps = { locale: Locale; index: number };
export type VisualData = { label: readonly string[]; tabs: readonly (readonly string[])[] };
export type CssVariables = CSSProperties & Record<`--${string}`, string>;

export const VISUALS = {
  component: {
    label: ["组件复用与同步修改图解", "Component reuse and synchronized change"],
    tabs: [
      ["发现重复", "Spot repetition"],
      ["抽成组件", "Create component"],
      ["改一处同步", "Update once"],
    ],
  },
  state: {
    label: ["表单状态变化图解", "Form state changes"],
    tabs: [
      ["默认", "Idle"],
      ["保存中", "Saving"],
      ["成功", "Success"],
      ["失败", "Error"],
    ],
  },
  port: {
    label: ["端口把请求送到不同服务的图解", "Ports route requests to different services"],
    tabs: [
      ["网页 :3000", "Web :3000"],
      ["API :8080", "API :8080"],
      ["数据库 :5432", "Database :5432"],
    ],
  },
  "box-model": {
    label: ["盒模型实际尺寸图解", "Actual box-model sizing"],
    tabs: [
      ["content-box", "content-box"],
      ["border-box", "border-box"],
    ],
  },
  overflow: {
    label: [
      "同一张限高内容卡的纵向溢出处理图解",
      "Vertical overflow modes on the same fixed-height content card",
    ],
    tabs: [
      ["visible", "visible"],
      ["hidden", "hidden"],
      ["auto", "auto"],
    ],
  },
  cors: {
    label: ["浏览器读取跨源响应的检查图解", "Browser cross-origin response check"],
    tabs: [
      ["请求到达 API", "Request reaches API"],
      ["响应头缺失", "Header missing"],
      ["来源被允许", "Origin allowed"],
    ],
  },
  "browser-storage": {
    label: ["浏览器草稿与跨设备数据范围图解", "Local draft and cross-device data scope"],
    tabs: [
      ["存到本机", "Save locally"],
      ["换到手机", "Open on phone"],
      ["提交到服务器", "Submit to server"],
    ],
  },
  seo: {
    label: ["页面从可发现到可能展示的图解", "From discoverable page to possible search result"],
    tabs: [
      ["页面可发现", "Discoverable"],
      ["可能被收录", "May be indexed"],
      ["匹配时展示", "Shown when relevant"],
    ],
  },
  redirect: {
    label: ["浏览器跟随重定向的图解", "Browser follows a redirect"],
    tabs: [
      ["请求旧地址", "Request old URL"],
      ["收到 301", "Receive 301"],
      ["打开新地址", "Open new URL"],
    ],
  },
  "ai-hallucination": {
    label: ["AI 说法核验工作台", "AI claim verification workspace"],
    tabs: [
      ["看见说法", "Spot the claim"],
      ["核对来源", "Check sources"],
      ["改正攻略", "Fix the guide"],
    ],
  },
  "chat-ui": {
    label: ["聊天界面的消息与请求状态图解", "Messages and request states in a chat UI"],
    tabs: [
      ["准备发送", "Ready"],
      ["正在生成", "Generating"],
      ["回答完成", "Complete"],
      ["发送失败", "Failed"],
    ],
  },
  "responsive-design": {
    label: ["同一页面在不同宽度下重排图解", "One page reflowing across widths"],
    tabs: [
      ["桌面 1440", "Desktop 1440"],
      ["平板 768", "Tablet 768"],
      ["手机 390", "Phone 390"],
    ],
  },
  search: {
    label: ["项目列表搜索图解", "Project list search"],
    tabs: [
      ["全部项目", "All projects"],
      ["输入“退款”", "Type “refund”"],
      ["显示匹配", "Show matches"],
    ],
  },
  filter: {
    label: ["任务表筛选图解", "Task table filtering"],
    tabs: [
      ["全部任务", "All tasks"],
      ["只看待处理", "Pending only"],
      ["再加本周", "Add this week"],
    ],
  },
  chart: {
    label: ["同一组订单数据从表格变成图表的图解", "The same order data as a table and chart"],
    tabs: [
      ["原始数据", "Raw data"],
      ["编码成柱形", "Encode as bars"],
      ["读出差异", "Read differences"],
    ],
  },
  "dark-mode": {
    label: ["同一设置页的主题状态图解", "Theme states on the same settings page"],
    tabs: [
      ["跟随系统", "Follow system"],
      ["浅色", "Light"],
      ["深色", "Dark"],
    ],
  },
  "design-token": {
    label: ["一个颜色令牌同步更新多个组件的图解", "One color token updating several components"],
    tabs: [
      ["共同引用", "Shared source"],
      ["修改令牌", "Edit token"],
      ["组件同步", "Components update"],
    ],
  },
};

export function t(value: string | readonly string[], locale: Locale): string {
  return typeof value === "string" ? value : (value[locale === "en" ? 1 : 0] ?? "");
}

export function Stage({
  kind,
  data,
  locale,
  index,
  setIndex,
  children,
}: {
  kind: string;
  data: VisualData;
  locale: Locale;
  index: number;
  setIndex: Dispatch<SetStateAction<number>>;
  children: ReactNode;
}) {
  const label = t(data.label, locale);
  const move = (delta: number) =>
    setIndex(Math.max(0, Math.min(data.tabs.length - 1, index + delta)));
  return (
    <div
      className={`interactive-demo concept-stage foundation-stage visual-${kind}`}
      tabIndex={0}
      aria-label={`${label}${locale === "en" ? ". Use left and right arrow keys to change state." : "，可用左右方向键切换状态。"}`}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        event.stopPropagation();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        className="scene-controls"
        role="group"
        aria-label={locale === "en" ? "Change visual state" : "切换图解状态"}
      >
        {data.tabs.map((tab, tabIndex) => (
          <button
            type="button"
            className={index === tabIndex ? "on" : ""}
            aria-pressed={index === tabIndex}
            onClick={() => setIndex(tabIndex)}
            key={t(tab, locale)}
          >
            {t(tab, locale)}
          </button>
        ))}
      </div>
      <div className="foundation-evidence">{children}</div>
    </div>
  );
}

export function ProductCard({ locale, changed = false }: { locale: Locale; changed?: boolean }) {
  return (
    <article className="product-card-instance">
      <div className="product-photo">
        <span>WAVE</span>
      </div>
      <small>{locale === "en" ? "Noise-cancelling headphones" : "降噪耳机"}</small>
      <strong>¥ 899</strong>
      <button type="button">
        {changed
          ? locale === "en"
            ? "Add to list"
            : "加入清单"
          : locale === "en"
            ? "Save"
            : "收藏"}
      </button>
    </article>
  );
}
