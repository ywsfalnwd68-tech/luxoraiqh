import { Check, Share2 } from 'lucide-react';

interface TopNavProps {
  copied: boolean;
  onShare: () => void;
}

export function TopNav({ copied, onShare }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="font-display text-2xl font-extrabold tracking-tight text-[#0B6E3D] whitespace-nowrap shrink-0"
        >
          كووورة
        </a>

        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#career"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0B6E3D] hover:underline underline-offset-8"
          >
            السيرة المهنية
          </a>
          <a
            href="#playing-style"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0B6E3D] hover:underline underline-offset-8"
          >
            أسلوب اللعب
          </a>
          <a
            href="#honors"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0B6E3D] hover:underline underline-offset-8"
          >
            البطولات
          </a>
          <a
            href="#stats"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0B6E3D] hover:underline underline-offset-8"
          >
            الإحصائيات
          </a>
          <a
            href="#references"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0B6E3D] hover:underline underline-offset-8"
          >
            المراجع
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#0B6E3D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#095831] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E3D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تم نسخ الرابط</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>مشاركة الخبر</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
