import React, { useState, useMemo } from 'react';
import { Star, Check } from 'lucide-react';
import { ConsultationContext, PageRoute } from '../types';
import { GENERATED_IMAGES, HOTELS_DATA, formatVnd } from '../data/travelData';
import { ServicesHeaderBar } from '../components/ServicesHeaderBar';
import { EditorialImage } from '../components/EditorialImage';

interface HotelsSubpageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsult: (ctx: ConsultationContext) => void;
}

type CategoryFilter = 'all' | 'beach' | 'mountain' | 'city';
type StarFilter = 'all' | '5' | '4';

export const HotelsSubpage: React.FC<HotelsSubpageProps> = ({
  onNavigate,
  onOpenConsult,
}) => {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [starFilter, setStarFilter] = useState<StarFilter>('all');
  const [nights, setNights] = useState<number>(3);

  const filteredHotels = useMemo(() => {
    return HOTELS_DATA.filter((h) => {
      if (category !== 'all' && h.category !== category) return false;
      if (starFilter !== 'all' && String(h.stars) !== starFilter) return false;
      return true;
    });
  }, [category, starFilter]);

  return (
    <div>
      <ServicesHeaderBar activeRoute="services/hotels" onNavigate={onNavigate} />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 border-b border-[#1C1917]/12 pb-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
                Trang con 3.2 · Hệ thống Lưu trú
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917]">
                Khách sạn &amp; Khu nghỉ dưỡng Chọn lọc
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Mỗi điểm lưu trú trong danh mục đều được đội ngũ Vân Du Atelier khảo sát trực tiếp về độ yên tĩnh, chất lượng bữa sáng và chính sách nhận/trả phòng linh hoạt dành riêng cho khách đặt qua đại lý.
              </p>
            </div>
            <div className="mt-6 space-y-2 border-t border-[#1C1917]/10 pt-4 text-xs text-[#57534E]">
              <p className="flex items-center gap-2 text-[#1C1917]">
                <Check className="h-3.5 w-3.5 text-[#1E3A8A]" /> Hỗ trợ nâng hạng phòng miễn phí tùy tình trạng trống
              </p>
              <p className="flex items-center gap-2 text-[#1C1917]">
                <Check className="h-3.5 w-3.5 text-[#1E3A8A]" /> Xuất xác nhận đặt phòng hợp lệ cho hồ sơ xin Visa
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full overflow-hidden border border-[#1C1917]/10">
              <img
                src={GENERATED_IMAGES.boutiqueVilla}
                alt="Phòng nghỉ dưỡng ven biển thoáng đãng đón ánh nắng chiều"
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-80 lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 border border-[#1C1917]/12 bg-white p-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex border border-[#1C1917]/15 bg-[#F2EFE9]/60 p-1">
              {[
                { id: 'all', label: 'Tất cả vị trí' },
                { id: 'beach', label: 'Ven biển' },
                { id: 'mountain', label: 'Núi rừng' },
                { id: 'city', label: 'Phố cổ & Đô thị' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id as CategoryFilter)}
                  className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    category === tab.id
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              aria-label="Lọc theo hạng sao"
              value={starFilter}
              onChange={(e) => setStarFilter(e.target.value as StarFilter)}
              className="border border-[#1C1917]/20 bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1C1917] focus:border-[#1E3A8A] focus:outline-none"
            >
              <option value="all">Tất cả hạng sao (4–5★)</option>
              <option value="5">Chỉ 5 sao cao cấp</option>
              <option value="4">Boutique 4 sao</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="hotel-nights" className="text-xs font-medium text-[#57534E] whitespace-nowrap">
              Số đêm dự kiến:
            </label>
            <input
              id="hotel-nights"
              type="number"
              min={1}
              max={30}
              value={nights}
              onChange={(e) => setNights(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
              className="w-20 border border-[#1C1917]/20 bg-[#FBF9F5] px-2.5 py-1.5 font-mono text-xs text-[#1C1917] tabular-nums focus:border-[#1E3A8A] focus:outline-none"
            />
          </div>
        </div>

        {/* Hotels Grid */}
        {filteredHotels.length === 0 ? (
          <div className="mt-8 border border-[#1C1917]/12 bg-white p-10 text-center">
            <p className="font-editorial text-xl font-semibold text-[#1C1917]">
              Không tìm thấy cơ sở lưu trú phù hợp bộ lọc
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setStarFilter('all');
              }}
              className="mt-4 cursor-pointer border border-[#1C1917]/20 px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F2EFE9]"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredHotels.map((hotel) => (
              <article
                key={hotel.id}
                className="group flex flex-col justify-between border border-[#1C1917]/12 bg-white transition-colors hover:border-[#1E3A8A]/45"
              >
                <div>
                  <EditorialImage
                    src={hotel.image}
                    alt={hotel.name}
                    tone={hotel.visualTone}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-[#57534E]">
                      <span>{hotel.location}</span>
                      <span className="inline-flex items-center gap-0.5 font-mono text-[#7C2D12] tabular-nums">
                        {hotel.stars} <Star className="h-3 w-3 fill-[#7C2D12] text-[#7C2D12]" />
                      </span>
                    </div>
                    <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#1C1917]">
                      {hotel.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#1E3A8A]">{hotel.roomType}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                      {hotel.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#1C1917]/8 pt-3 text-xs text-[#57534E]">
                      {hotel.perks.map((perk, idx) => (
                        <li key={idx}>· {perk}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#1C1917]/10 px-6 py-4">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[11px] text-[#57534E]">
                        Mỗi đêm · Tạm tính {nights} đêm:{' '}
                        <span className="font-mono font-medium text-[#1C1917] tabular-nums">
                          {formatVnd(hotel.nightlyRateVnd * nights)}
                        </span>
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-[#1E3A8A] tabular-nums">
                        {formatVnd(hotel.nightlyRateVnd)} / đêm
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenConsult({
                          serviceType: 'Khách sạn & Resort',
                          subjectTitle: `${hotel.name} — ${hotel.roomType}`,
                          estimatedSummary: `${nights} đêm, tạm tính ${formatVnd(hotel.nightlyRateVnd * nights)}`,
                        })
                      }
                      className="cursor-pointer bg-[#1E3A8A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#172B69] whitespace-nowrap shrink-0"
                    >
                      Giữ phòng
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
