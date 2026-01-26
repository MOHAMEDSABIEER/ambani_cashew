import React, { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { useApp, AppProvider } from './context/AppContext';

const Home = React.lazy(() => import('./pages/Home'));
const Shop = React.lazy(() => import('./pages/Shop'));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Cart = React.lazy(() => import('./pages/Cart'));
const MyOrders = React.lazy(() => import('./pages/MyOrders'));
const Admin = React.lazy(() => import('./pages/Admin'));
const SecureReset = React.lazy(() => import('./pages/SecureReset'));
const Wishlist = React.lazy(() => import('./pages/Wishlist'));
import LoginModal from './components/LoginModal';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';
import { userStorage } from './utils/storage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, setLoginModalOpen } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setLoginModalOpen(true);
      navigate('/');
    }
  }, [user, navigate, setLoginModalOpen]);

  if (!user) return null;
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const [isLoading, setIsLoading] = React.useState(true);
  const { setUser, isLoginModalOpen, setLoginModalOpen } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    setUser(null);
    userStorage.removeUser();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#FFFDD0] z-[1000] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen selection:bg-gold/30">
      <ScrollToTop />
      <div className="grain-overlay"></div>
      <Header onLogout={handleLogout} />
      <main className="flex-grow">
        <React.Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#FFFDD0]"><Loader /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/secure-reset" element={<SecureReset />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </React.Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;