import { Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { EDUCATIONAL_SECTIONS } from '../data/lipstickData';

const SWATCH_GUIDE_IMAGE = '/src/assets/images/shade_gallery_swatches_1796364593340.jpg';

export function EducationalGuideSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="color-guide"
      className="border-t border-[#EFE3E7] bg-[#FAF4F6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Intro + Swatch Media */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-medium tracking-wide text-[#7D4B61]">
                <span>Beauty &amp; Color Guide</span>
                <span aria-hidden="true" className="mx-2 text-[#B89AA7]">·</span>
                <span>Virtual Makeup Basics</span>
              </p>

              <h2 className="font-display text-balance mt-3 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
                Explore Lipstick Colors and Virtual Makeup
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#57414B]">
                Understanding how lip shades behave in photography makes it easier to discover flattering colors when using a photo-based virtual lipstick tester.
              </p>

              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-[#EADCE1] bg-white">
                {!imgError ? (
                  <img
                    src={SWATCH_GUIDE_IMAGE}
                    alt="Lipstick pigment smears in red, rose pink, berry wine, mauve, and nude brown on alabaster stone"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7E9EE] to-[#EFE5F2] p-6 text-center">
                    <ImageIcon className="h-8 w-8 text-[#9E6379]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-medium text-[#5A434D]">
                      Lipstick Pigment Texture Guide
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Educational Articles */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E7D8DE] rounded-2xl border border-[#EADCE1] bg-white px-6 sm:px-8">
              {EDUCATIONAL_SECTIONS.map((article, index) => (
                <article key={article.title} className="py-7 sm:py-8">
                  <p className="font-mono text-xs font-medium tabular-nums text-[#8B224B]">
                    0{index + 1}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[#23171C] sm:text-2xl">
                    {article.title}
                  </h3>
                  <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[#57414B] sm:text-base">
                    {article.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
