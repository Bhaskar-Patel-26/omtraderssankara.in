import { Truck, Wrench, Calculator, Headphones, Shield, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: <Truck size={32} />,
      title: t('services.delivery.title'),
      description: t('services.delivery.desc'),
      features: [t('services.delivery.feature1'), t('services.delivery.feature2'), t('services.delivery.feature3')]
    },
    {
      icon: <Shield size={32} />,
      title: t('services.quality.title'),
      description: t('services.quality.desc'),
      features: [t('services.quality.feature1'), t('services.quality.feature2'), t('services.quality.feature3')]
    },
    {
      icon: <Clock size={32} />,
      title: t('services.processing.title'),
      description: t('services.processing.desc'),
      features: [t('services.processing.feature1'), t('services.processing.feature2'), t('services.processing.feature3')]
    },
    {
      icon: <Calculator size={32} />,
      title: t('services.estimation.title'),
      description: t('services.estimation.desc'),
      features: [t('services.estimation.feature1'), t('services.estimation.feature2'), t('services.estimation.feature3')]
    },
    {
      icon: <Wrench size={32} />,
      title: t('services.technical.title'),
      description: t('services.technical.desc'),
      features: [t('services.technical.feature1'), t('services.technical.feature2'), t('services.technical.feature3')]
    },
    {
      icon: <Headphones size={32} />,
      title: t('services.customer.title'),
      description: t('services.customer.desc'),
      features: [t('services.customer.feature1'), t('services.customer.feature2'), t('services.customer.feature3')]
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('services.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow group">
              <div className="text-blue-800 mb-4 group-hover:text-orange-500 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-500 flex items-center">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;