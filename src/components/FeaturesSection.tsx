import { Camera, Compass, Image, Palette, Upload } from 'lucide-react';
import { APP_FEATURES, type AppFeature } from '../data/lipstickData';

function FeatureIcon({ name }: { name: AppFeature['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#8B224B]';
  switch (name) {
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'image':
      return <Image className={iconClass} aria-hidden="true" />;
    case 'upload':
      return <Upload className={iconClass} aria-hidden="true" />;
    case 'camera':
      return <Camera className={iconClass} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-[#EFE3E7] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#7D4B61]">
            <span>Core Capabilities</span>
            <span aria-hidden="true" className="mx-2 text-[#B89AA7]">·</span>
            <span>Photo-First Design</span>
          </p>
          <h2 className="font-display text-balance mt-3 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
            Everything You Need for Photo-Based Lipstick Exploration
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#57414B]">
            Tyron Lipstick focuses on clarity and ease of use—giving you a dedicated virtual lipstick tester built around still photos rather than distracting live camera filters.
          </p>
        </div>

        {/* Asymmetric Editorial Grid (5 verified features) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6">
          {APP_FEATURES.map((feature, index) => {
            const isTopRow = index < 2;
            const colSpanClass = isTopRow ? 'md:col-span-3' : 'md:col-span-2';
            const surfaceClass = feature.featured
              ? 'bg-gradient-to-br from-[#FAF0F3] via-[#FCF8FA] to-[#F3EBF5]'
              : 'bg-[#FCF9FA]';

            return (
              <article
                key={feature.number}
                className={`${colSpanClass} ${surfaceClass} rounded-2xl border border-[#EADCE1] p-7 transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7D4DC] bg-white">
                    <FeatureIcon name={feature.iconName} />
                  </div>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#8F6E7D]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#23171C]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57414B]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
