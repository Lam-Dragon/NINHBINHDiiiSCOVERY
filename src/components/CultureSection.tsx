import React, { useState } from 'react';
import { CULTURE_CHAPTERS } from '../data/ninhBinhData';
import { MediaFrame } from './ArtworkIllustrations';

export function CultureSection() {
  const [activeId, setActiveId] = useState<string>(CULTURE_CHAPTERS[0].id);
  const current =
    CULTURE_CHAPTERS.find((chapter) => chapter.id === activeId) || CULTURE_CHAPTERS[0];

  return (
    <section id="van-hoa" className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF8F2] border-b border-[#E3DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Magazine Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D9D4C5]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0D7359] mb-2">
              Chuyên đề Văn hóa &amp; Lịch sử · Tạp chí Đất Cố đô
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A261E] text-balance">
              Dấu ấn ngàn năm trên vùng đất Hoa Lư
            </h2>
          </div>

          {/* Chapter Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Các chuyên đề văn hóa và lịch sử"
            className="flex flex-wrap gap-2"
          >
            {CULTURE_CHAPTERS.map((chap) => {
              const isSelected = chap.id === current.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(chap.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#133A29] text-white border-[#133A29]'
                      : 'bg-white text-[#35483C] border-[#D9D4C5] hover:border-[#0D7359] hover:text-[#0D7359]'
                  }`}
                >
                  {chap.index}. {chap.title.split('&')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Magazine Spread (7/5 Grid) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Reading Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6B19] mb-2">
                {current.index} · {current.kicker}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1A261E] leading-snug text-balance">
                {current.title}
              </h3>
            </div>

            <p className="text-base sm:text-lg text-[#26352C] leading-relaxed font-medium">
              {current.lead}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[#3D5044] leading-[1.8] max-w-prose">
              {current.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-[#0D7359] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Editorial Pull Quote (Hairline top/bottom, no thick left bar) */}
            <blockquote className="py-5 my-6 border-y border-[#D9D4C5]">
              <p className="font-display italic text-xl sm:text-2xl text-[#1A261E] leading-relaxed">
                “{current.quote}”
              </p>
              <footer className="text-xs font-semibold uppercase tracking-wider text-[#66786D] mt-3">
                — {current.quoteSource}
              </footer>
            </blockquote>
          </div>

          {/* Right Archival Visual & Fact Sheet */}
          <div className="lg:col-span-5 space-y-6">
            <figure className="bg-white border border-[#E3DFD3] rounded-xl overflow-hidden p-3">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E4ECE6]">
                <MediaFrame
                  src={current.image}
                  alt={current.title}
                  fallback={
                    <div className="w-full h-full bg-[#DCE9E0] flex items-center justify-center p-6 text-center font-display text-lg text-[#133A29]">
                      {current.title}
                    </div>
                  }
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#56685D] mt-3 px-1 leading-relaxed">
                {current.caption}
              </figcaption>
            </figure>

            <div className="bg-white border border-[#E3DFD3] rounded-xl p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0D7359] mb-4">
                Tư liệu tóm tắt
              </p>
              <dl className="divide-y divide-[#ECE8DB]">
                {current.facts.map((fact) => (
                  <div key={fact.label} className="py-3 first:pt-0 last:pb-0 flex justify-between gap-4">
                    <dt className="text-xs font-medium text-[#5A6D61]">{fact.label}</dt>
                    <dd className="text-xs sm:text-sm font-semibold text-[#1A261E] text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
