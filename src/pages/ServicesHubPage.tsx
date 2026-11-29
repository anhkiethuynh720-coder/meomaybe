import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ConsultationContext, PageRoute } from '../types';
import { GENERATED_IMAGES } from '../data/travelData';
import { ServicesHeaderBar } from '../components/ServicesHeaderBar';
import { EditorialImage } from '../components/EditorialImage';

interface ServicesHubPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenConsult: (ctx: ConsultationContext) => void;
}

export const ServicesHubPage: React.FC<ServicesHubPageProps> = ({
  onNavigate,
  onOpenConsult,
}) => {
  return (
    <div>
      <ServicesHeaderBar activeRoute="services" onNavigate={onNavigate} />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-[#1C1917]/12 pb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#7C2D12]">
            Trang 03 · Hệ sinh thái Dịch vụ Lữ hành
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1C1917] sm:text-5xl">
            Vé máy bay, Khách sạn &amp; Bảo hiểm Du lịch
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#57534E]">
            Ngoài các hành trình trọn gói, Vân Du Atelier cung cấp 3 dịch vụ chuyên biệt độc lập giúp khách hàng chủ động từng cấu phần chuyến đi với mức giá minh bạch và chứng từ chuẩn quốc tế.
          </p>
        </div>

        {/* 3 Subpages Editorial Showcase */}
        <div className="mt-10 space-y-10">
          {/* Subpage 1: Flights */}
          <section className="grid grid-cols-1 items-stretch gap-8 border border-[#1C1917]/12 bg-white lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EditorialImage
                src={GENERATED_IMAGES.aviationLounge}
                alt="Khoang thương gia nhìn ra biển mây lúc hoàng hôn"
                aspectClass="aspect-[16/10] lg:h-full"
                className="h-full"
              />
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
              <div>
                <span className="font-mono text-xs text-[#7C2D12]">TRANG CON 3.1 · HÀNG KHÔNG</span>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917]">
                  Đặt Vé máy bay Trong nước &amp; Quốc tế
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  So sánh khung giờ bay đẹp, ước tính giá vé khứ hồi theo hạng khoang (Phổ thông, Phổ thông đặc biệt, Thương gia), hỗ trợ xuất mã giữ chỗ phục vụ hồ sơ xin Visa và xử lý đổi chuyến linh hoạt 24/7.
                </p>
                <p className="mt-4 text-xs text-[#57534E]">
                  Đối tác chính thức: Vietnam Airlines · Japan Airlines · Korean Air · Singapore Airlines
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services/flights')}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#1E3A8A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#172B69]"
                >
                  <span>Vào trang Vé máy bay</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* Subpage 2: Hotels */}
          <section className="grid grid-cols-1 items-stretch gap-8 border border-[#1C1917]/12 bg-white lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:order-1 lg:col-span-6">
              <div>
                <span className="font-mono text-xs text-[#7C2D12]">TRANG CON 3.2 · LƯU TRÚ</span>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917]">
                  Khách sạn &amp; Khu nghỉ dưỡng Tuyển chọn
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  Danh mục phòng nghỉ từ biệt thự biển Côn Đảo, Phú Quốc đến lodge vùng cao Sa Pa và Ryokan truyền thống tại Kyoto. Cam kết xác nhận phòng nhanh kèm ưu đãi check-in sớm hoặc bữa sáng bản địa.
                </p>
                <p className="mt-4 text-xs text-[#57534E]">
                  Phân loại: Ven biển · Núi rừng · Trung tâm Phố cổ &amp; Đô thị
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services/hotels')}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#1E3A8A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#172B69]"
                >
                  <span>Vào trang Khách sạn</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="lg:order-2 lg:col-span-6">
              <EditorialImage
                src={GENERATED_IMAGES.boutiqueVilla}
                alt="Phòng nghỉ dưỡng gỗ và đá nhìn thẳng ra đại dương"
                aspectClass="aspect-[16/10] lg:h-full"
                className="h-full"
              />
            </div>
          </section>

          {/* Subpage 3: Travel Insurance */}
          <section className="grid grid-cols-1 items-stretch gap-8 border border-[#1C1917]/12 bg-[#F2EFE9]/70 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
              <div>
                <span className="font-mono text-xs text-[#7C2D12]">TRANG CON 3.3 · AN TOÀN LỮ HÀNH</span>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917]">
                  Bảo hiểm Du lịch &amp; Công cụ Tính phí Trực tuyến
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  Tra cứu biểu phí ngay lập tức theo điểm đến (Nội địa, Đông Nam Á, Châu Á, Toàn cầu), số ngày và số người tham gia. Cấp giấy chứng nhận điện tử song ngữ đáp ứng yêu cầu xét duyệt Visa Schengen, Nhật Bản, Úc.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services/insurance')}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#1E3A8A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#172B69]"
                >
                  <span>Tính phí Bảo hiểm du lịch</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsult({
                      serviceType: 'Trọn gói theo yêu cầu',
                      subjectTitle: 'Tư vấn gói combo Vé máy bay + Khách sạn + Bảo hiểm',
                    })
                  }
                  className="cursor-pointer border border-[#1C1917]/20 bg-white px-5 py-2.5 text-xs font-medium text-[#1C1917] hover:bg-[#FBF9F5]"
                >
                  Đặt tư vấn combo 3 dịch vụ
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-[#1C1917]/10 bg-white p-7 lg:col-span-5 lg:border-l lg:border-t-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                Hạn mức bảo vệ tiêu biểu
              </p>
              <dl className="mt-4 divide-y divide-[#1C1917]/10 text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">Y tế khẩn cấp tối đa</dt>
                  <dd className="font-mono font-medium text-[#1C1917] tabular-nums">2.500.000.000 ₫</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">Hủy hoặc rút ngắn chuyến</dt>
                  <dd className="font-mono font-medium text-[#1C1917] tabular-nums">120.000.000 ₫</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">Thất lạc hành lý ký gửi</dt>
                  <dd className="font-mono font-medium text-[#1C1917] tabular-nums">55.000.000 ₫</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#57534E]">Chứng nhận Visa Schengen</dt>
                  <dd className="font-medium text-[#1E3A8A]">Cấp trong 15 phút</dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
