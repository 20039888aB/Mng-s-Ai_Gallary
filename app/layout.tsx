import './globals.css'
import { Inter, Poppins } from 'next/font/google'
import { SessionProvider } from 'next-auth/react'
import { getServerSession } from 'next-auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Providers from '../components/Providers'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins'
})

export const metadata = {
  title: 'Felix Life Gallery | Modern Photo Gallery',
  description: 'A stunning, modern photo gallery built with Next.js featuring beautiful animations, responsive design, and seamless image management.',
  keywords: 'photo gallery, photography, images, felix, modern design, next.js, animations',
  authors: [{ name: 'Felix' }],
  creator: 'Felix',
  publisher: 'Felix',
  robots: 'index, follow',
  openGraph: {
    title: 'Felix Life Gallery',
    description: 'A stunning, modern photo gallery showcasing life in pictures',
    type: 'website',
    locale: 'en_US',
    siteName: 'Felix Life Gallery',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Felix Life Gallery',
    description: 'A stunning, modern photo gallery showcasing life in pictures',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#3b82f6',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 -z-10">
          {/* Primary gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
          
          {/* Animated gradient orbs */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
          <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000" />
          
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-float" />
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400/30 rounded-full animate-float animation-delay-1000" />
            <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-purple-400/20 rounded-full animate-float animation-delay-2000" />
            <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-yellow-400/25 rounded-full animate-float animation-delay-3000" />
            <div className="absolute bottom-1/3 right-1/2 w-1 h-1 bg-pink-400/30 rounded-full animate-float animation-delay-4000" />
          </div>
          
          {/* Grid overlay */}
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 min-h-screen flex flex-col">
          <Providers>
            <Navbar />
            <main className="flex-1 pt-20">
              {children}
            </main>
            <Footer />
          </Providers>
        </div>

        {/* Loading overlay for smooth transitions */}
        <div 
          id="page-transition" 
          className="fixed inset-0 bg-gradient-to-br from-slate-900 to-purple-900 z-50 pointer-events-none opacity-0 transition-opacity duration-500"
        />

        {/* Custom styles for animation delays */}
        <style jsx>{`
          .animation-delay-1000 {
            animation-delay: 1s;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          .animation-delay-3000 {
            animation-delay: 3s;
          }
          .animation-delay-4000 {
            animation-delay: 4s;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.7; }
            25% { transform: translateY(-10px) translateX(5px); opacity: 1; }
            50% { transform: translateY(-5px) translateX(-5px); opacity: 0.5; }
            75% { transform: translateY(-15px) translateX(3px); opacity: 0.8; }
          }
          
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}</style>
      </body>
    </html>
  )
}