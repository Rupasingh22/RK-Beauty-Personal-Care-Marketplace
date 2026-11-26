import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/modals/CartDrawer';
import { WishlistDrawer } from './components/modals/WishlistDrawer';
import { SearchModal } from './components/modals/SearchModal';
import { QuickViewModal } from './components/modals/QuickViewModal';
import { Toast } from './components/common/Toast';
import { Sparkles } from 'lucide-react';

// Route-based code splitting with React.lazy
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const CategoryPage = lazy(() => import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const BrandPage = lazy(() => import('./pages/BrandPage').then((m) => ({ default: m.BrandPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));

// Luxury Page Loading Skeleton
function PageFallback() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-ivory text-charcoal">
      <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-burgundy to-rose flex items-center justify-center text-white shadow-xl animate-pulse mb-4">
        <Sparkles className="w-7 h-7 text-gold" />
      </div>
      <p className="font-serif text-lg font-bold text-burgundy tracking-wide">RK Beauty & Personal Care</p>
      <p className="text-[11px] uppercase tracking-widest text-gold-dark mt-1 font-semibold">
        Preparing Haute Beauté Experience...
      </p>
    </div>
  );
}

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-ivory text-charcoal font-sans selection:bg-rose selection:text-white">
          {/* Fixed Header */}
          <Header />

          {/* Main Routing Outlet with Lazy Suspense */}
          <main className="flex-1">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                {/* 5 Main Navigation Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/category" element={<Navigate to="/category/skincare" replace />} />
                <Route path="/category/:categorySlug" element={<CategoryPage />} />
                <Route path="/about" element={<AboutPage />} />

                {/* Dedicated 120 Brand Pages */}
                <Route path="/brand/:brandSlug" element={<BrandPage />} />

                {/* Dedicated Product Detail Pages */}
                <Route path="/product/:productId" element={<ProductDetailPage />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          {/* Premium Footer */}
          <Footer />

          {/* Global Interactive Modals & Drawers */}
          <CartDrawer />
          <WishlistDrawer />
          <SearchModal />
          <QuickViewModal />
          <Toast />
        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;
