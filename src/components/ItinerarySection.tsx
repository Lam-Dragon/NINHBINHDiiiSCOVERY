import React from 'react';
import { Clock, ArrowUpRight } from 'lucide-react';
import { ITINERARY_STEPS, ItineraryStep } from '../data/ninhBinhData';
import { MediaFrame } from './ArtworkIllustrations';

interface ItinerarySectionProps {
  onOpenStepTarget: (step: ItineraryStep) => void;
}

export function ItinerarySection({ onOpenStepTarget }: ItinerarySectionProps) {
  return (
    <section id="lich-trinh" className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF8F2] border-b border-[#E3DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0D7359] mb-2">
            Gợi ý hành trình
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A261E] text-balance">
            Lịch trình khám phá Ninh Bình trọn vẹn 1 ngày
          </h2>
          <p className="text-base text-[#495C50] mt-3 leading-relaxed">
            Lộ trình hợp lý kết hợp tham quan di sản thiên nhiên, di tích lịch sử và thưởng thức đặc sản địa phương.
          </p>
        </div>

        {/* Visual Timeline */}
        <div className="relative">
          {/* Desktop connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-[#D7D2C3]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ITINERARY_STEPS.map((step, index) => (
              <article
                key={step.id}
                className="relative bg-white border border-[#E3DFD3] rounded-xl overflow-hidden flex flex-col"
              >
                {/* Step header marker */}
                <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-[#F0ECE1] bg-[#FAF8F2]">
                  <span className="font-display text-sm font-bold text-[#0D7359] tabular-nums">
                    0{index + 1}. {step.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A6D61] tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#9A6B19]" aria-hidden="true" />
                    {step.timeRange}
                  </span>
                </div>

                {/* Thumbnail */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E7ECE8]">
                  <MediaFrame
                    src={step.image}
                    alt={step.title}
                    fallback={
                      <div className="w-full h-full bg-[#DCE9E0] flex items-center justify-center p-4 text-center font-display text-sm font-semibold text-[#133A29]">
                        {step.period}
                      </div>
                    }
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-lg font-bold text-[#1A261E] leading-snug mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4A5D51] leading-relaxed flex-1 mb-5">
                    {step.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenStepTarget(step)}
                    className="inline-flex items-center justify-between w-full px-3.5 py-2.5 text-xs font-semibold text-[#0D7359] bg-[#F2F7F4] hover:bg-[#0D7359] hover:text-white rounded-md transition-colors cursor-pointer"
                  >
                    <span>{step.targetLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
