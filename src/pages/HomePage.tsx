import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ConsultationContext, PageRoute, TourItem } from '../types';
import { GENERATED_IMAGES, GUIDE_ARTICLES, TOURS_DATA, formatVnd } from '../data/travelData';
import { EditorialImage } from '../components/EditorialImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsult: (ctx?: ConsultationContext) => void;
  onSelectTourFromHome: (tour: TourItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenConsult,
  onSelectTourFromHome,
}) => {
  const featuredTours = [TOURS_DATA[0], TOURS_DATA[3], TOURS_DATA[1], TOURS_DATA[4]];
  const leadGuide = GUIDE_ARTICLES[0];

  return (
    <div>
      {/* 1. Editorial Hero */}
      <section className="mx-auto max-w-[1200px] px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
                Ấn bản Lữ hành · Trong &amp; Ngoài nước
              </p>
              <h1 className="mt-4 font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[#1C1917] sm:text-5xl">
                Những hành trình được thiết kế chậm rãi, trọn vẹn từ chặng bay đầu tiên.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#57534E]">
                Vân Du Atelier đồng hành cùng quý khách qua các tour di sản trong nước, hành trình quốc tế tinh tuyển, vé máy bay linh hoạt, khách sạn nghỉ dưỡng và bảo hiểm du lịch minh bạch.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('tours')}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#1E3A8A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#172B69] whitespace-nowrap shrink-0"
              >
                <span>Khám phá Tour</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services/insurance')}
                className="inline-flex cursor-pointer items-center border border-[#1C1917]/20 bg-transparent px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F2EFE9] whitespace-nowrap shrink-0"
              >
                Tính phí bảo hiểm
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full overflow-hidden border border-[#1C1917]/10">
              <img
                src={GENERATED_IMAGES.heroBay}
                alt="Thuyền gỗ di sản trên vịnh đá vôi tĩnh lặng lúc hoàng hôn"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover sm:h-96 lg:h-full lg:min-h-[430px]"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Operational Strip below hero */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#1C1917]/12 py-6 lg:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">15 năm</p>
            <p className="mt-1 text-xs text-[#57534E]">Kinh nghiệm điều hành tour trong &amp; ngoài nước</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">42 tuyến</p>
            <p className="mt-1 text-xs text-[#57534E]">Chặng bay nội địa, Đông Bắc Á &amp; Châu Âu kết nối thẳng</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">30 phút</p>
            <p className="mt-1 text-xs text-[#57534E]">Thời gian phản hồi báo giá vé, phòng &amp; lịch trình riêng</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-[#1C1917] tabular-nums">24/7</p>
            <p className="mt-1 text-xs text-[#57534E]">Hỗ trợ thay đổi chuyến bay &amp; bảo lãnh viện phí toàn cầu</p>
          </div>
        </div>
      </section>

      {/* 2. Core Services Architecture (Links to 3 subpages + Tours) */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1C1917]/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
              Kiến trúc dịch vụ
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917]">
              Bốn trụ cột cho một chuyến đi an tâm
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Xem tổng quan Dịch vụ</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          <button
            type="button"
            onClick={() => onNavigate('tours')}
            className="group flex cursor-pointer flex-col justify-between border border-[#1C1917]/12 bg-white p-7 text-left transition-colors hover:border-[#1E3A8A]/40 md:col-span-6"
          >
            <div>
              <span className="font-mono text-xs text-[#7C2D12]">01 · HÀNH TRÌNH</span>
              <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                Tour Trong nước &amp; Quốc tế
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                Nhóm nhỏ dưới 12 khách hoặc thiết kế riêng theo gia đình. Từ vịnh Lan Hạ, Tây Bắc đến cố đô Kyoto và tàu kính Thụy Sĩ.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A]">
              Lọc lịch trình &amp; ngày khởi hành <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('services/flights')}
            className="group flex cursor-pointer flex-col justify-between border border-[#1C1917]/12 bg-white p-7 text-left transition-colors hover:border-[#1E3A8A]/40 md:col-span-6"
          >
            <div>
              <span className="font-mono text-xs text-[#7C2D12]">02 · TRANG CON DỊCH VỤ</span>
              <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                Vé máy bay &amp; Hạng khoang
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                Tra cứu giá vé tham khảo chặng nội địa, Nhật Bản, Hàn Quốc và Châu Âu; hỗ trợ giữ chỗ xin Visa và xử lý đổi giờ bay nhanh chóng.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A]">
              Ước tính giá vé theo chặng <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('services/hotels')}
            className="group flex cursor-pointer flex-col justify-between border border-[#1C1917]/12 bg-white p-7 text-left transition-colors hover:border-[#1E3A8A]/40 md:col-span-6"
          >
            <div>
              <span className="font-mono text-xs text-[#7C2D12]">03 · TRANG CON DỊCH VỤ</span>
              <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                Khách sạn &amp; Khu nghỉ dưỡng
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                Hơn 60 khu nghỉ dưỡng ven biển, nhà gỗ trên núi và Ryokan truyền thống được kiểm chứng trực tiếp về dịch vụ và vị trí.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A]">
              Khám phá danh mục lưu trú <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('services/insurance')}
            className="group flex cursor-pointer flex-col justify-between border border-[#1C1917]/12 bg-[#F2EFE9]/70 p-7 text-left transition-colors hover:border-[#1E3A8A]/40 md:col-span-6"
          >
            <div>
              <span className="font-mono text-xs text-[#7C2D12]">04 · TRANG CON DỊCH VỤ</span>
              <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                Bảo hiểm du lịch &amp; Tính phí tức thì
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                Công cụ tính phí minh bạch theo vùng lãnh thổ, số ngày và số hành khách; cấp chứng nhận song ngữ đạt chuẩn xin Visa Schengen.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A]">
              Mở bảng tính phí bảo hiểm <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </section>

      {/* 3. Curated Tours Preview */}
      <section className="border-y border-[#1C1917]/10 bg-[#F2EFE9]/50 py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                Tuyển chọn mùa này
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917]">
                Hành trình Trong nước &amp; Quốc tế tiêu biểu
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tours')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Xem tất cả {TOURS_DATA.length} tour</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredTours.map((tour) => (
              <article
                key={tour.id}
                onClick={() => onSelectTourFromHome(tour)}
                className="group cursor-pointer border border-[#1C1917]/12 bg-white transition-colors hover:border-[#1E3A8A]/45"
              >
                <EditorialImage
                  src={tour.image}
                  alt={tour.title}
                  tone={tour.visualTone}
                  aspectClass="aspect-[16/10]"
                />
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#7C2D12]">
                      {tour.region === 'domestic' ? 'Trong nước' : 'Quốc tế'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{tour.destination}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{tour.durationLabel}</span>
                  </div>
                  <h3 className="mt-2.5 font-editorial text-2xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                    {tour.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{tour.excerpt}</p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#1C1917]/10 pt-4">
                    <div>
                      <span className="text-xs text-[#57534E]">Giá trọn gói từ</span>
                      <p className="font-mono text-base font-medium text-[#1C1917] tabular-nums">
                        {formatVnd(tour.priceVnd)}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#1E3A8A]">
                      Xem lịch trình →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Travel Guide Spotlight + Proof Adjacent */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Editorial Lead Guide */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
              Cẩm nang Kinh nghiệm · Bài tiêu điểm
            </p>
            <div className="mt-4 border border-[#1C1917]/12 bg-white">
              <EditorialImage
                src={leadGuide.image}
                alt={leadGuide.title}
                aspectClass="aspect-[16/9]"
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-[#57534E]">
                  <span>{leadGuide.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadGuide.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadGuide.readTime}</span>
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                  {leadGuide.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{leadGuide.subtitle}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('guides')}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline"
                >
                  <span>Đọc bài viết &amp; mở danh sách chuẩn bị</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Client Proof / Attributable Testimonials */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                Khách hàng phản hồi
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917]">
                Trải nghiệm thực tế từ các chuyến đi
              </h2>

              <div className="mt-6 space-y-6">
                <blockquote className="border border-[#1C1917]/12 bg-white p-6">
                  <p className="font-editorial text-lg italic leading-relaxed text-[#1C1917]">
                    “Trước khi đi Thụy Sĩ 3 tuần, chuyến bay nối chặng của gia đình bị đổi giờ sát nút. Đội ngũ Vân Du đã xử lý vé thay thế và cập nhật lại chứng nhận bảo hiểm Schengen chỉ trong 40 phút.”
                  </p>
                  <footer className="mt-4 border-t border-[#1C1917]/10 pt-3 text-xs text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">Trần Minh Quân</span> · Kiến trúc sư trưởng, Studio Mộc Hà Nội · Hành trình Zurich – Zermatt 8N7Đ
                  </footer>
                </blockquote>

                <blockquote className="border border-[#1C1917]/12 bg-white p-6">
                  <p className="font-editorial text-lg italic leading-relaxed text-[#1C1917]">
                    “Lần đầu đưa bố mẹ lớn tuổi đi Kyoto, tốc độ di chuyển vừa phải và lữ quán Onsen được chọn rất yên tĩnh, không bị cảnh chạy sô điểm tham quan như các đoàn đông.”
                  </p>
                  <footer className="mt-4 border-t border-[#1C1917]/10 pt-3 text-xs text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">Nguyễn Thảo Vy</span> · Quản lý Tài chính, Công ty Dược Phương Nam · Nhóm gia đình 6 khách
                  </footer>
                </blockquote>
              </div>
            </div>

            <div className="mt-8 border border-[#1C1917]/12 bg-[#1E3A8A] p-6 text-white">
              <h3 className="font-editorial text-2xl font-semibold">
                Cần báo giá lịch trình hoặc vé &amp; bảo hiểm?
              </h3>
              <p className="mt-2 text-sm text-white/85">
                Trao đổi trực tiếp với chuyên viên phụ trách tuyến điểm để nhận phương án tối ưu theo ngày bay của bạn.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenConsult({
                    serviceType: 'Trọn gói theo yêu cầu',
                    subjectTitle: 'Tư vấn hành trình từ Trang chủ',
                  })
                }
                className="mt-5 inline-flex cursor-pointer items-center bg-white px-5 py-2.5 text-xs font-semibold text-[#1E3A8A] hover:bg-[#F2EFE9]"
              >
                Đặt lịch tư vấn miễn phí
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
