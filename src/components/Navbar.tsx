import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
}

export default function Navbar({ language, setLanguage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const translations = {
    en: {
      nav: {
        home: 'Home',
        services: 'Services',
        about: 'About',
        contact: 'Contact',
        getStarted: 'Get Started'
      }
    },
    ar: {
      nav: {
        home: 'الرئيسية',
        services: 'الخدمات',
        about: 'من نحن',
        contact: 'اتصل بنا',
        getStarted: 'ابدأ الآن'
      }
    }
  };

  const t = translations[language];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full bg-[#2d2d2d]/95 backdrop-blur-md border-b border-gray-700 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img src="/logo for digital marketing and advertising agency the company name is adspire.jpg" alt="Adspire" className="h-10" />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${isActive('/') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
            >
              {t.nav.home}
            </Link>
            <Link
              to="/services"
              className={`font-medium transition-colors ${isActive('/services') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
            >
              {t.nav.services}
            </Link>
            <Link
              to="/about"
              className={`font-medium transition-colors ${isActive('/about') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
            >
              {t.nav.about}
            </Link>
            <Link
              to="/contact"
              className={`font-medium transition-colors ${isActive('/contact') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
            >
              {t.nav.contact}
            </Link>
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="text-gray-300 hover:text-orange-500 transition-colors"
              aria-label="Toggle Language"
            >
              <Globe className="w-5 h-5" />
            </button>
            <Link
              to="/start-journey"
              className="bg-orange-500 text-white px-6 py-2.5 rounded-full hover:bg-orange-600 transition-all hover:shadow-lg hover:shadow-orange-500/30 font-medium"
            >
              {t.nav.getStarted}
            </Link>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2d2d2d] border-t border-gray-700">
          <div className="px-6 py-4 space-y-3">
            <Link
              to="/"
              className={`block font-medium py-2 transition-colors ${isActive('/') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.home}
            </Link>
            <Link
              to="/services"
              className={`block font-medium py-2 transition-colors ${isActive('/services') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.services}
            </Link>
            <Link
              to="/about"
              className={`block font-medium py-2 transition-colors ${isActive('/about') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.about}
            </Link>
            <Link
              to="/contact"
              className={`block font-medium py-2 transition-colors ${isActive('/contact') ? 'text-orange-500' : 'text-gray-300 hover:text-orange-500'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.contact}
            </Link>
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="w-full text-gray-300 hover:text-orange-500 transition-colors font-medium py-2 flex items-center justify-center space-x-2"
            >
              <Globe className="w-5 h-5" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
            <Link
              to="/start-journey"
              className="block w-full bg-orange-500 text-white px-6 py-2.5 rounded-full hover:bg-orange-600 transition-all font-medium text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.getStarted}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
