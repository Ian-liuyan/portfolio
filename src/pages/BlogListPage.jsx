import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/seo/PageMeta';
import SectionHeading from '../components/ui/SectionHeading';
import Tag from '../components/ui/Tag';
import Card from '../components/ui/Card';
import { blogPosts } from '../content/blog';

const ALL_TAGS = [...new Set(blogPosts.flatMap((p) => p.tags))].sort();

export default function BlogListPage() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState(null);

  const filtered = useMemo(() => {
    let list = blogPosts;

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    if (activeTag) {
      list = list.filter((p) => p.tags.includes(activeTag));
    }

    return list;
  }, [search, activeTag]);

  return (
    <>
      <PageMeta
        title="博客"
        description="技术文章、项目总结和开发心得"
      />

      <section className="section-container">
        <SectionHeading
          title="博客"
          subtitle="技术文章、项目总结和开发心得"
        />

        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveTag(null);
              }}
              placeholder="搜索文章..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow"
            />
          </div>
        </div>

        {/* Tag filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveTag(null)}
            className={`text-xs font-medium px-3 py-1 rounded-full transition-colors ${
              activeTag === null
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            全部
          </button>
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`text-xs font-medium px-3 py-1 rounded-full transition-colors ${
                activeTag === tag
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Post list */}
        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
            {filtered.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
                <Card className="h-full group-hover:border-primary-300 dark:group-hover:border-primary-700">
                  <div className="flex flex-col h-full">
                    <div className="flex-1">
                      <time className="text-xs text-gray-400 dark:text-gray-500 mb-2 block">
                        {post.date}
                      </time>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <svg
              className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-gray-500 dark:text-gray-400 mb-2">
              没有找到相关文章
            </p>
            <button
              onClick={() => {
                setSearch('');
                setActiveTag(null);
              }}
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
            >
              清除所有筛选
            </button>
          </div>
        )}
      </section>
    </>
  );
}
