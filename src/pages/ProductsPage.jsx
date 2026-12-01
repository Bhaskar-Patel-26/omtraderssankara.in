import { useState } from 'react';
import { ArrowLeft, Layers, MessageCircle, PackageCheck, Ruler } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { openWhatsAppQuote } from '../utils/whatsapp';
import TMT from '../assets/TMT.png';
import Cement from '../assets/Cement.png';
import BindingWire from '../assets/BindingWire.png';
import ProfileSheet from '../assets/ProfileSheet.png';
import MSPipe from '../assets/MSPipe.png';

const TMT_SIZES = ['8mm', '10mm', '12mm', '16mm'];
const CEMENT_TYPES = ['Normal', 'Premium'];

const ProductsPage = ({ onBackHome }) => {
  const { t } = useLanguage();
  const [selectedOptions, setSelectedOptions] = useState({
    'sartha-tmt': '8mm',
    'goel-tmt': '8mm',
    'ultratech-cement': 'Normal',
    'acc-cement': 'Normal',
  });

  const handleOptionSelect = (productId, option) => {
    setSelectedOptions((prev) => ({ ...prev, [productId]: option }));
  };

  const products = [
    {
      id: 'sartha-tmt',
      name: 'Sartha TMT',
      category: 'TMT Bars',
      image: TMT,
      description: t('productsPage.sartha.desc'),
      optionLabel: t('productsPage.availableSizes'),
      optionType: 'size',
      options: TMT_SIZES,
      whatsappLabel: `Sartha TMT (${selectedOptions['sartha-tmt']})`,
    },
    {
      id: 'goel-tmt',
      name: 'Goel TMT',
      category: 'TMT Bars',
      image: TMT,
      description: t('productsPage.goelTmt.desc'),
      optionLabel: t('productsPage.availableSizes'),
      optionType: 'size',
      options: TMT_SIZES,
      whatsappLabel: `Goel TMT (${selectedOptions['goel-tmt']})`,
    },
    {
      id: 'ultratech-cement',
      name: 'Ultratech Cement',
      category: 'Cement',
      image: Cement,
      description: t('productsPage.ultratech.desc'),
      optionLabel: t('productsPage.availableTypes'),
      optionType: 'type',
      options: CEMENT_TYPES,
      whatsappLabel: `Ultratech Cement (${selectedOptions['ultratech-cement']})`,
    },
    {
      id: 'acc-cement',
      name: 'ACC Cement',
      category: 'Cement',
      image: Cement,
      description: t('productsPage.acc.desc'),
      optionLabel: t('productsPage.availableTypes'),
      optionType: 'type',
      options: CEMENT_TYPES,
      whatsappLabel: `ACC Cement (${selectedOptions['acc-cement']})`,
    },
    {
      id: 'profile-sheet-all-size',
      name: 'Profile Sheet (All Sizes)',
      category: 'Roofing Sheets',
      image: ProfileSheet,
      description: t('productsPage.profileSheet.desc'),
      whatsappLabel: 'Profile Sheet (All Sizes)',
    },
    {
      id: 'ms-pipe',
      name: 'MS Pipe',
      category: 'Pipes & Steel',
      image: MSPipe,
      description: t('productsPage.msPipe.desc'),
      whatsappLabel: 'MS Pipe',
    },
    {
      id: 'goel-binding-wire',
      name: 'Goel Binding Wire',
      category: 'Binding Wire',
      image: BindingWire,
      description: t('productsPage.goelWire.desc'),
      whatsappLabel: 'Goel Binding Wire',
    },
  ];

  return (
    <main className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center text-blue-800 hover:text-blue-950 font-semibold mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" />
          {t('productsPage.backHome')}
        </button>

        <div className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            {t('productsPage.badge')}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('productsPage.title')}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {t('productsPage.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow flex flex-col sm:flex-row border border-gray-100"
            >
              <div className="sm:w-52 h-56 sm:h-auto shrink-0 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center text-xs font-semibold uppercase tracking-wide bg-blue-50 text-blue-800 px-3 py-1 rounded-full">
                      <PackageCheck size={14} className="mr-1.5" />
                      {product.category}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {product.description}
                  </p>

                  {product.options && (
                    <div className="mb-5">
                      <div className="flex items-center text-sm font-semibold text-gray-800 mb-2">
                        {product.optionType === 'type' ? (
                          <Layers size={15} className="mr-1.5 text-orange-500" />
                        ) : (
                          <Ruler size={15} className="mr-1.5 text-orange-500" />
                        )}
                        {product.optionLabel}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {product.options.map((option) => {
                          const isSelected = selectedOptions[product.id] === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => handleOptionSelect(product.id, option)}
                              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-colors ${
                                isSelected
                                  ? 'bg-blue-800 text-white border-blue-800'
                                  : 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openWhatsAppQuote(product.whatsappLabel)}
                  className="w-full mt-2 bg-green-700 hover:bg-green-800 text-white py-3 px-5 rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
                >
                  <MessageCircle size={18} className="mr-2" />
                  {t('productsPage.getPrice')}
                  {product.options ? ` (${selectedOptions[product.id]})` : ''}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-800 text-white rounded-2xl p-8 md:p-12 text-center shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            {t('productsPage.ctaTitle')}
          </h3>
          <p className="text-blue-100 max-w-2xl mx-auto mb-6">
            {t('productsPage.ctaSubtitle')}
          </p>
          <button
            type="button"
            onClick={() => openWhatsAppQuote()}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold inline-flex items-center transition-colors"
          >
            <MessageCircle size={20} className="mr-2" />
            {t('productsPage.ctaButton')}
          </button>
        </div>
      </div>
    </main>
  );
};

export default ProductsPage;
