import type { ComponentType, ReactNode } from "react";
import { AI_TOOLS_VISUAL_IDS, type AiToolsVisualId } from "./ai-tools-visual-ids";
import {
  ApiProxyVisual,
  BaseUrlReferenceVisual,
  OpenAiCompatibleApiVisual,
  ProviderCallVisual,
} from "./ai-tools/api-and-provider";
import { ConfigFileVisual, PermissionModeVisual } from "./ai-tools/permission-and-config";
import { ToolFlowVisual, type GenericAiToolsVisualId } from "./ai-tools/shared";
import { TOOL_VISUAL_SPECS } from "./ai-tools/tool-flow-specs";

const makeVisual = (kind: GenericAiToolsVisualId): ComponentType => {
  const Visual = () => <ToolFlowVisual kind={kind} specs={TOOL_VISUAL_SPECS} />;
  Visual.displayName = `${kind}Visual`;
  return Visual;
};

export const AI_TOOLS_VISUALS = {
  provider: ProviderCallVisual,
  "base-url": BaseUrlReferenceVisual,
  "api-proxy": ApiProxyVisual,
  "openai-compatible-api": OpenAiCompatibleApiVisual,
  "config-file": ConfigFileVisual,
  profile: makeVisual("profile"),
  "project-rules": makeVisual("project-rules"),
  hook: makeVisual("hook"),
  plugin: makeVisual("plugin"),
  "permission-mode": PermissionModeVisual,
  sandbox: makeVisual("sandbox"),
} as const satisfies Record<(typeof AI_TOOLS_VISUAL_IDS)[number], ComponentType>;

export default function AiToolsVisual({ kind }: { kind: AiToolsVisualId }): ReactNode {
  const Component = AI_TOOLS_VISUALS[kind];
  return Component ? <Component /> : null;
}
