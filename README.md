# AI 自動化工具推薦站（Docusaurus 專案）

這是「方案A：AI 自動化聯盟行銷網站」的起始專案骨架，已內建：

- 首頁（`src/pages/index.js`）
- 支柱頁「AI 自動化工具終極指南」（`docs/intro.md`）
- 第一篇集群頁教學文章：Make.com 教學（`blog/2026-07-07-make-com-ai-automation-tutorial/`）
- 免責聲明頁（`src/pages/disclosure.md`，聯盟行銷法規要求）
- 深藍 + 訊號青綠的自訂主題（`src/css/custom.css`）

## 本機開發

需要先安裝 [Node.js](https://nodejs.org/) 18 以上版本。

```bash
npm install
npm run start
```

瀏覽器會自動開啟 `http://localhost:3000`。

## 部署上線（推薦 Vercel）

1. 把整個資料夾推送到你的 GitHub 倉庫。
2. 登入 [vercel.com](https://vercel.com/)（用 GitHub 帳號登入）。
3. 「Add New Project」→ 匯入這個倉庫 → Vercel 會自動偵測 Docusaurus，直接按「Deploy」。
4. 拿到網址後，回來修改 `docusaurus.config.js` 裡的 `url` 欄位為你實際的網域。

## 接下來要做的事

1. **加入聯盟連結**：註冊 Make.com、Jasper.ai 等工具的 Affiliate 計畫，
   把連結貼進 `blog/2026-07-07-make-com-ai-automation-tutorial/index.md` 裡標記的位置。
2. **每週新增 1-2 篇文章**：複製現有的 blog 資料夾結構，用 Kimi/Qwen 產出草稿後貼入。
3. **接上 Google Analytics / Search Console**：在 `docusaurus.config.js` 的 `presets` 設定中加入 GA4。
4. **自動更新機制**：之後可用 Firecrawl 抓取官方文檔，轉成 Markdown 存入新的 blog 文章。

祝你 90 天計畫順利！
