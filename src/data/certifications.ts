export interface CertificationItem {
  id: string;
  name: string;
  subtitle: string;
  logoSrc: string;
  alt: string;
  darkBg?: boolean;
}

export const DEFAULT_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gst',
    name: 'GST Registration',
    subtitle: 'Goods & Services Tax',
    logoSrc: '/assets/images/certifications/gst-official.png',
    alt: 'Official Goods and Services Tax (GST) Council India Logo',
  },
  {
    id: 'iec',
    name: 'IEC Code',
    subtitle: 'DGFT, Govt. of India',
    logoSrc: '/assets/images/certifications/dgft-iec.png',
    alt: 'Official Directorate General of Foreign Trade (DGFT) IEC Logo',
    darkBg: true,
  },
  {
    id: 'apeda',
    name: 'APEDA',
    subtitle: 'Agri Export Authority',
    logoSrc: '/assets/images/certifications/apeda-uxdt.jpg',
    alt: 'Official APEDA (Agricultural and Processed Food Products Export Development Authority) Logo',
  },
  {
    id: 'spices-board',
    name: 'Spices Board',
    subtitle: 'Spices Board India',
    logoSrc: '/assets/images/certifications/spices-board.jpg',
    alt: 'Official Spices Board India, Ministry of Commerce & Industry Logo',
  },
  {
    id: 'fssai',
    name: 'FSSAI',
    subtitle: 'Food Safety Authority',
    logoSrc: '/assets/images/certifications/fssai.png',
    alt: 'Official FSSAI (Food Safety and Standards Authority of India) Logo',
  },
  {
    id: 'plexconcil',
    name: 'PLEXCONCIL',
    subtitle: 'Export Promotion Council',
    logoSrc: '/assets/images/certifications/plexconcil-official.png',
    alt: 'Official PLEXCONCIL (The Plastics Export Promotion Council) Logo',
  },
];
