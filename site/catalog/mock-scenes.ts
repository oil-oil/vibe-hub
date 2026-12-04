import { commonComponentScenes } from "./mock-scenes/common-components.ts";
import { formControlScenes } from "./mock-scenes/form-controls.ts";
import { contentDisplayScenes } from "./mock-scenes/content-display.ts";
import { feedbackAndNavigationScenes } from "./mock-scenes/feedback-and-navigation.ts";
import { webLayoutAndSectionScenes } from "./mock-scenes/web-layout-and-sections.ts";
import { webInteractionAndPagePatternScenes } from "./mock-scenes/web-interaction-and-page-patterns.ts";
import { webPlatformAndToolingScenes } from "./mock-scenes/web-platform-and-tooling.ts";
import { gitWorkflowScenes } from "./mock-scenes/git-workflows.ts";
import { applicationArchitectureScenes } from "./mock-scenes/application-architecture.ts";
import { designStyleScenes } from "./mock-scenes/design-styles.ts";
import { bauhausAndArtDecoScenes } from "./mock-scenes/bauhaus-and-art-deco.ts";
import { designExpansionScenes } from "./mock-scenes/design-expansion.ts";
import { masonryAndSplitLayoutScenes } from "./mock-scenes/masonry-and-split-layouts.ts";

export const MOCK_SCENES = Object.freeze({
  ...commonComponentScenes,
  ...formControlScenes,
  ...contentDisplayScenes,
  ...feedbackAndNavigationScenes,
  ...webLayoutAndSectionScenes,
  ...webInteractionAndPagePatternScenes,
  ...webPlatformAndToolingScenes,
  ...gitWorkflowScenes,
  ...applicationArchitectureScenes,
  ...designStyleScenes,
  ...bauhausAndArtDecoScenes,
  ...designExpansionScenes,
  ...masonryAndSplitLayoutScenes,
}) satisfies Readonly<Record<string, string>>;
