var e=`React 在过去几年中有了长足的发展。本文总结了 2026 年 React 开发中的一些最佳实践。

## 1. 优先使用函数组件和 Hooks

函数组件配合 Hooks 已经成为 React 开发的标准模式：

\`\`\`jsx
// ✅ 推荐
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
\`\`\`

## 2. 合理的组件拆分

保持组件小而聚焦，每个组件只做一件事：

- **展示组件**：负责 UI 渲染，不包含业务逻辑
- **容器组件**：负责数据获取和状态管理
- **布局组件**：负责页面结构

## 3. 状态管理选择

| 场景 | 推荐方案 |
|------|---------|
| 组件内部状态 | \`useState\` |
| 跨组件共享 | \`useContext\` + \`useReducer\` |
| 服务端状态 | React Query / SWR |
| 复杂全局状态 | Zustand / Jotai |

## 4. 性能优化

\`\`\`jsx
// 使用 memo 避免不必要的重渲染
const ExpensiveComponent = memo(({ data }) => {
  return <div>{/* ... */}</div>;
});

// 使用 useMemo 缓存计算结果
const sorted = useMemo(() => data.sort(), [data]);

// 使用 useCallback 稳定回调引用
const handleClick = useCallback(() => {
  // ...
}, []);
\`\`\`

## 5. TypeScript 集成

\`\`\`typescript
interface Props {
  title: string;
  count: number;
  onAction: (id: string) => void;
}

function MyComponent({ title, count, onAction }: Props) {
  // ...
}
\`\`\`

## 总结

React 最佳实践的核心思想是：**保持简单、可预测和可测试**。不要过度设计，选择适合项目规模的技术方案。

如果你有其他好的实践建议，欢迎交流！
`;export{e as default};