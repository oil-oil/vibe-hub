import { buildIndexNowPayload, PUBLIC_SITE_URL, resolveIndexNowKey } from "../site/indexnow.ts";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const keyIndex = args.indexOf("--key");
  const cliKey = keyIndex >= 0 ? args[keyIndex + 1] : undefined;
  const key = resolveIndexNowKey(cliKey);

  const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim() || PUBLIC_SITE_URL;
  const payload = buildIndexNowPayload(key, origin);

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          endpoint: INDEXNOW_ENDPOINT,
          host: payload.host,
          keyLocation: payload.keyLocation,
          urlCount: payload.urlList.length,
          sampleUrls: payload.urlList.slice(0, 12),
        },
        null,
        2,
      ),
    );
    return;
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (response.status !== 200 && response.status !== 202) {
    const body = await response.text().catch(() => "");
    console.error(`IndexNow submission failed (${response.status}): ${body}`);
    process.exit(1);
  }

  console.log(
    `IndexNow accepted ${payload.urlList.length} URLs for ${payload.host} (status ${response.status}).`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
