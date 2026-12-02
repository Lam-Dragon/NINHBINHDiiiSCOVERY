import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'trang-chu', label: 'Trang chủ' },
  { id: 'dia-danh', label: 'Khám phá địa danh' },
  { id: 'am-thuc', label: 'Ẩm thực' },
  { id: 'van-hoa', label: 'Văn hóa' },
  { id: 'tro-choi', label: 'Trò chơi đố vui' }
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F2]/95 border-b border-[#E3DFD3] shadow-xs'
          : 'bg-[#0F241B]/70 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#trang-chu"
          onClick={(e) => handleLinkClick(e, 'trang-chu')}
          className={`font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7359] ${
            scrolled ? 'text-[#133A29]' : 'text-white'
          }`}
        >
          NINH BÌNH DISCOVERY
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7359] ${
                scrolled
                  ? 'text-[#314438] hover:text-[#0D7359] hover:border-[#0D7359]'
                  : 'text-white/90 hover:text-[#F4D58D] hover:border-[#F4D58D]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action on desktop / Mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'lich-trinh')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7359] ${
              scrolled
                ? 'bg-[#0D7359] text-white hover:bg-[#095945]'
                : 'bg-[#E9C46A] text-[#14261C] hover:bg-[#F1D284]'
            }`}
          >
            Lịch trình 1 ngày
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#1A261E] hover:bg-[#EBE7DC]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F2] border-t border-[#E3DFD3] px-4 py-4 shadow-lg">
          <nav aria-label="Menu di động" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="px-3 py-3 text-base font-medium text-[#1A261E] hover:bg-[#ECE8DB] hover:text-[#0D7359] rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, 'lich-trinh')}
              className="mt-2 w-full px-4 py-3 text-sm font-semibold text-white bg-[#0D7359] hover:bg-[#095945] rounded-md transition-colors cursor-pointer"
            >
              Lịch trình 1 ngày
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
