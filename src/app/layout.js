import { Playfair_Display, Karla } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';
import './globals.css';

const display = Playfair_Display({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const body = Karla({ subsets: ['latin'], display: 'swap', variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#16100C' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="pmo-skip" href="#main">Skip to the content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
