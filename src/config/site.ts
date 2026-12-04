export interface SiteConfig {
  brandName: string;
  tagline: string;
  siteUrl: string;
  googlePlayUrl: string;
  supportEmail: string;
  defaultSeo: {
    title: string;
    description: string;
    ogImage: string;
  };
  /**
   * Replace any entry below with real Android app screenshot paths
   * (e.g. "/screenshots/photo-select.webp") when publishing final store assets.
   */
  screenshotAssets: {
    photoSelection: string | null;
    shadeSelection: string | null;
    processedPreview: string | null;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'Tyron Lipstick',
  tagline: 'Photo-Based Virtual Lipstick Try-On',
  siteUrl: 'https://tyronlipstick.com',
  // Update this single URL to point directly to your live Google Play listing
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.tyron.lipstick',
  supportEmail: 'support@tyronlipstick.com',
  defaultSeo: {
    title: 'Tyron Lipstick – Virtual Lipstick Try On & Makeup App',
    description:
      'Try different lipstick shades on your photo with Tyron Lipstick. Explore virtual lipstick colors, preview your look, and discover your favorite shades.',
    ogImage: '/src/assets/images/lipstick_editorial_flatlay_1796364592572.jpg',
  },
  screenshotAssets: {
    photoSelection: null,
    shadeSelection: null,
    processedPreview: null,
  },
};
