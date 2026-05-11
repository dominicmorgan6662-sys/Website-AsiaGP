import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import './i18n';
import './App.css';

// Lazy-loaded pages for code-splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Solutions = lazy(() => import('./pages/Solutions'));
const Accessories = lazy(() => import('./pages/Accessories'));
const Chamber = lazy(() => import('./pages/Chamber'));
const News = lazy(() => import('./pages/News'));
const NewsArticle = lazy(() => import('./pages/NewsArticle'));
const VideoTutorials = lazy(() => import('./pages/VideoTutorials'));
const Support = lazy(() => import('./pages/Support'));
const Contact = lazy(() => import('./pages/Contact'));

// Loading fallback
function PageLoader() {
  return (
    <div
      className="flex items-center justify-center flex-1 min-h-[60vh]"
      style={{ background: '#060D1F' }}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-full border-2 border-[#1E2D4A] border-t-[#00D4FF]"
          style={{ animation: 'spin 0.8s linear infinite' }}
        />
        <p className="text-sm" style={{ color: '#8B9CC4' }}>Loading...</p>
      </div>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen" style={{ background: '#060D1F' }}>
        <Header />
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/accessories" element={<Accessories />} />
              <Route path="/chamber" element={<Chamber />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:slug" element={<NewsArticle />} />
              <Route path="/video-tutorials" element={<VideoTutorials />} />
              <Route path="/support" element={<Support />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
