export interface Product {
  name: string;
  url: string;
  hostname: string;
  color: string;
  description: string;
}

/**
 * Single source of truth for the product list.
 * Used by the home page listing, the ticker and the Organization JSON-LD.
 * Keep the README table in sync when this changes.
 */
export const products: Product[] = [
  {
    name: 'SSLBoard',
    url: 'https://sslboard.com',
    hostname: 'sslboard.com',
    color: '#f59e0b',
    description: 'Agentless TLS auditing. Type a domain and get a full certificate and security report in minutes. No agents, no account.',
  },
  {
    name: 'QCReady',
    url: 'https://qcready.com',
    hostname: 'qcready.com',
    color: '#22c55e',
    description: 'Ready for post-quantum TLS? Check in seconds whether your servers support quantum-safe key exchange.',
  },
  {
    name: 'SSLCalendar',
    url: 'https://sslcalendar.com',
    hostname: 'sslcalendar.com',
    color: '#3b82f6',
    description: 'Never miss a certificate expiration again. A clear calendar view of your SSL landscape.',
  },
  {
    name: 'quickS3',
    url: 'https://quicks3.com',
    hostname: 'quicks3.com',
    color: '#a855f7',
    description: 'Easy S3 access for teams. Browse, upload, and download files without sharing admin credentials.',
  },
  {
    name: 'HappySouls',
    url: 'https://happysouls.app',
    hostname: 'happysouls.app',
    color: '#f43f5e',
    description: 'Preserve your life story. AI-guided interviews that turn memories into written chapters, recordings, and a printable book.',
  },
];
