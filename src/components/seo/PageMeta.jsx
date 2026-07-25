import { Helmet } from 'react-helmet-async';

export default function PageMeta({ title, description, ogImage, ogType = 'website' }) {
  const defaultTitle = '张三 | 全栈开发工程师';
  const defaultDescription = '张三的个人作品集与博客 — 全栈开发工程师，热爱构建优雅、实用的 Web 应用。';
  const defaultOgImage = '/og-default.png';

  const pageTitle = title ? `${title} | 张三` : defaultTitle;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:image" content={ogImage || defaultOgImage} />
      <meta property="og:type" content={ogType} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      <meta name="twitter:image" content={ogImage || defaultOgImage} />
    </Helmet>
  );
}
