export const COMPANY = {
  name: 'DV PRIME IMPEX',
  businessType: 'Exporter & Supplier of Agricultural Products',
  location: 'Junagadh, Gujarat, India',
  tagline: 'BRINGING NATURE TO THE WORLD.',
  email: 'dvprimeimpex@gmail.com',
  phoneDisplay: '+91 7211170733',
  whatsappNumber: '917211170733',
  aboutSummary:
    'DV PRIME IMPEX is an India-based export company focused on supplying quality agricultural products to international markets. We aim to build reliable, long-term relationships with global buyers by providing quality products, competitive pricing and dependable service.',
  mission:
    "Our mission is to connect India's agricultural excellence with international markets through quality products and dependable export services.",
  logoPath: '/assets/images/brand/dv-prime-impex-logo.png',
  catalogueDownloadPath: '/downloads/DV-PRIME-IMPEX-Product-Catalogue.html',
  social: {
    instagram:
      'https://www.instagram.com/dvprimeimpex?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==',
    linkedin: 'https://www.linkedin.com/company/dv-prime-impex/home/',
    facebook: 'https://www.facebook.com/profile.php?id=61592648735549',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
