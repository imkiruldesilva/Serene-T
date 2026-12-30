export const WHATSAPP_BASE = 'https://wa.me/94770121900';

export function buildWhatsAppUrl(message) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export function formatBookingWhatsAppMessage(booking) {
  const lines = [
    '*SERENE SRILANKA TOURS - NEW BOOKING INQUIRY*',
    '-----------------------------------------',
    `*Full Name:* ${booking.fullName}`,
    `*Email:* ${booking.email}`,
    `*WhatsApp / Phone:* ${booking.phone}`,
    `*Country:* ${booking.country}`,
    `*Selected Tour:* ${booking.selectedTour}`,
    `*Guests:* ${booking.adults} Adult(s)${Number(booking.children) > 0 ? `, ${booking.children} Child(ren)` : ''}`,
    `*Arrival Date:* ${booking.arrivalDate}`,
    `*Departure Date:* ${booking.departureDate}`,
    `*Duration:* ${booking.days} Days / ${booking.nights} Nights`,
  ];

  if (booking.requirements && booking.requirements.trim()) {
    lines.push(`*Additional Requirements:* ${booking.requirements.trim()}`);
  }

  lines.push('-----------------------------------------');
  lines.push('Please confirm availability and share a tailored itinerary quote. Thank you!');

  return lines.join('\n');
}

export function formatContactWhatsAppMessage(contact) {
  return [
    '*SERENE SRILANKA TOURS - WEBSITE INQUIRY*',
    '-----------------------------------------',
    `*Name:* ${contact.name}`,
    `*Email:* ${contact.email}`,
    `*Phone:* ${contact.phone}`,
    `*Subject:* ${contact.subject}`,
    `*Message:* ${contact.message}`,
    '-----------------------------------------',
  ].join('\n');
}
