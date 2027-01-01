import { siteConfig } from '../config/siteConfig';
import type {
  CatalogItem,
  CategoryFilter,
  FaqItem,
  FeaturedGearItem,
  GroomingService,
  GroomingStep,
  PetFilter,
} from '../types/shop';

export const petFilterOptions: { id: PetFilter; label: string }[] = [
  { id: 'all', label: 'All pets' },
  { id: 'dog', label: 'Dogs' },
  { id: 'cat', label: 'Cats' },
  { id: 'small-pet', label: 'Puppies & kittens' },
];

export const categoryFilterOptions: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All categories' },
  { id: 'food', label: 'Pet food' },
  { id: 'toys', label: 'Toys & accessories' },
  { id: 'bedding', label: 'Bedding' },
  { id: 'essentials', label: 'Pet essentials' },
];

export const catalogItems: CatalogItem[] = [
  {
    id: 'cat-kibble-bowls',
    name: 'Ceramic Mealtime Duo & Scoop',
    category: 'food',
    categoryLabel: 'Pet food',
    pets: ['dog', 'cat'],
    petLabel: 'Dogs & Cats',
    illustrativePriceInr: '₹680 – ₹920',
    summary:
      'Matte ceramic bowls in pine green and soft peach paired with a simple wooden scoop for daily serving routines.',
    labelNote:
      'Category overview only — packaged food options follow manufacturer-supplied label info; no dietary or health claims.',
    sizeOrFormat: 'Demo sizes: 400 ml / 750 ml',
    image: siteConfig.assets.productFood,
    imageAlt:
      'Overhead flat-lay of matte pine green and peach ceramic pet bowls with a wooden scoop and unbranded kraft pouch on sky blue linen',
    accent: 'peach',
  },
  {
    id: 'cat-dry-food-pouch',
    name: 'Dry Food & Treat Pantry Overview',
    category: 'food',
    categoryLabel: 'Pet food',
    pets: ['dog', 'cat', 'small-pet'],
    petLabel: 'Dogs, Cats & Young Pets',
    illustrativePriceInr: '₹390 – ₹1,450',
    summary:
      'An illustrative shelf overview covering dry kibble pouches, everyday biscuits, and resealable storage jars.',
    labelNote:
      'Illustrative placeholder listing. Always review original manufacturer packaging for feeding directions.',
    sizeOrFormat: 'Demo packs: 500 g / 1.5 kg / 3 kg',
    image: siteConfig.assets.productFood,
    imageAlt:
      'Clean flat-lay showing minimalist unbranded pet food pouch beside ceramic bowls and linen mat',
    accent: 'sky',
  },
  {
    id: 'cat-cotton-rope-play',
    name: 'Braided Rope & Fetch Play Kit',
    category: 'toys',
    categoryLabel: 'Toys & accessories',
    pets: ['dog', 'small-pet'],
    petLabel: 'Dogs & Puppies',
    illustrativePriceInr: '₹320 – ₹540',
    summary:
      'Soft braided cotton tug rope and textured fetch ball chosen for light supervised playtime at home or in the park.',
    labelNote: 'Illustrative toy accessory set; inspect regularly for wear.',
    sizeOrFormat: 'Demo sizes: Compact / Regular',
    image: siteConfig.assets.productToys,
    imageAlt:
      'Flat-lay of braided cotton rope tug toy, soft peach rubber fetch ball, wooden cat wand, and sisal ball on a cream backdrop',
    accent: 'pine',
  },
  {
    id: 'cat-cat-wand-sisal',
    name: 'Wooden Teaser Wand & Sisal Ball',
    category: 'toys',
    categoryLabel: 'Toys & accessories',
    pets: ['cat', 'small-pet'],
    petLabel: 'Cats & Kittens',
    illustrativePriceInr: '₹260 – ₹450',
    summary:
      'Lightweight wooden wand with soft fabric accents alongside a natural sisal ball for calm indoor chasing.',
    labelNote: 'Illustrative feline play listing; supervise string-based toys.',
    sizeOrFormat: 'Demo pack: 2-piece play bundle',
    image: siteConfig.assets.productToys,
    imageAlt:
      'Playful overhead arrangement of a wooden feather cat teaser wand, plush fish toy, and natural sisal ball',
    accent: 'peach',
  },
  {
    id: 'cat-bolster-bed',
    name: 'Cloud Bolster Lounger Bed',
    category: 'bedding',
    categoryLabel: 'Bedding',
    pets: ['dog', 'cat'],
    petLabel: 'Dogs & Cats',
    illustrativePriceInr: '₹1,650 – ₹2,400',
    summary:
      'Soft sky-blue cotton bolster bed finished with warm peach piping, styled to tuck neatly into a sunlit living corner.',
    labelNote: 'Illustrative bedding specs; outer cover care follows tag instructions.',
    sizeOrFormat: 'Demo sizes: S (55 cm) / M (70 cm) / L (85 cm)',
    image: siteConfig.assets.productBedding,
    imageAlt:
      'Cozy sky blue round bolster pet bed with peach piping beside a folded pine green knit blanket on light oak flooring',
    accent: 'sky',
  },
  {
    id: 'cat-waffle-blanket',
    name: 'Waffle-Knit Rest Blanket',
    category: 'bedding',
    categoryLabel: 'Bedding',
    pets: ['dog', 'cat', 'small-pet'],
    petLabel: 'Dogs, Cats & Young Pets',
    illustrativePriceInr: '₹590 – ₹880',
    summary:
      'Breathable pine-green cotton throw that layers easily inside beds, crates, or back-seat car covers.',
    labelNote: 'Illustrative textile item; cold gentle wash recommended as placeholder note.',
    sizeOrFormat: 'Demo sizes: 80×100 cm / 100×130 cm',
    image: siteConfig.assets.productBedding,
    imageAlt:
      'Sunlit bedroom corner featuring a neatly folded pine green waffle-knit blanket next to a bolster pet bed',
    accent: 'pine',
  },
  {
    id: 'cat-walk-set',
    name: 'Woven Collar & Rope Leash Set',
    category: 'essentials',
    categoryLabel: 'Pet essentials',
    pets: ['dog', 'small-pet'],
    petLabel: 'Dogs & Puppies',
    illustrativePriceInr: '₹740 – ₹1,120',
    summary:
      'Matched pine-green woven collar and soft-grip rope leash crafted for comfortable everyday neighbourhood walks.',
    labelNote: 'Illustrative accessory set; check fit and clasp before each walk.',
    sizeOrFormat: 'Demo sizes: XS / S / M / L',
    image: siteConfig.assets.productEssentials,
    imageAlt:
      'Clean flat-lay of a coiled pine green woven collar and rope leash beside a bamboo brush and collapsible sky blue bowl',
    accent: 'pine',
  },
  {
    id: 'cat-travel-care-kit',
    name: 'Brush, Towel & Travel Bowl Trio',
    category: 'essentials',
    categoryLabel: 'Pet essentials',
    pets: ['dog', 'cat', 'small-pet'],
    petLabel: 'Dogs, Cats & Young Pets',
    illustrativePriceInr: '₹620 – ₹890',
    summary:
      'Folding sky-blue silicone water bowl, bamboo soft-bristle brush, and rolled cotton towel for quick clean-ups on the go.',
    labelNote: 'Everyday non-medical grooming & outing essentials only.',
    sizeOrFormat: 'Demo kit: 3-piece outing bundle',
    image: siteConfig.assets.productEssentials,
    imageAlt:
      'Overhead flat-lay of bamboo bristle brush, rolled cream cotton towel, and folding sky blue silicone travel bowl',
    accent: 'peach',
  },
];

export const featuredGearItems: FeaturedGearItem[] = [
  {
    id: 'feat-bedding',
    catalogId: 'cat-bolster-bed',
    eyebrow: 'Bedding Spotlight',
    title: 'Soft corners made for long afternoon naps',
    description:
      'Sky-blue woven cotton bolsters paired with warm peach piping and breathable pine-green knit layers.',
    detailLine: 'Illustrative sizes S–L · Enquiry only',
    image: siteConfig.assets.productBedding,
    imageAlt:
      'Round sky blue bolster pet bed with warm peach piping and folded pine green knit blanket in sunlight',
    tone: 'sky',
  },
  {
    id: 'feat-essentials',
    catalogId: 'cat-walk-set',
    eyebrow: 'Walk & Daily Care',
    title: 'Tangle-free outings and tidy coat brushing',
    description:
      'Simple everyday basics — coiled rope leashes, collapsible bowls, soft bamboo brushes, and quick-dry cotton towels.',
    detailLine: 'Dogs, cats & young pets · Local shortlist ready',
    image: siteConfig.assets.productEssentials,
    imageAlt:
      'Flat-lay of coiled pine green rope leash, bamboo brush, sky blue folding bowl, and cream towel',
    tone: 'pine',
  },
  {
    id: 'feat-toys',
    catalogId: 'cat-cotton-rope-play',
    eyebrow: 'Play & Enrichment',
    title: 'Playful shapes in gentle natural textures',
    description:
      'Braided cotton ropes, wooden teaser wands, sisal spheres, and quiet plush toys styled for cheerful living spaces.',
    detailLine: 'Illustrative demo gallery · No checkout',
    image: siteConfig.assets.productToys,
    imageAlt:
      'Curated flat-lay of braided cotton rope toy, rubber peach fetch ball, wooden cat wand, and sisal ball',
    tone: 'peach',
  },
  {
    id: 'feat-mealtime',
    catalogId: 'cat-kibble-bowls',
    eyebrow: 'Mealtime Corner',
    title: 'Calm ceramic bowls that wipe clean easily',
    description:
      'Unbranded ceramic bowls, wooden scoops, and linen placemats to keep the feeding spot tidy and welcoming.',
    detailLine: 'Category overview · No nutrition advice',
    image: siteConfig.assets.productFood,
    imageAlt:
      'Minimalist pine green and peach ceramic pet bowls with wooden scoop on a pale sky blue linen mat',
    tone: 'sky',
  },
];

export const groomingServices: GroomingService[] = [
  {
    id: 'svc-bath-brush',
    name: 'Bath & Coat Brush',
    pets: ['dog', 'cat'],
    petLabel: 'Dogs & Cats',
    illustrativeDuration: '~45–60 min (demo)',
    illustrativeFeeInr: '₹650 – ₹1,100',
    summary:
      'A gentle warm-water wash, towel wrap, low-noise blow dry, and full coat brush-out for everyday freshness.',
    includes: [
      'Mild coat wash & rinse',
      'Gentle towel & warm dry',
      'Brushing & loose hair tidy',
      'Simple paw wipe',
    ],
  },
  {
    id: 'svc-full-tidy',
    name: 'Full Tidy Groom',
    pets: ['dog', 'cat'],
    petLabel: 'Dogs & Cats',
    illustrativeDuration: '~90 min (demo)',
    illustrativeFeeInr: '₹1,100 – ₹1,850',
    summary:
      'Complete non-medical styling session combining bath, blow dry, face-and-paw tidy trim, and coat finishing.',
    includes: [
      'Bath & soft blow dry',
      'Face, sanitary & paw tidy',
      'Basic nail clip (where calm)',
      'Coat brush-out',
    ],
  },
  {
    id: 'svc-paw-nail',
    name: 'Nail & Paw Tidy',
    pets: ['dog', 'cat', 'small-pet'],
    petLabel: 'Dogs, Cats & Young Pets',
    illustrativeDuration: '~20 min (demo)',
    illustrativeFeeInr: '₹250 – ₹400',
    summary:
      'A quick drop-in enquiry option focused on nail tipping and gentle paw-pad trim between full grooming visits.',
    includes: [
      'Careful nail tip trim',
      'Paw-pad fur tidy',
      'Warm damp wipe',
    ],
  },
  {
    id: 'svc-puppy-intro',
    name: 'First-Visit Intro Session',
    pets: ['small-pet', 'dog', 'cat'],
    petLabel: 'Puppies & Kittens',
    illustrativeDuration: '~30 min (demo)',
    illustrativeFeeInr: '₹400 – ₹600',
    summary:
      'A slow, calm introduction to brushes, warm water, and gentle drying sounds so young pets build confidence.',
    includes: [
      'Unrushed reception settle-in',
      'Soft brush & paw touch',
      'Optional light wash',
    ],
  },
];

export const groomingSteps: GroomingStep[] = [
  {
    step: '01',
    title: 'Calm welcome check-in',
    description:
      'Share your pet’s name, coat preference, and comfort notes during arrival in the sunlit reception area.',
  },
  {
    step: '02',
    title: 'Warm bath & gentle brush',
    description:
      'Coat-appropriate wash and unhurried brushing focused on comfort — no medical procedures or clinical claims.',
  },
  {
    step: '03',
    title: 'Neat trim & tidy finish',
    description:
      'Clean face, paw, and coat tidy-up matched to the service option listed in your enquiry request.',
  },
  {
    step: '04',
    title: 'Relaxed pickup & notes',
    description:
      'Simple care handover notes confirming what was completed and when you might like to enquire again.',
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-demo',
    question: 'Is LEO Pet Shop a real operating store or online checkout?',
    answer:
      'This is a fictional business website demo created by Legendary One to showcase a single-page landing layout for a pet supplies and grooming shop. There is no real inventory, shopping cart checkout, payment processing, or live booking system connected.',
  },
  {
    id: 'faq-shortlist',
    question: 'How does the local shortlist differ from an order?',
    answer:
      'Adding items to your shortlist simply saves them in your browser page state so you can attach them to an enquiry preview. Nothing is purchased, reserved, or billed.',
  },
  {
    id: 'faq-enquiry',
    question: 'What happens when I submit the appointment request form?',
    answer:
      'Submitting generates a clean local summary right on the page so you can review, copy, or reset it. The form explicitly confirms "Demo only — no enquiry has been sent" and makes zero network requests.',
  },
  {
    id: 'faq-nutrition',
    question: 'Does this website provide pet nutrition or veterinary advice?',
    answer:
      'No. Product entries show illustrative category overviews and generic accessory examples only. Grooming entries are strictly non-medical coat and paw tidying enquiries. For health or dietary questions, consult a qualified veterinarian.',
  },
  {
    id: 'faq-placeholders',
    question: 'Where will real store hours, address, and WhatsApp details go?',
    answer:
      'All editable business details are isolated inside src/config/siteConfig.ts. A real business owner or developer can replace the explicit placeholders and connect an authorised form backend before publishing to a live domain.',
  },
  {
    id: 'faq-privacy',
    question: 'Is any personal data stored or shared by this demo?',
    answer:
      'No data leaves your browser. Form fields intentionally ask only for minimal non-sensitive details (name or alias, placeholder contact preference, pet type, and service interest) strictly for preview purposes.',
  },
];
