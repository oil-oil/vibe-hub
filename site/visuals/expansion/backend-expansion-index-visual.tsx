"use client";

import { useEffect, useState } from "react";
import { SceneControls, VisualStage, type Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

const DATA_PAGES = [
  { id: 1, range: "#1–5k" },
  { id: 2, range: "#5k–10k" },
  { id: 3, range: "#10k–15k" },
  { id: 4, range: "#15k–20k" },
  { id: 5, range: "#20k–25k" },
  { id: 6, range: "#25k–30k" },
  { id: 7, range: "#30k–35k" },
  { id: 8, range: "#35k–40k" },
  { id: 9, range: "#40k–45k" },
  { id: 10, range: "#45k–50k", target: true },
] as const;

const TWELVE_INDEXES = [
  "idx_email",
  "idx_phone",
  "idx_city",
  "idx_status",
  "idx_created",
  "idx_updated",
  "idx_role",
  "idx_tier",
  "idx_source",
  "idx_device",
  "idx_lang",
  "idx_flag",
] as const;

export function DatabaseIndexVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(1);
  const [action, setAction] = useState<"query" | "insert">("query");
  const [scanCursor, setScanCursor] = useState(10);
  const [hopStep, setHopStep] = useState(3);
  const [insertCount, setInsertCount] = useState(1);
  const [runSerial, setRunSerial] = useState(0);

  useEffect(() => {
    if (runSerial === 0) return undefined;
    if (action === "query" && mode === 0) {
      setScanCursor(1);
      const timers: ReturnType<typeof setTimeout>[] = [];
      for (let page = 2; page <= 10; page += 1) {
        timers.push(setTimeout(() => setScanCursor(page), (page - 1) * 55));
      }
      return () => timers.forEach(clearTimeout);
    }
    if (action === "query" && mode === 1) {
      setHopStep(1);
      const t1 = setTimeout(() => setHopStep(2), 140);
      const t2 = setTimeout(() => setHopStep(3), 280);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    return undefined;
  }, [runSerial, action, mode]);

  const handleModeChange = (next: number) => {
    setMode(next);
    if (next === 2) {
      setAction("insert");
    } else {
      setAction("query");
      setScanCursor(10);
      setHopStep(3);
    }
  };

  const triggerQuery = () => {
    setAction("query");
    if (mode === 2) {
      setMode(1);
    }
    setRunSerial((value) => value + 1);
  };

  const triggerInsert = () => {
    setAction("insert");
    setInsertCount((value) => value + 1);
    setRunSerial((value) => value + 1);
  };

  const isInsert = action === "insert" || mode === 2;
  const headerSql = isInsert
    ? `INSERT INTO orders (id, email, amount) VALUES (#${50000 + insertCount}, 'new@example.com', 199)`
    : "SELECT * FROM orders WHERE email = 'lin@example.com'";

  const headerMetric = isInsert
    ? mode === 0
      ? t(locale, "写入 1 次（仅主表）", "1 write (table only)")
      : mode === 1
        ? t(locale, "写入 2 次（主表 + 1 索引）", "2 writes (table + 1 index)")
        : t(locale, "写入 13 次（4.8× 变慢）", "13 writes (4.8× slower)")
    : mode === 0
      ? "184 ms · Seq Scan"
      : "1.2 ms · Index Scan";

  const metricTone =
    (isInsert && mode === 2) || (!isInsert && mode === 0) ? "is-error" : "is-success";

  const activeIndexCount = mode === 0 ? 0 : mode === 1 ? 1 : 12;

  return (
    <VisualStage
      label={t(
        locale,
        "数据库索引全表扫描与 B-Tree 跳转演示",
        "Database index scan vs B-Tree demo",
      )}
      className="bk-exp-stage"
      onPrevious={() => handleModeChange(Math.max(0, mode - 1))}
      onNext={() => handleModeChange(Math.min(2, mode + 1))}
    >
      <SceneControls
        items={[
          t(locale, "无索引（全表扫描）", "No index (full scan)"),
          t(locale, "按 email 建索引（B-Tree）", "Index on email (B-Tree)"),
          t(locale, "全表 12 列都建索引", "12 indexes on table"),
        ]}
        value={mode}
        onChange={handleModeChange}
      />

      <div className="bk-exp-toolbar">
        <button
          type="button"
          className={`bk-exp-btn${!isInsert ? " is-primary" : ""}`}
          onClick={triggerQuery}
        >
          {t(locale, "执行查询（找 #48,210）", "Run query (find #48,210)")}
        </button>
        <button
          type="button"
          className={`bk-exp-btn${isInsert ? " is-primary" : ""}`}
          onClick={triggerInsert}
        >
          {t(locale, "写入新订单（INSERT）", "Insert new order")}
        </button>
      </div>

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <code>{headerSql}</code>
          <strong className={metricTone}>{headerMetric}</strong>
        </header>

        {!isInsert && mode === 0 ? (
          <div className="bk-idx-stage">
            <div className="bk-idx-stage-bar">
              <span>
                {t(
                  locale,
                  "执行计划：Seq Scan on orders（无目录，必须逐页翻找）",
                  "Plan: Seq Scan on orders (no directory, inspects every page)",
                )}
              </span>
              <strong className="is-error">
                {t(
                  locale,
                  `已扫描 ${scanCursor} / 10 数据页 · ${scanCursor * 5000} 行`,
                  `Scanned ${scanCursor} / 10 pages · ${scanCursor * 5000} rows`,
                )}
              </strong>
            </div>

            <div className="bk-idx-pages">
              {DATA_PAGES.map((page) => {
                const scanned = page.id <= scanCursor;
                const isTarget = "target" in page && page.target && scanCursor === 10;
                return (
                  <div
                    key={page.id}
                    className={`bk-idx-page${isTarget ? " is-hit" : scanned ? " is-scanned" : ""}`}
                  >
                    <span>{t(locale, `页 ${page.id}`, `P${page.id}`)}</span>
                    <code>{page.range}</code>
                    <b>
                      {isTarget
                        ? t(locale, "命中 #48,210", "Hit #48,210")
                        : scanned
                          ? t(locale, "已逐行检查", "Scanned")
                          : t(locale, "等待扫描", "Pending")}
                    </b>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {!isInsert && mode === 1 ? (
          <div className="bk-idx-stage">
            <div className="bk-idx-stage-bar">
              <span>
                {t(
                  locale,
                  "执行计划：Index Scan using idx_orders_email（3 步直达）",
                  "Plan: Index Scan using idx_orders_email (3 hops)",
                )}
              </span>
              <strong className="is-success">
                {t(locale, "跳过 49,999 行 · 仅读 1 行", "Skipped 49,999 rows · read 1 row")}
              </strong>
            </div>

            <div className="bk-btree-layout">
              <div className="bk-btree-col">
                <div className={`bk-btree-node${hopStep >= 1 ? " is-lit" : ""}`}>
                  <span>{t(locale, "第 1 步 · Root 根节点", "Step 1 · Root")}</span>
                  <div className="bk-btree-keys">
                    <b className="is-pick">a – m</b>
                    <em>n – z</em>
                  </div>
                </div>
                <div className="bk-btree-link" aria-hidden="true">
                  ↓ {t(locale, "lin 落在 a–m 区间", "lin falls in a–m")}
                </div>
                <div className={`bk-btree-node${hopStep >= 2 ? " is-lit" : ""}`}>
                  <span>{t(locale, "第 2 步 · Branch 分支", "Step 2 · Branch")}</span>
                  <div className="bk-btree-keys">
                    <em>a – f</em>
                    <em>g – k</em>
                    <b className="is-pick">l – m</b>
                  </div>
                </div>
                <div className="bk-btree-link" aria-hidden="true">
                  ↓ {t(locale, "定位叶子目录页", "Locate leaf entry")}
                </div>
                <div className={`bk-btree-node is-leaf${hopStep >= 3 ? " is-hit" : ""}`}>
                  <span>{t(locale, "第 3 步 · Leaf 叶子指针", "Step 3 · Leaf pointer")}</span>
                  <code>lin@example.com → row #48,210</code>
                </div>
              </div>

              <div className="bk-btree-target">
                <div className="bk-btree-target-head">
                  <strong>{t(locale, "数据表（orders）", "Table (orders)")}</strong>
                  <span>{t(locale, "50,000 行", "50,000 rows")}</span>
                </div>
                <div className="bk-btree-table-rows">
                  <div className="bk-btree-row is-dim">
                    <span>#1 – #48,209</span>
                    <em>{t(locale, "全部跳过", "Skipped")}</em>
                  </div>
                  <div className={`bk-btree-row${hopStep >= 3 ? " is-hit" : ""}`}>
                    <span>#48,210</span>
                    <code>lin@example.com</code>
                    <b>{t(locale, "直达命中", "Direct hit")}</b>
                  </div>
                  <div className="bk-btree-row is-dim">
                    <span>#48,211 – #50,000</span>
                    <em>{t(locale, "全部跳过", "Skipped")}</em>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {isInsert ? (
          <div className="bk-idx-stage">
            <div className="bk-idx-stage-bar">
              <span>
                {t(
                  locale,
                  `写入第 #${50000 + insertCount} 条新订单：主表 + 同步维护 ${activeIndexCount} 份索引`,
                  `Insert order #${50000 + insertCount}: table + ${activeIndexCount} index tree update(s)`,
                )}
              </span>
              <strong className={mode === 2 ? "is-error" : "is-success"}>
                {mode === 2
                  ? t(locale, "12 份索引全部重排", "All 12 indexes rewritten")
                  : mode === 1
                    ? t(locale, "读写均衡 · 仅更新 1 份索引", "Balanced · 1 index updated")
                    : t(locale, "无索引维护开销", "No index maintenance")}
              </strong>
            </div>

            <div className="bk-write-amp">
              <div className="bk-write-main">
                <strong>{t(locale, "主表 orders", "Main table orders")}</strong>
                <span>
                  {t(
                    locale,
                    `追加行 #${50000 + insertCount}`,
                    `Append row #${50000 + insertCount}`,
                  )}
                </span>
                <b className="bk-exp-pill is-brand">+1 Write</b>
              </div>

              <div className="bk-write-arrow" aria-hidden="true">
                {activeIndexCount > 0 ? "↓" : "·"}
              </div>

              <div className="bk-idx-grid-12">
                {TWELVE_INDEXES.map((name, idx) => {
                  const lit = idx < activeIndexCount;
                  const danger = mode === 2 && lit;
                  return (
                    <div
                      key={name}
                      className={`bk-idx-chip${danger ? " is-error" : lit ? " is-active" : " is-off"}`}
                    >
                      <code>{name}</code>
                      <span>
                        {danger
                          ? t(locale, "同步重排", "Re-indexed")
                          : lit
                            ? t(locale, "维护 1 份", "Updated")
                            : t(locale, "未建索引", "None")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "判断依据", "Takeaway")}</span>
          <strong className={metricTone}>
            {isInsert && mode === 2
              ? t(
                  locale,
                  "全表 12 列都建索引时，每次 INSERT 都要额外重排 12 棵 B-Tree，写入变慢 4.8 倍且索引体积超过原表。",
                  "With 12 indexes, every INSERT must rebalance 12 B-Trees, slowing writes 4.8× and bloating storage.",
                )
              : isInsert && mode === 1
                ? t(
                    locale,
                    "只给高频查询列 `email` 建索引，写入时只多维护 1 份目录，换来查询从 184 ms 降到 1.2 ms。",
                    "Indexing only the hot `email` column adds 1 small directory write while cutting lookups from 184 ms to 1.2 ms.",
                  )
                : isInsert
                  ? t(
                      locale,
                      "没有索引时写入最快（只写主表 1 次），但一旦按 `email` 查询就得逐行扫完 50,000 行。",
                      "Without indexes inserts only touch the main table once, but lookups by `email` must scan all 50,000 rows.",
                    )
                  : mode === 0
                    ? t(
                        locale,
                        "没有目录时，数据库只能从第 1 页翻到第 10 页检查 50,000 行（184 ms）；表越大越慢。",
                        "Without an index, the database scans all 10 pages and 50,000 rows (184 ms); latency grows with table size.",
                      )
                    : t(
                        locale,
                        "按 `email` 建 B-Tree 索引后，查询经 Root → Branch → Leaf 3 步直达 #48,210（1.2 ms），跳过 49,999 行。",
                        "A B-Tree index jumps Root → Branch → Leaf in 3 hops straight to row #48,210 (1.2 ms), skipping 49,999 rows.",
                      )}
          </strong>
        </div>
      </div>
    </VisualStage>
  );
}
