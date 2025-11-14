import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import ClientLayout from './client-layout';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins'
});

export const metadata = {
  title: "Mng's AI Gallery | Modern Photo Gallery",
  description: "A stunning, modern photo gallery built with Next.js featuring beautiful animations, responsive design, and seamless image management.",
  keywords: 'photo gallery, photography, images, AI gallery, modern design, next.js, animations',
  authors: [{ name: 'Mng' }],
  creator: 'Mng',
  publisher: 'Mng',
  robots: 'index, follow',
  icons: {
    icon: [
      { url: "/images/Mng's Ai Gallary.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/Mng's Ai Gallary.png", type: "image/png" },
    ],
    shortcut: "/images/Mng's Ai Gallary.png",
  },
  openGraph: {
    title: "Mng's AI Gallery",
    description: 'A stunning, modern photo gallery showcasing life in pictures',
    type: 'website',
    locale: 'en_US',
    url: 'https://yourdomain.com',
    siteName: "Mng's AI Gallery",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Mng's AI Gallery",
    description: 'A stunning, modern photo gallery showcasing life in pictures',
  },
  manifest: '/manifest.json',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#3b82f6',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}