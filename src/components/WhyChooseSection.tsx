import { Check, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { WHY_CHOOSE_BENEFITS } from '../data/lipstickData';

const FLATLAY_IMAGE_URL = '/src/assets/images/lipstick_editorial_flatlay_1796364592572.jpg';

export function WhyChooseSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="border-t border-[#EFE3E7] bg-[#FAF4F6] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Image Column */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#EADCE1] bg-white">
              {!imgError ? (
                <img
                  src={FLATLAY_IMAGE_URL}
                  alt="Luxury matte rose-gold and plum lipstick collection arranged on pale travertine stone"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7E9EE] to-[#EFE5F2] p-8 text-center">
                  <ImageIcon className="h-10 w-10 text-[#9E6379]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-[#3B1224]">
                    Tyron Lipstick Editorial Collection
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Benefits List */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#7D4B61]">
              <span>Designed for Clarity</span>
              <span aria-hidden="true" className="mx-2 text-[#B89AA7]">·</span>
              <span>Effortless Exploration</span>
            </p>

            <h2 className="font-display text-balance mt-3 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
              Why Choose Tyron Lipstick?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#57414B]">
              Trying out lipstick colors in person takes time and guesswork. Tyron Lipstick simplifies the process by letting you preview digital shades directly on your own photos.
            </p>

            <ul className="mt-8 space-y-5">
              {WHY_CHOOSE_BENEFITS.map((benefit) => (
                <li key={benefit.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#DEC9D2] bg-white text-[#8B224B]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#23171C] sm:text-base">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#57414B]">
                      {benefit.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
