import { useEffect, useState } from 'react';
import { Check, Copy, Printer, User } from 'lucide-react';
import { ArticleComments } from './components/ArticleComments';
import { PlayerDossierSidebar } from './components/PlayerDossierSidebar';
import { StatsAndHonors } from './components/StatsAndHonors';
import { TopNav } from './components/TopNav';
import {
  ARTICLE_META,
  PLAYER_IMAGE_PATH,
  PLAYER_PROFILE,
  PLAYING_STYLE_TRAITS,
  REFERENCES,
} from './data/aliMuthannaData';

export default function App() {
  const [imageError, setImageError] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [activeArticleId, setActiveArticleId] = useState(
    ARTICLE_META.articleNumber
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(next);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard fallback ignored if permission restricted
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleCopyArticleSummary = async () => {
    const summaryText = `${ARTICLE_META.headline}\n${ARTICLE_META.location} — ${ARTICLE_META.publishedDate} (${ARTICLE_META.publishedSinceLabel})\n\n${PLAYER_PROFILE.fullName} (${PLAYER_PROFILE.englishName}) — مهاجم نادي ${PLAYER_PROFILE.currentClub} والمنتخب العراقي (رقم القميص ${PLAYER_PROFILE.shirtNumber}).`;
    try {
      await navigator.clipboard.writeText(summaryText);
    } catch {
      // Clipboard fallback ignored if permission restricted
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 2200);
  };

  return (
    <div id="top" className="min-h-screen bg-[#f7f8f7] text-stone-900">
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-40 h-0.5 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#0B6E3D] transition-transform duration-150 origin-right"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <TopNav copied={copiedLink} onShare={handleShareLink} />

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-10">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-xs text-stone-500"
        >
          <span>{ARTICLE_META.portalName}</span>
          <span aria-hidden="true">/</span>
          <span>{ARTICLE_META.section}</span>
          <span aria-hidden="true">/</span>
          <span>أخبار</span>
          <span aria-hidden="true">/</span>
          <span>{ARTICLE_META.club}</span>
          <span aria-hidden="true">/</span>
          <span className="font-mono text-stone-700 tabular-nums">
            خبر #{activeArticleId}
          </span>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <article className="lg:col-span-8 space-y-8">
            <header className="border-b border-stone-200 pb-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-stone-600">
                <span className="font-semibold text-[#0B6E3D]">
                  {ARTICLE_META.publishedSinceLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{ARTICLE_META.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>آخر تحديث: {ARTICLE_META.lastUpdated}</span>
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold leading-snug text-stone-950 sm:text-4xl sm:leading-tight [text-wrap:balance]">
                {ARTICLE_META.headline}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600 sm:text-lg">
                {ARTICLE_META.deck}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-stone-500">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-stone-800">
                    {ARTICLE_META.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{ARTICLE_META.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>ملف موثق بالمراجع الرسمية</span>
                </div>

                <div className="no-print flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyArticleSummary}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#0B6E3D] hover:text-[#0B6E3D] cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0B6E3D]" aria-hidden="true" />
                        <span>تم نسخ الملخص</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>نسخ ملخص الخبر</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#0B6E3D] hover:text-[#0B6E3D] cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>طباعة</span>
                  </button>
                </div>
              </div>
            </header>

            <figure className="border border-stone-200 bg-white p-2 sm:p-3">
              {!imageError ? (
                <div className="overflow-hidden bg-stone-100 aspect-[4/3] sm:aspect-[16/11]">
                  <img
                    src={PLAYER_IMAGE_PATH}
                    alt={PLAYER_PROFILE.imageCaption}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 p-6 text-center">
                  <User className="h-12 w-12 text-stone-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold text-stone-700">
                    {PLAYER_PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    {PLAYER_PROFILE.imageCaption}
                  </p>
                </div>
              )}
              <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-stone-500">
                <span>{PLAYER_PROFILE.imageCaption}</span>
                <span className="font-mono tabular-nums">
                  #{PLAYER_PROFILE.shirtNumber} · أرشيف كووورة
                </span>
              </figcaption>
            </figure>

            <section className="max-w-prose space-y-5 text-base leading-loose text-stone-800">
              <p>
                <strong className="font-bold text-stone-950">
                  علي مثنى حسن
                </strong>{' '}
                (بالإنجليزية:{' '}
                <span dir="ltr" className="font-medium text-stone-700">
                  {PLAYER_PROFILE.englishName}
                </span>
                )؛ وُلد في{' '}
                <span className="font-medium text-stone-900">
                  2 أبريل 2005
                </span>
                ، هو لاعب كرة قدم عراقي محترف يلعب في مركز الهجوم لنادي القوة
                الجوية والمنتخب العراقي. ومنذ بروز اسمه في تقارير المتابعة
                المحلية المنشورة منذ عام 2021، يُعد أحد أبرز المواهب الشابة في
                الكرة العراقية، ويتميّز بمرونة تكتيكية عالية تسمح له باللعب كرأس
                حربة صريح أو كمهاجم متأخر، ويرتدي القميص رقم 4.
                <a
                  href="#ref-1"
                  className="mr-1 font-mono text-xs font-semibold text-[#0B6E3D] hover:underline"
                >
                  [1]
                </a>
                <a
                  href="#ref-2"
                  className="mr-1 font-mono text-xs font-semibold text-[#0B6E3D] hover:underline"
                >
                  [2]
                </a>
              </p>
            </section>

            <section
              id="career"
              className="scroll-mt-24 border-t border-stone-200 pt-8 space-y-6"
            >
              <h2 className="font-display text-2xl font-bold text-stone-900">
                السيرة المهنية
              </h2>

              <div className="max-w-prose space-y-6 text-base leading-loose text-stone-800">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    البدايات ونادي القوة الجوية (منذ 2021)
                  </h3>
                  <p className="mt-2">
                    بدأ علي مثنى مسيرته في صفوف نادي القوة الجوية خلال الفترة
                    بين عامي 2020 و2023، حيث تدرّج في الفئات العمرية ولفت الأنظار
                    مبكراً منذ عام 2021 قبل أن يصل إلى الفريق الأول في عام 2023.
                    وبفضل رؤيته الثاقبة للملعب وتحركاته الذكية، استطاع حجز
                    مكانة أساسية في تشكيلة «الصقور»، وخاض 40 مباراة سجل خلالها
                    19 هدفاً، مساهماً في قيادة الفريق لتحقيق عدة ألقاب محلية،
                    ومتميزاً بقدرته على تحويل مجرى المباريات بلمسة واحدة.
                    <a
                      href="#ref-1"
                      className="mr-1 font-mono text-xs font-semibold text-[#0B6E3D] hover:underline"
                    >
                      [1]
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    المسيرة الدولية مع أسود الرافدين
                  </h3>
                  <p className="mt-2">
                    استُدعي علي لتمثيل المنتخب العراقي في عدة فئات عمرية،
                    وصولاً إلى المنتخب الوطني الأول بدءاً من عام 2024، حيث شارك
                    في 10 مباريات دولية أحرز خلالها 4 أهداف. وتميزت مشاركاته
                    الدولية بالقدرة على التكيف مع مختلف أساليب اللعب، مما جعله
                    خياراً استراتيجياً للمدربين بفضل سرعته في التحول من الحالة
                    الدفاعية إلى الهجومية.
                    <a
                      href="#ref-3"
                      className="mr-1 font-mono text-xs font-semibold text-[#0B6E3D] hover:underline"
                    >
                      [3]
                    </a>
                    <a
                      href="#ref-6"
                      className="mr-1 font-mono text-xs font-semibold text-[#0B6E3D] hover:underline"
                    >
                      [6]
                    </a>
                  </p>
                </div>
              </div>
            </section>

            <section
              id="playing-style"
              className="scroll-mt-24 border-t border-stone-200 pt-8 space-y-5"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-stone-900">
                  أسلوب اللعب والتحليل الفني
                </h2>
                <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-stone-600">
                  يُصنف علي مثنى حسن كمهاجم «شامل»؛ فهو لا يعتمد فقط على تسجيل
                  الأهداف، بل يجمع بين ثلاث ركائز فنية رئيسية داخل الملعب:
                  <a
                    href="#ref-4"
                    className="mr-1 font-mono text-xs font-semibold text-[#0B6E3D] hover:underline"
                  >
                    [4]
                  </a>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {PLAYING_STYLE_TRAITS.map((trait) => (
                  <div
                    key={trait.index}
                    className="border border-stone-200 bg-white p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-[#0B6E3D] tabular-nums">
                      {trait.index}.
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold text-stone-900">
                      {trait.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {trait.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <StatsAndHonors />

            <section
              id="personal-life"
              className="scroll-mt-24 border-t border-stone-200 pt-8"
            >
              <h2 className="font-display text-2xl font-bold text-stone-900">
                الحياة الشخصية والتواصل
              </h2>
              <p className="mt-2 max-w-prose text-base leading-relaxed text-stone-700">
                يُعرف علي مثنى حسن بانضباطه العالي داخل الملعب وخارجه، ويحظى
                بمتابعة جماهيرية واسعة عبر حساباته الرسمية الموثقة في منصتي{' '}
                <span className="font-semibold text-stone-900">إنستغرام</span> (
                <span dir="ltr" className="font-mono text-sm text-[#0B6E3D]">
                  {PLAYER_PROFILE.instagramHandle}
                </span>
                ) و
                <span className="font-semibold text-stone-900">تيك توك</span> (
                <span dir="ltr" className="font-mono text-sm text-[#0B6E3D]">
                  {PLAYER_PROFILE.tiktokHandle}
                </span>
                ).
              </p>
            </section>

            <section
              id="references"
              className="scroll-mt-24 border-t border-stone-200 pt-8"
            >
              <h2 className="font-display text-2xl font-bold text-stone-900">
                المراجع والمصادر
              </h2>
              <ol className="mt-4 divide-y divide-stone-200 border border-stone-200 bg-white">
                {REFERENCES.map((refItem) => (
                  <li
                    key={refItem.id}
                    id={`ref-${refItem.id}`}
                    className="scroll-mt-24 p-4 text-sm"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0B6E3D] tabular-nums pt-0.5">
                        [{refItem.id}]
                      </span>
                      <div className="space-y-1">
                        <p className="font-semibold text-stone-900">
                          «{refItem.title}»
                        </p>
                        <p className="text-xs text-stone-500">
                          {refItem.publisher} · {refItem.publishedDate} · تاريخ
                          الاطلاع: {refItem.accessedDate}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <ArticleComments />
          </article>

          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <PlayerDossierSidebar
              onSelectArchiveReport={(articleNumber) =>
                setActiveArticleId(articleNumber)
              }
            />
          </div>
        </div>
      </main>

      <footer className="mt-16 border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-8 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            كووورة — أرشيف كرة القدم العراقية · خبر رقم{' '}
            <span className="font-mono tabular-nums">
              {ARTICLE_META.articleNumber}
            </span>{' '}
            · منشور منذ 2021
          </p>
          <a
            href="#top"
            className="font-semibold text-stone-700 transition-colors hover:text-[#0B6E3D]"
          >
            العودة إلى أعلى الصفحة
          </a>
        </div>
      </footer>
    </div>
  );
}
