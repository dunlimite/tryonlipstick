import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { LIPSTICK_SHADES, type LipstickShade, type ShadeUndertone } from '../data/lipstickData';

interface LipstickShadesSectionProps {
  selectedShadeId: string;
  onTryShade: (shade: LipstickShade) => void;
}

const FILTERS: Array<'All' | ShadeUndertone> = ['All', 'Warm', 'Cool', 'Neutral'];

export function LipstickShadesSection({
  selectedShadeId,
  onTryShade,
}: LipstickShadesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ShadeUndertone>('All');

  const filteredShades =
    activeFilter === 'All'
      ? LIPSTICK_SHADES
      : LIPSTICK_SHADES.filter((shade) => shade.undertone === activeFilter);

  const handlePreviewClick = (shade: LipstickShade) => {
    onTryShade(shade);
    const heroEl = document.querySelector('#home');
    heroEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="lipstick-shades" className="border-t border-[#EFE3E7] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#7D4B61]">
              <span>Curated Color Gallery</span>
              <span aria-hidden="true" className="mx-2 text-[#B89AA7]">·</span>
              <span>8 Signature Shades</span>
            </p>
            <h2 className="font-display text-balance mt-3 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
              Explore Virtual Lipstick Shades
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57414B]">
              Browse classic reds, petal pinks, earthy nudes, and deep berry-plum tones. Select any shade to preview it inside the interactive mockup.
            </p>
          </div>

          {/* Interactive Undertone Filter Tabs */}
          <div
            role="group"
            aria-label="Filter lipstick shades by undertone"
            className="inline-flex items-center gap-1 self-start rounded-xl border border-[#EADCE1] bg-[#FAF4F6] p-1"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B224B] ${
                    active
                      ? 'bg-white text-[#23171C] shadow-xs'
                      : 'text-[#6A515C] hover:text-[#23171C]'
                  }`}
                >
                  {filter === 'All' ? 'All Shades' : `${filter} Undertone`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Shade Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredShades.map((shade) => {
            const isActive = shade.id === selectedShadeId;
            return (
              <article
                key={shade.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive
                    ? 'border-[#8B224B] bg-[#FCF6F8]'
                    : 'border-[#EADCE1] bg-[#FCF9FA] hover:border-[#CFB5C0]'
                }`}
              >
                <div>
                  {/* Sculpted Lipstick Pigment Swatch Visual */}
                  <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-[#EFE2E7] bg-white">
                    <div
                      aria-hidden="true"
                      className="h-16 w-16 rounded-full shadow-inner transition-transform duration-200"
                      style={{
                        background: `radial-gradient(circle at 32% 28%, ${shade.hex} 0%, ${shade.secondaryHex} 88%)`,
                      }}
                    />
                    {/* Subtle satin specular highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-3 w-7 -translate-x-2 -translate-y-3 -rotate-25 rounded-full bg-white/25 blur-[1px]"
                    />
                  </div>

                  {/* Clean unboxed metadata */}
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#7A5E6A]">
                    <span>{shade.undertone}</span>
                    <span aria-hidden="true">·</span>
                    <span>{shade.finishNote}</span>
                  </div>

                  <h3 className="font-display mt-1.5 text-xl font-semibold text-[#23171C]">
                    {shade.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#57414B]">
                    {shade.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EFE3E7] pt-3.5">
                  <span className="text-xs text-[#7A5E6A]">{shade.moodNote}</span>
                  <button
                    type="button"
                    onClick={() => handlePreviewClick(shade)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B224B] hover:text-[#631534] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B224B] rounded-sm"
                  >
                    <span>Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
