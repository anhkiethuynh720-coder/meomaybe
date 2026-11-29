import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenConsult: () => void;
}

const SERVICE_SUBPAGES: { route: PageRoute; label: string; desc: string }[] = [
  {
    route: 'services',
    label: 'Tổng quan Dịch vụ',
    desc: 'Hệ sinh thái lữ hành khép kín',
  },
  {
    route: 'services/flights',
    label: 'Vé máy bay',
    desc: 'Ước tính chặng bay & hạng khoang',
  },
  {
    route: 'services/hotels',
    label: 'Khách sạn & Resort',
    desc: 'Lưu trú chọn lọc trong và ngoài nước',
  },
  {
    route: 'services/insurance',
    label: 'Bảo hiểm du lịch',
    desc: 'Bảng quyền lợi & tính phí tức thì',
  },
];

export const Navbar: React.FC<NavbarProps> = ({ activeRoute, onNavigate, onOpenConsult }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isServicesActive =
    activeRoute === 'services' ||
    activeRoute === 'services/flights' ||
    activeRoute === 'services/hotels' ||
    activeRoute === 'services/insurance';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1C1917]/10 bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer font-editorial text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
        >
          Vân Du Atelier
        </button>

        {/* Zone 2: 5 Main Pages Navigation (with 3 subpages under Dịch vụ) */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`cursor-pointer border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeRoute === 'home'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Trang chủ
          </button>

          <button
            type="button"
            onClick={() => handleNav('tours')}
            className={`cursor-pointer border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeRoute === 'tours'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Tour
          </button>

          {/* Services + 3 Subpages Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className={`inline-flex cursor-pointer items-center gap-1 border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isServicesActive
                  ? 'border-[#1E3A8A] text-[#1E3A8A]'
                  : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <span>Dịch vụ</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-72">
                <div className="border border-[#1C1917]/12 bg-[#FBF9F5] p-2 shadow-sm">
                  {SERVICE_SUBPAGES.map((item, idx) => (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleNav(item.route)}
                      className={`flex w-full cursor-pointer flex-col items-start px-3 py-2.5 text-left transition-colors ${
                        idx === 0 ? 'border-b border-[#1C1917]/8 mb-1' : ''
                      } ${
                        activeRoute === item.route
                          ? 'bg-[#F2EFE9] text-[#1E3A8A]'
                          : 'text-[#1C1917] hover:bg-[#F2EFE9]/70'
                      }`}
                    >
                      <span className="text-sm font-medium whitespace-nowrap">
                        {idx > 0 ? `0${idx}. ${item.label}` : item.label}
                      </span>
                      <span className="mt-0.5 text-xs text-[#57534E]">{item.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('guides')}
            className={`cursor-pointer border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeRoute === 'guides'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Cẩm nang
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`cursor-pointer border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeRoute === 'contact'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Liên hệ
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden md:inline-flex cursor-pointer items-center justify-center bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172B69] whitespace-nowrap shrink-0"
          >
            Đặt tư vấn
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            className="inline-flex md:hidden h-10 w-10 cursor-pointer items-center justify-center border border-[#1C1917]/15 text-[#1C1917]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#1C1917]/10 bg-[#FBF9F5] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`min-h-11 px-3 text-left text-sm font-medium ${
                activeRoute === 'home' ? 'bg-[#F2EFE9] text-[#1E3A8A]' : 'text-[#1C1917]'
              }`}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => handleNav('tours')}
              className={`min-h-11 px-3 text-left text-sm font-medium ${
                activeRoute === 'tours' ? 'bg-[#F2EFE9] text-[#1E3A8A]' : 'text-[#1C1917]'
              }`}
            >
              Tour Trong &amp; Ngoài Nước
            </button>

            <div className="my-1 border-y border-[#1C1917]/8 py-1">
              {SERVICE_SUBPAGES.map((item, idx) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`flex min-h-11 w-full items-center px-3 text-left text-sm ${
                    idx > 0 ? 'pl-6' : 'font-medium'
                  } ${
                    activeRoute === item.route ? 'bg-[#F2EFE9] text-[#1E3A8A]' : 'text-[#1C1917]'
                  }`}
                >
                  {idx > 0 ? `↳ ${item.label}` : item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleNav('guides')}
              className={`min-h-11 px-3 text-left text-sm font-medium ${
                activeRoute === 'guides' ? 'bg-[#F2EFE9] text-[#1E3A8A]' : 'text-[#1C1917]'
              }`}
            >
              Cẩm nang kinh nghiệm
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`min-h-11 px-3 text-left text-sm font-medium ${
                activeRoute === 'contact' ? 'bg-[#F2EFE9] text-[#1E3A8A]' : 'text-[#1C1917]'
              }`}
            >
              Liên hệ
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsult();
              }}
              className="mt-2 min-h-11 w-full bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white"
            >
              Đặt lịch tư vấn
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
