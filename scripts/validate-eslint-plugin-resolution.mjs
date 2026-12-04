import { createRequire } from "node:module";

const requireFromProject = createRequire(new URL("../package.json", import.meta.url));

requireFromProject.resolve("@next/eslint-plugin-next");
console.log("Next ESLint plugin resolves from the project root.");
