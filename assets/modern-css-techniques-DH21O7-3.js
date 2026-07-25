var e=`## 前言

CSS 在近几年经历了爆炸式的发展。2026 年，所有主流浏览器都已经支持了许多曾经只能通过 JavaScript 或预处理器实现的功能。本文将介绍 6 个在实际项目中非常有用的现代 CSS 特性。

## 1. Container Queries

Container Queries 允许我们基于父容器的大小而非视口大小来应用样式，这对于组件化开发非常有用：

\`\`\`css
.card-container {
  container-type: inline-size;
  container-name: card;
}

@container card (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
\`\`\`

## 2. View Transitions API

页面切换动画现在可以通过纯 CSS 实现：

\`\`\`css
::view-transition-old(root) {
  animation: fade-out 0.3s ease-out;
}

::view-transition-new(root) {
  animation: fade-in 0.3s ease-in;
}
\`\`\`

## 3. CSS Nesting

原生的 CSS 嵌套语法已经在所有主流浏览器中得到支持：

\`\`\`css
.card {
  background: white;
  border-radius: 0.5rem;

  & .title {
    font-size: 1.25rem;
    font-weight: 600;
  }

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}
\`\`\`

## 4. Cascade Layers

\`@layer\` 规则让我们可以显式控制样式优先级：

\`\`\`css
@layer reset, components, utilities;

@layer reset {
  * { margin: 0; padding: 0; }
}

@layer components {
  .button { /* ... */ }
}
\`\`\`

## 5. \`has()\` 选择器

\`:has()\` 被称为"父选择器"，它彻底改变了 CSS 的选择器能力：

\`\`\`css
/* 当包含图片时，调整卡片布局 */
.card:has(img) {
  grid-template-rows: auto 1fr;
}

/* 当输入框有错误时，调整表单组样式 */
.form-group:has(input:invalid) {
  border-color: red;
}
\`\`\`

## 6. Scroll-Driven Animations

滚动驱动的动画不需要任何 JavaScript：

\`\`\`css
@keyframes reveal {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-on-scroll {
  animation: reveal linear;
  animation-timeline: view();
  animation-range: entry 10% entry 90%;
}
\`\`\`

## 总结

这些现代 CSS 特性正在改变我们编写样式的方式。它们不仅减少了 JavaScript 的依赖，还让代码更加语义化和可维护。建议在实际项目中逐步尝试这些新技术。
`;export{e as default};