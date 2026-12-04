import {
  MvpVisual,
  PrdVisual,
  VibeCodingVisual,
} from "./product-planning/discovery-definition-visuals";
import {
  ProductBacklogVisual,
  ProductRoadmapVisual,
  UseCaseVisual,
  UserFlowVisual,
  UserJourneyVisual,
  UserStoryVisual,
} from "./product-planning/requirements-roadmap-visuals";
import {
  AbTestVisual,
  ConversionFunnelVisual,
  EventTrackingVisual,
  GanttChartVisual,
  HeuristicEvaluationVisual,
  ProductDiscoveryVisual,
} from "./product-planning/analytics-evaluation-visuals";
import { PRODUCT_EXPANSION_VISUALS } from "./expansion/product-expansion-visuals";

export const PRODUCT_PLANNING_VISUALS = {
  "vibe-coding": VibeCodingVisual,
  mvp: MvpVisual,
  prd: PrdVisual,
  "user-flow": UserFlowVisual,
  "user-story": UserStoryVisual,
  "use-case": UseCaseVisual,
  "product-backlog": ProductBacklogVisual,
  "product-roadmap": ProductRoadmapVisual,
  "user-journey": UserJourneyVisual,
  "product-discovery": ProductDiscoveryVisual,
  "heuristic-evaluation": HeuristicEvaluationVisual,
  "ab-test": AbTestVisual,
  "conversion-funnel": ConversionFunnelVisual,
  "gantt-chart": GanttChartVisual,
  "event-tracking": EventTrackingVisual,
  ...PRODUCT_EXPANSION_VISUALS,
} as const;
