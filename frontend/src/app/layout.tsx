import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Oswald, Montserrat, Noto_Sans_Bengali, Roboto_Slab } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { AuthProvider }        from '@/context/AuthContext';
import { StudentAuthProvider } from '@/context/StudentAuthContext';
import { ThemeProvider }       from '@/context/ThemeContext';
import { LanguageProvider }    from '@/context/LanguageContext';
import TopProgressBar          from '@/components/ui/TopProgressBar';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'arial', 'sans-serif'],
  preload: true,
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
  fallback: ['Courier New', 'monospace'],
  preload: false,
});

const oswald = Oswald({
  variable: '--font-oswald',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: false,
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  preload: false,
});

const robotoSlab = Roboto_Slab({
  variable: '--font-roboto-slab',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: false,
});

// Noto Sans Bengali — auto-applied to all Bengali text via CSS unicode-range
const notoSansBengali = Noto_Sans_Bengali({
  variable: '--font-bengali',
  subsets: ['bengali'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: false,          // false — Vercel build network issue with Bengali font preload
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: 'Dept. of CSE — GSTU',
    template: '%s — GSTU CSE',
  },
  description: 'Official website of the Department of Computer Science & Engineering, Gopalganj Science & Technology University.',
  metadataBase: new URL('https://cse-department-gstu.vercel.app'),
  openGraph: {
    type: 'website',
    siteName: 'GSTU CSE Department',
    title: 'Department of Computer Science & Engineering — GSTU',
    description: 'Official website of the Department of CSE, Gopalganj Science & Technology University, Bangladesh.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GSTU CSE Department',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GSTU CSE Department',
    description: 'Department of Computer Science & Engineering, Gopalganj Science & Technology University.',
  },
  keywords: ['GSTU', 'CSE', 'Computer Science', 'Engineering', 'Gopalganj', 'Bangladesh', 'University'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${inter.variable} ${jetbrainsMono.variable} ${oswald.variable} ${montserrat.variable} ${notoSansBengali.variable} ${robotoSlab.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased"
        style={{ fontFamily: 'var(--font-inter), system-ui, -apple-system, sans-serif' }}>
        <AuthProvider>
          <StudentAuthProvider>
            <ThemeProvider>
              <LanguageProvider>
                <Suspense fallback={null}>
                  <TopProgressBar />
                </Suspense>
                {children}
              </LanguageProvider>
            </ThemeProvider>
          </StudentAuthProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
