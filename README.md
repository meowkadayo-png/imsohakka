# Hakka-Spark｜客語微光

Mobile-first 客語碎片化學習 Web App。技術採用 Next.js App Router、TypeScript、Tailwind CSS、Prisma 與 PostgreSQL。

## 本機啟動

1. 安裝 Node.js 20 或更新版本，以及 PostgreSQL。
2. 複製 `.env.example` 為 `.env`，填入 PostgreSQL `DATABASE_URL`。
3. 執行 `npm install`。
4. 執行 `npx prisma db push` 建立資料表。
5. 執行 `npm run db:seed` 載入範例資料。
6. 執行 `npm run dev`，開啟 `http://localhost:3000`。

## Render 部署

將此 repository 推送到 GitHub，於 Render 選擇 **New > Blueprint** 並連接 repository。`render.yaml` 會建立 Managed PostgreSQL 與 Node Web Service；建置時安裝套件、同步 Prisma schema，再建立 Next.js production build。Render 會注入資料庫連線字串。

部署後可從 Render Shell 執行 `npm run db:seed` 載入範例資料。正式環境持續演進時，建議以 Prisma migration 管理 schema 變更，再將 `render.yaml` 的 `db push` 改為 `migrate deploy`。

## API

- `GET /api/lessons`：列出每日課程。

## 客語資料

種子資料以臺中通勤、辦公室、午餐、市場與高鐵出差為情境。客語拼音與逐字稿先作為原型示例，正式公開前請由四縣腔及大埔腔母語者校訂；音檔與影片 URL 暫留空值。
