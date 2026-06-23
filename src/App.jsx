import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const Ethos = lazy(() => import('./pages/Ethos'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Support = lazy(() => import('./pages/Support'));
const Apothecary = lazy(() => import('./pages/Apothecary'));
const Partnerships = lazy(() => import('./pages/Partnerships'));
const LockerRoom = lazy(() => import('./pages/LockerRoom'));
const Sustainability = lazy(() => import('./pages/Sustainability'));
const Founder = lazy(() => import('./pages/Founder'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Refunds = lazy(() => import('./pages/Refunds'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'));
const Login = lazy(() => import('./pages/Login'));
const Account = lazy(() => import('./pages/Account'));
const Admin = lazy(() => import('./pages/Admin'));
const Wholesale = lazy(() => import('./pages/Wholesale'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Sleek Loading Fallback
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-px bg-zinc-200 overflow-hidden relative">
        <div className="absolute inset-0 bg-zinc-950 animate-progress"></div>
      </div>
      <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-zinc-400">Loading Clubhouse</span>
    </div>
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <Router>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="shop" element={<Shop />} />
                <Route path="shop/:slug" element={<ProductDetail />} />
                <Route path="ethos" element={<Ethos />} />
                <Route path="blog" element={<Blog />} />
                <Route path="blog/:slug" element={<BlogPost />} />
                <Route path="support" element={<Support />} />
                <Route path="apothecary" element={<Apothecary />} />
                <Route path="partnerships" element={<Partnerships />} />
                <Route path="locker-room" element={<LockerRoom />} />
                <Route path="sustainability" element={<Sustainability />} />
                <Route path="founder" element={<Founder />} />
                <Route path="terms" element={<Terms />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="refunds" element={<Refunds />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="order-success" element={<OrderSuccess />} />
                <Route path="login" element={<Login />} />
                <Route path="account" element={<Account />} />
                <Route path="admin" element={<Admin />} />
                <Route path="wholesale" element={<Wholesale />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </Router>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
