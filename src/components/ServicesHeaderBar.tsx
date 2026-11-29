import React from 'react';
import { PageRoute } from '../types';

interface ServicesHeaderBarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const TABS: { route: PageRoute; label: string; code: string }[] = [
  { route: 'services', label: 'Tổng quan Dịch vụ', code: 'Trang chính 3' },
  { route: 'services/flights', label: 'Vé máy bay', code: 'Trang con 3.1' },
  { route: 'services/hotels', label: 'Khách sạn', code: 'Trang con 3.2' },
  { route: 'services/insurance', label: 'Bảo hiểm du lịch', code: 'Trang con 3.3' },
];

export const ServicesHeaderBar: React.FC<ServicesHeaderBarProps> = ({
  activeRoute,
  onNavigate,
}) => {
  const currentTab = TABS.find((t) => t.route === activeRoute) ?? TABS[0];

  return (
    <div className="border-b border-[#1C1917]/10 bg-[#F2EFE9]/60">
      <div className="mx-auto max-w-[1200px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          {/* Context Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#57534E]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              Trang chủ
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className={`cursor-pointer hover:text-[#1C1917] ${
                activeRoute === 'services' ? 'font-medium text-[#1C1917]' : ''
              }`}
            >
              Dịch vụ
            </button>
            {activeRoute !== 'services' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-[#1E3A8A]">{currentTab.label}</span>
              </>
            )}
          </nav>

          {/* 3-Subpage Switcher */}
          <div className="flex flex-wrap items-center gap-1 border border-[#1C1917]/12 bg-[#FBF9F5] p-1">
            {TABS.map((tab) => {
              const active = activeRoute === tab.route;
              return (
                <button
                  key={tab.route}
                  type="button"
                  onClick={() => onNavigate(tab.route)}
                  className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
