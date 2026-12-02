import { Aref_Ruqaa, Amiri, Cairo } from 'next/font/google';
import './globals.css';

const names = Aref_Ruqaa({ subsets: ['arabic'], weight: ['400', '700'], variable: '--f-names' });
const basmala = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--f-basmala' });
const body = Cairo({ subsets: ['arabic', 'latin'], variable: '--f-body' });

export const metadata = {
  title: 'ramy-wedding',
  description: 'دعوة فرح رامي وأميرة — بحضوركم تكتمل فرحتنا',
  icons: { icon: '/icon.svg' },
  manifest: '/manifest.json',
  openGraph: {
    title: 'فرح رامي & أميرة',
    description: 'دعوة فرح رامي وأميرة — بحضوركم تكتمل فرحتنا',
    images: ['/icon.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'فرح رامي & أميرة',
    description: 'دعوة فرح رامي وأميرة — بحضوركم تكتمل فرحتنا',
    images: ['/icon.svg'],
  },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#F8F3E6' };

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${names.variable} ${basmala.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
