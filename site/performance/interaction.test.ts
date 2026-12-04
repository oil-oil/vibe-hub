import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { attachCursorMotion } from "../cursor-motion.ts";
import {
  canStartSiteViewTransition,
  startSiteViewTransition,
  VIEW_TRANSITION_END,
  VIEW_TRANSITION_START,
} from "../view-transition.ts";
import { createIntentPrefetchQueue } from "../features/catalog/intent-prefetch.ts";
import { createPreviewResumeCache } from "../features/catalog/preview-resume.ts";

const settle = () => new Promise<void>((resolve) => setImmediate(resolve));

function replaceGlobal(t: TestContext, name: string, value: unknown) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, name, previous);
    else Reflect.deleteProperty(globalThis, name);
  });
}

class PointerTarget extends EventTarget {
  kind: "text" | "link" | "plain" = "plain";
  closest(selector: string) {
    if (selector.startsWith("input")) return this.kind === "text" ? this : null;
    return this.kind === "plain" ? null : this;
  }
}

function cursorFixture(t: TestContext) {
  let frameId = 0;
  const frames = new Map<number, FrameRequestCallback>();
  const fakeWindow = Object.assign(new EventTarget(), {
    requestAnimationFrame(callback: FrameRequestCallback) {
      frames.set(++frameId, callback);
      return frameId;
    },
    cancelAnimationFrame(id: number) {
      frames.delete(id);
    },
  });
  const fakeDocument = Object.assign(new EventTarget(), {
    documentElement: new EventTarget(),
    hidden: false,
  });
  const classes = new Set<string>();
  const style = { transform: "" };
  const el = {
    style,
    classList: {
      add: (...names: string[]) => names.forEach((name) => classes.add(name)),
      remove: (...names: string[]) => names.forEach((name) => classes.delete(name)),
      toggle: (name: string, enabled: boolean) =>
        enabled ? classes.add(name) : classes.delete(name),
    },
  } as unknown as HTMLElement;
  const transitionStyle = { transform: "", visibility: "" } as CSSStyleDeclaration;
  // 先卸载监听器，再恢复测试环境；清理顺序与真实组件卸载一致。
  t.after(() => detach());
  replaceGlobal(t, "window", fakeWindow);
  replaceGlobal(t, "document", fakeDocument);
  replaceGlobal(t, "Element", PointerTarget);
  const detach = attachCursorMotion(el, transitionStyle);
  const move = (x: number, y: number, pointerType = "mouse", target?: PointerTarget) => {
    const event = Object.assign(new Event("pointermove"), { clientX: x, clientY: y, pointerType });
    if (target) Object.defineProperty(event, "target", { value: target });
    fakeWindow.dispatchEvent(event);
  };
  const flush = () => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach((callback) => callback(0));
  };
  return { fakeWindow, fakeDocument, classes, style, transitionStyle, frames, move, flush, detach };
}

test("高频移动每帧只提交最新坐标，触摸不显示虚拟鼠标", (t) => {
  const cursor = cursorFixture(t);
  cursor.move(8, 9, "touch");
  assert.equal(cursor.frames.size, 0);
  for (let x = 0; x < 100; x += 1) cursor.move(x, 200);
  assert.equal(cursor.frames.size, 1);
  assert.equal(cursor.style.transform, "");
  cursor.flush();
  assert.equal(cursor.style.transform, "translate3d(99px, 200px, 0)");
  assert.equal(cursor.classes.has("on"), true);
});

test("离开、失焦和隐藏页面会取消旧帧，重新进入直接使用最新坐标", (t) => {
  const cursor = cursorFixture(t);
  const hideActions = [
    () => cursor.fakeWindow.dispatchEvent(new Event("blur")),
    () => cursor.fakeDocument.documentElement.dispatchEvent(new Event("pointerleave")),
    () => {
      cursor.fakeDocument.hidden = true;
      cursor.fakeDocument.dispatchEvent(new Event("visibilitychange"));
    },
  ];
  for (const hide of hideActions) {
    cursor.move(1, 2);
    hide();
    assert.equal(cursor.frames.size, 0);
    cursor.flush();
    assert.equal(cursor.classes.has("on"), false);
    cursor.fakeDocument.hidden = false;
    cursor.move(300, 400);
    cursor.flush();
    assert.equal(cursor.style.transform, "translate3d(300px, 400px, 0)");
  }
  cursor.detach();
  cursor.move(900, 900);
  assert.equal(cursor.frames.size, 0);
});

test("重新获焦后没有 pointerover 也能恢复输入框和链接的鼠标形态", (t) => {
  const cursor = cursorFixture(t);
  const target = new PointerTarget();
  for (const kind of ["text", "link", "plain"] as const) {
    cursor.fakeWindow.dispatchEvent(new Event("blur"));
    target.kind = kind;
    cursor.move(10, 20, "mouse", target);
    cursor.flush();
    assert.equal(cursor.classes.has("is-text"), kind === "text");
    assert.equal(cursor.classes.has("is-link"), kind === "link");
  }
});

test("过渡层跟随最新坐标和隐藏状态，普通移动不改过渡样式", (t) => {
  const cursor = cursorFixture(t);
  cursor.move(10, 20);
  cursor.flush();
  assert.equal(cursor.transitionStyle.transform, "");
  cursor.fakeDocument.dispatchEvent(new Event(VIEW_TRANSITION_START));
  assert.equal(cursor.transitionStyle.transform, cursor.style.transform);
  cursor.move(30, 40);
  cursor.flush();
  assert.equal(cursor.transitionStyle.transform, "translate3d(30px, 40px, 0)");
  cursor.fakeWindow.dispatchEvent(new Event("blur"));
  assert.equal(cursor.transitionStyle.visibility, "hidden");
  cursor.fakeDocument.dispatchEvent(new Event(VIEW_TRANSITION_END));
  cursor.move(50, 60);
  cursor.flush();
  assert.equal(cursor.transitionStyle.transform, "translate3d(30px, 40px, 0)");
});

function transitionMedia(width = 1280, touch = false, reduceMotion = false) {
  return {
    matchMedia(query: string) {
      return {
        matches: query.includes("prefers-reduced-motion") ? reduceMotion : width >= 1024 && !touch,
      };
    },
  };
}

test("手机、窄平板、横屏触摸设备和减弱动效直接更新，不创建过渡层", async (t) => {
  const fakeDocument = Object.assign(new EventTarget(), {
    startViewTransition() {
      assert.fail("普通切换不应调用浏览器过渡 API");
    },
  });
  replaceGlobal(t, "document", fakeDocument);
  replaceGlobal(t, "window", transitionMedia());
  const events: string[] = [];
  fakeDocument.addEventListener(VIEW_TRANSITION_START, () => events.push("start"));
  fakeDocument.addEventListener(VIEW_TRANSITION_END, () => events.push("end"));
  for (const [width, touch, reduce] of [
    [320, true, false],
    [430, true, false],
    [768, false, false],
    [1023, false, false],
    [1280, true, false],
    [1280, false, true],
  ] as const) {
    Object.assign(window, transitionMedia(width, touch, reduce));
    assert.equal(canStartSiteViewTransition(), false);
    let updates = 0;
    const transition = startSiteViewTransition(() => {
      updates += 1;
    });
    assert.equal(updates, 1, "路由应同步更新一次");
    await transition.finished;
    assert.deepEqual(events, []);
  }
  Object.assign(window, transitionMedia(1024));
  assert.equal(canStartSiteViewTransition(), true);
  Reflect.deleteProperty(fakeDocument, "startViewTransition");
  assert.equal(canStartSiteViewTransition(), false);
  let updated = false;
  await startSiteViewTransition(() => {
    updated = true;
  }).finished;
  assert.equal(updated, true);
});

test("重叠过渡直到全部结束才释放鼠标层，失败也能清理", async (t) => {
  replaceGlobal(t, "window", transitionMedia());
  const pending: { resolve: () => void; reject: () => void }[] = [];
  const fakeDocument = Object.assign(new EventTarget(), {
    startViewTransition() {
      const finished = new Promise<void>((resolve, reject) => {
        pending.push({ resolve, reject: () => reject(new Error("过渡被跳过")) });
      });
      return { finished } as ViewTransition;
    },
  });
  replaceGlobal(t, "document", fakeDocument);
  const events: string[] = [];
  fakeDocument.addEventListener(VIEW_TRANSITION_START, () => events.push("start"));
  fakeDocument.addEventListener(VIEW_TRANSITION_END, () => events.push("end"));
  startSiteViewTransition(() => {});
  startSiteViewTransition(() => {});
  assert.deepEqual(events, ["start"]);
  pending[0]!.resolve();
  await settle();
  assert.deepEqual(events, ["start"]);
  pending[1]!.reject();
  await settle();
  assert.deepEqual(events, ["start", "end"]);
  fakeDocument.startViewTransition = () => {
    throw new Error("无法开始");
  };
  assert.throws(() => startSiteViewTransition(() => {}), /无法开始/u);
  assert.deepEqual(events, ["start", "end", "start", "end"]);
});

test("快速划过不预加载，持续停留才开始", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const schedule = createIntentPrefetchQueue();
  let calls = 0;
  const cancel = schedule(() => {
    calls += 1;
  });
  t.mock.timers.tick(139);
  cancel();
  t.mock.timers.tick(1000);
  await settle();
  assert.equal(calls, 0);
  schedule(() => {
    calls += 1;
  });
  t.mock.timers.tick(140);
  await settle();
  assert.equal(calls, 1);
});

test("预加载最多并行两项，取消排队和失败不会堵住后续任务", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const schedule = createIntentPrefetchQueue();
  const started: number[] = [];
  const releases: (() => void)[] = [];
  const run = (id: number) => () => {
    started.push(id);
    return new Promise<void>((resolve, reject) => {
      releases.push(id === 1 ? () => reject(new Error("网络错误")) : resolve);
    });
  };
  schedule(run(1));
  schedule(run(2));
  const cancel = schedule(run(3));
  schedule(run(4));
  t.mock.timers.tick(140);
  await settle();
  assert.deepEqual(started, [1, 2]);
  cancel();
  releases[0]!();
  await settle();
  assert.deepEqual(started, [1, 2, 4]);
  releases[1]!();
  releases[2]!();
  await settle();
});

test("返回列表恢复量不随浏览历史增长，优先保留最近可见预览", () => {
  const cache = createPreviewResumeCache(12);
  for (let id = 0; id < 300; id += 1) {
    cache.update(String(id), true);
    cache.update(String(id), false);
  }
  assert.equal(cache.has("299"), false);
  for (let id = 0; id < 20; id += 1) cache.update(String(id), true);
  assert.equal(
    Array.from({ length: 20 }, (_, id) => cache.has(String(id))).filter(Boolean).length,
    12,
  );
  assert.equal(cache.has("0"), false);
  assert.equal(cache.has("19"), true);
  cache.update("19", false);
  assert.equal(cache.has("19"), false);
});
