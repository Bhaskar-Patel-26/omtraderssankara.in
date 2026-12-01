import { Phone, Mail, MapPin, Facebook, Instagram, ArrowUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { INSTAGRAM_URL } from './InstagramReels';
import Logo from '../assets/Logo.png';

const Footer = ({ onNavigate }) => {
  const { t } = useLanguage();

  const handleNav = (e, page, sectionId) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src={Logo}
                alt="Om Traders Building Materials Logo"
                className="h-14 w-14 rounded-full bg-white object-contain p-0.5 shrink-0"
              />
              <h3 className="text-2xl font-bold text-white">{t('nav.company')}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li><a href="#home" onClick={(e) => handleNav(e, 'home', 'home')} className="text-gray-300 hover:text-white transition-colors">{t('nav.home')}</a></li>
              <li><a href="#services" onClick={(e) => handleNav(e, 'home', 'services')} className="text-gray-300 hover:text-white transition-colors">{t('nav.services')}</a></li>
              <li><a href="#/products" onClick={(e) => handleNav(e, 'products')} className="text-gray-300 hover:text-white transition-colors">{t('nav.products')}</a></li>
              <li><a href="#testimonials" onClick={(e) => handleNav(e, 'home', 'testimonials')} className="text-gray-300 hover:text-white transition-colors">{t('nav.testimonials')}</a></li>
              <li><a href="#gallery" onClick={(e) => handleNav(e, 'home', 'gallery')} className="text-gray-300 hover:text-white transition-colors">{t('gallery.title')}</a></li>
              <li><a href="#contact" onClick={(e) => handleNav(e, 'home', 'contact')} className="text-gray-300 hover:text-white transition-colors">{t('nav.contact')}</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">{t('footer.products')}</h4>
            <ul className="space-y-2">
              <li><a href="#/products" onClick={(e) => handleNav(e, 'products')} className="text-gray-300 hover:text-white transition-colors">{t('products.cement.name')}</a></li>
              <li><a href="#/products" onClick={(e) => handleNav(e, 'products')} className="text-gray-300 hover:text-white transition-colors">{t('products.steel.name')}</a></li>
              <li><a href="#/products" onClick={(e) => handleNav(e, 'products')} className="text-gray-300 hover:text-white transition-colors">{t('products.sheetsPipes.name')}</a></li>
              <li><a href="#/products" onClick={(e) => handleNav(e, 'products')} className="text-gray-300 hover:text-white transition-colors">{t('products.concrete.name')}</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">{t('footer.contactInfo')}</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-orange-500" />
                <a href="tel:+917000496759" className="text-gray-300 hover:text-white transition-colors">+91 70004 96759</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-orange-500" />
                <a href="mailto:omtraders.sankara@gmail.com" className="text-gray-300 hover:text-white transition-colors">omtraders.sankara@gmail.com</a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-orange-500 mt-1" />
                <span className="text-gray-300">
                  Parswani Road Near By Krishna Petrol Pump, Mohan Complex,<br />
                  Sankara (Jonk), CG 492112
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              {t('footer.copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{t('footer.privacy')}</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{t('footer.terms')}</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{t('footer.refund')}</a>
              <div className="text-gray-400 hover:text-white text-sm transition-colors flex">
                <ArrowUp size={20} />
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  GO TO TOP
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;