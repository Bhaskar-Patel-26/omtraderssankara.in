import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';
import Cement from '../assets/Cement.png';
import TMT from '../assets/TMT.png';
import Concrete from '../assets/Concrete.png';

const GallerySection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
    const { t } = useLanguage();
  

  const galleryImages = [
    {
      original: Cement,
      thumbnail: Cement,
      description: t('products.cement.name'),
    },
    {
      original: TMT,
      thumbnail: TMT,
      description: t('products.steel.name'),
    },
    {
      original: Concrete,
      thumbnail: Concrete,
      description: t('products.concrete.name'),
    },
    {
      original: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg',
      thumbnail: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg',
      description: t('hero.quality'),
    },
  ];

  const openGallery = (index) => {
    setStartIndex(index);
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <section className="py-20 bg-gray-100" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('gallery.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('gallery.subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.slice(0, 4).map((img, index) => (
            <img
              key={index}
              src={img.original}
              alt={img.description || `Gallery ${index + 1}`}
              className="w-full h-56 object-cover cursor-pointer rounded-lg shadow hover:scale-105 transition-transform duration-200"
              onClick={() => openGallery(index)}
            />
          ))}
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close gallery"
              className="absolute top-2 right-2 text-white text-2xl z-10 bg-black/50 hover:bg-black/75 rounded-full w-10 h-10 flex items-center justify-center transition-colors"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
            <ImageGallery
              items={galleryImages}
              startIndex={startIndex}
              showThumbnails={true}
              showPlayButton={false}
              showFullscreenButton={false}
              onSlide={(current) => setStartIndex(current)}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
