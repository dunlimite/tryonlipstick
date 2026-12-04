import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useDocumentSeo } from '../hooks/useDocumentSeo';

export function TermsPage() {
  useDocumentSeo({
    title: `Terms and Conditions – ${siteConfig.brandName}`,
    description: `Read the terms and conditions for using the ${siteConfig.brandName} virtual lipstick try-on mobile application and website.`,
    path: '/terms-and-conditions',
  });

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#8B224B] hover:text-[#631534]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <h1 className="font-display mt-6 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
        Terms and Conditions
      </h1>
      <p className="mt-2 text-sm text-[#6E5661]">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#57414B] sm:text-base">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing this website or downloading {siteConfig.brandName}, you agree to be bound by these Terms and Conditions and applicable laws.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            2. Purpose of the Application
          </h2>
          <p className="mt-2">
            {siteConfig.brandName} provides photo-based virtual lipstick previews for personal beauty exploration. Digital previews are visual approximations intended for shade exploration and may vary from physical cosmetic products depending on photo lighting and display calibration.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            3. Intellectual Property
          </h2>
          <p className="mt-2">
            All brand assets, interface designs, copy, and visual elements on this site belong to {siteConfig.brandName} and may not be redistributed without permission.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            4. Contact Information
          </h2>
          <p className="mt-2">
            For questions regarding these terms, reach out to{' '}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-medium text-[#8B224B] underline underline-offset-2"
            >
              {siteConfig.supportEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
