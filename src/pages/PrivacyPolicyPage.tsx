import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useDocumentSeo } from '../hooks/useDocumentSeo';

export function PrivacyPolicyPage() {
  useDocumentSeo({
    title: `Privacy Policy – ${siteConfig.brandName}`,
    description: `Learn how ${siteConfig.brandName} handles photos, privacy, and user information within the virtual lipstick try-on app.`,
    path: '/privacy-policy',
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
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-[#6E5661]">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#57414B] sm:text-base">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            1. Overview
          </h2>
          <p className="mt-2">
            {siteConfig.brandName} respects your privacy. This Privacy Policy describes how information and photos are handled when you visit this website or use the {siteConfig.brandName} mobile application.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            2. Photos &amp; Media Usage
          </h2>
          <p className="mt-2">
            {siteConfig.brandName} allows you to capture a photo or pick an existing image from your device gallery solely to apply your selected lipstick shade and display an edited preview image. Camera or photo library permissions are requested only when you initiate photo capture or selection.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            3. Website Inquiries
          </h2>
          <p className="mt-2">
            If you contact us directly via email or the contact form on this site, we use your contact details solely to respond to your inquiry and provide support.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-[#23171C]">
            4. Contact
          </h2>
          <p className="mt-2">
            Questions about this Privacy Policy can be directed to{' '}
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
