import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  src: string;
  title: string;
  caption: string;
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) {
    return null;
  }

  const active = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      className="fixed inset-0 z-[60] bg-[#172736]/96 text-white flex flex-col justify-between p-5 sm:p-8 lg:p-12"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-6 border-b border-white/15 pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs uppercase tracking-[0.14em] text-[#AEB8C1] tabular-nums">
          Project Photo {activeIndex + 1} / {items.length}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex items-center gap-2 min-h-[44px] min-w-[44px] justify-center bg-transparent border-none text-white hover:text-[#E98A3A] cursor-pointer text-xs font-bold uppercase tracking-[0.12em]"
        >
          <span>Close</span>
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="flex-1 flex items-center justify-center py-6 min-h-0 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          aria-label="Previous project image"
          className="hidden sm:inline-flex items-center justify-center min-w-[48px] min-h-[48px] bg-transparent border-none text-white/80 hover:text-white cursor-pointer mr-4"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        <figure className="max-h-full max-w-5xl flex flex-col items-center">
          <img
            src={active.src}
            alt={active.title}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto object-contain"
          />
          <figcaption className="mt-5 text-center max-w-2xl">
            <h3 className="text-lg sm:text-xl font-bold text-white">{active.title}</h3>
            <p className="mt-1 text-sm text-[#EBECEA]/80">{active.caption}</p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          aria-label="Next project image"
          className="hidden sm:inline-flex items-center justify-center min-w-[48px] min-h-[48px] bg-transparent border-none text-white/80 hover:text-white cursor-pointer ml-4"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>

      <div
        className="flex sm:hidden items-center justify-between pt-4 border-t border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          className="inline-flex items-center gap-1 min-h-[44px] bg-transparent border-none text-white text-xs font-bold uppercase tracking-wider"
        >
          <ChevronLeft className="w-4 h-4" /> Prev
        </button>
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          className="inline-flex items-center gap-1 min-h-[44px] bg-transparent border-none text-white text-xs font-bold uppercase tracking-wider"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
