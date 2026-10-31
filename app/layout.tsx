import { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import CursorFX from './components/CursorFX';
import { LanguageProvider } from './lib/i18n/LanguageContext';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Selin Yılmaz — Software Developer in Progress',
  description:
    'Portfolio of Selin Yılmaz, a Computer Engineering student building meaningful, user-focused solutions with modern technologies.',
};

// Applies the stored (or system) theme before the page paints, so there's
// never a flash of the wrong theme on load or refresh.
const THEME_BOOTSTRAP = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body className="min-h-screen bg-cream text-ink antialiased">
        <CursorFX />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
