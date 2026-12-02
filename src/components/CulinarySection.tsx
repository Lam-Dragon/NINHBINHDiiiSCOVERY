import React, { useEffect } from 'react';
import { Utensils, MapPin, X, ArrowRight, Award } from 'lucide-react';
import { DISHES, DishItem } from '../data/ninhBinhData';
import { DishArtwork, MediaFrame } from './ArtworkIllustrations';

interface CulinarySectionProps {
  selectedDish: DishItem | null;
  onSelectDish: (dish: DishItem | null) => void;
}

export function CulinarySection({ selectedDish, onSelectDish }: CulinarySectionProps) {
  useEffect(() => {
    if (!selectedDish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectDish(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDish, onSelectDish]);

  return (
    <section id="am-thuc" className="scroll-mt-16 py-16 sm:py-24 bg-[#F5F1E6] border-b border-[#E3DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6B19] mb-2">
            Tinh hoa ẩm thực
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A261E] text-balance">
            Góc ẩm thực Ninh Bình
          </h2>
          <p className="text-base text-[#495C50] mt-3 leading-relaxed">
            Hương vị mộc mạc mà đậm đà của núi đá vôi, đồng chiêm trũng và vùng ven biển Kim Sơn làm say lòng bao du khách phương xa.
          </p>
        </div>

        {/* 6 Culinary Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group bg-white border border-[#E2DDD0] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EFECE1]">
                <MediaFrame
                  src={dish.image}
                  alt={dish.name}
                  fallback={<DishArtwork artworkKey={dish.artworkKey} title={dish.name} />}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-medium text-[#9A6B19] mb-1.5">{dish.origin}</p>

                <h3 className="font-display text-xl font-bold text-[#1A261E] mb-2.5">
                  {dish.name}
                </h3>

                <p className="text-sm text-[#4A5D51] leading-relaxed flex-1 mb-6">
                  {dish.shortDesc}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectDish(dish)}
                  className="inline-flex items-center justify-between w-full px-4 py-3 text-xs font-semibold tracking-wide bg-[#133A29] text-white hover:bg-[#0D7359] rounded-md transition-colors duration-150 cursor-pointer"
                >
                  <span>TÌM HIỂU MÓN ĂN</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0C1D15]/75"
          onClick={() => onSelectDish(null)}
        >
          <div
            className="bg-[#FAF8F2] border border-[#DDD8C8] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 sm:h-72 w-full bg-[#EFECE1]">
              <MediaFrame
                src={selectedDish.image}
                alt={selectedDish.name}
                fallback={
                  <DishArtwork artworkKey={selectedDish.artworkKey} title={selectedDish.name} />
                }
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1E16]/85 via-[#0D1E16]/25 to-transparent"
              />
              <button
                type="button"
                aria-label="Đóng cửa sổ món ăn"
                onClick={() => onSelectDish(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#1A261E] hover:bg-[#F2E9CF] flex items-center justify-center shadow-md cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D588]">
                  Đặc sản Ninh Bình · {selectedDish.origin}
                </p>
                <h3
                  id="dish-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold mt-1"
                >
                  {selectedDish.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="font-display text-lg font-bold text-[#1A261E] mb-2">
                  Nguồn gốc và đặc điểm
                </h4>
                <p className="text-sm sm:text-base text-[#36493D] leading-relaxed">
                  {selectedDish.originAndFeatures}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-white border border-[#E4E0D5] rounded-xl p-5">
                  <h4 className="inline-flex items-center gap-2 text-sm font-bold text-[#1A261E] mb-2">
                    <Award className="w-4 h-4 text-[#9A6B19]" aria-hidden="true" />
                    Hương vị đặc trưng
                  </h4>
                  <p className="text-sm text-[#394D41] leading-relaxed">
                    {selectedDish.flavorProfile}
                  </p>
                </div>

                <div className="bg-white border border-[#E4E0D5] rounded-xl p-5">
                  <h4 className="inline-flex items-center gap-2 text-sm font-bold text-[#1A261E] mb-2">
                    <Utensils className="w-4 h-4 text-[#0D7359]" aria-hidden="true" />
                    Cách thưởng thức chuẩn vị
                  </h4>
                  <p className="text-sm text-[#394D41] leading-relaxed">
                    {selectedDish.howToEnjoy}
                  </p>
                </div>
              </div>

              <div className="bg-[#EFECE1] rounded-xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7359] mb-1">
                  Địa phương nổi tiếng
                </p>
                <p className="text-sm font-medium text-[#1A261E]">{selectedDish.famousArea}</p>
              </div>

              <div>
                <h4 className="font-display text-lg font-bold text-[#1A261E] mb-3">
                  Gợi ý địa điểm thưởng thức uy tín
                </h4>
                <div className="space-y-3">
                  {selectedDish.recommendedPlaces.map((place, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-[#E4E0D5] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#1A261E]">{place.name}</p>
                        <p className="text-xs text-[#4F6357] mt-1 inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#0D7359] shrink-0" aria-hidden="true" />
                          {place.address}
                        </p>
                        <p className="text-xs text-[#5E7065] mt-1">{place.note}</p>
                      </div>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${place.name} ${place.address}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 text-xs font-semibold text-[#0D7359] bg-[#F2F7F4] hover:bg-[#0D7359] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        Xem bản đồ
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
