import { Camera, Check, Image as ImageIcon, Upload } from 'lucide-react';
import { siteConfig } from '../config/site';
import { LIPSTICK_SHADES } from '../data/lipstickData';

function ScreenshotImage({
  src,
  alt,
  fallback,
}: {
  src: string | null;
  alt: string;
  fallback: React.ReactNode;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
    );
  }
  return <>{fallback}</>;
}

export function AppScreenshotsSection() {
  return (
    <section id="app-preview" className="border-t border-[#EFE3E7] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wide text-[#7D4B61]">
            <span>Inside the Mobile App</span>
            <span aria-hidden="true" className="mx-2 text-[#B89AA7]">·</span>
            <span>Three Focused Screens</span>
          </p>
          <h2 className="font-display text-balance mt-3 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
            App Screens Built Around a Calm, Clear Flow
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#57414B]">
            From picking a gallery photo to generating your final processed lipstick preview, every screen keeps your portrait front and center.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Screen 1: Photo Selection Screen */}
          <article className="flex flex-col items-center">
            <div className="w-full max-w-[290px] rounded-[2rem] border border-[#E2D0D7] bg-[#FCF9FA] p-2.5 shadow-sm">
              <div className="aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-[#EFE3E7] bg-white">
                <ScreenshotImage
                  src={siteConfig.screenshotAssets.photoSelection}
                  alt="Tyron Lipstick photo selection screen showing camera capture and gallery upload options"
                  fallback={
                    <div className="flex h-full flex-col justify-between p-4">
                      <div>
                        <p className="text-[11px] font-medium text-[#8B224B]">Screen 01</p>
                        <p className="font-display mt-0.5 text-base font-semibold text-[#23171C]">
                          Choose Your Photo
                        </p>
                        <p className="mt-1 text-[11px] text-[#6A515C]">
                          Select a clear front-facing portrait.
                        </p>
                      </div>

                      <div className="my-3 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#D8BCC7] bg-[#FAF3F6] p-4 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#8B224B] shadow-xs">
                          <Upload className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <p className="mt-3 text-xs font-semibold text-[#23171C]">
                          Gallery Portrait
                        </p>
                        <p className="mt-1 text-[11px] text-[#6A515C]">
                          JPG, PNG, or WebP portrait
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-center gap-2 rounded-lg bg-[#3B1224] py-2.5 text-xs font-medium text-white">
                          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Capture New Photo</span>
                        </div>
                        <div className="flex items-center justify-center gap-2 rounded-lg border border-[#E2D0D7] bg-white py-2 text-xs font-medium text-[#3B1224]">
                          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Upload from Gallery</span>
                        </div>
                      </div>
                    </div>
                  }
                />
              </div>
            </div>
            <h3 className="mt-5 text-base font-semibold text-[#23171C]">
              1. Photo Selection Screen
            </h3>
            <p className="mt-1.5 max-w-xs text-center text-sm text-[#57414B]">
              Pick an existing portrait from your gallery or take a clear new photo.
            </p>
          </article>

          {/* Screen 2: Lipstick Shade Selection Screen */}
          <article className="flex flex-col items-center">
            <div className="w-full max-w-[290px] rounded-[2rem] border border-[#E2D0D7] bg-[#FCF9FA] p-2.5 shadow-sm">
              <div className="aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-[#EFE3E7] bg-white">
                <ScreenshotImage
                  src={siteConfig.screenshotAssets.shadeSelection}
                  alt="Tyron Lipstick shade selection screen displaying lipstick color swatches"
                  fallback={
                    <div className="flex h-full flex-col justify-between p-4">
                      <div>
                        <p className="text-[11px] font-medium text-[#8B224B]">Screen 02</p>
                        <p className="font-display mt-0.5 text-base font-semibold text-[#23171C]">
                          Select Lipstick Shade
                        </p>
                        <p className="mt-1 text-[11px] text-[#6A515C]">
                          Tap any color swatch before processing.
                        </p>
                      </div>

                      <div className="my-3 grid flex-1 grid-cols-2 gap-2.5 content-center">
                        {LIPSTICK_SHADES.slice(0, 6).map((shade, idx) => (
                          <div
                            key={shade.id}
                            className={`flex items-center gap-2 rounded-lg border p-2 ${
                              idx === 3
                                ? 'border-[#8B224B] bg-[#FAF0F3]'
                                : 'border-[#EFE3E7] bg-[#FCF9FA]'
                            }`}
                          >
                            <span
                              className="h-5 w-5 shrink-0 rounded-full"
                              style={{ backgroundColor: shade.hex }}
                            />
                            <span className="truncate text-[11px] font-medium text-[#23171C]">
                              {shade.name}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-lg bg-[#8B224B] py-2.5 text-center text-xs font-medium text-white">
                        Apply Berry Wine
                      </div>
                    </div>
                  }
                />
              </div>
            </div>
            <h3 className="mt-5 text-base font-semibold text-[#23171C]">
              2. Lipstick Shade Selection Screen
            </h3>
            <p className="mt-1.5 max-w-xs text-center text-sm text-[#57414B]">
              Browse organized shade swatches across reds, pinks, nudes, and berries.
            </p>
          </article>

          {/* Screen 3: Final Processed Lipstick Preview */}
          <article className="flex flex-col items-center">
            <div className="w-full max-w-[290px] rounded-[2rem] border border-[#E2D0D7] bg-[#FCF9FA] p-2.5 shadow-sm">
              <div className="aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-[#EFE3E7] bg-white">
                <ScreenshotImage
                  src={siteConfig.screenshotAssets.processedPreview}
                  alt="Tyron Lipstick final processed portrait showing Berry Wine lipstick shade applied"
                  fallback={
                    <div className="flex h-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-medium text-[#8B224B]">Screen 03</p>
                          <p className="font-display text-base font-semibold text-[#23171C]">
                            Processed Look
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5A434D]">
                          <Check className="h-3 w-3 text-[#8B224B]" aria-hidden="true" />
                          Ready
                        </span>
                      </div>

                      <div className="relative my-3 flex-1 overflow-hidden rounded-xl border border-[#EADCE1] bg-[#F2E5EA]">
                        <img
                          src="/src/assets/images/editorial_beauty_closeup_1796364594277.jpg"
                          alt="Processed portrait preview wearing Berry Wine lipstick"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E0C14]/80 to-transparent px-3 py-2.5 text-white">
                          <p className="text-[10px] text-white/80">Applied Shade</p>
                          <p className="font-display text-sm font-semibold">Berry Wine</p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#E2D0D7] bg-[#FAF4F6] py-2 text-center text-xs font-medium text-[#3B1224]">
                        Try Another Shade
                      </div>
                    </div>
                  }
                />
              </div>
            </div>
            <h3 className="mt-5 text-base font-semibold text-[#23171C]">
              3. Final Processed Lipstick Preview
            </h3>
            <p className="mt-1.5 max-w-xs text-center text-sm text-[#57414B]">
              Review your edited portrait clearly and switch shades anytime.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
