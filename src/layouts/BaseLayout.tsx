import { useEffect, type ReactNode } from 'react';
import { SiteFooter } from '@/components/chrome/SiteFooter';
import { SiteHeader } from '@/components/chrome/SiteHeader';
import { siteConfig } from '@/config/site';

interface BaseLayoutProps {
  title?: string;
  description?: string;
  /** Hides the "Let's talk" panel above the footer. */
  closing?: boolean;
  children: ReactNode;
}

export function BaseLayout({
  title = siteConfig.title,
  description = siteConfig.description,
  closing = true,
  children,
}: BaseLayoutProps) {
  const pageTitle = title === siteConfig.title ? title : `${title} | ${siteConfig.name}`;

  useEffect(() => {
    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
  }, [pageTitle, description]);

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter closing={closing} />
    </>
  );
}
