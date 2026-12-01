import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitch from './LanguageSwitch';

import Logo from '../assets/Logo.png';

const Navbar = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const handleLinkClick = (e, page, sectionId) => {
    e.preventDefault();
    setIsMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleLinkClick(e, 'home', 'home')} className="flex items-center">
            <img src={Logo} alt="Om Traders Building Materials Sankara Logo" className="h-14 w-auto object-contain" />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              <a
                href="#home"
                onClick={(e) => handleLinkClick(e, 'home', 'home')}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  currentPage === 'home' ? 'text-blue-800 font-semibold' : 'text-gray-700 hover:text-blue-800'
                }`}
              >
                {t('nav.home')}
              </a>
              <a href="#services" onClick={(e) => handleLinkClick(e, 'home', 'services')} className="text-gray-700 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors">{t('nav.services')}</a>
              <a
                href="#/products"
                onClick={(e) => handleLinkClick(e, 'products')}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  currentPage === 'products' ? 'text-blue-800 font-semibold' : 'text-gray-700 hover:text-blue-800'
                }`}
              >
                {t('nav.products')}
              </a>
              <a href="#testimonials" onClick={(e) => handleLinkClick(e, 'home', 'testimonials')} className="text-gray-700 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors">{t('nav.testimonials')}</a>
              <a href="#gallery" onClick={(e) => handleLinkClick(e, 'home', 'gallery')} className="text-gray-700 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors">{t('gallery.title')}</a>
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'home', 'contact')} className="text-gray-700 hover:text-blue-800 px-3 py-2 text-sm font-medium transition-colors">{t('nav.contact')}</a>
            </div>
          </div>

          {/* Contact Info & Language Switch */}
          <div className="hidden lg:flex items-center space-x-6">
            <LanguageSwitch />
            <div className="flex items-center text-sm text-gray-600">
              <Phone size={16} className="mr-1" />
              <a href="tel:+917000496759">+91 70004 96759</a>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Mail size={16} className="mr-1" />
              <a href="mailto:omtraders.sankara@gmail.com">omtraders.sankara@gmail.com</a>
            </div>
          </div>

          {/* Mobile Language Switch & Menu Button */}
          <div className="flex md:hidden items-center space-x-3">
            <LanguageSwitch />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-800 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#home" onClick={(e) => handleLinkClick(e, 'home', 'home')} className="block text-gray-700 hover:text-blue-800 px-3 py-2 text-base font-medium">{t('nav.home')}</a>
              <a href="#services" onClick={(e) => handleLinkClick(e, 'home', 'services')} className="block text-gray-700 hover:text-blue-800 px-3 py-2 text-base font-medium">{t('nav.services')}</a>
              <a href="#/products" onClick={(e) => handleLinkClick(e, 'products')} className="block text-gray-700 hover:text-blue-800 px-3 py-2 text-base font-medium">{t('nav.products')}</a>
              <a href="#testimonials" onClick={(e) => handleLinkClick(e, 'home', 'testimonials')} className="block text-gray-700 hover:text-blue-800 px-3 py-2 text-base font-medium">{t('nav.testimonials')}</a>
              <a href="#gallery" onClick={(e) => handleLinkClick(e, 'home', 'gallery')} className="block text-gray-700 hover:text-blue-800 px-3 py-2 text-base font-medium">{t('gallery.title')}</a>
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'home', 'contact')} className="block text-gray-700 hover:text-blue-800 px-3 py-2 text-base font-medium">{t('nav.contact')}</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;