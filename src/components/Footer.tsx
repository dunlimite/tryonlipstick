import { Link, useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#EADCE1] bg-[#FAF4F6] text-[#57414B]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-display text-xl font-semibold text-[#23171C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B224B] rounded-sm"
            >
              {siteConfig.brandName}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#57414B]">
              A photo-based virtual lipstick try-on mobile app for Android. Capture or upload a portrait, choose from curated lipstick shades, and preview your edited look effortlessly.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h2 className="font-sans-ui text-xs font-semibold tracking-wide text-[#23171C]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleAnchor(e, '#home')}
                  className="hover:text-[#23171C] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  onClick={(e) => handleAnchor(e, '#features')}
                  className="hover:text-[#23171C] transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleAnchor(e, '#how-it-works')}
                  className="hover:text-[#23171C] transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#lipstick-shades"
                  onClick={(e) => handleAnchor(e, '#lipstick-shades')}
                  className="hover:text-[#23171C] transition-colors"
                >
                  Lipstick Shades
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleAnchor(e, '#faq')}
                  className="hover:text-[#23171C] transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="md:col-span-4">
            <h2 className="font-sans-ui text-xs font-semibold tracking-wide text-[#23171C]">
              Legal &amp; Support
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy-policy" className="hover:text-[#23171C] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#23171C] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#23171C] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#8B224B] hover:text-[#631534] transition-colors"
                >
                  Google Play Store
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E6D6DC] pt-6 text-xs text-[#6E5661] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Photo-based virtual lipstick try-on for Android.</p>
        </div>
      </div>
    </footer>
  );
}
