import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const targetPhone = '917000485141';
      const rawMessage = [
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        `*Subject:* ${subject}`,
        `*Message:* ${message}`
      ].join('\n');
      const whatsappLink = `https://wa.me/${targetPhone}?text=${encodeURIComponent(rawMessage)}`;
      window.open(whatsappLink, '_blank', 'noopener,noreferrer');

      // Clear form
      setName('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (error) {
      console.error('Error:', error);
      alert('Unable to open WhatsApp. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('contact.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.getInTouch')}</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-800 text-white p-3 rounded-lg">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{t('contact.phone')}</h4>
                  <p><a href="tel:+917000496759" className="text-gray-600">+91 70004 96759</a></p>
                  <a href="tel:+918223917549" className="text-gray-600">+91 82239 17549</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-800 text-white p-3 rounded-lg">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{t('contact.email')}</h4>
                  <p><a href="mailto:omtraders.sankara@gmail.com" className="text-gray-600">omtraders.sankara@gmail.com</a></p>
                  <a href="mailto:omtraders.492112@gmail.com">omtraders.492112@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-800 text-white p-3 rounded-lg">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{t('contact.address')}</h4>
                  <p className="text-gray-600 whitespace-pre-line">
                    {t('contact.addressText')}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-800 text-white p-3 rounded-lg">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{t('contact.hours')}</h4>
                  <p className="text-gray-600">{t('contact.hoursWeekday')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.form.title')}</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.name')}</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('contact.form.namePlaceholder')} value={name} onChange={(e) => setName(e.target.value)} required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.phone')}</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('contact.form.phonePlaceholder')} value={phone} onChange={(e) => setPhone(e.target.value)} required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.subject')}</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" value={subject} onChange={(e) => setSubject(e.target.value)} required>
                  <option value="" disabled>{t('contact.form.subjectSelect')}</option>
                  <option>{t('contact.form.subjectQuote')}</option>
                  <option>{t('contact.form.subjectBulk')}</option>
                  <option>{t('contact.form.subjectTechnical')}</option>
                  <option>{t('contact.form.subjectGeneral')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.message')}</label>
                <textarea 
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={t('contact.form.messagePlaceholder')} value={message} onChange={(e) => setMessage(e.target.value)} required
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-green-700 hover:bg-blue-900 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center">
                {t('contact.form.WPsend')}
                <MessageCircle size={20} className="ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;