// 介紹影片的系統畫面：每個敘事節拍存一張 2 倍解析度截圖，並記錄當下要看的元素位置（CSS px，視窗 1280x720）。
// 鏡頭推近、暗化其他區域、焦點框與說明，全部由 Remotion（video-capture/motion）依旁白時間繪製；截圖本身不加任何標記。
// 輸出：video-capture/motion/public/shots/<節拍>.png 與 shots.json
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { expect, test, type Browser, type Locator, type Page } from "@playwright/test";

const APP = new URL("..", import.meta.url).pathname;
const OUT = new URL("./motion/public/shots/", import.meta.url).pathname;
const SIM = "http://127.0.0.1:4010";
const BASE = "http://localhost:5183";
const VIEW = { width: 1280, height: 720 };
const seed = () => execSync("npm --prefix backend run db:seed", { cwd: APP, stdio: "ignore" });
const simMode = (body: object) =>
  fetch(`${SIM}/__sim/mode`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const taipeiDate = (days: number) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit" }).format(
    new Date(Date.now() + days * 86_400_000),
  );

type Box = { x: number; y: number; w: number; h: number };
function record(name: string, focus: Box[]) {
  const f = OUT + "shots.json";
  const data = existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {};
  data[name] = { focus };
  writeFileSync(f, JSON.stringify(data, null, 1));
}
async function shot(page: Page, name: string, targets: Locator[]) {
  await page.waitForTimeout(350);
  const focus: Box[] = [];
  for (const t of targets) {
    const b = await t.boundingBox();
    if (b) focus.push({ x: b.x, y: b.y, w: b.width, h: b.height });
  }
  await page.screenshot({ path: `${OUT}${name}.png` });
  record(name, focus);
}

async function open(browser: Browser, username: string, name: string) {
  const ctx = await browser.newContext({ baseURL: BASE, viewport: VIEW, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto("/");
  await expect(p.getByTestId("captcha-code")).toHaveText(/^[A-Za-z0-9]{7}$/);
  await p.getByTestId(`quick-fill-${username}`).click();
  await p.getByTestId("login-submit-btn").click();
  await expect(p.getByTestId("header-user")).toContainText(name);
  return { ctx, p };
}

test.beforeAll(() => {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(OUT + "shots.json", "{}");
});
test.beforeEach(async () => {
  seed();
  await simMode({ mode: "success" });
  await fetch(`${SIM}/__sim/messages`, { method: "DELETE" });
});
test.afterAll(async () => {
  seed();
  await simMode({ mode: "success" });
});

test("s1 系統首頁", async ({ browser }) => {
  const { ctx, p } = await open(browser, "wu.chenghan", "吳承翰");
  await p.getByTestId("nav-equipment-status").click();
  await expect(p.getByTestId("equipment-status-table")).toBeVisible();
  await shot(p, "s1-system", []);
  await ctx.close();
});

test("s2a 審核", async ({ browser }) => {
  const { ctx, p } = await open(browser, "wu.chenghan", "吳承翰");
  await p.getByTestId("nav-admin").click();
  await p.getByTestId("review-tab-reservation").click();
  const row = p.getByTestId("pending-row-RV-20261109-10");
  await row.scrollIntoViewIfNeeded();
  await shot(p, "s2a-1-row", [row]);
  await shot(p, "s2a-2-btn", [p.getByTestId("approve-btn-RV-20261109-10")]);
  await p.getByTestId("approve-btn-RV-20261109-10").click();
  const banner = p.getByTestId("admin-banner");
  await expect(banner).toBeVisible();
  await banner.scrollIntoViewIfNeeded();
  await shot(p, "s2a-3-done", [banner]);
  await ctx.close();
});

test("s2b 登記領取", async ({ browser }) => {
  const { ctx, p } = await open(browser, "wu.chenghan", "吳承翰");
  await p.getByTestId("nav-admin").click();
  await p.getByTestId("admin-tab-confirmed").click();
  const row = p.getByTestId("admin-row-RV-20261108-06");
  await row.scrollIntoViewIfNeeded();
  await p.mouse.wheel(0, 120);
  await shot(p, "s2b-1-row", [row]);
  const btn = p.getByTestId("pickup-btn-RV-20261108-06");
  await shot(p, "s2b-2-btn", [btn]);
  await btn.click();
  await expect(p.getByTestId("admin-banner")).toContainText("已完成登記領取");
  await p.getByTestId("admin-tab-checked_out").click();
  const status = p.getByTestId("admin-status-RV-20261108-06");
  await status.scrollIntoViewIfNeeded();
  await p.mouse.wheel(0, 80);
  await shot(p, "s2b-3-status", [status]);
  await ctx.close();
});

test("s2c 改期", async ({ browser }) => {
  const d2 = taipeiDate(2);
  const { ctx, p } = await open(browser, "lin.yating", "林雅婷");
  await p.getByTestId("nav-my-reservations").click();
  const card = p.getByTestId("reservation-card-RV-20261108-05");
  await card.scrollIntoViewIfNeeded();
  await p.mouse.wheel(0, 150);
  const btn = p.getByTestId("reschedule-btn-RV-20261108-05");
  await shot(p, "s2c-1-btn", [btn]);
  await btn.click();
  const dialog = p.getByTestId("reschedule-dialog");
  await expect(dialog).toBeVisible();
  const evening = dialog.getByTestId(`reschedule-cell-${d2}-EVENING`);
  await evening.click();
  const err = dialog.getByTestId("reschedule-dialog-error");
  await expect(err).toBeVisible();
  await shot(p, "s2c-2-blocked", [evening, err]);
  await shot(p, "s2c-3-original", [dialog.getByTestId(`reschedule-cell-${d2}-MORNING`)]);
  const afternoon = dialog.getByTestId(`reschedule-cell-${d2}-AFTERNOON`);
  await afternoon.click();
  await shot(p, "s2c-4-pick", [afternoon]);
  await dialog.getByTestId("reschedule-submit-btn").click();
  const banner = p.getByTestId("my-reservations-banner");
  await expect(banner).toContainText("改期成功");
  await banner.scrollIntoViewIfNeeded();
  await shot(p, "s2c-5-done", [banner]);
  await ctx.close();
});

test("s6 模擬器太頻繁後自動重送成功", async ({ browser }) => {
  const { ctx, p } = await open(browser, "wu.chenghan", "吳承翰");
  // 鏡頭外前置（F2）：Webhook 失效時建立 3 則送出失敗的逾期通知
  await simMode({ mode: "not_found" });
  await p.getByTestId("nav-overdue-notifications").click();
  await p.getByTestId("overdue-check-btn").click();
  await expect(p.getByTestId("overdue-banner")).toBeVisible();
  await p.waitForTimeout(2000);
  await fetch(`${SIM}/__sim/messages`, { method: "DELETE" });
  await simMode({ mode: "rate_limit", retryAfterSeconds: 2, failTimes: 1 });
  await p.reload();
  await p.getByTestId("nav-overdue-notifications").click();
  const row = p.getByTestId("overdue-row-RV-20261109-19");
  await expect(row).toContainText("送出失敗");
  const badge = row.getByTestId("overdue-status-badge");
  await shot(p, "s6-1-failed", [badge]);
  const resend = p.getByTestId("overdue-resend-btn-RV-20261109-19");
  await shot(p, "s6-2-resend", [resend]);
  await resend.click();
  await expect(row).toContainText("送出中");
  await shot(p, "s6-3-sending", [badge]);
  await p.waitForTimeout(5000);
  await p.getByTestId("overdue-refresh-btn").click();
  await expect(row).toContainText("送出成功");
  await expect(row.getByTestId("overdue-attempt-count")).toContainText("3");
  await shot(p, "s6-4-sent", [badge, row.getByTestId("overdue-attempt-count")]);
  const msgs = await (await fetch(`${SIM}/__sim/messages`)).json();
  expect((Array.isArray(msgs) ? msgs : msgs.messages ?? []).length).toBe(1);
  await ctx.close();
});

test("雛形與最終頁面", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 2 });
  const proto = await ctx.newPage();
  await proto.goto(new URL("../../../specs/008-overdue-discord-notification/ui/overdue-notifications.html", import.meta.url).href);
  await proto.waitForTimeout(800);
  await proto.screenshot({ path: OUT + "proto.png" });
  await ctx.close();
  const { ctx: c2, p } = await open(browser, "wu.chenghan", "吳承翰");
  await p.getByTestId("nav-overdue-notifications").click();
  await expect(p.getByTestId("overdue-notifications-table")).toBeVisible();
  await p.waitForTimeout(500);
  await p.screenshot({ path: OUT + "real.png" });
  await c2.close();
});
