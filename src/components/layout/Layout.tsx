import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { InquiryDrawer } from '../inquiry/InquiryDrawer';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#111827]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <InquiryDrawer />
    </div>
  );
}
