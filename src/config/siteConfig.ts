export const siteConfig = {
  businessName: 'LEO Pet Shop',
  businessTagline: 'Pet Supplies & Grooming Studio',
  tamilAccent: 'அன்பான செல்லப்பிராணிகளுக்கு',
  tamilAccentMeaning: 'For the pets you love',
  demoNotice: 'Fictional business website demo by Legendary One.',
  developerCredit: 'Designed by Legendary One — Where Innovation Meets Excellence.',
  developerName: 'Legendary One',
  developerUrl: 'https://www.legendaryone.in',
  developerLogoPath: './legendary-one-logo.png',
  developerLogoFallbackUrl: 'https://www.legendaryone.in/logo.png',

  // Editable placeholders — replace with verified real-world details before launch.
  contactPlaceholders: {
    address: '[Street Address — Editable Placeholder]',
    cityPin: '[Neighbourhood, City, State — PIN Code]',
    hours: '[Operating Hours — To Be Confirmed]',
    phone: '[Phone Number — Not Configured]',
    email: '[Email Address — Not Configured]',
    whatsapp: '[WhatsApp — Disabled in Demo]',
    serviceArea: '[Local Pickup / Visit Area — Placeholder]',
  },

  navLinks: [
    { id: 'shop', label: 'Shop' },
    { id: 'featured', label: 'Featured Gear' },
    { id: 'grooming', label: 'Grooming' },
    { id: 'appointment', label: 'Request' },
    { id: 'visit-faq', label: 'Visit & FAQ' },
  ],

  hero: {
    eyebrow: 'Pet Supplies & Grooming · Demo Showcase',
    headline: 'Little joys for the pets you love.',
    subheadline:
      'Explore everyday pet food categories, playful toys, cosy bedding, walk essentials, and calm grooming appointment enquiries — crafted as a clear, local-first preview for pet parents.',
    primaryCta: 'Explore supplies',
    secondaryCta: 'Request grooming',
  },

  assets: {
    heroPets: './images/hero-pets.svg',
    productFood: './images/product-food.svg',
    productToys: './images/product-toys.svg',
    productBedding: './images/product-bedding.svg',
    productEssentials: './images/product-essentials.svg',
    groomingReception: './images/grooming-reception.svg',
  },
} as const;
