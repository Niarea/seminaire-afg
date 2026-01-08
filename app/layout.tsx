import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { TranslationProvider } from '../contexts/TranslationContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Séminaire DSSI – AFG Holding, 19–27 janv. 2026',
  description: 'Séminaire DSSI organisé par AFG Holding du 19 au 27 janvier 2026 à Abidjan. Programme de formation et d\'échanges pour les RSSI des filiales.',
  openGraph: {
    title: 'Séminaire DSSI – AFG Holding, 19–27 janv. 2026',
    description: 'Séminaire DSSI organisé par AFG Holding du 19 au 27 janvier 2026 à Abidjan. Programme de formation et d\'échanges pour les RSSI des filiales.',
    images: [
      {
        url: '/logo-AFG.webp',
        width: 400,
        height: 200,
        alt: 'Logo AFG Holding - Séminaire DSSI 2026',
      },
    ],
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Séminaire DSSI – AFG Holding, 19–27 janv. 2026',
    description: 'Séminaire DSSI organisé par AFG Holding du 19 au 27 janvier 2026 à Abidjan.',
    images: [
      {
        url: '/logo-AFG.webp',
        alt: 'Logo AFG Holding - Séminaire DSSI 2026',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <TranslationProvider>
          {children}
        </TranslationProvider>
      </body>
    </html>
  );
}
