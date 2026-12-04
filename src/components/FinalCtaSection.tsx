import { GooglePlayButton } from './GooglePlayButton';

export function FinalCtaSection() {
  return (
    <section className="border-t border-[#EFE3E7] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3B1224] via-[#511933] to-[#421C3B] px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#EBD0DA]">
              <span>Available on Android</span>
              <span aria-hidden="true" className="mx-2 text-[#B8899C]">·</span>
              <span>Google Play</span>
            </p>

            <h2 className="font-display text-balance mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to Explore Your Perfect Lipstick Shade?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#F2DCE4] sm:text-lg">
              Discover different lipstick colors and create your own virtual lipstick looks with Tyron Lipstick.
            </p>

            <div className="mt-8 flex justify-center">
              <GooglePlayButton
                variant="light"
                size="lg"
                label="Download on Google Play"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
