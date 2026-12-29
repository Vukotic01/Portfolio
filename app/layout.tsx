import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';

// latin-ext covers the Serbian letters č, ć, đ, š and ž.
const geist = Geist({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Veljko Vukotic — Software Developer',
    template: '%s | Veljko Vukotic',
  },
  description:
    'Software developer based in Belgrade, building web applications across Angular, React, Java, Go, and more.',
  keywords: ['Software Developer', 'Angular', 'React', 'TypeScript', 'Java', 'Go', 'Portfolio', 'Belgrade'],
  authors: [{ name: 'Veljko Vukotic' }],
  openGraph: {
    type: 'website',
    title: 'Veljko Vukotic — Software Developer',
    description: 'Software developer based in Belgrade, building web applications across the entire stack.',
    siteName: 'Veljko Vukotic Portfolio',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={geist.variable}
    >
      <body className="flex min-h-screen flex-col bg-bg font-sans text-body text-text">
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t)}catch(e){}})()` }} />
        <LanguageProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
