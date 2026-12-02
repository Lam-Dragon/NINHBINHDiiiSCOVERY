import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [classNameInput, setClassNameInput] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-[#0F241B] text-[#E6ECE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            {/* Brand & Message */}
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-2xl font-bold text-white tracking-tight">
                NINH BÌNH DISCOVERY
              </p>
              <p className="text-sm sm:text-base text-[#F1D588] italic font-display">
                “Lan tỏa vẻ đẹp thiên nhiên, văn hóa và ẩm thực Việt Nam”
              </p>
              <p className="text-sm text-[#C6D5CC] leading-relaxed pt-1">
                Dự án học tập – Nghiên cứu và quảng bá sản vật, du lịch địa phương.
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9DC1AD] mb-4">
                Chuyên mục
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { id: 'trang-chu', label: 'Trang chủ' },
                  { id: 'dia-danh', label: 'Khám phá địa danh' },
                  { id: 'am-thuc', label: 'Góc ẩm thực' },
                  { id: 'van-hoa', label: 'Văn hóa & Lịch sử' },
                  { id: 'tro-choi', label: 'Thử tài thổ địa' },
                  { id: 'lich-trinh', label: 'Lịch trình 1 ngày' }
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="text-[#D9E5DE] hover:text-[#F1D588] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Student Project Credits */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9DC1AD] mb-4">
                Thông tin thực hiện
              </p>
              <dl className="space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-[#B8C9BF]">Thực hiện bởi:</dt>
                  <dd className="font-semibold text-white">Nhóm học sinh</dd>
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
                  <label htmlFor="student-class-input" className="text-[#B8C9BF]">
                    Lớp:
                  </label>
                  <input
                    id="student-class-input"
                    type="text"
                    value={classNameInput}
                    onChange={(e) => setClassNameInput(e.target.value)}
                    placeholder="Điền tên lớp..."
                    aria-label="Nhập tên lớp học sinh thực hiện"
                    className="w-40 bg-transparent text-right font-semibold text-white placeholder:text-white/40 border-b border-white/30 focus:border-[#F1D588] focus:outline-none py-0.5 text-sm"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#B8C9BF]">Năm thực hiện:</dt>
                  <dd className="font-semibold text-white tabular-nums">2026</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9BB0A3]">
            <p>© 2026 NINH BÌNH DISCOVERY · Dự án học tập quảng bá du lịch &amp; văn hóa Ninh Bình.</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#F1D588] hover:text-white transition-colors cursor-pointer"
            >
              <span>Lên đầu trang</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Quay lại đầu trang"
          title="Quay lại đầu trang"
          className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[#0D7359] text-white hover:bg-[#095945] border border-white/20 shadow-lg flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
