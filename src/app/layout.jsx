import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';

export const metadata = {
  title: {
    default: 'Digimon World 3 Wiki — The Complete Guide',
    template: '%s · Digimon World 3 Wiki',
  },
  description:
    'A complete community wiki for Digimon World 3 (Digimon World 2003): full walkthrough, game mechanics, digivolutions, items, epic weapons, bosses and side quests.',
  applicationName: 'Digimon World 3 Wiki',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icons/icon.svg', apple: '/icons/icon.svg' },
  openGraph: {
    title: 'Digimon World 3 Wiki — The Complete Guide',
    description:
      'Walkthroughs, digivolution charts, item databases and guides for Digimon World 3, all in one wiki.',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070d17',
};

const themeScript = `try{var t=localStorage.getItem('dw3-theme')||'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <ServiceWorkerRegister />
        <Header />
        <main className="mx-auto min-h-[70vh] max-w-content px-4 py-8 sm:px-6 sm:py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
