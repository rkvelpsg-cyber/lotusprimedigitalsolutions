export const fashionNav = [
  { name: "Lotus Fashion AI", href: "/lotus-fashion-ai" },
  { name: "E-Commerce Virtual Try-On", href: "/lotus-fashion-ai#ecommerce" },
  { name: "Tablet-Based AI Try-On", href: "/lotus-fashion-ai#tablet" },
  { name: "Non-Touch AI Standee", href: "/lotus-fashion-ai#non-touch" },
  { name: "Touchscreen AI Standee", href: "/lotus-fashion-ai#touchscreen" },
  { name: "B2B & Partnership", href: "/lotus-fashion-ai#partnership" },
  { name: "Book a Demo", href: "/lotus-fashion-ai#enquiry" },
];

export const solutions = [
  {
    id: "ecommerce", name: "E-Commerce Integration", title: "AI Virtual Try-On for E-Commerce",
    tagline: "Bring the Virtual Trial Room to Your Online Store.",
    description: "Allow online shoppers to upload their photographs and visualise selected outfits directly through your e-commerce website.",
    features: ["Existing e-commerce website integration", "Customer photograph upload", "AI-powered outfit visualisation", "Digital product catalogue integration", "Mobile and desktop compatibility", "Customised interface and business branding", "Product selection and virtual preview"],
    ideal: "Online clothing stores, fashion brands, D2C businesses, online textile retailers and fashion marketplaces",
    cta: "Request Integration Demo",
  },
  {
    id: "tablet", name: "Tablet-Based AI Try-On", title: "Tablet-Based AI Virtual Try-On",
    tagline: "A Portable Virtual Trial Room for Your Business.",
    description: "Give your sales team the flexibility to demonstrate different clothing collections through a compact and portable tablet-based AI solution.",
    features: ["Portable and compact design", "Camera-based photograph capture", "Touch-enabled interface", "Digital garment catalogue", "AI-generated outfit previews", "Salesperson-assisted shopping", "Space-saving deployment", "Customised business branding"],
    ideal: "Fashion boutiques, small textile shops, exhibitions, fashion entrepreneurs and retail sales teams",
    cta: "Book a Tablet Demo",
  },
  {
    id: "non-touch", name: "Non-Touch AI Standee", title: "Non-Touch AI Digital Standee",
    tagline: "A Big-Screen Virtual Shopping Experience.",
    description: "Enhance your showroom with a dedicated AI-powered digital standee featuring a portrait display, camera and external controls.",
    features: ["Large portrait digital display", "Integrated camera", "Mouse and keyboard operation", "Dedicated computing system", "Digital clothing catalogue", "AI-powered virtual try-on", "Professional standee enclosure", "Customised showroom branding"],
    ideal: "Textile showrooms, medium-sized retailers, multi-brand clothing stores, saree showrooms and fashion retail outlets",
    cta: "Enquire About Non-Touch Standee",
  },
  {
    id: "touchscreen", name: "Touchscreen AI Standee", title: "Interactive Touchscreen AI Standee",
    tagline: "An Immersive Self-Service Fashion Experience.",
    description: "Allow customers to browse fashion collections, capture photographs and experience virtual try-on through an interactive touchscreen interface.",
    features: ["Interactive touchscreen display", "Integrated camera", "Self-service customer interaction", "Touch-enabled catalogue browsing", "AI-powered outfit visualisation", "Customised business branding", "QR-based image sharing where enabled", "Premium showroom experience"],
    ideal: "Premium textile showrooms, shopping malls, fashion retail chains, flagship stores and large fashion retailers",
    cta: "Book a Touchscreen Demo",
  },
] as const;

export const solutionOptions = [...solutions.map((s) => s.name), "All Solutions", "Need Expert Guidance"];
export const businessTypes = ["Textile Showroom", "Fashion Boutique", "Clothing Retailer", "E-Commerce Business", "Fashion Brand", "Shopping Mall", "Distributor", "Entrepreneur", "Technology Company", "Others"];
export const enquiryPurposes = ["Book a Live Demo", "Product Purchase", "Request a Quotation", "B2B Business Enquiry", "Bulk Order", "Reseller Partnership", "Distributor Partnership", "Regional Partnership", "E-Commerce Integration", "Other Business Collaboration"];
export const regions = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry", "International / Other"];

export const fashionCategories = ["Sarees", "Salwar Suits", "Churidars", "Kurtis", "Lehengas", "Bridal Wear", "Men's Shirts", "T-Shirts", "Western Wear", "Ethnic Wear", "Formal Wear", "Kidswear"];
export const fashionCategoryImages: Record<string, string> = {
  Sarees: "/images/lotus-fashion-ai/optimized/sarees.jpg",
  "Salwar Suits": "/images/lotus-fashion-ai/optimized/salwar.jpg",
  Churidars: "/images/lotus-fashion-ai/optimized/churidar.jpg",
  Kurtis: "/images/lotus-fashion-ai/optimized/kurti.jpg",
  Lehengas: "/images/lotus-fashion-ai/optimized/lehenga.jpg",
  "Bridal Wear": "/images/lotus-fashion-ai/optimized/bridal.jpg",
  "Men's Shirts": "/images/lotus-fashion-ai/optimized/shirts.jpg",
  "T-Shirts": "/images/lotus-fashion-ai/optimized/tshirts.jpg",
  "Western Wear": "/images/lotus-fashion-ai/optimized/western.jpg",
  "Ethnic Wear": "/images/lotus-fashion-ai/optimized/ethnic.jpg",
  "Formal Wear": "/images/lotus-fashion-ai/optimized/formal.jpg",
  Kidswear: "/images/lotus-fashion-ai/optimized/kids.jpg",
};
export const fashionFaq = [
  ["What is Lotus Fashion AI?", "Lotus Fashion AI is a virtual try-on solution for fashion retailers, showrooms and online stores."],
  ["How does AI-powered virtual try-on work?", "A customer selects a garment and captures or uploads a photograph to generate a visual preview."],
  ["Can I integrate Lotus Fashion AI with my existing e-commerce website?", "Integration can be discussed based on your website and catalogue requirements."],
  ["What is the difference between a tablet, non-touch standee and touchscreen standee?", "A tablet is portable, a non-touch standee uses external controls, and a touchscreen standee supports direct touch interaction."],
  ["Is Lotus Fashion AI suitable for small boutiques?", "A tablet-based solution may suit smaller spaces. Contact us to discuss your requirements."],
  ["Can the solution be customised with my showroom branding?", "Business branding and interface customisation can be discussed for your solution."],
  ["Can I use it in multiple showroom locations?", "Yes, contact us to discuss multi-showroom requirements and deployment."],
  ["Which clothing categories are supported?", "Compatibility depends on the garments and configuration. Contact us to discuss your collection."],
  ["Does the virtual preview guarantee exact garment fitting?", "No. Previews are for visual reference; actual fit, colour, texture and appearance may vary."],
  ["Can I request a live product demonstration?", "Yes. Use the enquiry form to request a demonstration."],
  ["Do you accept bulk and corporate orders?", "Yes. Please contact us with your requirements and quantity."],
  ["How can I become a reseller or business partner?", "Select a partnership enquiry in the form and tell us about your business."],
  ["How can I request a customised quotation?", "Select Request a Quotation in the enquiry form and describe your requirements."],
  ["How are customer photographs handled?", "Please ask our team for the applicable privacy terms and details for your proposed configuration."],
] as const;

export const fashionAssets = {
  illustration: "/images/lotus-fashion-ai/product-illustration.svg",
  heroShowcase: "/images/lotus-fashion-ai/optimized/showcase.jpg",
  ecommerceShowcase: "/images/lotus-fashion-ai/optimized/ecommerce.jpg",
  tabletShowcase: "/images/lotus-fashion-ai/optimized/tablet.jpg",
  nonTouchShowcase: "/images/lotus-fashion-ai/optimized/non-touch.jpg",
  touchscreenShowcase: "/images/lotus-fashion-ai/optimized/touchscreen.jpg",
  video: "/images/lotus-fashion-ai/demo-video.mp4",
  videoPoster: "/images/lotus-fashion-ai/demo-thumbnail.webp",
  socialImage: "/logo.png",
};

export const fashionExamples = [
  { name: "Saree", prefix: "saree" },
  { name: "Women's Ethnic Wear", prefix: "womens-ethnic" },
  { name: "Men's Shirt", prefix: "mens-shirt" },
  { name: "Western Wear", prefix: "western" },
].map(({ name, prefix }) => ({
  name,
  original: `/images/lotus-fashion-ai/examples/${prefix}-original.webp`,
  garment: `/images/lotus-fashion-ai/examples/${prefix}-garment.webp`,
  result: `/images/lotus-fashion-ai/examples/${prefix}-result.webp`,
}));

export function enquiryLink(solution?: string, purpose?: string) {
  const params = new URLSearchParams();
  if (solution) params.set("solution", solution);
  if (purpose) params.set("purpose", purpose);
  const query = params.toString();
  return `/lotus-fashion-ai${query ? `?${query}` : ""}#enquiry`;
}
