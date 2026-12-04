import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useDocumentSeo } from '../hooks/useDocumentSeo';

export function NotFoundPage() {
  useDocumentSeo({
    title: `Page Not Found – ${siteConfig.brandName}`,
    description: `The page you requested could not be found on ${siteConfig.brandName}.`,
    path: '/404',
  });

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-xs font-medium tabular-nums text-[#8B224B]">404</p>
      <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#57414B]">
        The page you are looking for may have moved or no longer exists. Return to the main {siteConfig.brandName} page to explore virtual lipstick shades.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#3B1224] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#541A34] min-h-[44px]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return to Home</span>
      </Link>
    </section>
  );
}
