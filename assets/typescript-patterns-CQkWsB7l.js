var e=`## 前言

TypeScript 的类型系统非常强大，但很多开发者只使用了其中最基础的功能。本文分享 6 个在实际项目中能显著提升代码质量的 TypeScript 模式。

## 1. 类型守卫（Type Guards）

使用 \`is\` 关键字定义自定义类型守卫：

\`\`\`typescript
interface Cat {
  meow(): void;
}

interface Dog {
  bark(): void;
}

function isCat(animal: Cat | Dog): animal is Cat {
  return 'meow' in animal;
}

function handleAnimal(animal: Cat | Dog) {
  if (isCat(animal)) {
    animal.meow(); // 类型已缩小为 Cat
  } else {
    animal.bark(); // 类型已缩小为 Dog
  }
}
\`\`\`

## 2. 模板字面量类型

TypeScript 4.1+ 支持字符串模板类型，可以构建精确的字符串约束：

\`\`\`typescript
type EventName = \`on\${Capitalize<string>}\`;
// 'onClick' | 'onChange' | 'onSubmit' | ...

type CSSUnit = \`\${number}\${'px' | 'rem' | 'em' | '%'}\`;
// '16px' | '2rem' | '100%' | ...
\`\`\`

## 3. 条件类型与 \`infer\`

\`\`\`typescript
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type A = UnwrapPromise<Promise<string>>;  // string
type B = UnwrapPromise<number>;           // number

// 提取函数返回类型
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
\`\`\`

## 4. \`satisfies\` 操作符

\`satisfies\` 在类型检查的同时保留字面量类型：

\`\`\`typescript
const config = {
  api: 'https://api.example.com',
  timeout: 5000,
  retries: 3,
} satisfies Record<string, string | number>;

// config.api 的类型仍然是 'https://api.example.com'（字面量类型）
// 而不是 string | number
\`\`\`

## 5. \`as const\` 断言

将整个对象标记为只读并推断最窄类型：

\`\`\`typescript
const ROUTES = {
  home: '/',
  blog: '/blog',
  about: '/about',
} as const;

type Route = (typeof ROUTES)[keyof typeof ROUTES];
// '/' | '/blog' | '/about'
\`\`\`

## 6. 判别联合类型（Discriminated Unions）

使用字面量字段来区分联合类型中的各个成员：

\`\`\`typescript
type Result<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }
  | { status: 'loading' };

function render<T>(result: Result<T>) {
  switch (result.status) {
    case 'success':
      return result.data;  // 类型安全
    case 'error':
      return result.error.message;
    case 'loading':
      return 'Loading...';
  }
}
\`\`\`

## 总结

这些 TypeScript 模式在大型项目中特别有价值。它们能让类型系统为你工作，在编译时捕获更多错误，减少运行时 bug。熟练运用这些技巧，可以显著提升代码的安全性和可维护性。
`;export{e as default};