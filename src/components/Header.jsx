import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Globe } from 'lucide-react';
import SEO from './seo/SEO';

export default function Header() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'zh' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('neware-lang', newLang);
  };

  const navItems = [
    { path: '/', key: 'home' },
    { path: '/products', key: 'products' },
    { path: '/solutions', key: 'solutions' },
    { path: '/about', key: 'about' },
    { path: '/support', key: 'support' },
    { path: '/contact', key: 'contact' },
  ];

  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <>
      <SEO noIndex />
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : ''}`}
        style={{
          background: scrolled ? 'rgba(6,13,31,0.97)' : 'rgba(6,13,31,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid rgba(30,45,74,0.8)' : '1px solid rgba(30,45,74,0.3)',
        }}
      >
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mr-8 group flex-shrink-0">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm text-[#060D1F] transition-transform group-hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)', boxShadow: '0 0 20px rgba(0,212,255,0.3)' }}
            >NW</div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-lg leading-tight tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>NEWARE</div>
              <div className="text-[#6B7AA1] text-xs font-medium">Battery Testers</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? 'text-[#00D4FF] bg-[rgba(0,212,255,0.08)]'
                    : 'text-[#8892B4] hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
                }`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded-md cursor-pointer transition-all duration-200 bg-transparent text-[#8892B4] hover:text-white hover:bg-[rgba(255,255,255,0.06)] border border-[#1E2D4A] hover:border-[rgba(0,212,255,0.3)]"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{i18n.language === 'en' ? '中文' : 'EN'}</span>
            </button>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 h-8 px-3 text-xs font-bold rounded-md cursor-pointer transition-all duration-200 text-[#060D1F] bg-[#00D4FF] hover:bg-[#00BCE0] shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)]"
            >
              {i18n.language === 'en' ? 'Get a Quote' : '获取报价'}
            </Link>

            {/* Mobile menu button */}
            <button
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-[rgba(255,255,255,0.06)] transition-colors cursor-pointer"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(v => !v)}
            >
              <Menu className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[rgba(30,45,74,0.5)]" style={{ background: 'rgba(6,13,31,0.97)' }}>
            <nav className="container flex flex-col p-3 gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(item.path) ? 'text-[#00D4FF] bg-[rgba(0,212,255,0.1)]' : 'text-[#8892B4] hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
                  }`}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-4 py-3 rounded-lg text-sm font-bold text-center text-[#060D1F] bg-[#00D4FF]"
              >
                {i18n.language === 'en' ? 'Get a Quote' : '获取报价'}
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
