import { useMemo, useState } from 'react';
import { ACHIEVEMENTS, PLAYER_STATS } from '../data/aliMuthannaData';

type StatsFilter = 'all' | 'club' | 'national';
type HonorsFilter = 'all' | 'team' | 'individual';

export function StatsAndHonors() {
  const [statsFilter, setStatsFilter] = useState<StatsFilter>('all');
  const [honorsFilter, setHonorsFilter] = useState<HonorsFilter>('all');

  const filteredStats = useMemo(() => {
    if (statsFilter === 'all') return PLAYER_STATS;
    return PLAYER_STATS.filter((row) => row.category === statsFilter);
  }, [statsFilter]);

  const totals = useMemo(() => {
    return filteredStats.reduce(
      (acc, row) => ({
        matches: acc.matches + row.matches,
        goals: acc.goals + row.goals,
        assists: acc.assists + row.assists,
      }),
      { matches: 0, goals: 0, assists: 0 }
    );
  }, [filteredStats]);

  const filteredHonors = useMemo(() => {
    if (honorsFilter === 'all') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((item) => item.type === honorsFilter);
  }, [honorsFilter]);

  return (
    <div className="space-y-10">
      <section id="honors" className="scroll-mt-24 border-t border-stone-200 pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-stone-900">
              الإنجازات والبطولات
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              الألقاب الجماعية مع نادي القوة الجوية والمنتخب الوطني والجوائز الفردية
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصفية الإنجازات"
            className="inline-flex items-center gap-1 rounded-lg bg-stone-100 p-1 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={honorsFilter === 'all'}
              onClick={() => setHonorsFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                honorsFilter === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              الكل (7)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={honorsFilter === 'team'}
              onClick={() => setHonorsFilter('team')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                honorsFilter === 'team'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              جماعية (4)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={honorsFilter === 'individual'}
              onClick={() => setHonorsFilter('individual')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                honorsFilter === 'individual'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              فردية (3)
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filteredHonors.map((item) => (
            <article
              key={item.id}
              className="border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300"
            >
              <p className="text-xs font-medium text-[#0B6E3D]">
                {item.type === 'team' ? 'إنجاز جماعي' : 'جائزة فردية'}
              </p>
              <h3 className="mt-1.5 font-display text-base font-bold text-stone-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                {item.detail}
                {item.referenceIndex && (
                  <a
                    href={`#ref-${item.referenceIndex}`}
                    className="mr-1 font-mono text-xs font-semibold text-[#0B6E3D] hover:underline"
                  >
                    [{item.referenceIndex}]
                  </a>
                )}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="stats" className="scroll-mt-24 border-t border-stone-200 pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-stone-900">
              إحصائيات اللاعب (تقديرية)
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              سجل المشاركات والأهداف والتمريرات الحاسمة في البطولات الرسمية
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصفية الإحصائيات"
            className="inline-flex items-center gap-1 rounded-lg bg-stone-100 p-1 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={statsFilter === 'all'}
              onClick={() => setStatsFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statsFilter === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              المسيرة الكاملة
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={statsFilter === 'club'}
              onClick={() => setStatsFilter('club')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statsFilter === 'club'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              القوة الجوية
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={statsFilter === 'national'}
              onClick={() => setStatsFilter('national')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statsFilter === 'national'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              المنتخب الوطني
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto border border-stone-200 bg-white">
          <table className="w-full border-collapse text-right text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600">
                <th scope="col" className="px-4 py-3.5">
                  الموسم
                </th>
                <th scope="col" className="px-4 py-3.5">
                  النادي / المنتخب
                </th>
                <th scope="col" className="px-4 py-3.5 text-center">
                  المباريات
                </th>
                <th scope="col" className="px-4 py-3.5 text-center">
                  الأهداف
                </th>
                <th scope="col" className="px-4 py-3.5 text-center">
                  التمريرات الحاسمة
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredStats.map((row) => (
                <tr key={row.id} className="hover:bg-stone-50/70">
                  <td className="px-4 py-3.5 font-mono font-medium text-stone-900 tabular-nums whitespace-nowrap">
                    {row.season}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-stone-800 whitespace-nowrap">
                    {row.team}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono text-stone-800 tabular-nums">
                    {row.matches}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono font-semibold text-[#0B6E3D] tabular-nums">
                    {row.goals}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono text-stone-800 tabular-nums">
                    {row.assists}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-stone-300 bg-stone-50 font-bold text-stone-900">
                <td colSpan={2} className="px-4 py-3.5">
                  المجموع الإجمالي
                </td>
                <td className="px-4 py-3.5 text-center font-mono tabular-nums">
                  {totals.matches}
                </td>
                <td className="px-4 py-3.5 text-center font-mono text-[#0B6E3D] tabular-nums">
                  {totals.goals}
                </td>
                <td className="px-4 py-3.5 text-center font-mono tabular-nums">
                  {totals.assists}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}
