var e=`Tailwind CSS 是我日常开发中最喜欢的 CSS 框架之一。这里有 10 个实用技巧。

## 1. 自定义组件的 @apply

将常用的样式组合提取为可复用的样式：

\`\`\`css
@layer components {
  .btn-primary {
    @apply bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors;
  }
}
\`\`\`

## 2. 善用 group 和 group-hover

父元素 hover 时改变子元素样式：

\`\`\`html
<div class="group cursor-pointer">
  <h3 class="group-hover:text-blue-600">标题</h3>
  <p class="group-hover:translate-x-1 transition-transform">描述</p>
</div>
\`\`\`

## 3. peer 状态联动

基于兄弟元素状态改变样式：

\`\`\`html
<input class="peer" type="checkbox" />
<label class="peer-checked:text-green-600 peer-checked:line-through">
  已完成的任务
</label>
\`\`\`

## 4. 任意值语法

使用方括号定义一次性值：

\`\`\`html
<div class="w-[327px] bg-[#bada55] text-[14px]">
  自定义值
</div>
\`\`\`

## 5. 响应式设计技巧

默认移动端优先，逐步增强：

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- 卡片 -->
</div>
\`\`\`

## 6. 暗黑模式

使用 \`dark:\` 前缀适配暗黑模式：

\`\`\`html
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
  <!-- 自动适配 -->
</div>
\`\`\`

## 7. 动画和过渡

\`\`\`html
<button class="transition-all duration-200 ease-out hover:scale-105 active:scale-95">
  点击
</button>
\`\`\`

## 8. line-clamp 文本截断

\`\`\`html
<p class="line-clamp-3">
  很长的文本内容会被自动截断为三行...
</p>
\`\`\`

## 9. 使用插件扩展功能

\`@tailwindcss/typography\` 插件为 Markdown 内容提供美观的排版样式：

\`\`\`html
<article class="prose dark:prose-invert">
  <!-- Markdown 渲染内容 -->
</article>
\`\`\`

## 10. container 查询 (现代用法)

\`\`\`html
<div class="@container">
  <div class="@lg:grid-cols-2">
    <!-- 基于父容器宽度而非视口宽度 -->
  </div>
</div>
\`\`\`

## 总结

这些技巧可以帮助你更高效地使用 Tailwind CSS。关键是多练习，让这些工具类成为肌肉记忆！
`;export{e as default};