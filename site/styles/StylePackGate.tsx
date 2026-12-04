import { packsForEntry, packsForMacro } from "./style-pack-map.ts";
import { PACK_STYLESHEETS } from "./generated-pack-manifest.ts";
import type { LocalizedEntry } from "../../src/content/model/types.ts";

type StylePackId = keyof typeof PACK_STYLESHEETS;

interface StylePackGateProps {
  packs?: readonly string[];
}

/** Server: pull only the requested CSS packs into this route. */
export default function StylePackGate({ packs = [] }: StylePackGateProps) {
  const ids = [
    ...new Set(
      packs.filter((id): id is StylePackId => id !== "frontend" && id in PACK_STYLESHEETS),
    ),
  ];
  return (
    <>
      {ids.map((id) => (
        <link key={id} rel="stylesheet" href={PACK_STYLESHEETS[id]} precedence={`vibehub-${id}`} />
      ))}
    </>
  );
}

export function StylePackGateForEntry({ entry }: { entry: LocalizedEntry | null | undefined }) {
  return <StylePackGate packs={packsForEntry(entry)} />;
}

export function StylePackGateForMacro({ macroZh }: { macroZh: string }) {
  return <StylePackGate packs={packsForMacro(macroZh)} />;
}
