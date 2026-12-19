const env = import.meta.env || {};

/**
 * Centralized non-secret application configuration for MP Organics.
 * Private credentials must never be placed here or in VITE_* variables.
 */
const siteConfig = {
  siteName: 'MP Organics',
  defaultTitle: 'MP Organics — Agricultural & Organic Products | Theni, Madathukulam & Udumalaipet',
  defaultDescription:
    'MP Organics in Anaimalayanpatti, Theni supplies botanical growth promoters, seaweed bio-stimulants, and Bio Energy for farmers near Theni, Madathukulam, and Udumalaipet, Tamil Nadu.',
  siteUrl: (env.VITE_SITE_URL || '').replace(/\/$/, ''),
  enquiry: {
    endpoint: (env.VITE_ENQUIRY_ENDPOINT || '').trim(),
    accessKey: (env.VITE_ENQUIRY_ACCESS_KEY || '').trim(),
    timeoutMs: 15000,
  },
  products: {
    defaultCategory: 'General',
    defaultSortOrder: 999,
  },
  videos: {
    maxDisplayed: 3,
    placeholderPlaylistId: 'ADD_YOUTUBE_PLAYLIST_ID',
  },
  palette: {
    cream: '#F8F4E3',
    forestGreen: '#224229',
    coral: '#FF6F61',
    white: '#FFFFFF',
    darkText: '#252A24',
  },
};

export default siteConfig;
