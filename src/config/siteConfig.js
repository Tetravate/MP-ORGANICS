/**
 * Centralized non-secret application configuration for MP Organics.
 * Private credentials must never be placed here or in VITE_* variables.
 */
const siteConfig = {
  siteName: 'MP Organics',
  defaultTitle: 'MP Organics — Natural & Organic Products',
  defaultDescription:
    'MP Organics offers natural and organic products for households, retailers, and trade buyers.',
  siteUrl: (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, ''),
  enquiry: {
    endpoint: (import.meta.env.VITE_ENQUIRY_ENDPOINT || '').trim(),
    accessKey: (import.meta.env.VITE_ENQUIRY_ACCESS_KEY || '').trim(),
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
    forestGreen: '#234B2C',
    leafGreen: '#78933C',
    naturalBeige: '#E8DFA5',
    cream: '#FAF8F0',
    white: '#FFFFFF',
    darkText: '#252A24',
  },
};

export default siteConfig;
