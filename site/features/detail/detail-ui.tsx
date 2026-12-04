"use client";

import { useEffect, useState } from "react";
import type { AppEntry, DetailMarkdownOptions, UiStrings } from "../../app-types";
import type { ConceptEntry, FlowEntry } from "../../../src/content/model/types.ts";
import { flowLessonMarkdown } from "../../detail-markdown.ts";

export function isFlowEntry(entry: AppEntry): entry is AppEntry & FlowEntry {
  return entry.detailTemplate === "flow";
}

export function isConceptEntry(entry: AppEntry): entry is AppEntry & ConceptEntry {
  return Boolean(entry.detailKind && entry.detailKind !== "component");
}

export function CheckIcon({ className = "" }) {
  return (
    <svg
      className={`ui-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="m5 12.5 4.2 4.2L19 7" />
    </svg>
  );
}

export function CloseIcon({ className = "" }) {
  return (
    <svg
      className={`ui-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M7 7l10 10M17 7 7 17" />
    </svg>
  );
}

export function CopyIcon({ className = "" }) {
  return (
    <svg
      className={`ui-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="8" y="8" width="11" height="11" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

export function ArrowLeftIcon() {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 12H5m6-6-6 6 6 6" />
    </svg>
  );
}

const MARKDOWN_SKIP_SELECTOR = [
  ".dh-demo",
  ".anat-stage",
  ".variant-demo",
  ".scene-shot",
  ".mk",
  ".concept-practice-page",
  ".prompt-copy",
  ".prompt-lang-toggle",
  ".agent-prompt-card-actions",
  ".agent-prompt-skill-bar",
  ".agent-prompt-pane.is-avoid",
  ".pronunciation-button",
  ".oil-ui-pro-recommendation",
  ".oss-banner",
  "[aria-hidden='true']",
].join(",");

function markdownInline(node: Node | null): string {
  if (!node) return "";
  if (node.nodeType === Node.TEXT_NODE) return String(node.nodeValue || "").replace(/\s+/g, " ");
  if (!(node instanceof Element) || node.matches(MARKDOWN_SKIP_SELECTOR)) return "";

  const tag = node.tagName.toLowerCase();
  const content = [...node.childNodes].map(markdownInline).join("").trim();
  if (!content && tag !== "br") return "";
  if (tag === "br") return "\n";
  if (tag === "a") {
    const href = node.getAttribute("href");
    return href ? `[${content}](${href})` : content;
  }
  if (tag === "strong" || tag === "b") return `**${content}**`;
  if (tag === "code") return `\`${content.replace(/`/g, "\\`")}\``;
  if (tag === "em") return `*${content}*`;
  return content;
}

function markdownBlock(node: Node | null): string {
  if (!node) return "";
  if (node.nodeType === Node.TEXT_NODE) return String(node.nodeValue || "").trim();
  if (!(node instanceof Element) || node.matches(MARKDOWN_SKIP_SELECTOR)) return "";

  const tag = node.tagName.toLowerCase();
  const classList = node.classList;
  const inline = () => markdownInline(node).trim();

  if (/^h[1-6]$/.test(tag)) {
    const level = tag === "h1" ? 1 : Math.max(2, Number(tag.slice(1)));
    const secondary = node.querySelector(":scope > span")?.textContent?.trim();
    const primary = [...node.childNodes]
      .filter((child) => child.nodeType === Node.TEXT_NODE)
      .map((child) => child.nodeValue?.trim() || "")
      .filter(Boolean)
      .join(" ");
    const title = primary ? [primary, secondary].filter(Boolean).join(" ") : inline();
    return `${"#".repeat(level)} ${title}`;
  }
  if (classList.contains("section-title")) return `## ${inline()}`;
  if (classList.contains("agent-prompt-card")) {
    const title = node.querySelector(".agent-prompt-card-title")?.textContent?.trim();
    const code = node.querySelector(".agent-prompt-code")?.textContent?.trim();
    const quote = node.querySelector(".agent-prompt-quote")?.textContent?.trim();
    const body = code
      ? `\`\`\`\n${code}\n\`\`\``
      : quote
        ? quote
            .split("\n")
            .map((line) => `> ${line.trim()}`)
            .join("\n")
        : "";
    return [title ? `## ${title}` : "", body].filter(Boolean).join("\n\n");
  }
  if (classList.contains("dh-quote")) {
    const label = node.querySelector(".dh-quote-label")?.textContent?.trim();
    const quote = node.querySelector(".dh-quote-text")?.textContent?.trim();
    return [label ? `> **${label}**` : "", quote ? `> ${quote}` : ""].filter(Boolean).join("\n");
  }
  if (classList.contains("usage-box")) {
    const title = node.querySelector("h3")?.textContent?.trim();
    const items = [...node.querySelectorAll(":scope > ul > li")]
      .map((item) => {
        const textNode = item.querySelector(":scope > .usage-text") || item;
        return `- ${markdownInline(textNode).trim()}`;
      })
      .filter((item) => item !== "- ");
    return [title ? `## ${title}` : "", ...items].filter(Boolean).join("\n");
  }
  if (classList.contains("anat-part")) {
    const mainName = node.querySelector(".pn")?.textContent?.trim();
    const secondaryName = node.querySelector(".pe")?.textContent?.trim();
    const name = [mainName, secondaryName].filter(Boolean).join(" ");
    const description = node.querySelector(".pd")
      ? markdownInline(node.querySelector(".pd")).trim()
      : "";
    return [name ? `### ${name}` : "", description].filter(Boolean).join("\n\n");
  }
  if (classList.contains("variant-card")) {
    const nameNode = node.querySelector(".variant-name");
    const secondaryName = nameNode?.querySelector(":scope > span")?.textContent?.trim();
    const mainName = nameNode
      ? [...nameNode.childNodes]
          .filter((child) => child.nodeType === Node.TEXT_NODE)
          .map((child) => child.nodeValue?.trim() || "")
          .filter(Boolean)
          .join(" ")
      : "";
    const name = [mainName, secondaryName].filter(Boolean).join(" ");
    const description = node.querySelector(".variant-when")
      ? markdownInline(node.querySelector(".variant-when")).trim()
      : "";
    return [name ? `### ${name}` : "", description].filter(Boolean).join("\n\n");
  }
  if (classList.contains("scene-item")) {
    const name = node.querySelector(".scene-cap")?.textContent?.trim();
    return name ? `### ${name}` : "";
  }
  if (classList.contains("reference-list")) {
    return [...node.querySelectorAll(":scope > a")]
      .map((link) => {
        const title =
          link.querySelector(".reference-title")?.textContent?.trim() || link.textContent.trim();
        const source = link
          .querySelector(".reference-source")
          ?.textContent?.replace(/\s*↗\s*$/, "")
          .trim();
        return `- [${title}](${link.getAttribute("href")})${source ? ` — ${source}` : ""}`;
      })
      .join("\n");
  }
  if (tag === "blockquote") {
    return inline()
      .split("\n")
      .map((line) => `> ${line}`)
      .join("\n");
  }
  if (tag === "pre") return `\`\`\`\n${node.textContent?.trim() || ""}\n\`\`\``;
  if (tag === "p") return inline();
  if (tag === "li") return `- ${inline()}`;
  if (tag === "ul" || tag === "ol") {
    return [...node.children].map(markdownBlock).filter(Boolean).join("\n");
  }

  const children = [...node.children].filter((child) => !child.matches(MARKDOWN_SKIP_SELECTOR));
  if (!children.length) return inline();
  return children.map(markdownBlock).filter(Boolean).join("\n\n");
}

function normalizeDetailMarkdown(markdown: string): string {
  return String(markdown || "")
    .replace(/[ \t]+([，。！？；：、,.!?;:])/g, "$1")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function detailPageMarkdown(
  root: Element | null,
  { flowLesson, isEn = false }: DetailMarkdownOptions = {},
): string {
  if (flowLesson) {
    const hero = markdownBlock(root?.querySelector(".detail-hero") || null);
    const references = markdownBlock(root?.querySelector(".references-section") || null);
    return normalizeDetailMarkdown(
      [hero, flowLessonMarkdown(flowLesson ?? null, isEn), references].filter(Boolean).join("\n\n"),
    );
  }

  return normalizeDetailMarkdown(markdownBlock(root));
}

export function ConceptPractice({
  practice,
  isEn,
}: {
  practice: NonNullable<AppEntry["practice"]>;
  isEn: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const copy = isEn && practice.en ? practice.en : practice;
  const options = copy.options || [];
  const selected = options.find((option) => option.id === selectedId);
  const feedback = selected || copy.initial;

  return (
    <section className={`concept-practice ${practice.className || ""}`.trim()}>
      <div className="concept-practice-heading">
        <h2>{copy.title}</h2>
        <p>{copy.instruction}</p>
      </div>
      <div className="concept-practice-page" aria-label={copy.pageLabel}>
        {options.map((option) => {
          const isSelected = selectedId === option.id;
          const state = isSelected ? (option.correct ? " is-correct" : " is-retry") : "";
          return (
            <button
              className={`concept-practice-region practice-region-${option.id}${state}`}
              type="button"
              aria-pressed={isSelected}
              aria-label={option.ariaLabel || option.label}
              onClick={() => setSelectedId(option.id)}
              key={option.id}
            >
              <span className="concept-practice-region-label">{option.label}</span>
              <span
                className="concept-practice-region-content"
                dangerouslySetInnerHTML={{ __html: option.html || "" }}
              />
            </button>
          );
        })}
      </div>
      <div
        className={`concept-practice-feedback${selected ? (selected.correct ? " is-correct" : " is-retry") : ""}`}
        role="status"
        aria-live="polite"
      >
        <b>{feedback.title}</b>
        <span>{feedback.feedback}</span>
      </div>
    </section>
  );
}

export function PromptSection({
  entry,
  isEn,
  strings,
  onCopy,
}: {
  entry: AppEntry;
  isEn: boolean;
  strings: UiStrings;
  onCopy: () => void;
}) {
  const [promptLang, setPromptLang] = useState<"zh" | "en">("zh");

  useEffect(() => {
    setPromptLang("zh");
  }, [entry.id, isEn]);
  const zhText = entry.prompt || "";
  const enText = entry.prompt_en || "";
  const hasBilingual = !isEn && Boolean(enText && enText !== zhText);
  const showEnglish = isEn || (hasBilingual && promptLang === "en");
  const text = showEnglish ? enText || zhText : zhText;
  const title = (isEn && entry.promptTitle_en) || entry.promptTitle || strings.prompt;
  const kind = entry.promptKind || "dialogue";

  return (
    <section className={`prompt-section prompt-section-${kind}`}>
      <div className="prompt-section-head">
        <div className="section-title">{title}</div>
        {hasBilingual && (
          <div className="prompt-lang-toggle" role="group" aria-label="提示词语言切换">
            <button
              type="button"
              className={promptLang === "zh" ? "is-active" : undefined}
              aria-pressed={promptLang === "zh"}
              onClick={() => setPromptLang("zh")}
            >
              中文
            </button>
            <button
              type="button"
              className={promptLang === "en" ? "is-active" : undefined}
              aria-pressed={promptLang === "en"}
              onClick={() => setPromptLang("en")}
            >
              EN
            </button>
          </div>
        )}
      </div>
      <div className={`prompt-box prompt-box-${kind}`}>
        {kind === "code" ? (
          <code>{text}</code>
        ) : (
          <blockquote lang={showEnglish ? "en" : undefined}>
            <p>{text}</p>
          </blockquote>
        )}
        <button
          type="button"
          className="prompt-copy"
          aria-label={strings.copyPrompt}
          title={strings.copyPrompt}
          onClick={() => {
            const copyResult = navigator.clipboard?.writeText(text);
            if (copyResult?.then) copyResult.then(onCopy, onCopy);
            else onCopy();
          }}
        >
          <CopyIcon />
        </button>
      </div>
    </section>
  );
}
