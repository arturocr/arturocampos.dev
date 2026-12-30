import clsx from 'clsx';
import type { Metadata } from 'next';
import { Inconsolata, Inter } from 'next/font/google';
import Script from 'next/script';

import Analytics from '@/components/analytics';
import Footer from '@/components/footer';
import Header from '@/components/header';
import { description, ogImage, siteBaseUrl, title } from '@/lib/constants';
import { GA_TRACKING_ID } from '@/lib/gtag';

// Tailwind goes first, otherwise its reset overrides the base styles in custom.css
import '@/styles/globals.css';
import '@/styles/custom.css';
import '@/styles/prism.css';

// Downloaded at build time and served from this site
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const inconsolata = Inconsolata({
  subsets: ['latin'],
  variable: '--font-inconsolata',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: {
    default: title,
    template: `%s - Arturo Campos`,
  },
  description,
  openGraph: {
    type: 'website',
    url: siteBaseUrl,
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@arturocr',
    site: '@arturocr',
  },
  icons: {
    apple: '/apple-touch-icon.png',
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    other: [{ rel: 'mask-icon', url: '/safari-pinned-tab.svg' }],
  },
  manifest: '/site.webmanifest',
  other: {
    'msapplication-TileColor': '#3f425e',
    'msapplication-config': '/browserconfig.xml',
    'theme-color': '#ffffff',
  },
};

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'es' }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html
      className={clsx(inter.variable, inconsolata.variable)}
      data-scroll-behavior='smooth'
      lang={locale}
    >
      <head>
        {process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID}`}
            crossOrigin='anonymous'
          />
        )}
      </head>
      <body className='flex relative z-0 flex-col items-stretch min-h-screen text-gray-700 bg-white body-font selection:bg-secondary/40 before:fixed before:z-50 before:p-0.5 before:top-0 before:left-0 before:right-0 before:bg-gradient-to-r before:from-secondary before:via-middle before:to-accent md:before:p-2 md:after:fixed md:after:top-0 md:after:bottom-0 md:after:left-0 md:after:z-50 md:after:p-2 md:after:bg-secondary'>
        <Header locale={locale} />
        <div className='flex flex-1 md:before:fixed md:before:z-50 md:before:p-2 md:before:top-0 md:before:bottom-0 md:before:right-0 md:before:bg-accent md:after:fixed md:after:z-50 md:after:p-2 md:after:right-0 md:after:left-0 md:after:bg-gradient-to-r md:after:from-secondary md:after:via-middle md:after:to-accent md:after:bottom-0'>
          <main className='container relative flex-1 px-4 py-5 mx-auto'>
            {children}
          </main>
        </div>
        <Footer locale={locale} />
        {GA_TRACKING_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
              strategy='afterInteractive'
            />
            <Script id='gtag-init' strategy='afterInteractive'>
              {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_TRACKING_ID}');`}
            </Script>
          </>
        )}
        <Analytics />
      </body>
    </html>
  );
}
