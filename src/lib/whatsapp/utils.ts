/**
 * Utilidades para integración con WhatsApp
 */

interface WhatsAppParams {
  phone: string;
  name: string;
  product: string;
  price: number;
  location: string;
}

export function formatWhatsAppNumber(phone: string): string {
  // Eliminar todo lo que no sea número
  let cleaned = phone.replace(/\D/g, '');

  // Si empieza con 0, quitarlo (ej: 0299... -> 299...)
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }

  // Si no tiene el código de país 54, agregarlo
  if (!cleaned.startsWith('54')) {
    cleaned = '549' + cleaned;
  } else if (cleaned.startsWith('54') && !cleaned.startsWith('549')) {
    // Si tiene 54 pero no el 9 de celular para Argentina
    cleaned = '549' + cleaned.substring(2);
  }

  return cleaned;
}

export function generateWhatsAppQuoteLink({
  phone,
  name,
  product,
  price,
  location
}: WhatsAppParams): string {
  const formattedPhone = formatWhatsAppNumber(phone);
  
  const message = `Hola *${name}*,

Te paso la cotización solicitada para:

👉 *${product.toUpperCase()}*

*Precio final:* $ ${price.toLocaleString('es-AR', { minimumFractionDigits: 0 })}

*Incluye:*
• Producto
• Logística a *${location.toUpperCase()}*

*Condiciones:*
• Sujeto a disponibilidad
• Validez: 7 días

Quedo atento a cualquier consulta.

*Arpan Sur*`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
}
