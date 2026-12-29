export const BRAND = {
  logo: {
    /**
     * Authoritative original logo copied from reference/original-logo/152 x 62 px_UE Logo.png.
     * Replace primarySrc with '/brand/logo/ue-logo.svg' when an approved vector asset is provided.
     */
    primarySrc: '/brand/original/152 x 62 px_UE Logo.png',
    fallbackSrc: '/brand/original/152 x 62 px_UE Logo.png',
    alt: 'Umesh Enterprises — Corporate Branding, Printing & Signage',
    intrinsicWidth: 152,
    intrinsicHeight: 62
  },
  colors: {
    red: '#E31E24',
    redDark: '#B81419',
    blue: '#005AA5',
    blueDark: '#003D73',
    charcoal: '#2B2A29',
    white: '#FEFEFE',
    bgLight: '#F7F8FA',
    bgWhite: '#FFFFFF',
    bgDark: '#090D13',
    bgGraphite: '#121820',
    textPrimary: '#101318',
    textSecondary: '#4E5766',
    textLight: '#F8FAFC',
    borderLight: '#DCE1E8',
    borderDark: '#26303D',
    metalSilver: '#BEC7D1'
  }
} as const;
