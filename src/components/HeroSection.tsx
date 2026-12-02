import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Compass, Utensils } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const }
        };

  return (
    <section id="trang-chu" className="relative bg-[#0E2219]">
      {/* Main Full-Bleed Scenic Hero */}
      <div className="relative min-h-[82vh] lg:min-h-[86vh] flex items-end pt-24 pb-16 sm:pb-20 overflow-hidden">
        <img
          src="/src/assets/images/hero_trang_an_1796195877198.jpg"
          alt="Phong cảnh Quần thể danh thắng Tràng An Ninh Bình với núi đá vôi, sông nước xanh biếc và thuyền nan du lịch"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1D15]/90 via-[#0B1D15]/45 to-[#0B1D15]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <motion.p
              {...fadeUp(0.05)}
              className="text-xs sm:text-sm font-medium tracking-widest uppercase text-[#F1D588] mb-4"
            >
              Di sản Cố đô Hoa Lư · Vùng đất Tràng An – Tam Cốc
            </motion.p>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.14] tracking-tight text-balance mb-5"
            >
              NINH BÌNH – VẺ ĐẸP BẤT TẬN CỦA VÙNG ĐẤT CỐ ĐÔ
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-[#EAECE8] leading-relaxed max-w-2xl mb-8"
            >
              Khám phá thiên nhiên kỳ vĩ, dấu ấn lịch sử ngàn năm và tinh hoa ẩm thực miền Bắc Việt Nam.
            </motion.p>

            <motion.div {...fadeUp(0.35)} className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('dia-danh')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#0D7359] text-white hover:bg-[#0A5D48] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D588]"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                BẮT ĐẦU HÀNH TRÌNH
              </button>

              <button
                type="button"
                onClick={() => onNavigate('am-thuc')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#FAF8F2] text-[#133A29] hover:bg-[#F2E9CF] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D588]"
              >
                <Utensils className="w-4 h-4" aria-hidden="true" />
                KHÁM PHÁ ẨM THỰC
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Heritage Summary Strip */}
      <div className="bg-[#FAF8F2] border-b border-[#E3DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-[#E3DFD3]">
          <div className="pt-2 sm:pt-0 lg:pr-6">
            <p className="font-display text-2xl font-bold text-[#0D7359] tabular-nums">968 – 1010</p>
            <p className="text-sm text-[#425549] mt-1">Kinh đô đầu tiên của nước Đại Cồ Việt</p>
          </div>
          <div className="pt-2 sm:pt-0 lg:px-6">
            <p className="font-display text-2xl font-bold text-[#0D7359]">Di sản kép UNESCO</p>
            <p className="text-sm text-[#425549] mt-1">Quần thể danh thắng Tràng An (2014)</p>
          </div>
          <div className="pt-2 sm:pt-0 lg:px-6">
            <p className="font-display text-2xl font-bold text-[#0D7359] tabular-nums">08 danh thắng</p>
            <p className="text-sm text-[#425549] mt-1">Núi đá vôi, hang động &amp; khu bảo tồn</p>
          </div>
          <div className="pt-2 sm:pt-0 lg:pl-6">
            <p className="font-display text-2xl font-bold text-[#0D7359] tabular-nums">06 đặc sản</p>
            <p className="text-sm text-[#425549] mt-1">Tinh hoa ẩm thực miền đất Cố đô</p>
          </div>
        </div>
      </div>
    </section>
  );
}
