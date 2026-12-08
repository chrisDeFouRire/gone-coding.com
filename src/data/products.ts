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
    description: 'Agentless TLS auditing. Type a domain and get every certificate across its hosts, from Certificate Transparency and live handshakes.',
  },
  {
    name: 'QCReady',
    url: 'https://qcready.com',
    hostname: 'qcready.com',
    color: '#22c55e',
    description: 'Post-quantum TLS, both ends. Test whether your servers negotiate ML-KEM, and measure how many of your real visitors\' browsers do.',
  },
  {
    name: 'SSLCalendar',
    url: 'https://sslcalendar.com',
    hostname: 'sslcalendar.com',
    color: '#3b82f6',
    description: 'Certificate expiry in the calendar you already use. A feed of the certificates actually serving traffic, found through Certificate Transparency.',
  },
  {
    name: 'quickS3',
    url: 'https://quicks3.com',
    hostname: 'quicks3.com',
    color: '#a855f7',
    description: 'S3 file sharing for teams, customers and AI agents. Role-scoped access to your existing buckets, over a web UI or MCP, with no IAM users or keys.',
  },
  {
    name: 'HappySouls',
    url: 'https://happysouls.app',
    hostname: 'happysouls.app',
    color: '#f43f5e',
    description: 'Preserve a life story. AI-guided voice interviews that become written chapters, a timeline, and recordings in the speaker\'s own voice.',
  },
];
