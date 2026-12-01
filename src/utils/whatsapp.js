const WHATSAPP_PHONE = '917000485141';

export const openWhatsAppQuote = (itemName) => {
  const message = itemName
    ? `Hello, I would like to get the price for ${itemName}.`
    : 'Hello, I would like to get the latest price details.';
  const whatsappLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

  window.open(whatsappLink, '_blank', 'noopener,noreferrer');
};
