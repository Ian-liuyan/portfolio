var e=`## 为什么选择这个技术栈？

在 2026 年，前端工具链已经非常成熟。经过比较多个方案后，我选择了 **React 19 + Vite 8 + Tailwind CSS** 的组合。

### 项目初始化

使用 Vite 创建 React 项目非常简单：

\`\`\`bash
npm create vite@latest portfolio -- --template react
cd portfolio
npm install
\`\`\`

Vite 8 带来了更快的冷启动速度和 HMR 体验，配合 React 19 的改进，开发体验非常流畅。

### 安装依赖

\`\`\`bash
npm install react-router-dom react-helmet-async react-markdown remark-gfm
npm install -D tailwindcss @tailwindcss/typography postcss autoprefixer
\`\`\`

### Tailwind CSS 配置

Tailwind CSS 的 class-based 方案让样式编写效率极高。通过 \`darkMode: 'class'\` 配置可以方便地实现深色模式切换。

### 路由设计

使用 React Router v7，我设计了以下路由：

| 路径 | 页面 | 说明 |
|---|---|---|
| \`/\` | 首页 | Hero + 关于 + 项目 + 联系 |
| \`/blog\` | 博客列表 | 搜索 + 标签筛选 |
| \`/blog/:slug\` | 文章详情 | Markdown 动态渲染 |

### 部署

项目使用 GitHub Actions 自动部署到 GitHub Pages。每次推送到 main 分支，CI 会自动构建并部署。

## 总结

整个过程非常顺畅，从零到部署上线只用了不到一天时间。这个技术栈的开发者体验（DX）非常出色，推荐给正在考虑搭建个人网站的开发者。
`;export{e as default};