import { ArrowRight, Check, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { LIPSTICK_SHADES, type LipstickShade } from '../data/lipstickData';
import { GooglePlayButton } from './GooglePlayButton';

interface HeroSectionProps {
  selectedShade: LipstickShade;
  onSelectShade: (shade: LipstickShade) => void;
}

const HERO_PORTRAIT_URL = '/src/assets/images/hero_beauty_portrait_1796364593107.jpg';

export function HeroSection({ selectedShade, onSelectShade }: HeroSectionProps) {
  const [isProcessed, setIsProcessed] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleApplyShade = (shade: LipstickShade) => {
    onSelectShade(shade);
    setIsProcessing(true);
    window.setTimeout(() => {
      setIsProcessing(false);
      setIsProcessed(true);
    }, 260);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF0F3] via-[#FCF8F9] to-[#FCF9FA] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle architectural rose/plum atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-[#F3D7E2]/55 via-[#E5D4EC]/35 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Editorial Value Proposition */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-medium tracking-wide text-[#7D4B61]">
              <span>Photo-Based Virtual Try-On</span>
              <span aria-hidden="true" className="mx-2 text-[#B89AA7]">·</span>
              <span>Android Application</span>
            </p>

            <h1
              className="font-display text-balance font-semibold tracking-tight text-[#23171C] leading-[1.12]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
            >
              Find Your Perfect Lipstick Shade with Tyron Lipstick
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#57414B] sm:text-lg">
              Explore beautiful lipstick shades, upload your photo, and discover how different colors look on you with an easy-to-use virtual lipstick try-on experience.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <GooglePlayButton label="Download App" size="lg" />

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFC9D1] bg-white px-6 py-3.5 text-sm font-semibold text-[#3B1224] transition-colors duration-200 hover:border-[#B5899B] hover:bg-[#FAF3F6] whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B224B]"
              >
                <span>Explore Features</span>
                <ArrowRight className="h-4 w-4 text-[#8B224B]" aria-hidden="true" />
              </a>
            </div>

            {/* Clean unboxed workflow summary */}
            <div className="mt-10 border-t border-[#EADCE1] pt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm">
                <div>
                  <p className="font-semibold text-[#23171C]">01. Upload Photo</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6A515C]">
                    Capture a fresh portrait or choose from your gallery.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#23171C]">02. Pick a Shade</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6A515C]">
                    Select from reds, roses, nudes, mauves, and berries.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#23171C]">03. Process Preview</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6A515C]">
                    Generate an edited portrait showing your chosen shade.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Mobile App Mockup */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[360px]">
              {/* Phone Hardware Frame */}
              <div className="rounded-[2.5rem] border border-[#DEC9D2] bg-white p-3 shadow-[0_24px_60px_-15px_rgba(59,18,36,0.14)]">
                <div className="overflow-hidden rounded-[2rem] border border-[#F0E4E8] bg-[#FCF9FA]">
                  {/* Mockup App Header */}
                  <div className="flex items-center justify-between border-b border-[#EFE3E7] bg-white px-4 py-3">
                    <span className="font-display text-sm font-semibold text-[#23171C]">
                      Tyron Lipstick
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsProcessed((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5D3DA] bg-[#FAF4F6] px-2.5 py-1 text-xs font-medium text-[#4A2535] transition-colors hover:bg-[#F3E6EB] whitespace-nowrap"
                    >
                      <RefreshCw className="h-3 w-3" aria-hidden="true" />
                      <span>{isProcessed ? 'View Original' : 'View Processed'}</span>
                    </button>
                  </div>

                  {/* Interactive Portrait Canvas */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2E5EA]">
                    {!imgError ? (
                      <img
                        src={HERO_PORTRAIT_URL}
                        alt={`Portrait preview showing ${selectedShade.name} virtual lipstick shade in Tyron Lipstick`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7E8EE] via-[#F2ECEF] to-[#E9DCE8] p-6 text-center">
                        <ImageIcon className="h-10 w-10 text-[#9E6379]" aria-hidden="true" />
                        <p className="mt-3 text-sm font-medium text-[#3B1224]">
                          Interactive Portrait Preview
                        </p>
                      </div>
                    )}

                    {/* Digital Lip Shade Simulation Overlay (active when processed) */}
                    {!imgError && isProcessed && !isProcessing && (
                      <svg
                        viewBox="0 0 300 400"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-200"
                      >
                        <defs>
                          <filter id="lip-soft-feather" x="-15%" y="-15%" width="130%" height="130%">
                            <feGaussianBlur stdDeviation="1.4" />
                          </filter>
                        </defs>
                        <g filter="url(#lip-soft-feather)">
                          {/* Upper Lip */}
                          <path
                            d="M148 263 C156 263, 165 256, 171 257 C174 257.5, 176 259, 179 258.5 C182 258, 184 256.5, 187 257 C193 257.5, 200 263, 205 264.5 C197 265.8, 188 266.2, 178 266 C167 265.8, 156 265, 148 263 Z"
                            fill={selectedShade.hex}
                            fillOpacity="0.62"
                            style={{ mixBlendMode: 'multiply' }}
                          />
                          {/* Lower Lip */}
                          <path
                            d="M149 264.5 C159 266.5, 193 266.8, 204 265.2 C199 273.5, 188 276.5, 177 276.5 C166 276.5, 155 272.5, 149 264.5 Z"
                            fill={selectedShade.hex}
                            fillOpacity="0.58"
                            style={{ mixBlendMode: 'multiply' }}
                          />
                        </g>
                      </svg>
                    )}

                    {/* Processing State Overlay */}
                    {isProcessing && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#23171C]/25 backdrop-blur-[2px]">
                        <div className="rounded-xl bg-white/95 px-4 py-2.5 text-xs font-medium text-[#23171C] shadow-sm">
                          Processing photo shade…
                        </div>
                      </div>
                    )}

                    {/* Subtle Bottom Contrast Scrim with Active Shade Readout */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E0C14]/80 via-[#1E0C14]/35 to-transparent px-4 pt-10 pb-3 text-white">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-medium text-white/80">
                            {isProcessed ? 'Processed Preview' : 'Original Photo'}
                          </p>
                          <p className="font-display text-base font-semibold leading-snug">
                            {selectedShade.name}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="h-6 w-6 rounded-full border-2 border-white shadow-sm shrink-0"
                          style={{ backgroundColor: selectedShade.hex }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Interactive Shade Selector Strip Inside Mockup */}
                  <div className="bg-white px-4 py-3.5">
                    <div className="flex items-center justify-between text-xs text-[#6A515C] mb-2.5">
                      <span className="font-medium text-[#23171C]">Tap a shade to test</span>
                      <span>{selectedShade.undertone} undertone</span>
                    </div>

                    <div className="grid grid-cols-8 gap-1.5" role="radiogroup" aria-label="Try lipstick shades">
                      {LIPSTICK_SHADES.map((shade) => {
                        const active = shade.id === selectedShade.id;
                        return (
                          <button
                            key={shade.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            aria-label={`Try ${shade.name}`}
                            title={shade.name}
                            onClick={() => handleApplyShade(shade)}
                            className={`relative flex h-8 w-full items-center justify-center rounded-full transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B224B] ${
                              active ? 'scale-110 ring-2 ring-[#23171C] ring-offset-2' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: shade.hex }}
                          >
                            {active && <Check className="h-3.5 w-3.5 text-white drop-shadow" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-[#6E5661]">
                Interactive photo-based preview · Tap any shade above to simulate processing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
