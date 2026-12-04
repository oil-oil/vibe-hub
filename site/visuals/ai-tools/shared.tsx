import { Fragment, useContext, type ReactNode } from "react";
import type { AiToolsVisualId } from "../ai-tools-visual-ids";
import { VisualLocaleContext, VisualStage } from "../shared-runtime";

export type LocalizedText = {
  readonly zh: string;
  readonly en: string;
};

export type ToolVisualEvidenceKind =
  | "request"
  | "service"
  | "code"
  | "file"
  | "status"
  | "tabs"
  | "tree"
  | "timeline"
  | "window"
  | "policy"
  | "boundary"
  | "terminal";

export type ToolVisualEvidence = {
  readonly kind: ToolVisualEvidenceKind;
  readonly lines: readonly LocalizedText[];
};

export type ToolVisualNode = {
  readonly id: string;
  readonly label: LocalizedText;
  readonly detail: LocalizedText;
  readonly evidence: ToolVisualEvidence;
  readonly tone?: "neutral" | "brand" | "warning";
};

export type ToolVisualRelation = {
  readonly from: string;
  readonly to: string;
  readonly label: LocalizedText;
};

export type ToolVisualSpec = {
  readonly ariaLabel: LocalizedText;
  readonly nodes: readonly ToolVisualNode[];
  readonly relations: readonly ToolVisualRelation[];
  readonly conclusion: LocalizedText;
};

export const text = (value: LocalizedText, locale: "zh" | "en"): string => value[locale];

export type GenericAiToolsVisualId = Exclude<
  AiToolsVisualId,
  | "provider"
  | "base-url"
  | "api-proxy"
  | "openai-compatible-api"
  | "config-file"
  | "permission-mode"
>;

export function ToolFlowEvidence({
  evidence,
  locale,
}: {
  readonly evidence: ToolVisualEvidence;
  readonly locale: "zh" | "en";
}): ReactNode {
  return (
    <div className={`tool-flow-object ${evidence.kind}`} aria-hidden="true">
      <span className="tool-flow-object-mark" />
      <span className="tool-flow-object-lines">
        {evidence.lines.map((line, index) => (
          <span key={`evidence-line-${index}`}>{text(line, locale)}</span>
        ))}
      </span>
    </div>
  );
}

export function ToolFlowVisual({
  kind,
  specs,
}: {
  kind: GenericAiToolsVisualId;
  specs: Record<GenericAiToolsVisualId, ToolVisualSpec>;
}): ReactNode {
  const locale = useContext(VisualLocaleContext);
  const spec = specs[kind];

  return (
    <VisualStage label={text(spec.ariaLabel, locale)} className="tool-flow-visual">
      <div className="tool-flow-track" role="list" aria-label={text(spec.ariaLabel, locale)}>
        {spec.nodes.map((node, index) => {
          const relation = spec.relations[index];
          return (
            <Fragment key={node.id}>
              <article
                className={`tool-flow-node ${node.tone ?? "neutral"}`}
                data-node-id={node.id}
                role="listitem"
              >
                <strong>{text(node.label, locale)}</strong>
                <ToolFlowEvidence evidence={node.evidence} locale={locale} />
                <p>{text(node.detail, locale)}</p>
              </article>
              {relation && (
                <div
                  className="tool-flow-relation"
                  data-from={relation.from}
                  data-to={relation.to}
                  aria-label={text(relation.label, locale)}
                >
                  <span aria-hidden="true">→</span>
                  <small>{text(relation.label, locale)}</small>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
      <p className="tool-flow-conclusion">{text(spec.conclusion, locale)}</p>
    </VisualStage>
  );
}
