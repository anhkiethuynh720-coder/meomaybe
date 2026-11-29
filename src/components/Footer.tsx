import React from 'react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#1C1917]/12 bg-[#F2EFE9]/70">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-editorial text-2xl font-semibold text-[#1C1917]">
              Vân Du Atelier
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#57534E]">
              Đơn vị thiết kế hành trình lữ hành trong nước &amp; quốc tế, dịch vụ vé máy bay, khách sạn tuyển chọn và bảo hiểm du lịch trọn gói.
            </p>
            <p className="mt-4 text-xs text-[#57534E]">
              Giấy phép Lữ hành Quốc tế số 01-2026/TCDL-GPLHQT
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
              5 Trang chính
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  Trang chủ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tours')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  Tour Trong &amp; Ngoài nước
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  Dịch vụ Lữ hành
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('guides')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  Cẩm nang Kinh nghiệm
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  Liên hệ &amp; Đặt tư vấn
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
              3 Trang con Dịch vụ
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services/flights')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  01. Vé máy bay
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services/hotels')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  02. Khách sạn
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services/insurance')}
                  className="cursor-pointer text-[#1C1917] hover:text-[#1E3A8A] transition-colors"
                >
                  03. Bảo hiểm du lịch
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
              Văn phòng tiếp đón
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#57534E]">
              <p>
                <span className="font-medium text-[#1C1917]">Hà Nội:</span> 28 Phan Chu Trinh, Hoàn Kiếm
              </p>
              <p>
                <span className="font-medium text-[#1C1917]">TP.HCM:</span> 114 Pasteur, Quận 1
              </p>
              <p className="font-mono text-xs text-[#1C1917] tabular-nums">
                Hotline 24/7: 1900 6828 · tưvấn@vandu.vn
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1C1917]/10 pt-6 text-xs text-[#57534E] sm:flex-row sm:items-center">
          <p>© 2026 Vân Du Atelier. Toàn bộ quyền sở hữu được bảo lưu.</p>
          <p>Thứ Hai – Thứ Bảy: 08:30 – 19:00 · Hỗ trợ khẩn cấp tại sân bay 24/7</p>
        </div>
      </div>
    </footer>
  );
};
