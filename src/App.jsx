import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AdSlot from './components/AdSlot.jsx';
import Home from './pages/Home.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import ArticlePage from './pages/ArticlePage.jsx';
import StaticPage from './pages/StaticPage.jsx';
import NotFound from './pages/NotFound.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import { trackPageView } from './lib/analytics.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView(pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <div className="container">
        <AdSlot slot="top" variant="top" />
      </div>
      <main className="container main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/despre" element={<StaticPage page="despre" />} />
          <Route path="/contact" element={<StaticPage page="contact" />} />
          <Route path="/confidentialitate" element={<StaticPage page="confidentialitate" />} />
          <Route path="/:category" element={<CategoryPage />} />
          <Route path="/:category/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
