'use client';

import { SessionProvider } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Providers from '../components/Providers';
import LiveBackground from '../components/LiveBackground';

// This is a Client Component
// It can use hooks and browser APIs

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login' || pathname === '/forgot' || pathname === '/reset' || pathname === '/signup';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Live Background - only show when not on login page */}
      {!isLoginPage && <LiveBackground />}

      {/* Main Content */}
      <Providers>
        {!isLoginPage && <Navbar />}
        <main className={isLoginPage ? "flex-1" : "flex-1 pt-20"}>
          {children}
        </main>
        {!isLoginPage && <Footer />}
      </Providers>
    </div>
  );
}
