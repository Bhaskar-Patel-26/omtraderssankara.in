import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Cement from "../assets/Cement.png";
import TMT from "../assets/TMT.png";
import Concrete from "../assets/Concrete.png";
import ProfileSheet from "../assets/ProfileSheet.png";
import { openWhatsAppQuote } from '../utils/whatsapp';

const Products = ({ onViewProducts }) => {
  const { t } = useLanguage();

  const products = [
    {
      name: t('products.cement.name'),
      image: Cement,
      description: t('products.cement.desc'),
      brands: ["Ultratech (Normal & Premium)", "ACC (Normal & Premium)"]
    },
    {
      name: t('products.steel.name'),
      image: TMT,
      description: t('products.steel.desc'),
      brands: ["GOEL TMT", "Sartha TMT"]
    },
    {
      name: t('products.sheetsPipes.name'),
      image: ProfileSheet,
      description: t('products.sheetsPipes.desc'),
      brands: ["Profile Sheet", "MS Pipe"]
    },
    {
      name: t('products.concrete.name'),
      image: Concrete,
      description: t('products.concrete.desc'),
      brands: ["Concrete", "Bricks"]
    },
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('products.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group flex flex-col h-full">
              <div className="h-48 shrink-0 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="space-y-2 mb-5">
                  <h4 className="font-semibold text-gray-900">{t('products.brands')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.brands.map((brand, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
                <button onClick={() => openWhatsAppQuote(product.name)} className="w-full mt-auto bg-blue-800 hover:bg-blue-900 text-white py-2.5 rounded-lg font-semibold transition-colors">
                  {t('products.getQuote')}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            type="button"
            onClick={onViewProducts}
            className="inline-flex items-center bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors group"
          >
            {t('products.viewAll')}
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;