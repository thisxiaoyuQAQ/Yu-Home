# Zhi Yu 个人主页

原生 HTML / CSS / JavaScript + Three.js 构建的个人主页。站点内容位于仓库根目录，`app/route.js` 仅用于兼容 EdgeOne 的 Next.js 构建预设，把 `index.html` 原样输出到 `/`。

## 本地预览

双击 `打开网站.bat`，或在仓库根目录运行：

```bash
python -m http.server 8000
```

## 部署

推送到 `main` 分支后，EdgeOne Pages 自动构建并部署。

- 构建命令：`npm run build`
- 输出目录：`.next`
- Node.js：20+（推荐 22）

构建时 `scripts/prepare-static.mjs` 会把静态资源复制到 `public/`，并把首页 HTML 生成到 `lib/home-html.js`，由根路由输出。
