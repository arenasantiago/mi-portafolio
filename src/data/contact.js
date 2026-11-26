// Canales de contacto centralizados de Santiago Arenas.
// Modificar aquí actualiza automáticamente Hero, Servicios, Contacto y Footer.

export const CONTACT = {
  whatsappNumber: '573104356531',
  whatsappDisplay: '+57 310 435 6531',
  email: 'arenas4545a@gmail.com',
  github: 'https://github.com/arenasantiago',
  linkedin: 'https://www.linkedin.com/in/santiago-arenas-holguin/',
  instagram: 'https://www.instagram.com/arenasantiago.dev/',
  instagramHandle: '@arenasantiago.dev',
  location: 'Medellín, Colombia · Trabajo remoto global',
  domain: 'arenasantiago.dev',
};

export function getWhatsAppUrl(
  message = 'Hola Santiago, vi arenasantiago.dev y me gustaría conversar sobre un proyecto.'
) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
