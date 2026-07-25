export default function Tag({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300',
    accent: 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300',
  };

  return (
    <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${variants[variant] || variants.default}`}>
      {children}
    </span>
  );
}
