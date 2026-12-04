// English replacements keyed by the exact trimmed text of each mini-scene node.
import { visualFoundationAndInteractionCopy } from "./mock-copy-web-design/visual-foundations-and-interaction.ts";
import { networkCopy } from "./mock-copy-web-design/network.ts";
import { cssLayoutCopy } from "./mock-copy-web-design/css-layout.ts";
import { siteSectionCopy } from "./mock-copy-web-design/site-sections.ts";
import { designStyleCopy } from "./mock-copy-web-design/design-styles.ts";
import { designExpansionCopy } from "./mock-copy-web-design/design-expansion.ts";
import { designMaterialAndEditorialCopy } from "./mock-copy-web-design/design-materials-and-editorial.ts";
import { sharedTextCopy } from "./mock-copy-web-design/shared-text.ts";

export const MOCK_COPY_WEB_DESIGN_EN = {
  ...visualFoundationAndInteractionCopy,
  ...networkCopy,
  ...cssLayoutCopy,
  ...siteSectionCopy,
  ...designStyleCopy,
  ...designExpansionCopy,
  ...designMaterialAndEditorialCopy,
  ...sharedTextCopy,
};
