import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { openWhatsAppQuote } from '../utils/whatsapp';

const Testimonials = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: t('testimonials.devendra.name'),
      designation: t('testimonials.devendra.designation'),
      initials: 'DC',
      featured: true,
      rating: 5,
      text: t('testimonials.devendra.text')
    },
    {
      name: t('testimonials.rajesh.name'),
      designation: t('testimonials.rajesh.designation'),
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
      rating: 5,
      text: t('testimonials.rajesh.text')
    },
    {
      name: t('testimonials.priya.name'),
      designation: t('testimonials.priya.designation'),
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
      rating: 5,
      text: t('testimonials.priya.text')
    },
    {
      name: t('testimonials.amit.name'),
      designation: t('testimonials.amit.designation'),
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg",
      rating: 5,
      text: t('testimonials.amit.text')
    },
    {
      name: t('testimonials.sunita.name'),
      designation: t('testimonials.sunita.designation'),
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
      rating: 5,
      text: t('testimonials.sunita.text')
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('testimonials.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-gray-50 p-8 rounded-xl relative ${
                testimonial.featured ? 'md:col-span-2 border border-blue-100 shadow-sm' : ''
              }`}
            >
              <Quote className="text-blue-800 opacity-20 absolute top-4 right-4" size={40} />
              
              <div className="flex items-center mb-6">
                {testimonial.image ? (
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-blue-800 text-white font-bold text-xl flex items-center justify-center mr-4 shrink-0">
                    {testimonial.initials}
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.designation}</p>
                  <div className="flex items-center mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 italic leading-relaxed">"{testimonial.text}"</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-blue-800 text-white py-16 px-8 rounded-2xl">
            <h3 className="text-3xl font-bold mb-4">{t('testimonials.cta.title')}</h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {t('testimonials.cta.subtitle')}
            </p>
            <button
              type="button"
              onClick={() => openWhatsAppQuote()}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              {t('testimonials.cta.button')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;