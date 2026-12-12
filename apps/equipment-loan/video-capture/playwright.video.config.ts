// 介紹影片用的實機錄影設定：沿用 e2e 的伺服器與固定時鐘（台北 14:30），只換測試目錄並開啟錄影。
// 執行：在 apps/equipment-loan/ 下 `npx playwright test -c video-capture/playwright.video.config.ts`
import base from "../playwright.config";
import { defineConfig } from "@playwright/test";

export default defineConfig({
  ...base,
  testDir: ".",
  outputDir: "../../../docs/video/production/raw",
  timeout: 120_000,
  use: {
    ...base.use,
    viewport: { width: 1280, height: 720 },
    video: { mode: "on", size: { width: 1280, height: 720 } },
    launchOptions: { slowMo: 250 },
  },
  projects: [{ name: "video", use: { viewport: { width: 1280, height: 720 } } }],
  webServer: (base.webServer as any[]).map((s) => ({ ...s, cwd: new URL("..", import.meta.url).pathname })),
});
