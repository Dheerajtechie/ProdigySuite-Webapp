import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'ProdigySuite - Intelligent Product Management Platform',
    template: '%s | ProdigySuite',
  },
  description: 'Empower your product teams with intelligent collaboration, data-driven insights, and AI-powered decision making.',
  keywords: [
    'product management',
    'team collaboration',
    'project management',
    'kanban boards',
    'roadmap planning',
    'analytics dashboard',
    'AI-powered insights',
    'saas platform',
  ],
  authors: [{ name: 'ProdigySuite Team' }],
  creator: 'ProdigySuite',
  publisher: 'ProdigySuite',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://prodigysuite.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://prodigysuite.com',
    title: 'ProdigySuite - Intelligent Product Management Platform',
    description: 'Empower your product teams with intelligent collaboration, data-driven insights, and AI-powered decision making.',
    siteName: 'ProdigySuite',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ProdigySuite - Intelligent Product Management Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProdigySuite - Intelligent Product Management Platform',
    description: 'Empower your product teams with intelligent collaboration, data-driven insights, and AI-powered decision making.',
    images: ['/og-image.png'],
    creator: '@prodigysuite',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="msapplication-TileColor" content="#0ea5e9" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.prodigysuite.com" />
        
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//api.prodigysuite.com" />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
