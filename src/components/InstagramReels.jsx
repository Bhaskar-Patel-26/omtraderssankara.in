import { Instagram, Play, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import TMT from '../assets/TMT.png';
import Cement from '../assets/Cement.png';
import Concrete from '../assets/Concrete.png';

export const INSTAGRAM_URL = 'https://www.instagram.com/om_traders.sankara492112_/';

const reels = [
  {
    id: 1,
    title: 'Sartha & Goel TMT Bar Stock',
    tag: 'TMT Steel',
    image: TMT,
  },
  {
    id: 2,
    title: 'UltraTech & ACC Cement Fresh Arrival',
    tag: 'Cement',
    image: Cement,
  },
  {
    id: 3,
    title: 'Same-Day Site Material Delivery',
    tag: 'Delivery',
    image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg',
  },
  {
    id: 4,
    title: 'Quality Construction Materials',
    tag: 'Om Traders',
    image: Concrete,
  },
];

const InstagramReels = () => {
  const { t } = useLanguage();

  return (
    <section id="reels" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <Instagram size={16} />
            <span>{t('reels.badge')}</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('reels.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('reels.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {reels.map((reel) => (
            <a
              key={reel.id}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden shadow-lg bg-gray-900 block"
            >
              <img
                src={reel.image}
                alt={reel.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full">
                <Instagram size={18} />
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/90 text-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play size={24} className="fill-current ml-0.5" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full mb-2">
                  {reel.tag}
                </span>
                <h3 className="font-bold text-sm sm:text-base leading-snug">
                  {reel.title}
                </h3>
                <p className="text-xs text-pink-200 mt-1 flex items-center">
                  {t('reels.watchOnInsta')}
                  <ExternalLink size={12} className="ml-1" />
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:opacity-95 text-white font-semibold px-8 py-4 rounded-xl shadow-md transition-opacity"
          >
            <Instagram size={20} />
            <span>{t('reels.followBtn')}</span>
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramReels;
