import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Arpan Sur | Equipamiento Industrial',
  description: 'Equipamiento profesional para panadería en el sur. Catálogo de maquinaria industrial robusta.',
};

import { QuoteProvider } from '@/context/QuoteContext';
import QuoteModal from '@/components/QuoteModal';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col pt-0 bg-[#0e0e0e]`}>
        <QuoteProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <QuoteModal />
        </QuoteProvider>
      </body>
    </html>
  );
}
