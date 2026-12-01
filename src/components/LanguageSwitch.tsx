import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitch = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      <div className="flex bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            language === 'en'
              ? 'bg-white text-blue-800 shadow-sm'
              : 'text-gray-600 hover:text-blue-800'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLanguage('hi')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            language === 'hi'
              ? 'bg-white text-blue-800 shadow-sm'
              : 'text-gray-600 hover:text-blue-800'
          }`}
        >
          हिं
        </button>
      </div>
    </div>
  );
};

export default LanguageSwitch;