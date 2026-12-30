import { useEffect } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SiteProvider, useSite } from './context/SiteContext';
import { AuthProvider } from './context/AuthContext';
import { isStandaloneMode } from './utils/assets';
import IntroAnimation from './components/IntroAnimation';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import Home from './pages/Home';
import About from './pages/About';
import Tours from './pages/Tours';
import TourDetails from './pages/TourDetails';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Gallery from './pages/Gallery';
import BookNow from './pages/BookNow';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import ManageTours from './admin/ManageTours';
import ManageDestinations from './admin/ManageDestinations';
import ManageGallery from './admin/ManageGallery';
import ManageReviews from './admin/ManageReviews';
import ManageInquiries from './admin/ManageInquiries';
import Settings from './admin/Settings';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function PublicLayout({ children }) {
  const { settings } = useSite();
  const location = useLocation();

  return (
    <>
      <IntroAnimation tagline={settings.tagline} logoUrl={settings.logo_url} />
      <Navbar />
      <main id="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default function App() {
  const Router = isStandaloneMode() ? HashRouter : BrowserRouter;

  return (
    <Router>
      <SiteProvider>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            {/* Public Website Routes */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/about-us" element={<PublicLayout><About /></PublicLayout>} />
            <Route path="/tours" element={<PublicLayout><Tours /></PublicLayout>} />
            <Route path="/tours/:slug" element={<PublicLayout><TourDetails /></PublicLayout>} />
            <Route path="/destinations" element={<PublicLayout><Destinations /></PublicLayout>} />
            <Route path="/destinations/:slug" element={<PublicLayout><DestinationDetails /></PublicLayout>} />
            <Route path="/gallery" element={<PublicLayout><Gallery /></PublicLayout>} />
            <Route path="/book-now" element={<PublicLayout><BookNow /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/*" element={<AdminLayout />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="tours" element={<ManageTours />} />
              <Route path="destinations" element={<ManageDestinations />} />
              <Route path="gallery" element={<ManageGallery />} />
              <Route path="reviews" element={<ManageReviews />} />
              <Route path="inquiries" element={<ManageInquiries />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
          </Routes>
        </AuthProvider>
      </SiteProvider>
    </Router>
  );
}
