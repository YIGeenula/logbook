export const SITE = {
  name: 'LogBook',
  url: 'https://logbook-phi-eight.vercel.app',
  // REPLACE with a mailbox you own (or set PUBLIC_CONTACT_EMAIL in Vercel)
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'yigeenula@gmail.com',
};
export const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[\/\s]+/g, '-').replace(/[^a-z0-9-]/g, '');
