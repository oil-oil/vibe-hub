import {
  AiAgentVisual,
  ContextEngineeringVisual,
  HarnessEngineeringVisual,
} from "./agent-operations/runtime-visuals";
import {
  AgentSkillVisual,
  HumanInTheLoopVisual,
  McpVisual,
  SubAgentVisual,
} from "./agent-operations/integration-visuals";

export const AGENT_OPERATIONS_VISUALS = {
  "ai-agent": AiAgentVisual,
  "context-engineering": ContextEngineeringVisual,
  "harness-engineering": HarnessEngineeringVisual,
  "human-in-the-loop": HumanInTheLoopVisual,
  mcp: McpVisual,
  skill: AgentSkillVisual,
  "sub-agent": SubAgentVisual,
} as const;
