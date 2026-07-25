import { Link } from 'react-router-dom';
import PageMeta from '../components/seo/PageMeta';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta title="页面未找到" />
      <section className="section-container text-center py-24">
        <p className="text-8xl font-bold text-gray-200 dark:text-gray-700 mb-4">
          404
        </p>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          页面未找到
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-md mx-auto">
          你访问的页面不存在，可能已被移除或链接有误。
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button to="/">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
            </svg>
            返回首页
          </Button>
          <Button variant="outline" to="/blog">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            浏览博客
          </Button>
        </div>
      </section>
    </>
  );
}
