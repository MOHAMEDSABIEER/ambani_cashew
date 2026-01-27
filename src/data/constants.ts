
import { Product, FAQItem, ReviewItem } from '../types';
import { PRODUCTS } from './products';

export const CONFIG = {
  whatsappNumber: '+919597196470',
  googleClientId: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
  businessName: "Ambani's Cashews",
  businessEmail: 'kpasokanarnold@gmail.com',
  supportPhone: '+91 95971 96470',
  currency: '₹',
  freeShippingThreshold: 1499,
  deliveryCharges: 50
};

export const CATEGORIES = [
  { id: 'Cashew', name: 'Cashew', icon: '🥜' },
  { id: 'Almond', name: 'Almond', icon: '🥜' },
  { id: 'Pistachio', name: 'Pistachio', icon: '🟢' },
  { id: 'Dates', name: 'Dates', icon: '🌴' },
  { id: 'Walnut', name: 'Walnut', icon: '🌰' },
  { id: 'Black Kismis', name: 'Black Kismis', icon: '🍇' },
  { id: 'Fig', name: 'Fig', icon: '🍂' },
  { id: 'Amla', name: 'Amla', icon: '🌿' },
  { id: 'Kollu', name: 'Kollu', icon: '🌾' },
  { id: 'Health Mix', name: 'Health Mix', icon: '🥣' },
];

const getCategoryContent = (category: string, name: string, sub: string) => {
  switch (category) {
    case 'Cashew':
      return {
        desc: `Let's indulge in the creamy and buttery goodness of Nutraj Cashew (Kaju) Nuts! These scrumptious treats are rich in flavor and filled with all the essential vitamins and minerals. Sourced from the finest estates, our ${sub} grade cashews are just the right choice for your healthy eating needs.`,
        benefits: ['Heart-Healthy Snack', 'Could Boost Immunity', 'Rich in Magnesium', 'Natural Protein Source'],
        nutrients: { 'Energy': '553 kcal', 'Protein': '18.2g', 'Total Fat': '43.8g', 'Iron': '6.7mg' },
        faq: [
          { question: "Are cashews high in fat?", answer: "Cashews are high in fats, however, those fats are unsaturated and considered to be a healthy type of fat." },
          { question: "Can Cashews go rancid?", answer: "Yes, like any other nuts, cashews can also go rancid if not stored in a cool, dry environment." }
        ],
        reviews: [
          { name: 'Harris', date: '12/23/2025', rating: 5, title: 'Best quality', text: 'Truly premium size and taste.' },
          { name: 'Jimmy', date: '08/22/2025', rating: 5, title: 'Very good', text: 'Fresh and crunchy cashews.' }
        ],
        specs: { 'Grade': `${sub} Premium`, 'Origin': 'India/Vietnam', 'Shelf Life': '6 Months' }
      };
    case 'Almond':
      return {
        desc: `Indulge in the crunchy perfection of our premium California Almonds. Sourced from the world's best orchards, these nuts are packed with vitamin E, healthy fats, and antioxidants. Whether you're snacking on the go or adding them to your recipes, our ${sub} grade almonds deliver unmatched quality and taste.`,
        benefits: ['Rich in Vitamin E', 'Supports Heart Health', 'High in Protein', 'Great for Brain Function'],
        nutrients: { 'Energy': '579 kcal', 'Protein': '21.2g', 'Total Fat': '49.9g', 'Calcium': '264mg' },
        faq: [
          { question: "Are these almonds roasted?", answer: "This specific variety is plain and raw to preserve maximal nutritional value." },
          { question: "How should I store them?", answer: "Keep in an airtight container in a cool place to maintain crispness." }
        ],
        reviews: [
          { name: 'Karthik', date: '01/10/2026', rating: 5, title: 'Super fresh', text: 'Large size and very crunchy.' }
        ],
        specs: { 'Grade': 'Premium California', 'Origin': 'USA', 'Shelf Life': '9 Months' }
      };
    case 'Pistachio':
      return {
        desc: `Experience the vibrant green hue and distinct floral aroma of our boutique Pistachios. Roasted to perfection with just a hint of Himalayan salt, these kernels are a testament to our royal sourcing standards. Perfect for gourmet snacking or culinary masterpieces.`,
        benefits: ['Eye Health Support', 'Rich in Antioxidants', 'Blood Sugar Control', 'Weight Management'],
        nutrients: { 'Energy': '562 kcal', 'Protein': '20.1g', 'Fiber': '10.3g', 'Vitamin B6': '1.7mg' },
        faq: [
          { question: "Why are some shells closed?", answer: "Naturally closed shells are often more tender. We ensure a 98% open-rate for our premium boutique batches." },
          { question: "Are they salted?", answer: "We offer both lightly salted and plain varieties. This specific selection is roasted with gourmet sea salt." }
        ],
        reviews: [
          { name: 'Arjun M.', date: '01/15/2026', rating: 5, title: 'Perfect Roast', text: 'The salt level is perfect, very fresh.' },
          { name: 'Sara Khan', date: '11/10/2025', rating: 4, title: 'Great snack', text: 'Almost all shells were open.' }
        ],
        specs: { 'Variety': 'Jumbo Roasted', 'Origin': 'Iran/California', 'Processing': 'Dry Roasted' }
      };
    case 'Walnut':
      return {
        desc: `Known as "Brain Food," our Walnuts are sourced from the high altitudes of Chile. Each kernel is a powerhouse of Omega-3 fatty acids, delivered in its purest, most intact form to preserve the delicate essential oils.`,
        benefits: ['Brain Function Boost', 'Omega-3 Fatty Acids', 'Anti-inflammatory', 'Sleep Quality'],
        nutrients: { 'Energy': '654 kcal', 'Omega-3': '9.1g', 'Protein': '15.2g', 'Manganese': '3.4mg' },
        faq: [
          { question: "Do walnuts taste bitter?", answer: "Fresh walnuts have a mild, nutty flavor. Bitterness is a sign of old stock, which is why we nitrogen-flush our packs." },
          { question: "Should I refrigerate them?", answer: "Yes, due to high oil content, refrigeration keeps walnut kernels crisp for up to 9 months." }
        ],
        reviews: [
          { name: 'Dr. Neha', date: '02/01/2026', rating: 5, title: 'Prescribed Quality', text: 'Excellent source of healthy fats.' },
          { name: 'Rahul V.', date: '12/12/2025', rating: 5, title: 'Huge halves', text: 'Most of the kernels were complete halves, not broken.' }
        ],
        specs: { 'Grade': 'Extra Light Halves', 'Origin': 'Chile', 'Form': 'Shelled' }
      };
    case 'Dates':
      return {
        desc: `Sun-ripened and naturally cured, our boutique Dates are the ultimate source of instant energy. From the caramel-like Medjool to the firm Kimia, we bring the best of the Middle Eastern harvest to your doorstep.`,
        benefits: ['Instant Energy Source', 'Fiber for Digestion', 'Natural Sweetener', 'Iron Rich'],
        nutrients: { 'Energy': '282 kcal', 'Iron': '1.1mg', 'Potassium': '696mg', 'Fiber': '8.1g' },
        faq: [
          { question: "Is there added sugar?", answer: "No. Our dates are 100% natural with no glucose or syrup added during processing." },
          { question: "Are they pitted?", answer: "This specific variety comes with the pit to maintain the fruit's structural integrity and moisture." }
        ],
        reviews: [
          { name: 'Zayan', date: '01/20/2026', rating: 5, title: 'Soft and sweet', text: 'Like eating natural candy.' },
          { name: 'Meera', date: '10/05/2025', rating: 4, title: 'Fresh stock', text: 'Very juicy and well-packed.' }
        ],
        specs: { 'Variety': sub, 'Origin': 'Middle East', 'Texture': 'Soft/Semi-Dry' }
      };
    default:
      return {
        desc: `A premium selection of ${name} (${sub}), carefully processed to meet the Ambani boutique standards of purity and nutrition.`,
        benefits: ['Natural Nutrition', 'Traditional Processing', 'High Quality Standards'],
        nutrients: { 'Energy': '450-550 kcal', 'Protein': '10-20g' },
        faq: [{ question: "Is this product organic?", answer: "We follow traditional organic-friendly farming practices for all our estate yields." }],
        reviews: [{ name: 'Anonymous', date: 'Today', rating: 5, title: 'Excellent', text: 'Quality is consistent with the brand.' }],
        specs: { 'Type': 'Estate Sourced', 'Packaging': 'Vacuum Sealed' }
      };
  }
};

export const MOCK_PRODUCTS: Product[] = PRODUCTS.map(p => {
  const basePrice = p.pricePerKg;
  const content = getCategoryContent(p.category, p.name, p.subcategory);

  return {
    ...p,
    price: basePrice,
    originalPrice: Math.round(basePrice * 1.3),
    discount: 23,
    rating: 4.8,
    description: content.desc,
    benefits: content.benefits,
    nutrients: content.nutrients,
    faq: content.faq,
    reviews: content.reviews,
    specifications: content.specs,
    inStock: true
  };
});
