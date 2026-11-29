import React, { useState, useMemo } from 'react';
import { ShieldCheck, Check } from 'lucide-react';
import { ConsultationContext, InsuranceTier, InsuranceZone, PageRoute } from '../types';
import { INSURANCE_PLANS, INSURANCE_ZONES, formatVnd } from '../data/travelData';
import { ServicesHeaderBar } from '../components/ServicesHeaderBar';

interface InsuranceSubpageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsult: (ctx: ConsultationContext) => void;
}

export const InsuranceSubpage: React.FC<InsuranceSubpageProps> = ({
  onNavigate,
  onOpenConsult,
}) => {
  const [zone, setZone] = useState<InsuranceZone>('asia');
  const [tier, setTier] = useState<InsuranceTier>('standard');
  const [days, setDays] = useState<number>(7);
  const [travelers, setTravelers] = useState<number>(2);
  const [includeWinterSport, setIncludeWinterSport] = useState<boolean>(false);

  const selectedZoneObj = useMemo(
    () => INSURANCE_ZONES.find((z) => z.id === zone) ?? INSURANCE_ZONES[0],
    [zone]
  );

  const selectedPlan = useMemo(
    () => INSURANCE_PLANS.find((p) => p.tier === tier) ?? INSURANCE_PLANS[1],
    [tier]
  );

  const calculation = useMemo(() => {
    const durationDiscount = days >= 15 ? 0.88 : days >= 8 ? 0.94 : 1;
    const sportMultiplier = includeWinterSport ? 1.18 : 1;
    const perPersonPremium =
      selectedPlan.dailyBaseRateVnd *
      selectedZoneObj.multiplier *
      days *
      durationDiscount *
      sportMultiplier;
    const groupDiscount = travelers >= 4 ? 0.95 : 1;
    const totalPremium = perPersonPremium * travelers * groupDiscount;

    return {
      perPersonPremium,
      totalPremium,
      hasDurationDiscount: durationDiscount < 1,
      hasGroupDiscount: groupDiscount < 1,
    };
  }, [selectedPlan, selectedZoneObj, days, travelers, includeWinterSport]);

  return (
    <div>
      <ServicesHeaderBar activeRoute="services/insurance" onNavigate={onNavigate} />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Masthead */}
        <div className="border-b border-[#1C1917]/12 pb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
            Trang con 3.3 · Bảo vệ Hành trình
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917] sm:text-5xl">
            Bảo hiểm Du lịch &amp; Công cụ Tính phí Trực tuyến
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#57534E]">
            Tính chính xác mức phí bảo hiểm theo điểm đến, thời gian lưu trú và số người tham gia. Chứng nhận điện tử song ngữ hợp lệ xin Visa Schengen, Nhật Bản, Úc và Hoa Kỳ được phát hành trong 15 phút.
          </p>
        </div>

        {/* Interactive Calculator */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form Controls */}
          <div className="border border-[#1C1917]/12 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
              01. Thiết lập thông số chuyến đi
            </h2>

            <div className="mt-6 space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  Khu vực điểm đến
                </label>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {INSURANCE_ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZone(z.id)}
                      className={`cursor-pointer border p-3 text-left transition-colors ${
                        zone === z.id
                          ? 'border-[#1E3A8A] bg-[#F2EFE9]'
                          : 'border-[#1C1917]/15 bg-white hover:bg-[#FBF9F5]'
                      }`}
                    >
                      <p className="text-sm font-medium text-[#1C1917]">{z.label}</p>
                      <p className="mt-0.5 text-[11px] text-[#57534E]">{z.note}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="ins-days" className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                      Số ngày du lịch
                    </label>
                    <span className="font-mono text-sm font-semibold text-[#1E3A8A] tabular-nums">
                      {days} ngày
                    </span>
                  </div>
                  <input
                    id="ins-days"
                    type="range"
                    min={1}
                    max={60}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="mt-3 w-full accent-[#1E3A8A]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#57534E] tabular-nums">
                    <span>1 ngày</span>
                    <span>30 ngày</span>
                    <span>60 ngày</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="ins-travelers" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    Số hành khách (độ tuổi 1–70)
                  </label>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                      className="h-10 w-10 cursor-pointer border border-[#1C1917]/20 text-base font-medium text-[#1C1917] hover:bg-[#F2EFE9]"
                    >
                      −
                    </button>
                    <input
                      id="ins-travelers"
                      type="number"
                      min={1}
                      max={20}
                      value={travelers}
                      onChange={(e) => setTravelers(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                      className="h-10 w-20 border border-[#1C1917]/20 bg-[#FBF9F5] text-center font-mono text-sm font-medium text-[#1C1917] tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => setTravelers((n) => Math.min(20, n + 1))}
                      className="h-10 w-10 cursor-pointer border border-[#1C1917]/20 text-base font-medium text-[#1C1917] hover:bg-[#F2EFE9]"
                    >
                      +
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#57534E]">
                    Nhóm từ 4 khách trở lên tự động áp dụng ưu đãi 5%.
                  </p>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  Chọn gói quyền lợi
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {INSURANCE_PLANS.map((plan) => (
                    <button
                      key={plan.tier}
                      type="button"
                      onClick={() => setTier(plan.tier)}
                      className={`cursor-pointer border p-3.5 text-left transition-colors ${
                        tier === plan.tier
                          ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                          : 'border-[#1C1917]/15 bg-white text-[#1C1917] hover:bg-[#FBF9F5]'
                      }`}
                    >
                      <p className="text-sm font-semibold">{plan.name.split(' (')[0]}</p>
                      <p
                        className={`mt-1 font-mono text-xs tabular-nums ${
                          tier === plan.tier ? 'text-white/85' : 'text-[#57534E]'
                        }`}
                      >
                        Y tế: {formatVnd(plan.medicalLimitVnd)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#1C1917]/10 pt-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={includeWinterSport}
                    onChange={(e) => setIncludeWinterSport(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#1E3A8A]"
                  />
                  <span className="text-xs leading-relaxed text-[#1C1917]">
                    <strong>Bổ sung điều khoản Thể thao ngoài trời &amp; Độ cao (+18%)</strong> — Bảo vệ khi trượt tuyết, leo núi trekking trên 2.500m hoặc lặn biển có bình khí.
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Live Quote Output */}
          <div className="lg:col-span-5">
            <div className="border border-[#1C1917]/15 bg-[#F2EFE9]/70 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#7C2D12]">
                <ShieldCheck className="h-4 w-4 text-[#1E3A8A]" />
                <span>02. Kết quả tính phí bảo hiểm</span>
              </div>

              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#1C1917]">
                {selectedPlan.name}
              </h3>
              <p className="mt-1 text-xs text-[#57534E]">
                Vùng áp dụng: {selectedZoneObj.label} · {days} ngày · {travelers} khách
              </p>

              <div className="mt-6 border-y border-[#1C1917]/12 py-5">
                <span className="text-xs text-[#57534E]">Tổng phí bảo hiểm trọn gói</span>
                <p className="mt-1 font-mono text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {formatVnd(calculation.totalPremium)}
                </p>
                <p className="mt-1 font-mono text-xs text-[#57534E] tabular-nums">
                  Tương đương {formatVnd(calculation.perPersonPremium)} / khách
                  {calculation.hasDurationDiscount ? ' · Đã giảm theo thời lượng dài ngày' : ''}
                  {calculation.hasGroupDiscount ? ' · Đã giảm 5% nhóm 4+' : ''}
                </p>
              </div>

              <dl className="mt-5 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#57534E]">Chi phí y tế &amp; nằm viện</dt>
                  <dd className="font-mono font-semibold text-[#1C1917] tabular-nums">
                    {formatVnd(selectedPlan.medicalLimitVnd)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#57534E]">Hủy hoặc rút ngắn chuyến đi</dt>
                  <dd className="font-mono font-semibold text-[#1C1917] tabular-nums">
                    {formatVnd(selectedPlan.cancellationLimitVnd)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#57534E]">Mất mát / hư hỏng hành lý</dt>
                  <dd className="font-mono font-semibold text-[#1C1917] tabular-nums">
                    {formatVnd(selectedPlan.baggageLimitVnd)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#57534E]">Chậm chuyến bay (mỗi 6 giờ)</dt>
                  <dd className="font-mono font-semibold text-[#1C1917] tabular-nums">
                    {formatVnd(selectedPlan.delayPerSixHoursVnd)}
                  </dd>
                </div>
              </dl>

              <ul className="mt-5 space-y-1.5 border-t border-[#1C1917]/10 pt-4 text-xs text-[#1C1917]">
                {selectedPlan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E3A8A]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  onOpenConsult({
                    serviceType: 'Bảo hiểm du lịch',
                    subjectTitle: `${selectedPlan.name} — ${selectedZoneObj.label}`,
                    estimatedSummary: `${days} ngày, ${travelers} khách${includeWinterSport ? ', kèm thể thao ngoài trời' : ''}, tổng phí ${formatVnd(calculation.totalPremium)}`,
                  })
                }
                className="mt-6 w-full cursor-pointer bg-[#1E3A8A] px-5 py-3 text-xs font-medium text-white hover:bg-[#172B69]"
              >
                Đăng ký cấp hợp đồng &amp; tư vấn
              </button>
            </div>
          </div>
        </section>

        {/* Full Comparison Table */}
        <section className="mt-14">
          <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
            Đối chiếu quyền lợi 3 gói bảo hiểm du lịch
          </h2>
          <div className="mt-4 overflow-x-auto border border-[#1C1917]/12 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#1C1917]/12 bg-[#F2EFE9]/70 text-xs uppercase tracking-wider text-[#57534E]">
                  <th className="px-5 py-3.5 font-semibold">Quyền lợi bồi thường</th>
                  {INSURANCE_PLANS.map((p) => (
                    <th key={p.tier} className="px-5 py-3.5 font-semibold">
                      {p.name.split(' (')[0]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1917]/10 text-xs sm:text-sm">
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[#1C1917]">Chi phí y tế khẩn cấp</td>
                  {INSURANCE_PLANS.map((p) => (
                    <td key={p.tier} className="px-5 py-3.5 font-mono text-[#1C1917] tabular-nums">
                      {formatVnd(p.medicalLimitVnd)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[#1C1917]">Hủy / Hoãn chuyến đi</td>
                  {INSURANCE_PLANS.map((p) => (
                    <td key={p.tier} className="px-5 py-3.5 font-mono text-[#57534E] tabular-nums">
                      {formatVnd(p.cancellationLimitVnd)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[#1C1917]">Hành lý &amp; tư trang</td>
                  {INSURANCE_PLANS.map((p) => (
                    <td key={p.tier} className="px-5 py-3.5 font-mono text-[#57534E] tabular-nums">
                      {formatVnd(p.baggageLimitVnd)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[#1C1917]">Chứng nhận song ngữ xin Visa</td>
                  <td className="px-5 py-3.5 text-[#57534E]">Nội địa / ĐNA</td>
                  <td className="px-5 py-3.5 text-[#1C1917]">Nhật, Hàn, Úc</td>
                  <td className="px-5 py-3.5 font-medium text-[#1E3A8A]">Chuẩn Schengen 50.000 EUR</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
