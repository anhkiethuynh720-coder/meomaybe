import React, { useState, useMemo, useEffect } from 'react';
import { X, ArrowRight, CheckSquare, Square } from 'lucide-react';
import { ConsultationContext, GuideArticle } from '../types';
import { GUIDE_ARTICLES, TRAVEL_CHECKLIST } from '../data/travelData';
import { EditorialImage } from '../components/EditorialImage';

interface GuidesPageProps {
  onOpenConsult: (ctx: ConsultationContext) => void;
}

type CategoryFilter = 'all' | 'visa' | 'flight' | 'destination' | 'insurance';

const CHECKLIST_STORAGE_KEY = 'vandu_travel_checklist_v1';

export const GuidesPage: React.FC<GuidesPageProps> = ({ onOpenConsult }) => {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [readingArticle, setReadingArticle] = useState<GuideArticle | null>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['ck-1'];
    } catch {
      return ['ck-1'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedIds]);

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const leadArticle = GUIDE_ARTICLES[0];
  const filteredArticles = useMemo(() => {
    return GUIDE_ARTICLES.filter((a) => category === 'all' || a.category === category);
  }, [category]);

  const completedPercent = Math.round((checkedIds.length / TRAVEL_CHECKLIST.length) * 100);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Masthead */}
      <div className="border-b border-[#1C1917]/12 pb-8">
        <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
          Trang 04 · Tạp chí Lữ hành
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917] sm:text-5xl">
          Cẩm nang &amp; Kinh nghiệm Du lịch
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#57534E]">
          Tổng hợp kinh nghiệm thực tế từ đội ngũ điều hành tuyến điểm: thủ tục Visa, cách sắp xếp hành lý tối giản, đọc hiểu điều khoản bảo hiểm và nhịp đi thông minh tại điểm đến.
        </p>
      </div>

      {/* Lead Editorial Story */}
      <section className="mt-10 grid grid-cols-1 items-stretch gap-8 border border-[#1C1917]/12 bg-white lg:grid-cols-12">
        <div className="lg:col-span-7">
          <EditorialImage
            src={leadArticle.image}
            alt={leadArticle.title}
            aspectClass="aspect-[16/10] lg:h-full"
            className="h-full"
          />
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
              <span className="font-medium text-[#7C2D12]">Bài viết tiêu điểm</span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.readTime}</span>
            </div>
            <h2 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1C1917] sm:text-3xl">
              {leadArticle.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{leadArticle.subtitle}</p>
            <p className="mt-4 text-xs text-[#57534E]">
              {leadArticle.author} · {leadArticle.publishedAt}
            </p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setReadingArticle(leadArticle)}
              className="inline-flex cursor-pointer items-center gap-2 bg-[#1E3A8A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#172B69]"
            >
              <span>Đọc toàn văn bài viết</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content + Interactive Checklist Sidebar */}
      <section className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left 8 cols: Article Archive with Filter */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1917]/10 pb-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
              Kho bài viết chuyên đề
            </h2>
            <div className="inline-flex flex-wrap border border-[#1C1917]/15 bg-[#F2EFE9]/60 p-1">
              {[
                { id: 'all', label: 'Tất cả' },
                { id: 'visa', label: 'Visa' },
                { id: 'flight', label: 'Kinh nghiệm bay' },
                { id: 'destination', label: 'Điểm đến' },
                { id: 'insurance', label: 'Bảo hiểm' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id as CategoryFilter)}
                  className={`cursor-pointer px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    category === tab.id
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 divide-y divide-[#1C1917]/10 border-b border-[#1C1917]/10">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.id}
                onClick={() => setReadingArticle(article)}
                className="group cursor-pointer py-6 transition-colors first:pt-2"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-mono text-[#7C2D12]">0{idx + 1}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#1C1917]">{article.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{article.subtitle}</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-[#57534E]">{article.author}</span>
                  <span className="font-medium text-[#1E3A8A]">Đọc tiếp →</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right 4 cols: Interactive Travel Readiness Checklist */}
        <aside className="lg:col-span-4">
          <div className="border border-[#1C1917]/12 bg-[#F2EFE9]/70 p-6">
            <div className="flex items-baseline justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7C2D12]">
                Danh sách chuẩn bị
              </p>
              <span className="font-mono text-xs font-semibold text-[#1E3A8A] tabular-nums">
                {checkedIds.length}/{TRAVEL_CHECKLIST.length} ({completedPercent}%)
              </span>
            </div>
            <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
              Checklist trước giờ bay
            </h2>
            <p className="mt-1.5 text-xs text-[#57534E]">
              Đánh dấu từng hạng mục để lưu tiến độ chuẩn bị của riêng bạn trên trình duyệt.
            </p>

            {/* Progress Bar */}
            <div className="mt-4 h-1.5 w-full bg-[#1C1917]/10">
              <div
                className="h-full bg-[#1E3A8A] transition-all duration-200"
                style={{ width: `${completedPercent}%` }}
              />
            </div>

            <ul className="mt-5 space-y-2.5">
              {TRAVEL_CHECKLIST.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      className="flex w-full cursor-pointer items-start gap-2.5 text-left text-xs leading-relaxed"
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#57534E]" />
                      )}
                      <span className={checked ? 'text-[#57534E] line-through' : 'text-[#1C1917]'}>
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-[#1C1917]/10 pt-4">
              <button
                type="button"
                onClick={() =>
                  onOpenConsult({
                    serviceType: 'Trọn gói theo yêu cầu',
                    subjectTitle: 'Hỗ trợ kiểm tra hồ sơ Visa & thủ tục bay',
                  })
                }
                className="w-full cursor-pointer border border-[#1C1917]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#1C1917] hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                Hỏi chuyên viên về thủ tục Visa
              </button>
            </div>
          </div>
        </aside>
      </section>

      {/* Editorial Article Reader Modal */}
      {readingArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-reader-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#1C1917]/15 bg-[#FBF9F5] p-6 sm:p-10">
            <button
              type="button"
              onClick={() => setReadingArticle(null)}
              aria-label="Đóng bài viết"
              className="sticky float-right top-0 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#1C1917]/15 bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto max-w-prose">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-medium text-[#7C2D12]">{readingArticle.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{readingArticle.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{readingArticle.readTime}</span>
              </div>

              <h2
                id="guide-reader-title"
                className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl"
              >
                {readingArticle.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#57534E]">
                {readingArticle.subtitle}
              </p>
              <p className="mt-3 border-b border-[#1C1917]/12 pb-5 text-xs text-[#57534E]">
                Tác giả: {readingArticle.author}
              </p>

              {readingArticle.image && (
                <div className="mt-6">
                  <EditorialImage
                    src={readingArticle.image}
                    alt={readingArticle.title}
                    caption="Ảnh tư liệu biên tập — Vân Du Atelier"
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              )}

              <div className="mt-7 space-y-5 text-[15px] leading-[1.8] text-[#1C1917]">
                {readingArticle.paragraphs.map((p, i) => (
                  <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
                    {p}
                  </p>
                ))}
              </div>

              {/* Pull Quote with hairline top/bottom rules */}
              <blockquote className="my-8 border-y border-[#1C1917]/15 py-5 text-center font-editorial text-xl italic leading-relaxed text-[#1C1917]">
                “{readingArticle.pullQuote}”
              </blockquote>

              <div className="border border-[#1C1917]/12 bg-[#F2EFE9]/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#7C2D12]">
                  Ghi chú cốt lõi cần nhớ
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#1C1917]">
                  {readingArticle.keyTakeaways.map((item, idx) => (
                    <li key={idx}>· {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
