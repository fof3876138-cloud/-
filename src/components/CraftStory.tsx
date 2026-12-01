import React from 'react';
import { ARTISAN_STORIES } from '../data/products';

export const CraftStory: React.FC = () => {
  return (
    <section id="craft-story" className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* 3-Column Horizontal Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {ARTISAN_STORIES.map((story) => (
            <div
              key={story.step}
              className="flex flex-col p-5 sm:p-6 lg:p-7 rounded-2xl bg-white border border-[#FFD6D6] shadow-2xs hover:shadow-sm transition-shadow"
            >
              <h3 className="text-[clamp(1rem,3.6vw,1.125rem)] font-serif-kr font-semibold text-[#240C14] break-keep leading-snug">
                {story.title}
              </h3>
              <div className="text-xs sm:text-[13px] text-[#8C3A4D] font-semibold break-keep mt-1.5">
                {story.subtitle}
              </div>
              <div className="mt-4 pt-4 border-t border-[#FFD6D6]/70 text-xs sm:text-[13px] text-[#4E1B28] leading-[1.8] break-keep space-y-2">
                {story.description.split('\n').map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
