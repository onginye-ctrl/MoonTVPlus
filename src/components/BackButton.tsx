import { ArrowLeft } from 'lucide-react';

export function BackButton({ fallback = '/' }: { fallback?: string }) {
  const handleBack = () => {
    // PWA / 直接打开页面时没有可返回的历史记录，
    // history.back() 会无反应，此时用 fallback 兜底，避免返回按钮点不动。
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = fallback;
    }
  };

  return (
    <button
      onClick={handleBack}
      className='w-10 h-10 p-2 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200/50 dark:text-gray-300 dark:hover:bg-gray-700/50 transition-colors'
      aria-label='Back'
    >
      <ArrowLeft className='w-full h-full' />
    </button>
  );
}
