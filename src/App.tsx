/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AppProvider, useApp } from './context/AppContext';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PaymentsPage } from './pages/PaymentsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { QuotePage } from './pages/QuotePage';
import { ServiceDetailPage, ServicesPage } from './pages/ServicesPage';

const AppShell: React.FC = () => {
  const { route } = useApp();

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'service-detail':
        return <ServiceDetailPage slug={route.slug} />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'quote':
        return <QuotePage preselectedServiceSlug={route.preselectedServiceSlug} />;
      case 'contact':
        return <ContactPage />;
      case 'payments':
        return <PaymentsPage />;
      case 'admin':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      <Header />
      <div className="flex-1">{renderPage()}</div>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
