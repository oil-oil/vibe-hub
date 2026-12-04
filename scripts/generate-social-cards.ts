import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { SOCIAL_CARD_HEIGHT, SOCIAL_CARD_WIDTH, socialCardFor } from "../site/social-card.ts";
import type { Locale } from "../src/content/model/types.ts";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const logoPath = path.join(projectRoot, "public/assets/vh-logo-v4-tight.png");
const sharp = createRequire(import.meta.url)("sharp") as (input: Buffer) => {
  png(options: { compressionLevel: number; palette: boolean }): {
    toFile(filePath: string): Promise<unknown>;
  };
};

interface CardCopy {
  readonly eyebrow: string;
  readonly headline: readonly [string, string];
  readonly description: string;
  readonly promptLabel: string;
  readonly prompt: readonly [string, string];
  readonly resultLabel: string;
  readonly term: string;
  readonly termEn?: string;
  readonly definition: readonly [string, string];
  readonly demo: readonly [string, string, string];
  readonly categories: readonly [string, string, string];
}

const COPY: Record<Locale, CardCopy> = {
  zh: {
    eyebrow: "前端 · 后端 · AI · AGENT · GIT",
    headline: ["VibeCoding", "术语图鉴"],
    description: "看懂常用术语，提升 VibeCoding 能力",
    promptLabel: "你可能会说",
    prompt: ["鼠标放上去的时候", "按钮变个色。"],
    resultLabel: "识别为",
    term: "悬停",
    termEn: "Hover",
    definition: ["鼠标指针停在元素上", "但尚未点击时的交互状态"],
    demo: ["悬停我", "悬停变色", "对照组"],
    categories: ["前端 137", "后端 40", "AI 25"],
  },
  en: {
    eyebrow: "FRONTEND · BACKEND · AI · AGENTS · GIT",
    headline: ["Vibe Coding", "Glossary"],
    description: "Learn the terms and improve your vibe coding skills.",
    promptLabel: "YOU MIGHT SAY",
    prompt: ["Make the button change color", "when I hover."],
    resultLabel: "IDENTIFIED AS",
    term: "Hover",
    definition: ["The state when a pointer rests on", "an element before clicking"],
    demo: ["Hover me", "Color change", "No response"],
    categories: ["Frontend 137", "Backend 40", "AI 25"],
  },
};

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function svgFor(locale: Locale, logoDataUrl: string): string {
  const copy = COPY[locale];
  const isEn = locale === "en";
  const font = isEn
    ? "Manrope, Arial, sans-serif"
    : "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Arial, sans-serif";
  const headlineSize = isEn ? 58 : 62;
  const headlineY = isEn ? [238, 311] : [238, 315];
  const termX = copy.termEn ? 761 : 748;

  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${SOCIAL_CARD_WIDTH}" height="${SOCIAL_CARD_HEIGHT}" viewBox="0 0 ${SOCIAL_CARD_WIDTH} ${SOCIAL_CARD_HEIGHT}">
    <defs>
      <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#f4f6fd"/>
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#1f2d5c" flood-opacity="0.12"/>
      </filter>
    </defs>

    <rect width="1200" height="630" fill="url(#wash)"/>
    <circle cx="1134" cy="-36" r="212" fill="#eef1fc"/>
    <circle cx="1170" cy="0" r="126" fill="#e4e9fb"/>

    <image href="${logoDataUrl}" x="70" y="58" width="48" height="48"/>
    <text x="132" y="94" font-family="Manrope, Arial, sans-serif" font-size="30" font-weight="800" letter-spacing="-1.2" fill="#18181b">VibeHub</text>
    <rect x="70" y="133" width="${isEn ? 344 : 272}" height="34" rx="8" fill="#edf0fc"/>
    <text x="87" y="156" font-family="${font}" font-size="13" font-weight="700" letter-spacing="${isEn ? 1.2 : 0.7}" fill="#3559d8">${escapeXml(copy.eyebrow)}</text>

    <text x="70" y="${headlineY[0]}" font-family="${font}" font-size="${headlineSize}" font-weight="750" letter-spacing="${isEn ? -2.7 : -3}" fill="#18181b">${escapeXml(copy.headline[0])}</text>
    <text x="70" y="${headlineY[1]}" font-family="${font}" font-size="${headlineSize}" font-weight="750" letter-spacing="${isEn ? -2.7 : -3}" fill="#3559d8">${escapeXml(copy.headline[1])}</text>
    <text x="70" y="405" font-family="${font}" font-size="21" font-weight="450" fill="#52525b">${escapeXml(copy.description)}</text>

    <g transform="translate(70 484)">
      <rect width="164" height="48" rx="12" fill="#18181b"/>
      <circle cx="25" cy="24" r="5" fill="#7b93ea"/>
      <text x="42" y="31" font-family="Manrope, Arial, sans-serif" font-size="16" font-weight="650" fill="#ffffff">vibe-hub.org</text>
    </g>

    <g filter="url(#shadow)">
      <rect x="626" y="55" width="504" height="520" rx="28" fill="#ffffff" stroke="#e4e4e7"/>
    </g>
    <rect x="650" y="79" width="456" height="108" rx="12" fill="#f5f6fb" stroke="#f0f0f2"/>
    <rect x="672" y="99" width="${isEn ? 112 : 94}" height="25" rx="7" fill="#edf0fc"/>
    <text x="684" y="117" font-family="${font}" font-size="12" font-weight="650" letter-spacing="${isEn ? 0.8 : 0}" fill="#3559d8">${escapeXml(copy.promptLabel)}</text>
    <text x="672" y="149" font-family="${font}" font-size="19" font-weight="550" fill="#18181b">${escapeXml(copy.prompt[0])}</text>
    <text x="672" y="174" font-family="${font}" font-size="19" font-weight="550" fill="#18181b">${escapeXml(copy.prompt[1])}</text>

    <g transform="translate(650 207)">
      <line x1="0" y1="14" x2="456" y2="14" stroke="#f0f0f2"/>
      <rect x="${isEn ? 169 : 189}" y="0" width="${isEn ? 118 : 78}" height="28" rx="14" fill="#ffffff"/>
      <text x="228" y="19" text-anchor="middle" font-family="${font}" font-size="12" font-weight="650" letter-spacing="${isEn ? 0.8 : 0}" fill="#a1a1aa">${escapeXml(copy.resultLabel)}</text>
    </g>

    <rect x="650" y="255" width="456" height="248" rx="12" fill="#ffffff" stroke="#dfe3f3"/>
    <text x="674" y="304" font-family="${font}" font-size="32" font-weight="720" letter-spacing="-1" fill="#18181b">${escapeXml(copy.term)}</text>
    ${copy.termEn ? `<text x="${termX}" y="304" font-family="Manrope, Arial, sans-serif" font-size="25" font-weight="560" fill="#3559d8">${escapeXml(copy.termEn)}</text>` : ""}
    <circle cx="1072" cy="290" r="18" fill="#edf0fc"/>
    <path d="M1064 287h4l5-4v14l-5-4h-4z" fill="#3559d8"/>
    <path d="M1076 286c2 2 2 6 0 8M1079 283c4 4 4 10 0 14" fill="none" stroke="#3559d8" stroke-width="1.5" stroke-linecap="round"/>
    <text x="674" y="342" font-family="${font}" font-size="17" font-weight="600" fill="#18181b">${escapeXml(copy.definition[0])}</text>
    <text x="674" y="367" font-family="${font}" font-size="17" font-weight="430" fill="#52525b">${escapeXml(copy.definition[1])}</text>

    <rect x="674" y="397" width="408" height="82" rx="9" fill="#fafafa" stroke="#f0f0f2"/>
    <rect x="700" y="418" width="92" height="40" rx="8" fill="#ffffff" stroke="#e4e4e7"/>
    <text x="746" y="443" text-anchor="middle" font-family="${font}" font-size="13" font-weight="650" fill="#18181b">${escapeXml(copy.demo[0])}</text>
    <rect x="805" y="418" width="106" height="40" rx="8" fill="#3559d8"/>
    <text x="858" y="443" text-anchor="middle" font-family="${font}" font-size="13" font-weight="650" fill="#ffffff">${escapeXml(copy.demo[1])}</text>
    <rect x="924" y="418" width="132" height="40" rx="8" fill="#ffffff" stroke="#e4e4e7"/>
    <text x="990" y="443" text-anchor="middle" font-family="${font}" font-size="13" font-weight="550" fill="#a1a1aa">${escapeXml(copy.demo[2])}</text>

    <g transform="translate(650 523)" font-family="${font}" font-size="12" font-weight="650">
      <rect width="94" height="32" rx="8" fill="#edf0fc"/><text x="47" y="21" text-anchor="middle" fill="#3559d8">${escapeXml(copy.categories[0])}</text>
      <rect x="104" width="94" height="32" rx="8" fill="#fafafa" stroke="#e4e4e7"/><text x="151" y="21" text-anchor="middle" fill="#71717a">${escapeXml(copy.categories[1])}</text>
      <rect x="208" width="74" height="32" rx="8" fill="#fafafa" stroke="#e4e4e7"/><text x="245" y="21" text-anchor="middle" fill="#71717a">${escapeXml(copy.categories[2])}</text>
    </g>
  </svg>`;
}

async function main() {
  const logo = await readFile(logoPath);
  const logoDataUrl = `data:image/png;base64,${logo.toString("base64")}`;

  for (const locale of ["zh", "en"] as const) {
    const output = path.join(projectRoot, "public", socialCardFor(locale).path);
    await sharp(Buffer.from(svgFor(locale, logoDataUrl)))
      .png({ compressionLevel: 9, palette: true })
      .toFile(output);
    console.log(`Generated ${path.relative(projectRoot, output)}`);
  }
}

await main();
