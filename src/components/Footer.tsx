import { Link } from 'react-router-dom';

interface FooterProps {
  language: 'en' | 'ar';
}

export default function Footer({ language }: FooterProps) {
  const translations = {
    en: {
      nav: {
        home: 'Home',
        services: 'Services',
        about: 'About',
        contact: 'Contact'
      },
      copyright: '© 2025 Adspire. All rights reserved.'
    },
    ar: {
      nav: {
        home: 'الرئيسية',
        services: 'الخدمات',
        about: 'من نحن',
        contact: 'اتصل بنا'
      },
      copyright: '© 2025 أدسباير. جميع الحقوق محفوظة.'
    }
  };

  const t = translations[language];

  return (
    <footer className="bg-[#1a1a1a] text-white py-12 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 mb-4 md:mb-0">
            <img src="/logo for digital marketing and advertising agency the company name is adspire.jpg" alt="Adspire" className="h-8" />
          </Link>

          <div className="flex space-x-8 text-gray-400">
            <Link to="/" className="hover:text-orange-500 transition-colors">{t.nav.home}</Link>
            <Link to="/services" className="hover:text-orange-500 transition-colors">{t.nav.services}</Link>
            <Link to="/about" className="hover:text-orange-500 transition-colors">{t.nav.about}</Link>
            <Link to="/contact" className="hover:text-orange-500 transition-colors">{t.nav.contact}</Link>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
