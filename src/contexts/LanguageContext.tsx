import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.products': 'Products',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.company': 'Om Traders',
    'nav.tagline': 'Building Materials',
    
    // Hero
    'hero.title1': 'Quality Building',
    'hero.title2': 'Materials',
    'hero.title3': 'For Your Dreams',
    'hero.description': 'Om Traders has been serving the construction industry for over 10 years with premium quality building materials, expert consultation, and reliable delivery services.',
    'hero.getQuote': 'Get Price Now',
    'hero.viewCatalog': 'View Products',
    'hero.yearsExp': 'Years Experience',
    'hero.customers': 'Happy Customers',
    'hero.support': 'Support',
    'hero.quality': 'Premium Quality',
    'hero.certified': 'Certified Materials',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive building material solutions with expert support and reliable service to make your construction project successful.',
    'services.delivery.title': 'Delivery Service',
    'services.delivery.desc': 'Fast and reliable delivery service to your construction site with our own fleet of vehicles.',
    'services.delivery.feature1': 'Same day delivery',
    'services.delivery.feature2': 'Bulk orders',
    'services.delivery.feature3': 'Scheduled delivery',
    'services.estimation.title': 'Material Estimation',
    'services.estimation.desc': 'Expert consultation to calculate exact material requirements for your construction project.',
    'services.estimation.feature1': 'Accurate calculations',
    'services.estimation.feature2': 'Cost optimization',
    'services.estimation.feature3': 'Material planning',
    'services.technical.title': 'Technical Support',
    'services.technical.desc': 'Professional guidance on material selection and construction techniques from our experts.',
    'services.technical.feature1': 'Expert advice',
    'services.technical.feature2': 'Quality guidance',
    'services.technical.feature3': 'Best practices',
    'services.quality.title': 'Quality Assurance',
    'services.quality.desc': 'All materials are tested and certified to meet industry standards and building codes.',
    'services.quality.feature1': 'Certified materials',
    'services.quality.feature2': 'Quality testing',
    'services.quality.feature3': 'Compliance guarantee',
    'services.customer.title': '24/7 Customer Support',
    'services.customer.desc': 'Round-the-clock customer service to assist with orders, queries, and emergency requirements.',
    'services.customer.feature1': '24/7 availability',
    'services.customer.feature2': 'Emergency support',
    'services.customer.feature3': 'Order tracking',
    'services.processing.title': 'Quick Processing',
    'services.processing.desc': 'Fast order processing and preparation to keep your construction timeline on track.',
    'services.processing.feature1': 'Rapid processing',
    'services.processing.feature2': 'On-time delivery',
    'services.processing.feature3': 'Schedule adherence',
    
    // Products
    'products.title': 'Our Products',
    'products.subtitle': 'Comprehensive range of building materials from trusted brands to meet all your construction requirements.',
    'products.cement.name': 'Cement',
    'products.cement.desc': 'Premium quality cement from top brands for all construction needs.',
    'products.steel.name': 'TMT Bars',
    'products.steel.desc': 'High-grade steel bars and reinforcement materials for strong structures.',
    'products.concrete.name': 'Concrete',
    'products.concrete.desc': 'Quality bricks and blocks for walls, foundations, and construction.',
    'products.sheetsPipes.name': 'Profile Sheets & MS Pipes',
    'products.sheetsPipes.desc': 'Durable roofing profile sheets in all sizes and high-strength mild steel (MS) pipes.',
    'products.brands': 'Available Brands:',
    'products.getQuote': 'Get Price',
    'products.viewAll': 'View Products',

    // Products Page
    'productsPage.badge': 'Product Catalog',
    'productsPage.title': 'Our Building Materials',
    'productsPage.subtitle': 'Explore our trusted range of TMT bars, binding wire, cement, profile sheets, and MS pipes. Select your product and tap Get Price to receive today’s rate directly on WhatsApp.',
    'productsPage.backHome': 'Back to Home',
    'productsPage.availableSizes': 'Available Sizes:',
    'productsPage.availableTypes': 'Available Types:',
    'productsPage.getPrice': 'Get Price',
    'productsPage.sartha.desc': 'High-strength Sartha TMT bars engineered for superior earthquake resistance, flexibility, and long-lasting structural durability.',
    'productsPage.goelWire.desc': 'Durable and flexible Goel binding wire for secure reinforcement tying across residential and commercial construction sites.',
    'productsPage.goelTmt.desc': 'Certified Goel TMT steel bars offering high tensile strength, superior weldability, and reliable performance for strong foundations.',
    'productsPage.ultratech.desc': 'India’s trusted Ultratech Cement available in Normal and Premium grades for everyday masonry, plastering, slabs, columns, and heavy structural work.',
    'productsPage.acc.desc': 'Dependable ACC Cement available in Normal and Premium grades offering uniform bonding, crack resistance, and long-lasting strength.',
    'productsPage.profileSheet.desc': 'Weather-resistant color-coated galvanized roofing profile sheets available in all sizes for sheds, warehouses, garages, and residential roofing.',
    'productsPage.msPipe.desc': 'Sturdy mild steel (MS) pipes in round and square sections for fabrication, fencing, scaffolding, roofing trusses, and structural frames.',
    'productsPage.ctaTitle': 'Need Bulk Quantities or Custom Rates?',
    'productsPage.ctaSubtitle': 'Connect with us directly on WhatsApp for today’s wholesale and retail prices, or site delivery availability.',
    'productsPage.ctaButton': 'Get Price on WhatsApp',
    
    // Testimonials
    'testimonials.title': 'What Our Customers Say',
    'testimonials.subtitle': "Don't just take our word for it. Here's what our satisfied customers have to say about their experience with Om Traders.",
    'testimonials.devendra.name': 'Devendra Chaudhary',
    'testimonials.devendra.designation': 'Customer',
    'testimonials.devendra.text': "The Owner (Anshuman Nayak) is Good Guy and of Helping Nature. He helped me and rescued me from an accident in a night and provide me shelter in his house. I'm thankful for that ... I can promise that if someone like him is good at heart ❤️ , will also will be good and genuine at his services even for trading and building materials... Try it once , you will love his services...#OM_TRADERS & BUILDING MATERIALS",
    'testimonials.rajesh.name': 'Rajesh Sharma',
    'testimonials.rajesh.designation': 'Contractor',
    'testimonials.rajesh.text': 'Om Traders has been our trusted partner for over 10 years. Their material quality is excellent and delivery is always on time. Highly recommended for any construction project.',
    'testimonials.priya.name': 'Priya Patel',
    'testimonials.priya.designation': 'Architect',
    'testimonials.priya.text': 'The team at Om Traders understands our requirements perfectly. They provide expert advice on material selection and their prices are very competitive in the market.',
    'testimonials.amit.name': 'Amit Kumar',
    'testimonials.amit.designation': 'Home Builder',
    'testimonials.amit.text': 'Built my dream home with materials from Om Traders. The quality was outstanding and their technical support helped me make the right choices. Excellent service!',
    'testimonials.sunita.name': 'Sunita Devi',
    'testimonials.sunita.designation': 'Property Developer',
    'testimonials.sunita.text': 'For our large-scale projects, Om Traders consistently delivers quality materials on schedule. Their bulk pricing and reliable service make them our preferred supplier.',
    'testimonials.cta.title': 'Ready to Start Your Project?',
    'testimonials.cta.subtitle': 'Join thousands of satisfied customers who trust Om Traders for their building material needs.',
    'testimonials.cta.button': 'Get Price Today',

    // Gallery
    'gallery.title': 'Our Gallery',
    'gallery.subtitle': 'Take a look at our collection of building material products, on-site deliveries, and recent client projects.',

    // Instagram Reels
    'reels.badge': 'Instagram Reels',
    'reels.title': 'Watch Our Reels on Instagram',
    'reels.subtitle': 'Check out our latest site deliveries, material unboxings, and daily updates. Tap any reel to watch on our official Instagram page.',
    'reels.watchOnInsta': 'Watch on Instagram',
    'reels.followBtn': 'Visit @om_traders.sankara492112_',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Get in touch with us for quotes, inquiries, or any assistance with your building material requirements.',
    'contact.getInTouch': 'Get In Touch',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.address': 'Address',
    'contact.addressText': 'Parswani Road Near By Krishna Petrol Pump Mohan Complex, \nSankara (Jonk), Chhattisgarh 492112',
    'contact.hours': 'Business Hours',
    'contact.hoursWeekday': 'Monday - Sunday: 8:00 AM - 8:00 PM',
    'contact.mapTitle': 'Interactive Map',
    'contact.mapLocation': 'Location: Industrial Area, Sector 15, New Delhi',
    'contact.form.title': 'Send us a Message',
    'contact.form.name': 'Full Name',
    'contact.form.namePlaceholder': 'Your full name',
    'contact.form.phone': 'Phone Number',
    'contact.form.phonePlaceholder': 'Your phone number',
    'contact.form.email': 'Email Address',
    'contact.form.emailPlaceholder': 'Your email address',
    'contact.form.subject': 'Subject',
    'contact.form.subjectSelect': 'Select a subject',
    'contact.form.subjectQuote': 'Material Quote Request',
    'contact.form.subjectBulk': 'Bulk Order Inquiry',
    'contact.form.subjectTechnical': 'Technical Support',
    'contact.form.subjectGeneral': 'General Inquiry',
    'contact.form.message': 'Message',
    'contact.form.messagePlaceholder': 'Tell us about your requirements...',
    'contact.form.send': 'Send Mail',
    'contact.form.WPsend': 'Send Message',
    
    // Footer
    'footer.description': 'Your trusted partner for quality building materials. Serving the construction industry with excellence for over 10 years.',
    'footer.quickLinks': 'Quick Links',
    'footer.products': 'Our Products',
    'footer.contactInfo': 'Contact Info',
    'footer.copyright': '© 2025 Om Traders. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.refund': 'Refund Policy'
  },
  hi: {
    // Navbar
    'nav.home': 'होम',
    'nav.services': 'सेवाएं',
    'nav.products': 'उत्पाद',
    'nav.testimonials': 'प्रशंसापत्र',
    'nav.contact': 'संपर्क',
    'nav.company': 'ओम ट्रेडर्स',
    'nav.tagline': 'निर्माण सामग्री',
    
    // Hero
    'hero.title1': 'गुणवत्तापूर्ण निर्माण',
    'hero.title2': 'सामग्री',
    'hero.title3': 'आपके सपनों के लिए',
    'hero.description': 'ओम ट्रेडर्स 10 से अधिक वर्षों से प्रीमियम गुणवत्ता निर्माण सामग्री, विशेषज्ञ परामर्श और विश्वसनीय डिलीवरी सेवाओं के साथ निर्माण उद्योग की सेवा कर रहा है।',
    'hero.getQuote': 'कीमत जानें',
    'hero.viewCatalog': 'उत्पाद देखें',
    'hero.yearsExp': 'वर्षों का अनुभव',
    'hero.customers': 'खुश ग्राहक',
    'hero.support': 'सहायता',
    'hero.quality': 'प्रीमियम गुणवत्ता',
    'hero.certified': 'प्रमाणित सामग्री',
    
    // Services
    'services.title': 'हमारी सेवाएं',
    'services.subtitle': 'आपकी निर्माण परियोजना को सफल बनाने के लिए विशेषज्ञ सहायता और विश्वसनीय सेवा के साथ व्यापक निर्माण सामग्री समाधान।',
    'services.delivery.title': 'डिलीवरी सेवा',
    'services.delivery.desc': 'हमारे अपने वाहनों के बेड़े के साथ आपकी निर्माण साइट पर तेज़ और विश्वसनीय डिलीवरी सेवा।',
    'services.delivery.feature1': 'उसी दिन डिलीवरी',
    'services.delivery.feature2': 'बल्क ऑर्डर',
    'services.delivery.feature3': 'निर्धारित डिलीवरी',
    'services.estimation.title': 'सामग्री अनुमान',
    'services.estimation.desc': 'आपकी निर्माण परियोजना के लिए सटीक सामग्री आवश्यकताओं की गणना के लिए विशेषज्ञ परामर्श।',
    'services.estimation.feature1': 'सटीक गणना',
    'services.estimation.feature2': 'लागत अनुकूलन',
    'services.estimation.feature3': 'सामग्री योजना',
    'services.technical.title': 'तकनीकी सहायता',
    'services.technical.desc': 'हमारे विशेषज्ञों से सामग्री चयन और निर्माण तकनीकों पर पेशेवर मार्गदर्शन।',
    'services.technical.feature1': 'विशेषज्ञ सलाह',
    'services.technical.feature2': 'गुणवत्ता मार्गदर्शन',
    'services.technical.feature3': 'सर्वोत्तम प्रथाएं',
    'services.quality.title': 'गुणवत्ता आश्वासन',
    'services.quality.desc': 'सभी सामग्री का परीक्षण किया जाता है और उद्योग मानकों और भवन कोड को पूरा करने के लिए प्रमाणित किया जाता है।',
    'services.quality.feature1': 'प्रमाणित सामग्री',
    'services.quality.feature2': 'गुणवत्ता परीक्षण',
    'services.quality.feature3': 'अनुपालन गारंटी',
    'services.customer.title': '24/7 ग्राहक सहायता',
    'services.customer.desc': 'ऑर्डर, प्रश्न और आपातकालीन आवश्यकताओं में सहायता के लिए चौबीसों घंटे ग्राहक सेवा।',
    'services.customer.feature1': '24/7 उपलब्धता',
    'services.customer.feature2': 'आपातकालीन सहायता',
    'services.customer.feature3': 'ऑर्डर ट्रैकिंग',
    'services.processing.title': 'त्वरित प्रसंस्करण',
    'services.processing.desc': 'आपकी निर्माण समयसीमा को ट्रैक पर रखने के लिए तेज़ ऑर्डर प्रसंस्करण और तैयारी।',
    'services.processing.feature1': 'तीव्र प्रसंस्करण',
    'services.processing.feature2': 'समय पर डिलीवरी',
    'services.processing.feature3': 'अनुसूची पालन',
    
    // Products
    'products.title': 'हमारे उत्पाद',
    'products.subtitle': 'आपकी सभी निर्माण आवश्यकताओं को पूरा करने के लिए विश्वसनीय ब्रांडों से निर्माण सामग्री की व्यापक श्रृंखला।',
    'products.cement.name': 'सीमेंट',
    'products.cement.desc': 'सभी निर्माण आवश्यकताओं के लिए शीर्ष ब्रांडों से प्रीमियम गुणवत्ता सीमेंट।',
    'products.steel.name': 'TMT बार',
    'products.steel.desc': 'मजबूत संरचनाओं के लिए उच्च-ग्रेड स्टील बार और सुदृढीकरण सामग्री।',
    'products.concrete.name': 'कंक्रीट',
    'products.concrete.desc': 'दीवारों, नींव और निर्माण के लिए गुणवत्तापूर्ण कंक्रीट, ईंट और ब्लॉक।',
    'products.sheetsPipes.name': 'प्रोफाइल शीट और MS पाइप',
    'products.sheetsPipes.desc': 'सभी साइज़ में टिकाऊ रूफिंग प्रोफाइल शीट और मजबूत माइल्ड स्टील (MS) पाइप।',
    'products.brands': 'उपलब्ध ब्रांड:',
    'products.getQuote': 'कीमत जानें',
    'products.viewAll': 'उत्पाद देखें',

    // Products Page
    'productsPage.badge': 'उत्पाद सूची',
    'productsPage.title': 'हमारी निर्माण सामग्री',
    'productsPage.subtitle': 'टीएमटी बार, बाइंडिंग वायर, सीमेंट, प्रोफाइल शीट और एमएस पाइप की हमारी विश्वसनीय श्रृंखला देखें। अपना उत्पाद चुनें और व्हाट्सएप पर आज की कीमत जानने के लिए "कीमत जानें" दबाएं।',
    'productsPage.backHome': 'होम पर वापस जाएं',
    'productsPage.availableSizes': 'उपलब्ध साइज़:',
    'productsPage.availableTypes': 'उपलब्ध प्रकार:',
    'productsPage.getPrice': 'कीमत जानें',
    'productsPage.sartha.desc': 'बेहतर भूकंप प्रतिरोध, लचीलेपन और टिकाऊ मजबूती के लिए निर्मित उच्च गुणवत्ता वाले सार्था टीएमटी बार।',
    'productsPage.goelWire.desc': 'आवासीय और व्यावसायिक निर्माण स्थलों पर मजबूत बांधने के लिए टिकाऊ और लचीला गोयल बाइंडिंग वायर।',
    'productsPage.goelTmt.desc': 'मजबूत नींव और बेहतरीन प्रदर्शन के लिए उच्च तन्यता शक्ति वाले प्रमाणित गोयल टीएमटी स्टील बार।',
    'productsPage.ultratech.desc': 'दैनिक चिनाई, प्लास्टर और मजबूत स्लैब, कॉलम व बीम निर्माण के लिए सामान्य (Normal) और प्रीमियम (Premium) दोनों विकल्पों में उपलब्ध अल्ट्राटेक सीमेंट।',
    'productsPage.acc.desc': 'मजबूत पकड़, एकसमान फिनिशिंग और नमी से सुरक्षा के लिए सामान्य (Normal) और प्रीमियम (Premium) दोनों विकल्पों में उपलब्ध भरोसेमंद ACC सीमेंट।',
    'productsPage.profileSheet.desc': 'शेड, गोदाम, गैराज और छत निर्माण के लिए सभी साइज़ में उपलब्ध टिकाऊ और मौसम-रोधी प्रोफाइल शीट।',
    'productsPage.msPipe.desc': 'फैब्रिकेशन, फेंसिंग, मचान और मजबूत स्ट्रक्चरल फ्रेम के लिए गोल और चौकोर आकार में मजबूत MS पाइप।',
    'productsPage.ctaTitle': 'बल्क ऑर्डर या आज का रेट जानना है?',
    'productsPage.ctaSubtitle': 'आज के थोक और खुदरा भाव तथा साइट डिलीवरी की जानकारी के लिए सीधे व्हाट्सएप पर संपर्क करें।',
    'productsPage.ctaButton': 'व्हाट्सएप पर कीमत जानें',
    
    // Testimonials
    'testimonials.title': 'हमारे ग्राहक क्या कहते हैं',
    'testimonials.subtitle': 'केवल हमारी बात न मानें। यहाँ हमारे संतुष्ट ग्राहकों का ओम ट्रेडर्स के साथ अपने अनुभव के बारे में कहना है।',
    'testimonials.devendra.name': 'देवेंद्र चौधरी',
    'testimonials.devendra.designation': 'ग्राहक',
    'testimonials.devendra.text': "The Owner (Anshuman Nayak) is Good Guy and of Helping Nature. He helped me and rescued me from an accident in a night and provide me shelter in his house. I'm thankful for that ... I can promise that if someone like him is good at heart ❤️ , will also will be good and genuine at his services even for trading and building materials... Try it once , you will love his services...#OM_TRADERS & BUILDING MATERIALS",
    'testimonials.rajesh.name': 'राजेश शर्मा',
    'testimonials.rajesh.designation': 'ठेकेदार',
    'testimonials.rajesh.text': 'ओम ट्रेडर्स 10 से अधिक वर्षों से हमारा विश्वसनीय साझीदार रहा है। उनकी सामग्री की गुणवत्ता उत्कृष्ट है और डिलीवरी हमेशा समय पर होती है। किसी भी निर्माण परियोजना के लिए अत्यधिक अनुशंसित।',
    'testimonials.priya.name': 'प्रिया पटेल',
    'testimonials.priya.designation': 'आर्किटेक्ट',
    'testimonials.priya.text': 'ओम ट्रेडर्स की टीम हमारी आवश्यकताओं को पूरी तरह समझती है। वे सामग्री चयन पर विशेषज्ञ सलाह प्रदान करते हैं और उनकी कीमतें बाजार में बहुत प्रतिस्पर्धी हैं।',
    'testimonials.amit.name': 'अमित कुमार',
    'testimonials.amit.designation': 'गृह निर्माता',
    'testimonials.amit.text': 'ओम ट्रेडर्स की सामग्री से अपना सपनों का घर बनाया। गुणवत्ता उत्कृष्ट थी और उनकी तकनीकी सहायता ने मुझे सही विकल्प बनाने में मदद की। उत्कृष्ट सेवा!',
    'testimonials.sunita.name': 'सुनीता देवी',
    'testimonials.sunita.designation': 'संपत्ति डेवलपर',
    'testimonials.sunita.text': 'हमारी बड़े पैमाने की परियोजनाओं के लिए, ओम ट्रेडर्स लगातार समय पर गुणवत्तापूर्ण सामग्री प्रदान करता है। उनकी बल्क प्राइसिंग और विश्वसनीय सेवा उन्हें हमारा पसंदीदा आपूर्तिकर्ता बनाती है।',
    'testimonials.cta.title': 'अपनी परियोजना शुरू करने के लिए तैयार हैं?',
    'testimonials.cta.subtitle': 'हजारों संतुष्ट ग्राहकों में शामिल हों जो अपनी निर्माण सामग्री की जरूरतों के लिए ओम ट्रेडर्स पर भरोसा करते हैं।',
    'testimonials.cta.button': 'आज ही कीमत जानें',

    // Gallery
    'gallery.title': 'गैलरी',
    'gallery.subtitle': 'निर्माण सामग्री उत्पादों, ऑन-साइट डिलीवरी और हाल ही के क्लाइंट प्रोजेक्ट्स के हमारे संग्रह पर एक नज़र डालें',

    // Instagram Reels
    'reels.badge': 'इंस्टाग्राम रील्स',
    'reels.title': 'इंस्टाग्राम पर हमारी रील्स देखें',
    'reels.subtitle': 'हमारी नवीनतम साइट डिलीवरी, स्टॉक अपडेट और प्रोजेक्ट रील्स देखें। इंस्टाग्राम पर देखने के लिए किसी भी रील पर क्लिक करें।',
    'reels.watchOnInsta': 'इंस्टाग्राम पर देखें',
    'reels.followBtn': '@om_traders.sankara492112_ पर जाएं',
    
    // Contact
    'contact.title': 'संपर्क करें',
    'contact.subtitle': 'कोटेशन, पूछताछ, या आपकी निर्माण सामग्री आवश्यकताओं के साथ किसी भी सहायता के लिए हमसे संपर्क करें।',
    'contact.getInTouch': 'संपर्क में रहें',
    'contact.phone': 'फोन',
    'contact.email': 'ईमेल',
    'contact.address': 'पता',
    'contact.addressText': 'परसवानी रोड कृष्णा पेट्रोल पंप के पास मोहन कॉम्प्लेक्स, \nसांकरा (जोंक), छत्तीसगढ़ 492112',
    'contact.hours': 'व्यावसायिक समय',
    'contact.hoursWeekday': 'सोमवार - रविवार: सुबह 8:00 - शाम 8:00',
    'contact.mapTitle': 'इंटरैक्टिव मैप',
    'contact.mapLocation': 'स्थान: औद्योगिक क्षेत्र, सेक्टर 15, नई दिल्ली',
    'contact.form.title': 'हमें संदेश भेजें',
    'contact.form.name': 'पूरा नाम',
    'contact.form.namePlaceholder': 'आपका पूरा नाम',
    'contact.form.phone': 'फोन नंबर',
    'contact.form.phonePlaceholder': 'आपका फोन नंबर',
    'contact.form.email': 'ईमेल पता',
    'contact.form.emailPlaceholder': 'आपका ईमेल पता',
    'contact.form.subject': 'विषय',
    'contact.form.subjectSelect': 'एक विषय चुनें',
    'contact.form.subjectQuote': 'सामग्री कोटेशन अनुरोध',
    'contact.form.subjectBulk': 'बल्क ऑर्डर पूछताछ',
    'contact.form.subjectTechnical': 'तकनीकी सहायता',
    'contact.form.subjectGeneral': 'सामान्य पूछताछ',
    'contact.form.message': 'संदेश',
    'contact.form.messagePlaceholder': 'हमें अपनी आवश्यकताओं के बारे में बताएं...',
    'contact.form.send': 'मेल भेजें',
    'contact.form.WPsend': 'संदेश भेजें',
    
    // Footer
    'footer.description': 'गुणवत्तापूर्ण निर्माण सामग्री के लिए आपका विश्वसनीय साझीदार। 10 से अधिक वर्षों से उत्कृष्टता के साथ निर्माण उद्योग की सेवा कर रहे हैं।',
    'footer.quickLinks': 'त्वरित लिंक',
    'footer.products': 'हमारे उत्पाद',
    'footer.contactInfo': 'संपर्क जानकारी',
    'footer.copyright': '© 2025 ओम ट्रेडर्स। सभी अधिकार सुरक्षित।',
    'footer.privacy': 'गोपनीयता नीति',
    'footer.terms': 'सेवा की शर्तें',
    'footer.refund': 'रिफंड नीति'
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};