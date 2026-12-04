import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SOCIAL_CARD_HEIGHT, SOCIAL_CARD_WIDTH, socialCardFor } from "../site/social-card.ts";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

for (const locale of ["zh", "en"] as const) {
  const card = socialCardFor(locale);
  const filePath = path.join(projectRoot, "public", card.path);
  const data = await readFile(filePath);
  const isPng = data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const width = data.length >= 24 ? data.readUInt32BE(16) : 0;
  const height = data.length >= 24 ? data.readUInt32BE(20) : 0;

  if (!isPng || width !== SOCIAL_CARD_WIDTH || height !== SOCIAL_CARD_HEIGHT) {
    throw new Error(
      `${card.path} 必须是 ${SOCIAL_CARD_WIDTH}×${SOCIAL_CARD_HEIGHT} PNG，当前为 ${width}×${height}${isPng ? " PNG" : " 非 PNG 文件"}`,
    );
  }
}

console.log("Social card assets are valid.");
