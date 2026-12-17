import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  CAREER_STAGES,
  PLAYER_PROFILE,
  RELATED_ARCHIVE_REPORTS,
} from '../data/aliMuthannaData';

interface PlayerDossierSidebarProps {
  onSelectArchiveReport?: (articleNumber: string) => void;
}

export function PlayerDossierSidebar({
  onSelectArchiveReport,
}: PlayerDossierSidebarProps) {
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);
  const [activeReportId, setActiveReportId] = useState<string>(
    RELATED_ARCHIVE_REPORTS[0].id
  );

  const handleCopy = async (handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopiedHandle(handle);
      window.setTimeout(() => setCopiedHandle(null), 2000);
    } catch {
      setCopiedHandle(handle);
      window.setTimeout(() => setCopiedHandle(null), 2000);
    }
  };

  return (
    <aside className="space-y-8" aria-label="بطاقة اللاعب والأرشيف">
      <section className="border border-stone-200 bg-white p-6">
        <div className="border-b border-stone-200 pb-4">
          <p className="text-xs font-medium text-stone-500">
            بطاقة البيانات الرسمية · رقم القميص {PLAYER_PROFILE.shirtNumber}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-stone-900">
            {PLAYER_PROFILE.fullName}
          </h2>
          <p className="text-xs text-stone-500" dir="ltr">
            {PLAYER_PROFILE.englishName}
          </p>
        </div>

        <dl className="mt-4 divide-y divide-stone-100 text-sm">
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-stone-500 shrink-0">الميلاد</dt>
            <dd className="text-left font-medium text-stone-900">
              {PLAYER_PROFILE.birthDate} ({PLAYER_PROFILE.ageText})
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-stone-500 shrink-0">الجنسية</dt>
            <dd className="text-left font-medium text-stone-900">
              {PLAYER_PROFILE.nationality}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-stone-500 shrink-0">المركز</dt>
            <dd className="text-left font-medium text-stone-900">
              {PLAYER_PROFILE.position}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-stone-500 shrink-0">النادي الحالي</dt>
            <dd className="text-left font-semibold text-[#0B6E3D]">
              {PLAYER_PROFILE.currentClub}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-stone-500 shrink-0">رقم القميص</dt>
            <dd className="font-mono font-semibold text-stone-900 tabular-nums">
              {PLAYER_PROFILE.shirtNumber}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-stone-500 shrink-0">تاريخ النشر</dt>
            <dd className="text-left font-medium text-stone-900">
              منشور منذ 2021
            </dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-stone-200 pt-5">
          <h3 className="font-display text-sm font-bold text-stone-900">
            التسلسل الزمني للمسيرة
          </h3>
          <div className="mt-3 divide-y divide-stone-100">
            {CAREER_STAGES.map((stage) => (
              <div
                key={stage.period + stage.team}
                className="flex items-start justify-between gap-3 py-2.5 text-xs"
              >
                <div>
                  <p className="font-semibold text-stone-900">{stage.team}</p>
                  <p className="text-stone-500">{stage.role}</p>
                </div>
                <div className="text-left shrink-0">
                  <p className="font-mono font-medium text-stone-700 tabular-nums">
                    {stage.period}
                  </p>
                  <p className="text-stone-500">{stage.record}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-stone-200 pt-5">
          <h3 className="font-display text-sm font-bold text-stone-900">
            الحسابات الرسمية
          </h3>
          <div className="mt-3 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-2 border border-stone-200 bg-stone-50 px-3.5 py-2.5">
              <div>
                <span className="text-xs text-stone-500">إنستغرام</span>
                <p className="font-mono text-sm font-medium text-stone-900" dir="ltr">
                  {PLAYER_PROFILE.instagramHandle}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopy(PLAYER_PROFILE.instagramHandle)}
                  aria-label="نسخ حساب إنستغرام"
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-stone-200 bg-white text-stone-600 transition-colors hover:border-[#0B6E3D] hover:text-[#0B6E3D] cursor-pointer"
                >
                  {copiedHandle === PLAYER_PROFILE.instagramHandle ? (
                    <Check className="h-4 w-4 text-[#0B6E3D]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                <a
                  href={PLAYER_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="فتح حساب إنستغرام"
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-stone-200 bg-white text-stone-600 transition-colors hover:border-[#0B6E3D] hover:text-[#0B6E3D]"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border border-stone-200 bg-stone-50 px-3.5 py-2.5">
              <div>
                <span className="text-xs text-stone-500">تيك توك</span>
                <p className="font-mono text-sm font-medium text-stone-900" dir="ltr">
                  {PLAYER_PROFILE.tiktokHandle}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopy(PLAYER_PROFILE.tiktokHandle)}
                  aria-label="نسخ حساب تيك توك"
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-stone-200 bg-white text-stone-600 transition-colors hover:border-[#0B6E3D] hover:text-[#0B6E3D] cursor-pointer"
                >
                  {copiedHandle === PLAYER_PROFILE.tiktokHandle ? (
                    <Check className="h-4 w-4 text-[#0B6E3D]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                <a
                  href={PLAYER_PROFILE.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="فتح حساب تيك توك"
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-stone-200 bg-white text-stone-600 transition-colors hover:border-[#0B6E3D] hover:text-[#0B6E3D]"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border border-stone-200 bg-white p-6">
        <div className="border-b border-stone-200 pb-3">
          <h3 className="font-display text-base font-bold text-stone-900">
            أرشيف تقارير كووورة
          </h3>
          <p className="mt-1 text-xs text-stone-500">
            تسلسل التغطية الصحفية للاعب منذ عام 2021
          </p>
        </div>

        <div className="mt-4 divide-y divide-stone-100">
          {RELATED_ARCHIVE_REPORTS.map((report) => {
            const isSelected = activeReportId === report.id;
            return (
              <div key={report.id} className="py-3.5 first:pt-1 last:pb-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveReportId(report.id);
                    onSelectArchiveReport?.(report.articleNumber);
                  }}
                  className="w-full text-right group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B6E3D]"
                >
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span>{report.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{report.date}</span>
                  </div>
                  <p
                    className={`mt-1 text-sm font-semibold leading-snug transition-colors ${
                      isSelected
                        ? 'text-[#0B6E3D]'
                        : 'text-stone-900 group-hover:text-[#0B6E3D]'
                    }`}
                  >
                    {report.title}
                  </p>
                </button>
                {isSelected && (
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">
                    {report.summary}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
