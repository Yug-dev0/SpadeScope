import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ScrollToTopButton } from '../components/ScrollToTopButton';

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const isAskPolicyPage = location.pathname.startsWith('/ask');

  return (
    <div
      className={`flex flex-col ${
        isAskPolicyPage
          ? 'h-screen w-screen overflow-hidden bg-white'
          : 'min-h-screen bg-slate-50/50'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-3.5 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        className={`flex-1 w-full ${
          isAskPolicyPage
            ? 'h-[calc(100vh-4rem)] max-w-none p-0 m-0 flex flex-col overflow-hidden'
            : 'max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8'
        }`}
      >
        <Outlet />
      </main>

      {!isAskPolicyPage && <ScrollToTopButton />}
      {!isAskPolicyPage && <Footer />}
    </div>
  );
};
