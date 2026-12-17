import { FormEvent, useEffect, useState } from 'react';

interface CommentItem {
  id: string;
  author: string;
  date: string;
  text: string;
}

const STORAGE_KEY = 'kooora_ali_muthanna_comments_v1';

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'c-2021',
    author: 'أحمد العراقي',
    date: '15 أغسطس 2021',
    text: 'منذ متابعته في الفئات العمرية لنادي القوة الجوية كان واضحاً أن علي مثنى يمتلك حساً تهديفياً وذكاءً في التمركز يبشر بمستقبل كبير.',
  },
  {
    id: 'c-2025',
    author: 'حيدر الجبوري',
    date: '30 مايو 2025',
    text: 'يستحق جائزة أفضل لاعب شاب عن جدارة، تطوره من 2021 حتى تمثيل المنتخب الوطني الأول بالقميص رقم 4 فخر لجمهور الصقور.',
  },
];

export function ArticleComments() {
  const [comments, setComments] = useState<CommentItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CommentItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default archival comments
    }
    return INITIAL_COMMENTS;
  });

  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedText = text.trim();

    if (!trimmedAuthor || !trimmedText) {
      setError('يرجى إدخال الاسم ونص التعليق قبل الإرسال.');
      return;
    }

    const newComment: CommentItem = {
      id: `c-${Date.now()}`,
      author: trimmedAuthor,
      date: '17 ديسمبر 2026',
      text: trimmedText,
    };

    setComments((prev) => [newComment, ...prev]);
    setAuthor('');
    setText('');
    setError('');
  };

  return (
    <section
      id="comments"
      className="no-print scroll-mt-24 border-t border-stone-200 pt-8"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-2xl font-bold text-stone-900">
          آراء القراء
        </h2>
        <span className="font-mono text-xs text-stone-500 tabular-nums">
          {comments.length} تعليقات
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-5 border border-stone-200 bg-white p-5 space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="comment-author"
              className="block text-xs font-semibold text-stone-700"
            >
              الاسم
            </label>
            <input
              id="comment-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="مثال: مصطفى البغدادي"
              maxLength={60}
              className="mt-1.5 w-full rounded border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0B6E3D] focus:outline-none"
            />
          </div>
          <div className="flex items-end">
            <p className="text-xs text-stone-500">
              يُحفظ تعليقك محلياً في صفحة الخبر لعرضه ضمن أرشيف القراء.
            </p>
          </div>
        </div>

        <div>
          <label
            htmlFor="comment-text"
            className="block text-xs font-semibold text-stone-700"
          >
            التعليق
          </label>
          <textarea
            id="comment-text"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="أضف رأيك حول مسيرة علي مثنى حسن مع القوة الجوية والمنتخب..."
            maxLength={500}
            className="mt-1.5 w-full rounded border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0B6E3D] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="min-h-[40px] rounded-md bg-stone-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B6E3D] cursor-pointer"
          >
            إضافة التعليق
          </button>
        </div>
      </form>

      <div className="mt-6 divide-y divide-stone-200 border border-stone-200 bg-white">
        {comments.map((comment) => (
          <article key={comment.id} className="p-5">
            <div className="flex items-center justify-between gap-4 text-xs text-stone-500">
              <span className="font-bold text-stone-900">{comment.author}</span>
              <span>{comment.date}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              {comment.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
