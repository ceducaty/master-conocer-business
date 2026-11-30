import { useEffect, useState } from 'react';

export function TopProgressBar() {
  const [progress, setProgress] = useState<number>(10);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;

      if (docHeight <= 0) {
        setProgress(10);
        return;
      }

      const scrollRatio = Math.min(1, Math.max(0, scrollTop / docHeight));
      const nextProgress = Math.min(100, Math.max(10, Math.round(10 + scrollRatio * 90)));
      setProgress(nextProgress);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      className="sticky top-0 z-50 border-b border-[#1B2E2A]/12 bg-[#1B2E2A] text-white"
      role="progressbar"
      aria-label="Avance de recorrido de la página"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      <div className="mx-auto flex h-7 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-[#79C42B] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono text-xs font-bold text-[#FFDF00] tabular-nums whitespace-nowrap shrink-0">
          {progress}% de avance
        </span>
      </div>
    </div>
  );
}
