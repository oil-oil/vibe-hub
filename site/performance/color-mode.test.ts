import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test, { type TestContext } from "node:test";
import { runInNewContext } from "node:vm";
import { MOCK_SCENES } from "../catalog/mock-scenes.ts";
import {
  COLOR_MODE_INIT_SCRIPT,
  COLOR_MODE_STORAGE_KEY,
  createColorModeController,
  type ColorMode,
} from "../features/shell/color-mode.ts";

function fixture(t: TestContext, saved: string | null, dark: boolean, blocked = false) {
  const media = Object.assign(new EventTarget(), { matches: dark });
  const browser = Object.assign(new EventTarget(), { matchMedia: () => media });
  const document = { documentElement: { dataset: {} as Record<string, string> } };
  const storage = {
    getItem: () => {
      if (blocked) throw new Error("存储不可用");
      return saved;
    },
    setItem: (key: string, value: string) => {
      if (blocked) throw new Error("存储不可用");
      assert.equal(key, COLOR_MODE_STORAGE_KEY);
      saved = value;
    },
  };
  for (const [key, value] of Object.entries({ window: browser, document, localStorage: storage })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else Reflect.deleteProperty(globalThis, key);
    });
  }
  return { media, browser, document, storage, saved: () => saved };
}

test("首屏脚本和交互入口对已保存、系统、非法值和存储受限的判断一致", async (t) => {
  for (const [saved, dark, blocked, expected] of [
    [null, true, false, "dark"],
    [null, false, false, "light"],
    ["light", true, false, "light"],
    ["dark", false, false, "dark"],
    ["invalid", true, false, "dark"],
    [null, true, true, "dark"],
  ] as const) {
    await t.test(`${saved ?? "跟随系统"} / 系统深色 ${dark} / 存储受限 ${blocked}`, (t) => {
      const env = fixture(t, saved, dark, blocked);
      runInNewContext(COLOR_MODE_INIT_SCRIPT, {
        document: env.document,
        window: env.browser,
        localStorage: env.storage,
      });
      assert.equal(env.document.documentElement.dataset.colorMode, expected);
      let mode: ColorMode | undefined;
      const controller = createColorModeController((value) => (mode = value));
      assert.equal(mode, expected);
      controller.dispose();
    });
  }
});

test("未选择时跟随系统，点击后立即切换并记住选择", (t) => {
  const env = fixture(t, null, false);
  const controller = createColorModeController(() => {});
  env.media.matches = true;
  env.media.dispatchEvent(new Event("change"));
  assert.equal(env.document.documentElement.dataset.colorMode, "dark");
  controller.toggle();
  assert.equal(env.document.documentElement.dataset.colorMode, "light");
  assert.equal(env.saved(), "light");
  env.media.dispatchEvent(new Event("change"));
  assert.equal(env.document.documentElement.dataset.colorMode, "light");
  controller.toggle();
  assert.equal(env.saved(), "dark");
  controller.dispose();
});

test("跨标签页同步、清除偏好后恢复系统；卸载后不再监听", (t) => {
  const env = fixture(t, "dark", false);
  const controller = createColorModeController(() => {});
  const change = (key: string | null, newValue: string | null) =>
    env.browser.dispatchEvent(Object.assign(new Event("storage"), { key, newValue }));
  change("vibe-guide-theme", "light");
  assert.equal(env.document.documentElement.dataset.colorMode, "dark");
  change(COLOR_MODE_STORAGE_KEY, "light");
  assert.equal(env.document.documentElement.dataset.colorMode, "light");
  change(null, null);
  env.media.matches = true;
  env.media.dispatchEvent(new Event("change"));
  assert.equal(env.document.documentElement.dataset.colorMode, "dark");
  controller.dispose();
  change(COLOR_MODE_STORAGE_KEY, "light");
  env.media.matches = false;
  env.media.dispatchEvent(new Event("change"));
  assert.equal(env.document.documentElement.dataset.colorMode, "dark");
});

test("存储受限时仍可连续切换，系统变化不覆盖本次选择", (t) => {
  const env = fixture(t, null, true, true);
  const controller = createColorModeController(() => {});
  controller.toggle();
  env.media.dispatchEvent(new Event("change"));
  assert.equal(env.document.documentElement.dataset.colorMode, "light");
  controller.toggle();
  assert.equal(env.document.documentElement.dataset.colorMode, "dark");
  controller.dispose();
});

test("所有主题色在黑夜底色上的文字与填充按钮文字保持足够对比", async () => {
  const { THEMES, themeVariables } = await import("../themes.ts");
  const luminance = (hex: string) => {
    const channels = [1, 3, 5].map((offset) => {
      const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722;
  };
  for (const theme of THEMES) {
    const ink = luminance(themeVariables(theme)["--theme-dark-brand"]!);
    const tokens = readFileSync(new URL("../styles/theme-tokens.css", import.meta.url), "utf8");
    const dark = tokens.split(':root[data-color-mode="dark"] {')[1]!;
    const background = dark.match(/--bg:\s*(#[\da-f]{6})/i)?.[1];
    assert.ok(background, "深色背景必须来自主题 token");
    const surface = luminance(background);
    const contrast = (Math.max(ink, surface) + 0.05) / (Math.min(ink, surface) + 0.05);
    assert.ok(contrast >= 4.5, `${theme.name} 的明暗对比不足：${contrast}`);
  }
});

test("语义文字和反馈在真实的明暗表面上可读，避免色板更新后测试仍读旧色值", async () => {
  const css = readFileSync(new URL("../styles/theme-tokens.css", import.meta.url), "utf8");
  const light = css.split(':root[data-color-mode="dark"] {')[0]!;
  const dark = css.split(':root[data-color-mode="dark"] {')[1]!.split("}")[0]!;
  const hex = (source: string, token: string) => {
    let value = source.match(new RegExp(`${token}:\\s*(#[\\da-f]{3,6});`, "i"))?.[1];
    assert.ok(value, `${token} 必须有明确色值`);
    if (value.length === 4) value = "#" + [...value.slice(1)].map((c) => c + c).join("");
    return value;
  };
  const luminance = (value: string) =>
    [1, 3, 5]
      .map((offset) => {
        const channel = parseInt(value.slice(offset, offset + 2), 16) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      })
      .reduce((sum, channel, i) => sum + channel * [0.2126, 0.7152, 0.0722][i]!, 0);
  const readable = (ink: string, background: string, label: string) => {
    const a = luminance(ink),
      b = luminance(background);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    assert.ok(ratio >= 4.5, `${label} 对比度 ${ratio.toFixed(2)}`);
  };
  for (const [mode, source] of [
    ["白天", light],
    ["黑夜", dark],
  ]) {
    for (const ink of ["--text", "--text-2", "--text-3"]) {
      for (const background of ["--bg", "--bg-soft", "--bg-hover"]) {
        readable(hex(source!, ink), hex(source!, background), `${mode} ${ink}/${background}`);
      }
    }
    for (const status of ["green", "red", "warning", "info"]) {
      readable(
        hex(source!, `--${status}`),
        hex(source!, `--${status}-light`),
        `${mode} ${status} 提示`,
      );
      readable(hex(source!, "--on-status"), hex(source!, `--${status}`), `${mode} ${status} 填充`);
    }
    readable(hex(source!, "--inverse-text"), hex(source!, "--inverse-bg"), `${mode} 浮层`);
  }
  const { THEMES } = await import("../themes.ts");
  assert.ok(THEMES.length > 0, "主题色列表不能为空");
});

const relativeLuminance = (hex: string): number =>
  [1, 3, 5]
    .map((offset) => {
      const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    })
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index]!, 0);

const contrastRatio = (ink: string, surface: string): number => {
  const [first, second] = [relativeLuminance(ink), relativeLuminance(surface)];
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

const tokenHex = (source: string, token: string): string => {
  let value = source.match(new RegExp(`${token}:\\s*(#[\\da-f]{3,6});`, "i"))?.[1];
  assert.ok(value, `${token} 必须有明确色值`);
  if (value.length === 4) value = "#" + [...value.slice(1)].map((char) => char + char).join("");
  return value;
};

test("主题色表面上的文字在明暗两种模式下都保持可读", async () => {
  const css = readFileSync(new URL("../styles/theme-tokens.css", import.meta.url), "utf8");
  const light = css.split(':root[data-color-mode="dark"] {')[0]!;
  const dark = css.split(':root[data-color-mode="dark"] {')[1]!.split("}")[0]!;
  const { THEMES, themeVariables } = await import("../themes.ts");
  for (const theme of THEMES) {
    for (const [mode, ink, surface] of [
      ["白天", tokenHex(light, "--on-brand"), theme.brand],
      ["黑夜", tokenHex(dark, "--on-brand"), themeVariables(theme)["--theme-dark-brand"]!],
    ] as const) {
      const ratio = contrastRatio(ink, surface);
      assert.ok(ratio >= 4.5, `${theme.name} ${mode}主题色上的文字对比度 ${ratio.toFixed(2)}`);
    }
  }
});

test("示例气泡不把白色写死在主题色表面上", () => {
  const arrows = Object.values(MOCK_SCENES).flatMap((scene) =>
    [...scene.matchAll(/border-top-color:([^"]+)/g)].map((match) => match[1]!),
  );
  assert.ok(arrows.length > 0, "示例气泡应保留箭头样式");
  for (const value of arrows) {
    assert.match(value, /^var\(--[\w-]+\)$/, `气泡箭头颜色必须来自主题 token：${value}`);
  }
});
