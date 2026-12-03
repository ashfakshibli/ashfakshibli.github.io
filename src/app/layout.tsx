// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Providers } from './providers';
import CustomCursor from '@/components/shared/CustomCursor';
import ScrollIndicator from '@/components/shared/ScrollIndicator';

const inter = Inter({ subsets: ['latin'] });

// GitHub Pages cannot set response headers, so the CSP is delivered via <meta>.
// (frame-ancestors is not honored in <meta>, so it is omitted.)
const isDev = process.env.NODE_ENV !== 'production';
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  `connect-src 'self' https:${isDev ? ' http: ws: wss:' : ''}`,
  ...(isDev ? [] : ['upgrade-insecure-requests'])
].join('; ');

export const metadata: Metadata = {
  title: 'Ashfak Md Shibli - Ph.D. Student at Kennesaw State University',
  description: 'Ashfak Md Shibli is a Ph.D. student in Computer Science at Kennesaw State University, researcher, and software engineer.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-white dark:bg-gray-900 transition-all duration-300">
            <CustomCursor />
            <Header />
            <main className="flex-grow pt-16">
              {children}
            </main>
            <ScrollIndicator />
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}