import React, { useState, useMemo } from 'react';
import { Plane, Check } from 'lucide-react';
import { ConsultationContext, PageRoute } from '../types';
import { FLIGHT_ROUTES, GENERATED_IMAGES, formatVnd } from '../data/travelData';
import { ServicesHeaderBar } from '../components/ServicesHeaderBar';

interface FlightsSubpageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsult: (ctx: ConsultationContext) => void;
}

type CabinClass = 'economy' | 'premium' | 'business';
type TripDirection = 'roundtrip' | 'oneway';

export const FlightsSubpage: React.FC<FlightsSubpageProps> = ({
  onNavigate,
  onOpenConsult,
}) => {
  const [scopeFilter, setScopeFilter] = useState<'all' | 'domestic' | 'international'>('all');
  const [selectedRouteId, setSelectedRouteId] = useState<string>(FLIGHT_ROUTES[3].id);
  const [tripDirection, setTripDirection] = useState<TripDirection>('roundtrip');
  const [cabinClass, setCabinClass] = useState<CabinClass>('economy');
  const [passengers, setPassengers] = useState<number>(2);
  const [extraBaggage, setExtraBaggage] = useState<boolean>(false);

  const visibleRoutes = useMemo(() => {
    return FLIGHT_ROUTES.filter((r) => scopeFilter === 'all' || r.scope === scopeFilter);
  }, [scopeFilter]);

  const activeRoute = useMemo(() => {
    return FLIGHT_ROUTES.find((r) => r.id === selectedRouteId) ?? FLIGHT_ROUTES[0];
  }, [selectedRouteId]);

  const fareEstimate = useMemo(() => {
    const classMult =
      cabinClass === 'economy'
        ? 1
        : cabinClass === 'premium'
          ? activeRoute.premiumMultiplier
          : activeRoute.businessMultiplier;
    const directionMult = tripDirection === 'roundtrip' ? 1.92 : 1;
    const onePaxFare = activeRoute.baseEconomyVnd * classMult * directionMult;
    const baggageFeePerPax = extraBaggage
      ? activeRoute.scope === 'domestic'
        ? 450000
        : 1450000
      : 0;
    const total = (onePaxFare + baggageFeePerPax) * passengers;
    return {
      onePaxFare,
      baggageFeeTotal: baggageFeePerPax * passengers,
      total,
    };
  }, [activeRoute, cabinClass, tripDirection, passengers, extraBaggage]);

  const cabinLabel =
    cabinClass === 'economy'
      ? 'Phổ thông'
      : cabinClass === 'premium'
        ? 'Phổ thông đặc biệt'
        : 'Thương gia';

  return (
    <div>
      <ServicesHeaderBar activeRoute="services/flights" onNavigate={onNavigate} />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 border-b border-[#1C1917]/12 pb-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
                Trang con 3.1 · Dịch vụ Hàng không
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917]">
                Đặt Vé máy bay Nội địa &amp; Quốc tế
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Chọn chặng bay, hạng khoang và số lượng hành khách để xem ngay mức giá tham khảo khứ hồi/một chiều. Vân Du Atelier hỗ trợ xuất mã giữ chỗ miễn phí phục vụ hồ sơ Visa và trực tổng đài 24/7 khi thay đổi giờ bay.
              </p>
            </div>
            <div className="mt-6 space-y-2 border-t border-[#1C1917]/10 pt-4 text-xs text-[#57534E]">
              <p className="flex items-center gap-2 text-[#1C1917]">
                <Check className="h-3.5 w-3.5 text-[#1E3A8A]" /> Xuất hóa đơn VAT doanh nghiệp minh bạch
              </p>
              <p className="flex items-center gap-2 text-[#1C1917]">
                <Check className="h-3.5 w-3.5 text-[#1E3A8A]" /> Giữ chỗ 24–48 giờ trước khi thanh toán xuất vé
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full overflow-hidden border border-[#1C1917]/10">
              <img
                src={GENERATED_IMAGES.aviationLounge}
                alt="Khoang hạng thương gia nhìn ra tầng mây lúc hoàng hôn"
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-80 lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Interactive Flight Estimator */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Route List + Controls */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
                01. Chọn chặng bay tiêu biểu
              </h2>
              <div className="inline-flex border border-[#1C1917]/15 bg-[#F2EFE9]/60 p-1">
                {[
                  { id: 'all', label: 'Tất cả' },
                  { id: 'domestic', label: 'Nội địa' },
                  { id: 'international', label: 'Quốc tế' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setScopeFilter(tab.id as 'all' | 'domestic' | 'international')}
                    className={`cursor-pointer px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      scopeFilter === tab.id
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#1C1917]/10 border border-[#1C1917]/12 bg-white">
              {visibleRoutes.map((route) => {
                const isSelected = route.id === activeRoute.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setSelectedRouteId(route.id)}
                    className={`flex w-full cursor-pointer flex-col justify-between gap-3 p-4 text-left transition-colors sm:flex-row sm:items-center ${
                      isSelected ? 'bg-[#F2EFE9]' : 'hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
                        <span>{route.origin}</span>
                        <Plane className="h-3.5 w-3.5 text-[#1E3A8A]" />
                        <span>{route.destination}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#57534E]">
                        {route.airline} · {route.flightDuration} · {route.frequency}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-[11px] text-[#57534E]">Một chiều từ</span>
                      <p className="font-mono text-sm font-semibold text-[#1E3A8A] tabular-nums">
                        {formatVnd(route.baseEconomyVnd)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Fare Configuration & Estimate Card */}
          <div className="lg:col-span-5">
            <div className="border border-[#1C1917]/15 bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7C2D12]">
                02. Ước tính giá vé tham khảo
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
                {activeRoute.origin} → {activeRoute.destination}
              </h3>
              <p className="mt-1 text-xs text-[#57534E]">{activeRoute.baggageNote}</p>

              <div className="mt-6 space-y-4">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#1C1917]">
                    Loại hành trình
                  </span>
                  <div className="grid grid-cols-2 border border-[#1C1917]/15 bg-[#F2EFE9]/50 p-1">
                    <button
                      type="button"
                      onClick={() => setTripDirection('roundtrip')}
                      className={`cursor-pointer py-1.5 text-xs font-medium transition-colors ${
                        tripDirection === 'roundtrip'
                          ? 'bg-white text-[#1E3A8A] shadow-xs'
                          : 'text-[#57534E]'
                      }`}
                    >
                      Khứ hồi
                    </button>
                    <button
                      type="button"
                      onClick={() => setTripDirection('oneway')}
                      className={`cursor-pointer py-1.5 text-xs font-medium transition-colors ${
                        tripDirection === 'oneway'
                          ? 'bg-white text-[#1E3A8A] shadow-xs'
                          : 'text-[#57534E]'
                      }`}
                    >
                      Một chiều
                    </button>
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#1C1917]">
                    Hạng khoang
                  </span>
                  <div className="grid grid-cols-3 border border-[#1C1917]/15 bg-[#F2EFE9]/50 p-1">
                    {[
                      { id: 'economy', label: 'Phổ thông' },
                      { id: 'premium', label: 'Phổ thông ĐB' },
                      { id: 'business', label: 'Thương gia' },
                    ].map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCabinClass(c.id as CabinClass)}
                        className={`cursor-pointer py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          cabinClass === c.id
                            ? 'bg-white text-[#1E3A8A] shadow-xs'
                            : 'text-[#57534E]'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="flight-pax" className="mb-1.5 block text-xs font-medium text-[#1C1917]">
                      Số hành khách
                    </label>
                    <input
                      id="flight-pax"
                      type="number"
                      min={1}
                      max={20}
                      value={passengers}
                      onChange={(e) => setPassengers(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                      className="w-full border border-[#1C1917]/20 bg-[#FBF9F5] px-3 py-2 font-mono text-sm text-[#1C1917] tabular-nums focus:border-[#1E3A8A] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="flex cursor-pointer items-center gap-2 text-xs text-[#1C1917]">
                      <input
                        type="checkbox"
                        checked={extraBaggage}
                        onChange={(e) => setExtraBaggage(e.target.checked)}
                        className="h-4 w-4 accent-[#1E3A8A]"
                      />
                      <span>Thêm 1 kiện 23kg/khách</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#1C1917]/12 pt-4 text-sm">
                <div className="flex justify-between py-1 text-xs text-[#57534E]">
                  <span>Giá vé ước tính / 1 khách</span>
                  <span className="font-mono text-[#1C1917] tabular-nums">
                    {formatVnd(fareEstimate.onePaxFare)}
                  </span>
                </div>
                {extraBaggage && (
                  <div className="flex justify-between py-1 text-xs text-[#57534E]">
                    <span>Hành lý ký gửi bổ sung ({passengers} khách)</span>
                    <span className="font-mono text-[#1C1917] tabular-nums">
                      {formatVnd(fareEstimate.baggageFeeTotal)}
                    </span>
                  </div>
                )}
                <div className="mt-2 flex items-baseline justify-between border-t border-[#1C1917]/10 pt-3">
                  <span className="text-sm font-semibold text-[#1C1917]">
                    Tổng ước tính ({passengers} khách)
                  </span>
                  <span className="font-mono text-xl font-semibold text-[#1E3A8A] tabular-nums">
                    {formatVnd(fareEstimate.total)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#57534E]">
                  Đã gồm thuế phí sân bay ước tính; giá chính xác chốt theo giờ bay còn chỗ thực tế.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenConsult({
                    serviceType: 'Vé máy bay',
                    subjectTitle: `Vé ${activeRoute.origin} → ${activeRoute.destination} (${cabinLabel})`,
                    estimatedSummary: `${tripDirection === 'roundtrip' ? 'Khứ hồi' : 'Một chiều'}, ${passengers} khách, ước tính ${formatVnd(fareEstimate.total)}`,
                  })
                }
                className="mt-5 w-full cursor-pointer bg-[#1E3A8A] px-5 py-3 text-xs font-medium text-white hover:bg-[#172B69]"
              >
                Kiểm tra giờ bay &amp; giữ chỗ miễn phí
              </button>
            </div>
          </div>
        </section>

        {/* Fare Rules Comparison Table */}
        <section className="mt-12">
          <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
            So sánh quyền lợi các hạng vé hỗ trợ
          </h2>
          <div className="mt-4 overflow-x-auto border border-[#1C1917]/12 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#1C1917]/12 bg-[#F2EFE9]/70 text-xs uppercase tracking-wider text-[#57534E]">
                  <th className="px-5 py-3.5 font-semibold">Tiêu chí</th>
                  <th className="px-5 py-3.5 font-semibold">Phổ thông Linh hoạt</th>
                  <th className="px-5 py-3.5 font-semibold">Phổ thông Đặc biệt</th>
                  <th className="px-5 py-3.5 font-semibold">Thương gia (Business)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1917]/10 text-xs sm:text-sm">
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[#1C1917]">Hành lý ký gửi tiêu chuẩn</td>
                  <td className="px-5 py-3.5 font-mono text-[#57534E] tabular-nums">1 × 23 kg</td>
                  <td className="px-5 py-3.5 font-mono text-[#57534E] tabular-nums">2 × 23 kg</td>
                  <td className="px-5 py-3.5 font-mono text-[#1C1917] tabular-nums">2 × 32 kg</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[#1C1917]">Đổi ngày / giờ bay</td>
                  <td className="px-5 py-3.5 text-[#57534E]">Có phí đổi thấp + chênh lệch</td>
                  <td className="px-5 py-3.5 text-[#57534E]">Miễn phí lần đầu (trước 24h)</td>
                  <td className="px-5 py-3.5 text-[#1C1917]">Miễn phí đổi không giới hạn</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[#1C1917]">Phòng chờ sân bay &amp; Ưu tiên</td>
                  <td className="px-5 py-3.5 text-[#57534E]">Không bao gồm</td>
                  <td className="px-5 py-3.5 text-[#57534E]">Quầy check-in &amp; lên tàu ưu tiên</td>
                  <td className="px-5 py-3.5 text-[#1C1917]">Phòng chờ hạng thương gia toàn tuyến</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
