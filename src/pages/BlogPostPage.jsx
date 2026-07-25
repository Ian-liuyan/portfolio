import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PageMeta from '../components/seo/PageMeta';
import Tag from '../components/ui/Tag';
import { blogPosts } from '../content/blog';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [error, setError] = useState(false);

  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    if (!post) {
      setError(true);
      return;
    }

    let cancelled = false;

    import(`../content/blog/${slug}.md?raw`)
      .then((mod) => {
        if (!cancelled) setContent(mod.default);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [slug, post]);

  if (error || !post) {
    return (
      <section className="section-container text-center py-24">
        <PageMeta title="文章未找到" />
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          文章未找到
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          你访问的文章可能已被移除，或者链接有误。
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回博客列表
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageMeta
        title={post.title}
        description={post.excerpt}
        ogType="article"
      />

      <article className="section-container">
        {/* Back link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回博客
        </Link>

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <time>{post.date}</time>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="max-w-none prose prose-gray dark:prose-invert prose-lg prose-headings:font-bold prose-a:text-primary-600 dark:prose-a:text-primary-400 prose-code:before:content-none prose-code:after:content-none prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-pre:bg-gray-900 dark:prose-pre:bg-gray-800 prose-pre:rounded-xl prose-img:rounded-xl">
          {content ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          ) : (
            <div className="space-y-4 animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
          {(() => {
            const idx = blogPosts.findIndex((p) => p.slug === slug);
            const prev = idx > 0 ? blogPosts[idx - 1] : null;
            const next = idx < blogPosts.length - 1 ? blogPosts[idx + 1] : null;

            return (prev || next) ? (
              <nav className="flex flex-col sm:flex-row justify-between gap-4">
                {prev ? (
                  <Link
                    to={`/blog/${prev.slug}`}
                    className="group flex-1 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 transition-colors"
                  >
                    <span className="text-xs text-gray-400 dark:text-gray-500">上一篇文章</span>
                    <span className="block text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mt-1">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <div className="flex-1" />
                )}
                {next ? (
                  <Link
                    to={`/blog/${next.slug}`}
                    className="group flex-1 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 transition-colors text-right"
                  >
                    <span className="text-xs text-gray-400 dark:text-gray-500">下一篇文章</span>
                    <span className="block text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mt-1">
                      {next.title}
                    </span>
                  </Link>
                ) : (
                  <div className="flex-1" />
                )}
              </nav>
            ) : null;
          })()}
        </div>
      </article>
    </>
  );
}
