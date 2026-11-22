# amaoto.me

基于 Astro 7 + Cloudflare Workers 构建的个人博客。

## 常用修改

- **修改网站名称、标语、标签页标题彩蛋、页脚网络信息开关**：编辑 `src/content/site.md`
- **写新文章**：在 `src/content/posts/` 目录下新建 `.md` 文件（参考 `example.md`）
- **首页小挂件 / 点击特效开关**：编辑 `src/config/charms.ts`
- **首页封面图**：`src/assets/hero-station.jpg`（3–11 月雨夜）与 `src/assets/hero-station-snow.jpg`（12–2 月冬雪）

## 本地开发

```bash
npm install
npm run dev
```

## 部署（Cloudflare Workers）

推荐在 Cloudflare 控制台 `Workers & Pages -> amaoto-blog -> Settings -> Build` 中直接关联本 GitHub 仓库实现推送自动部署：

- **Build command**：`npm run build`
- **Deploy command**：`npx wrangler deploy`

也可以在本地手动部署：

```bash
npm run deploy
```
