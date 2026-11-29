import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, Calendar, Users, Check } from 'lucide-react';
import {
  ConsultationContext,
  TourDurationGroup,
  TourItem,
  TourRegion,
  TourStyle,
} from '../types';
import { TOURS_DATA, formatVnd } from '../data/travelData';
import { EditorialImage } from '../components/EditorialImage';

interface ToursPageProps {
  initialSelectedTour: TourItem | null;
  onClearInitialTour: () => void;
  onOpenConsult: (ctx: ConsultationContext) => void;
}

export const ToursPage: React.FC<ToursPageProps> = ({
  initialSelectedTour,
  onClearInitialTour,
  onOpenConsult,
}) => {
  const [region, setRegion] = useState<TourRegion>('all');
  const [styleFilter, setStyleFilter] = useState<TourStyle>('all');
  const [durationGroup, setDurationGroup] = useState<TourDurationGroup>('all');
  const [maxBudgetMillion, setMaxBudgetMillion] = useState<number>(100);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTour, setActiveTour] = useState<TourItem | null>(initialSelectedTour);

  useEffect(() => {
    if (initialSelectedTour) {
      setActiveTour(initialSelectedTour);
      onClearInitialTour();
    }
  }, [initialSelectedTour, onClearInitialTour]);

  const filteredTours = useMemo(() => {
    return TOURS_DATA.filter((tour) => {
      if (region !== 'all' && tour.region !== region) return false;
      if (styleFilter !== 'all' && tour.style !== styleFilter) return false;
      if (durationGroup === 'short' && tour.durationDays > 4) return false;
      if (durationGroup === 'medium' && (tour.durationDays < 5 || tour.durationDays > 7)) return false;
      if (durationGroup === 'long' && tour.durationDays < 8) return false;
      if (tour.priceVnd > maxBudgetMillion * 1_000_000) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          tour.title.toLowerCase().includes(q) ||
          tour.destination.toLowerCase().includes(q) ||
          tour.excerpt.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [region, styleFilter, durationGroup, maxBudgetMillion, searchQuery]);

  const resetFilters = () => {
    setRegion('all');
    setStyleFilter('all');
    setDurationGroup('all');
    setMaxBudgetMillion(100);
    setSearchQuery('');
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Masthead */}
      <div className="border-b border-[#1C1917]/12 pb-8">
        <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
          Trang 02 · Bộ sưu tập Hành trình
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917] sm:text-5xl">
          Tour Du lịch Trong nước &amp; Quốc tế
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#57534E]">
          Lọc hành trình theo khu vực, phong cách trải nghiệm, thời lượng và ngân sách dự kiến. Nhấn vào từng chuyến đi để đọc chi tiết lịch trình từng ngày.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="mt-8 border border-[#1C1917]/12 bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
          {/* Region Segmented Tabs */}
          <div className="lg:col-span-4">
            <p className="mb-2 text-xs font-medium text-[#57534E]">Khu vực điểm đến</p>
            <div className="inline-flex w-full border border-[#1C1917]/15 bg-[#F2EFE9]/60 p-1">
              {[
                { id: 'all', label: 'Tất cả' },
                { id: 'domestic', label: 'Trong nước' },
                { id: 'international', label: 'Quốc tế' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRegion(opt.id as TourRegion)}
                  className={`flex-1 cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    region === opt.id
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Style Select */}
          <div className="lg:col-span-2">
            <label htmlFor="tour-style" className="mb-2 block text-xs font-medium text-[#57534E]">
              Phong cách
            </label>
            <select
              id="tour-style"
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value as TourStyle)}
              className="w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
            >
              <option value="all">Mọi phong cách</option>
              <option value="resort">Nghỉ dưỡng tinh tế</option>
              <option value="culture">Văn hóa &amp; Di sản</option>
              <option value="adventure">Khám phá thiên nhiên</option>
            </select>
          </div>

          {/* Duration Select */}
          <div className="lg:col-span-2">
            <label htmlFor="tour-duration" className="mb-2 block text-xs font-medium text-[#57534E]">
              Thời lượng
            </label>
            <select
              id="tour-duration"
              value={durationGroup}
              onChange={(e) => setDurationGroup(e.target.value as TourDurationGroup)}
              className="w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
            >
              <option value="all">Mọi thời lượng</option>
              <option value="short">Ngắn ngày (2–4 ngày)</option>
              <option value="medium">Trung bình (5–7 ngày)</option>
              <option value="long">Dài ngày (8+ ngày)</option>
            </select>
          </div>

          {/* Budget Range */}
          <div className="lg:col-span-2">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-medium text-[#57534E]">Ngân sách tối đa</span>
              <span className="font-mono font-medium text-[#1C1917] tabular-nums">
                {maxBudgetMillion} tr
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={maxBudgetMillion}
              onChange={(e) => setMaxBudgetMillion(Number(e.target.value))}
              className="w-full accent-[#1E3A8A]"
            />
          </div>

          {/* Search */}
          <div className="lg:col-span-2">
            <label htmlFor="tour-search" className="mb-2 block text-xs font-medium text-[#57534E]">
              Tìm điểm đến
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#57534E]" />
              <input
                id="tour-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Kyoto, Sa Pa..."
                className="w-full border border-[#1C1917]/20 bg-[#FBF9F5] py-2 pl-8 pr-3 text-xs text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1C1917]/8 pt-3 text-xs text-[#57534E]">
          <span>
            Đang hiển thị <strong className="font-mono text-[#1C1917] tabular-nums">{filteredTours.length}</strong> / {TOURS_DATA.length} hành trình
          </span>
          {(region !== 'all' ||
            styleFilter !== 'all' ||
            durationGroup !== 'all' ||
            maxBudgetMillion < 100 ||
            searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer font-medium text-[#1E3A8A] hover:underline"
            >
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredTours.length === 0 ? (
        <div className="mt-10 border border-[#1C1917]/12 bg-white p-12 text-center">
          <p className="font-editorial text-2xl font-semibold text-[#1C1917]">
            Chưa có hành trình khớp với bộ lọc hiện tại
          </p>
          <p className="mt-2 text-sm text-[#57534E]">
            Quý khách có thể nới rộng mức ngân sách hoặc gửi yêu cầu để Vân Du Atelier thiết kế lịch trình riêng.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer border border-[#1C1917]/20 px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F2EFE9]"
            >
              Hiển thị tất cả tour
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenConsult({
                  serviceType: 'Tour du lịch',
                  subjectTitle: 'Thiết kế tour riêng theo ngân sách mong muốn',
                })
              }
              className="cursor-pointer bg-[#1E3A8A] px-5 py-2 text-xs font-medium text-white hover:bg-[#172B69]"
            >
              Đặt thiết kế tour riêng
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((tour) => (
            <article
              key={tour.id}
              className="group flex flex-col justify-between border border-[#1C1917]/12 bg-white transition-colors hover:border-[#1E3A8A]/45"
            >
              <div>
                <EditorialImage
                  src={tour.image}
                  alt={tour.title}
                  tone={tour.visualTone}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-mono text-[#7C2D12]">{tour.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tour.region === 'domestic' ? 'Trong nước' : 'Quốc tế'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{tour.durationLabel}</span>
                  </div>
                  <h2 className="mt-2.5 font-editorial text-xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                    {tour.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#57534E]">{tour.destination}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{tour.excerpt}</p>
                </div>
              </div>

              <div className="border-t border-[#1C1917]/10 px-6 py-4">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-[#57534E]">Khởi hành: {tour.nextDeparture}</p>
                    <p className="mt-0.5 font-mono text-base font-medium text-[#1C1917] tabular-nums">
                      {formatVnd(tour.priceVnd)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTour(tour)}
                    className="cursor-pointer border border-[#1C1917]/20 px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] whitespace-nowrap shrink-0"
                  >
                    Chi tiết lịch trình
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tour Detail Drawer / Modal */}
      {activeTour && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-end bg-[#1C1917]/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-detail-title"
        >
          <div className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-[#1C1917]/15 bg-[#FBF9F5] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#1C1917]/10 pb-5">
              <div>
                <p className="font-mono text-xs text-[#7C2D12]">
                  {activeTour.code} · {activeTour.region === 'domestic' ? 'Tour Trong nước' : 'Tour Quốc tế'}
                </p>
                <h2
                  id="tour-detail-title"
                  className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl"
                >
                  {activeTour.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTour(null)}
                aria-label="Đóng chi tiết tour"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#1C1917]/15 text-[#57534E] hover:text-[#1C1917]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <EditorialImage
                src={activeTour.image}
                alt={activeTour.title}
                tone={activeTour.visualTone}
                aspectClass="aspect-[16/9]"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#1C1917]/10 py-4 sm:grid-cols-3">
              <div>
                <span className="flex items-center gap-1.5 text-xs text-[#57534E]">
                  <Calendar className="h-3.5 w-3.5" /> Khởi hành gần nhất
                </span>
                <p className="mt-1 font-mono text-sm font-medium text-[#1C1917] tabular-nums">
                  {activeTour.nextDeparture} ({activeTour.durationLabel})
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1.5 text-xs text-[#57534E]">
                  <Users className="h-3.5 w-3.5" /> Quy mô đoàn
                </span>
                <p className="mt-1 text-sm font-medium text-[#1C1917]">{activeTour.groupSize}</p>
              </div>
              <div>
                <span className="text-xs text-[#57534E]">Giá trọn gói / khách</span>
                <p className="mt-1 font-mono text-lg font-semibold text-[#1E3A8A] tabular-nums">
                  {formatVnd(activeTour.priceVnd)}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                Điểm nhấn tuyển chọn
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#1C1917]">
                {activeTour.highlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                Lịch trình dự kiến từng ngày
              </h3>
              <div className="mt-4 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
                {activeTour.itinerary.map((step) => (
                  <div key={step.day} className="py-4">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-xs font-medium text-[#7C2D12]">
                        {step.day}
                      </span>
                      <h4 className="text-sm font-semibold text-[#1C1917]">{step.title}</h4>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">{step.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 bg-[#F2EFE9]/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Dịch vụ bao gồm
              </p>
              <p className="mt-1.5 text-sm text-[#1C1917]">
                {activeTour.included.join(' · ')}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1917]/10 pt-5">
              <button
                type="button"
                onClick={() => setActiveTour(null)}
                className="cursor-pointer border border-[#1C1917]/20 px-4 py-2.5 text-xs font-medium text-[#1C1917] hover:bg-[#F2EFE9]"
              >
                Quay lại danh sách
              </button>
              <button
                type="button"
                onClick={() => {
                  const t = activeTour;
                  setActiveTour(null);
                  onOpenConsult({
                    serviceType: 'Tour du lịch',
                    subjectTitle: `${t.code} — ${t.title}`,
                    estimatedSummary: `${t.durationLabel}, khởi hành ${t.nextDeparture}, giá từ ${formatVnd(t.priceVnd)}/khách`,
                  });
                }}
                className="cursor-pointer bg-[#1E3A8A] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#172B69]"
              >
                Đặt tư vấn tour này
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
