import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Clock,
  Mountain,
  Compass,
  Lightbulb,
  ExternalLink,
  X,
  ArrowRight
} from 'lucide-react';
import {
  DESTINATIONS,
  DestinationCategory,
  DestinationItem
} from '../data/ninhBinhData';
import { DestinationArtwork, MediaFrame } from './ArtworkIllustrations';
import { Karst3DViewer } from './Karst3DViewer';

interface DestinationsSectionProps {
  selectedDestination: DestinationItem | null;
  onSelectDestination: (dest: DestinationItem | null) => void;
}

const FILTER_TABS: { id: DestinationCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (8)' },
  { id: 'heritage', label: 'Di sản & Hang động' },
  { id: 'history', label: 'Lịch sử & Tâm linh' },
  { id: 'ecology', label: 'Sinh thái & Thiên nhiên' }
];

export function DestinationsSection({
  selectedDestination,
  onSelectDestination
}: DestinationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DestinationCategory>('all');
  const [selectedSingleId, setSelectedSingleId] = useState<string>('all');

  useEffect(() => {
    if (!selectedDestination) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectDestination(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDestination, onSelectDestination]);

  const filteredDestinations = DESTINATIONS.filter((item) => {
    if (selectedSingleId !== 'all') {
      return item.id === selectedSingleId;
    }
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handleCategoryChange = (cat: DestinationCategory) => {
    setActiveCategory(cat);
    setSelectedSingleId('all');
  };

  return (
    <section id="dia-danh" className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF8F2] border-b border-[#E3DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0D7359] mb-2">
              Hành trình di sản
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A261E] text-balance">
              Khám phá 8 địa danh nổi tiếng Ninh Bình
            </h2>
            <p className="text-base text-[#495C50] mt-3 leading-relaxed">
              Từ quần thể di sản thế giới Tràng An đến cố đô Hoa Lư ngàn năm và những khu bảo tồn thiên nhiên nguyên sơ.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Segmented Category Filter */}
            <div
              role="tablist"
              aria-label="Lọc địa danh theo nhóm"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE1] rounded-lg border border-[#E2DDD0]"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id && selectedSingleId === 'all'}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === tab.id && selectedSingleId === 'all'
                      ? 'bg-[#0D7359] text-white shadow-xs'
                      : 'text-[#364A3E] hover:text-[#0D7359] hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Individual Destination Filter Select */}
            <label className="sr-only" htmlFor="single-dest-filter">
              Chọn nhanh từng địa điểm
            </label>
            <select
              id="single-dest-filter"
              value={selectedSingleId}
              onChange={(e) => setSelectedSingleId(e.target.value)}
              className="px-3.5 py-2.5 text-xs font-semibold bg-white text-[#1A261E] border border-[#D9D4C5] rounded-lg focus:outline-2 focus:outline-[#0D7359] cursor-pointer"
            >
              <option value="all">Chọn nhanh địa điểm...</option>
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDestinations.map((dest) => (
            <article
              key={dest.id}
              className="group bg-white border border-[#E3DFD3] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E6DA]">
                <MediaFrame
                  src={dest.image}
                  alt={dest.name}
                  fallback={<DestinationArtwork artworkKey={dest.artworkKey} title={dest.name} />}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-medium text-[#0D7359] mb-1.5">
                  {dest.categoryLabel} · {dest.location.split(',')[0]}
                </p>

                <h3 className="font-display text-lg font-bold text-[#1A261E] leading-snug mb-2">
                  {dest.name}
                </h3>

                <p className="text-sm text-[#4A5D51] leading-relaxed flex-1 mb-5">
                  {dest.shortDesc}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectDestination(dest)}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 text-xs font-semibold text-[#0D7359] bg-[#F2F7F4] hover:bg-[#0D7359] hover:text-white rounded-md transition-colors duration-150 cursor-pointer"
                >
                  <span>Xem chi tiết</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Reset single-item filter quick link when filtered to 1 */}
        {selectedSingleId !== 'all' && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setSelectedSingleId('all')}
              className="px-5 py-2.5 text-xs font-semibold text-[#0D7359] border border-[#0D7359]/30 bg-white hover:bg-[#F2F7F4] rounded-md transition-colors cursor-pointer"
            >
              Hiển thị lại tất cả địa điểm
            </button>
          </div>
        )}

        {/* Interactive 3D Three.js Explorer */}
        <Karst3DViewer />
      </div>

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0C1D15]/75"
          onClick={() => onSelectDestination(null)}
        >
          <div
            className="bg-[#FAF8F2] border border-[#DDD8C8] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero Media */}
            <div className="relative h-60 sm:h-80 w-full bg-[#DCE6DF]">
              <MediaFrame
                src={selectedDestination.image}
                alt={selectedDestination.name}
                fallback={
                  <DestinationArtwork
                    artworkKey={selectedDestination.artworkKey}
                    title={selectedDestination.name}
                  />
                }
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1E16]/85 via-[#0D1E16]/30 to-transparent"
              />
              <button
                type="button"
                aria-label="Đóng cửa sổ chi tiết"
                onClick={() => onSelectDestination(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#1A261E] hover:bg-[#F2E9CF] flex items-center justify-center shadow-md cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D588]">
                  {selectedDestination.categoryLabel} · {selectedDestination.subtitle}
                </p>
                <h3
                  id="dest-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold mt-1"
                >
                  {selectedDestination.name}
                </h3>
              </div>
            </div>

            {/* Modal Content Body */}
            <div className="p-6 sm:p-8 space-y-7">
              {/* Quick metadata bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E3DFD3]">
                <div className="flex flex-wrap items-center gap-4 text-sm text-[#35483C]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#0D7359]" aria-hidden="true" />
                    {selectedDestination.location}
                  </span>
                  <span className="text-[#8E9B92]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-xs text-[#54675B] tabular-nums">
                    {selectedDestination.coordinatesLabel}
                  </span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    selectedDestination.mapsQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#0D7359] text-white hover:bg-[#095945] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Mở trên Google Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* History & Culture */}
              <div>
                <h4 className="font-display text-lg font-bold text-[#1A261E] mb-2">
                  Lịch sử hình thành &amp; Giá trị văn hóa
                </h4>
                <p className="text-sm sm:text-base text-[#36493D] leading-relaxed">
                  {selectedDestination.historyAndCulture}
                </p>
              </div>

              {/* Two-Column Highlights & Activities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#E4E0D5] rounded-xl p-5">
                  <h4 className="inline-flex items-center gap-2 font-display text-base font-bold text-[#1A261E] mb-3">
                    <Mountain className="w-4 h-4 text-[#B78428]" aria-hidden="true" />
                    Điểm nổi bật nhất
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#394D41] leading-relaxed">
                    {selectedDestination.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-semibold text-[#0D7359] tabular-nums shrink-0">
                          0{i + 1}.
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-[#E4E0D5] rounded-xl p-5">
                  <h4 className="inline-flex items-center gap-2 font-display text-base font-bold text-[#1A261E] mb-3">
                    <Compass className="w-4 h-4 text-[#0D7359]" aria-hidden="true" />
                    Hoạt động nên trải nghiệm
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#394D41] leading-relaxed">
                    {selectedDestination.activities.map((act, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-semibold text-[#0D7359] tabular-nums shrink-0">
                          •
                        </span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Best Time & Travel Tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#F2EFE6] rounded-xl p-5">
                  <h4 className="inline-flex items-center gap-2 text-sm font-bold text-[#1A261E] mb-2">
                    <Clock className="w-4 h-4 text-[#0D7359]" aria-hidden="true" />
                    Thời điểm tham quan phù hợp
                  </h4>
                  <p className="text-sm text-[#394D41] leading-relaxed">
                    {selectedDestination.bestTime}
                  </p>
                </div>

                <div className="bg-[#F6EEDB] rounded-xl p-5">
                  <h4 className="inline-flex items-center gap-2 text-sm font-bold text-[#1A261E] mb-2">
                    <Lightbulb className="w-4 h-4 text-[#9A6B19]" aria-hidden="true" />
                    Mẹo nhỏ cho du khách
                  </h4>
                  <p className="text-sm text-[#394D41] leading-relaxed">
                    {selectedDestination.travelTips}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
