const WHATSAPP_PHONE = '917000496759';

export const openWhatsAppMessage = (message) => {
  const whatsappLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

  window.open(whatsappLink, '_blank', 'noopener,noreferrer');
};

export const openWhatsAppQuote = (itemName) => {
  const message = itemName
    ? `Hello, I would like to get the price for ${itemName}.`
    : 'Hello, I would like to get the latest price details.';
  openWhatsAppMessage(message);
};
