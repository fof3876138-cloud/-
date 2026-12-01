import React from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onNavigateToAbout: () => void;
  onNavigateToProduct: () => void;
  onNavigateToReview: () => void;
  onNavigateToGroupOrder: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onNavigateToAbout,
  onNavigateToProduct,
  onNavigateToReview,
  onNavigateToGroupOrder,
}) => {
  return (
    <div className="relative">
      {/* =========================================================================
          1. Brand Cover Stage (참고 사진 image_661d594f.png 기반 메인 포털 화면)
          모바일과 PC 모두에서 첫 화면에 100% 꽉 차게 이 화면만 단독으로 표시
          ========================================================================= */}
      <section 
        className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-12 text-center select-none"
      >
        <div className="w-full max-w-xl mx-auto flex flex-col items-center my-auto">
          {/* Main Brand Logo (사용자 업로드 로고: image_594527d1.png) */}
          <button
            onClick={onExploreClick}
            aria-label="봉봉 아틀리에 컬렉션 탐색하기"
            className="group relative cursor-pointer focus:outline-none transition-transform duration-500 hover:scale-[1.02] active:scale-[0.99] mb-4 max-w-full"
          >
            {/* Medallion Logo Image */}
            <div className="relative w-[min(76vw,280px)] sm:w-[380px] md:w-[440px] max-w-full flex items-center justify-center">
              <img
                src="/assets/aistudio/bonbon_main_logo.png"
                alt="BONBON Fabric & Living"
                className="w-full h-auto object-contain drop-shadow-[0_4px_16px_rgba(255,214,214,0.6)] transition-all duration-300 group-hover:drop-shadow-[0_6px_22px_rgba(255,214,214,0.85)]"
                loading="eager"
                onError={(e) => {
                  e.currentTarget.src = "/assets/aistudio/image_594527d1.png";
                }}
              />
            </div>
          </button>

          {/* CLICK LOGO TO EXPLORE text */}
          <button
            onClick={onExploreClick}
            className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] sm:tracking-[0.22em] text-[#5A2332] hover:text-[#240C14] transition-colors cursor-pointer py-2 px-4 rounded-full mb-5 sm:mb-6"
          >
            <span>CLICK LOGO TO EXPLORE</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#5A2332] transition-transform group-hover:translate-y-0.5" />
          </button>

          {/* Category Navigation Links (About / Review / Product / Group order - 모바일 2x2 균등 그리드, 태블릿·PC 4열 대칭 그리드) */}
          <div className="w-full max-w-[320px] sm:max-w-[460px] md:max-w-[520px] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-x-2 gap-y-1 sm:gap-0 items-center my-2 text-center">
            <div className="flex justify-center">
              <button
                onClick={onNavigateToAbout}
                className="group min-h-[44px] px-3 py-2 text-[clamp(0.8125rem,3.2vw,0.875rem)] font-semibold tracking-[0.14em] sm:tracking-[0.2em] text-[#240C14] hover:text-[#80243B] transition-colors cursor-pointer relative inline-flex flex-col items-center justify-center"
              >
                <span>About</span>
                <span className="absolute bottom-1.5 left-3 right-3 h-[1.5px] bg-[#240C14] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </div>

            <div className="flex justify-center">
              <button
                onClick={onNavigateToReview}
                className="group min-h-[44px] px-3 py-2 text-[clamp(0.8125rem,3.2vw,0.875rem)] font-semibold tracking-[0.14em] sm:tracking-[0.2em] text-[#240C14] hover:text-[#80243B] transition-colors cursor-pointer relative inline-flex flex-col items-center justify-center"
              >
                <span>Review</span>
                <span className="absolute bottom-1.5 left-3 right-3 h-[1.5px] bg-[#240C14] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </div>

            <div className="flex justify-center">
              <button
                onClick={onNavigateToProduct}
                className="group min-h-[44px] px-3 py-2 text-[clamp(0.8125rem,3.2vw,0.875rem)] font-semibold tracking-[0.14em] sm:tracking-[0.2em] text-[#240C14] hover:text-[#80243B] transition-colors cursor-pointer relative inline-flex flex-col items-center justify-center"
              >
                <span>Product</span>
                <span className="absolute bottom-1.5 left-3 right-3 h-[1.5px] bg-[#240C14] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </div>

            <div className="flex justify-center">
              <button
                onClick={onNavigateToGroupOrder}
                className="group min-h-[44px] px-2.5 sm:px-3 py-2 text-[clamp(0.8125rem,3.2vw,0.875rem)] font-semibold tracking-[0.1em] sm:tracking-[0.2em] text-[#240C14] hover:text-[#80243B] transition-colors cursor-pointer relative inline-flex flex-col items-center justify-center"
              >
                <span className="whitespace-nowrap">Group order</span>
                <span className="absolute bottom-1.5 left-2.5 right-2.5 h-[1.5px] bg-[#240C14] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </div>
          </div>

          {/* Thin Divider Line */}
          <div className="w-12 h-[1.5px] bg-[#FFD6D6] mx-auto my-5" />

          {/* Subtitle Tagline */}
          <div className="text-[clamp(0.625rem,2.5vw,0.6875rem)] font-semibold tracking-[0.2em] sm:tracking-[0.26em] text-[#5A2332] uppercase px-2">
            WARMTH &amp; ELEGANCE FOR HOME
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. Brand Handmade Fabric Banner (3번째 원본 이미지 그대로 삽입 & 자연스러운 배경 연결)
          ========================================================================= */}
      <section
        id="about-section"
        className="relative w-full overflow-hidden pt-12 pb-10 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16"
        style={{
          background:
            'linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0) 14%, rgba(255,255,255,0) 86%, #FFFFFF 100%), linear-gradient(90deg, #E7E7DF 0%, #ECEAE3 50%, #EFEDEA 100%)',
        }}
      >
        {/* Top soft blend into white page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-12 sm:h-16 lg:h-20 bg-gradient-to-b from-white via-white/80 to-transparent z-10"
        />

        <div className="relative max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-10">
          <div
            className="relative w-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 2.5%, black 98%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 3.5%, black 98%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 2.5%, black 98%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 3.5%, black 98%, transparent 100%)',
              maskComposite: 'intersect',
            }}
          >
            <img
              src="/assets/aistudio/_________a571e497.png"
              alt="100% 자체제작 국내생산 핸드메이드 패브릭"
              className="w-full h-auto block select-none"
              loading="eager"
            />
          </div>
        </div>

        {/* Bottom soft blend back into white page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 lg:h-20 bg-gradient-to-t from-white via-white/80 to-transparent z-10"
        />
      </section>
    </div>
  );
};
