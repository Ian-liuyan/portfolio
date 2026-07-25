export default function Card({ children, className = '', hover = true }) {
  return (
    <div
      className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 ${hover ? 'hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 transition-all' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
