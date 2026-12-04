import { catalogEntries, MOCK_SCENES } from "../site/catalog/index.ts";
import { termVisualIssues } from "./lib/term-visual-contract.ts";

const issues = catalogEntries.flatMap((entry) => termVisualIssues(entry, MOCK_SCENES));
if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `已校验 ${catalogEntries.length} 个词条的配图引用、中英文步骤与 ${catalogEntries.filter((entry) => "anatomy" in entry && entry.anatomy).length} 个结构图。`,
  );
}
