import { ArrowRight, Award, Users, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { openWhatsAppQuote } from '../utils/whatsapp';

const Hero = ({ onViewProducts }) => {
  const { t } = useLanguage();

  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                {t('hero.title1')}
                <span className="text-blue-800 block">{t('hero.title2')}</span>
                <span className="text-orange-500">{t('hero.title3')}</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                {t('hero.description')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => openWhatsAppQuote()} className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center transition-colors group">
                {t('hero.getQuote')}
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                type="button"
                onClick={onViewProducts}
                className="border-2 border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white px-8 py-4 rounded-lg font-semibold transition-colors"
              >
                {t('hero.viewCatalog')}
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="text-orange-500" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">10+</div>
                <div className="text-sm text-gray-600">{t('hero.yearsExp')}</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="text-orange-500" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">1000+</div>
                <div className="text-sm text-gray-600">{t('hero.customers')}</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="text-orange-500" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">{t('hero.support')}</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-gray-300 rounded-2xl h-96 lg:h-[500px] flex items-center justify-center">
              <img 
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg" 
                alt="Building materials and construction supplies at Om Traders Sankara" 
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-gray-900">{t('hero.quality')}</h3>
              <p className="text-sm text-gray-600">{t('hero.certified')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;