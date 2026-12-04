import { Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { WORKFLOW_STEPS } from '../data/lipstickData';

const STEP_IMAGES = [
  {
    src: '/src/assets/images/step_photo_capture_1796364592768.jpg',
    alt: 'Woman capturing a natural-light portrait photo on her smartphone for virtual lipstick try-on',
  },
  {
    src: '/src/assets/images/shade_gallery_swatches_1796364593340.jpg',
    alt: 'Curated lipstick pigment swatches including classic red, rose pink, berry wine, mauve, and nude brown',
  },
  {
    src: '/src/assets/images/editorial_beauty_closeup_1796364594277.jpg',
    alt: 'Edited beauty portrait showing a processed berry-plum lipstick shade applied cleanly to the lips',
  },
];

function StepMedia({ src, alt, stepNumber }: { src: string; alt: string; stepNumber: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#EADCE1] bg-[#F4E9ED]">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7E8EE] to-[#EFE5F2] p-6 text-center">
          <ImageIcon className="h-8 w-8 text-[#9E6379]" aria-hidden="true" />
          <p className="mt-2 text-xs font-medium text-[#5A434D]">Step {stepNumber} Visual</p>
        </div>
      )}
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-[#EFE3E7] bg-gradient-to-b from-[#FCF9FA] to-[#FAF3F6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#7D4B61]">
              <span>Three-Step Process</span>
              <span aria-hidden="true" className="mx-2 text-[#B89AA7]">·</span>
              <span>No Live Camera Required</span>
            </p>
            <h2 className="font-display text-balance mt-3 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
              How Tyron Lipstick Works
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57414B]">
            Upload or capture one photo, pick a lipstick color, and process the image to inspect your edited preview calmly.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((step, idx) => {
            const media = STEP_IMAGES[idx];
            return (
              <article
                key={step.stepNumber}
                className="group flex flex-col rounded-2xl border border-[#EADCE1] bg-white p-5"
              >
                <StepMedia src={media.src} alt={media.alt} stepNumber={step.stepNumber} />

                <div className="mt-6 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#8B224B]">
                      Step {step.stepNumber}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#23171C]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#57414B]">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#F1E6EA] pt-3.5 text-xs text-[#7B626D]">
                    {step.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
