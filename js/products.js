const WHATSAPP_NUMBER = "919876543210";

const PRODUCTS = [
  {
    id: 1,
    name: "Crimson Bridal Pure Silk",
    category: "Bridal",
    silkType: "Pure Silk",
    fabric: "Pure Mulberry Silk, 120g Zari",
    color: "Crimson & Gold",
    colorFamily: "red",
    price: 32500,
    originalPrice: 38000,
    image: "https://picsum.photos/seed/saree-bridal-1/600/800",
    description: "A timeless Dharmavaram masterpiece woven with 120g pure gold zari. The rich crimson body is adorned with traditional peacock motifs on the border, making it perfect for wedding ceremonies and grand celebrations.",
    badge: "Bestseller",
    rating: 4.9,
    reviews: 128
  },
  {
    id: 2,
    name: "Royal Violet Zari Silk",
    category: "Bridal",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 100g Zari",
    color: "Violet & Silver",
    colorFamily: "purple",
    price: 28500,
    originalPrice: 33000,
    image: "https://picsum.photos/seed/saree-bridal-2/600/800",
    description: "Exquisite violet silk saree with intricate silver zari floral borders. The pallu features a majestic elephant procession pattern, symbolic of Andhra's rich cultural heritage.",
    badge: "New",
    rating: 4.8,
    reviews: 64
  },
  {
    id: 3,
    name: "Bridal Kesar Kanchi Silk",
    category: "Bridal",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 130g Zari",
    color: "Saffron & Deep Gold",
    colorFamily: "yellow",
    price: 41000,
    originalPrice: 48000,
    image: "https://picsum.photos/seed/saree-bridal-3/600/800",
    description: "The crown jewel of our bridal collection. Woven with 130g heavy gold zari, this saffron saree features a dense temple border and a full zari pallu — a true heirloom piece for the bride.",
    badge: "Premium",
    rating: 5.0,
    reviews: 42
  },
  {
    id: 4,
    name: "Emerald Green Festive Silk",
    category: "Festive",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 80g Zari",
    color: "Emerald & Gold",
    colorFamily: "green",
    price: 18500,
    originalPrice: 22000,
    image: "https://picsum.photos/seed/saree-festive-1/600/800",
    description: "Celebrate in elegance with this vibrant emerald green silk saree featuring a classic gold zari border with lotus motifs. Lightweight yet lustrous — ideal for Diwali, Dasara, and family functions.",
    badge: null,
    rating: 4.7,
    reviews: 95
  },
  {
    id: 5,
    name: "Peacock Blue Festive Weave",
    category: "Festive",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 75g Zari",
    color: "Peacock Blue & Gold",
    colorFamily: "blue",
    price: 16800,
    originalPrice: 20000,
    image: "https://picsum.photos/seed/saree-festive-2/600/800",
    description: "Named after the majestic peacock, this sapphire blue silk boasts a resplendent feather motif woven across the border. A festival favourite that turns heads at every gathering.",
    badge: "Popular",
    rating: 4.8,
    reviews: 112
  },
  {
    id: 6,
    name: "Deep Rose Festive Silk",
    category: "Festive",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 85g Zari",
    color: "Rose Pink & Gold",
    colorFamily: "pink",
    price: 19200,
    originalPrice: 23500,
    image: "https://picsum.photos/seed/saree-festive-3/600/800",
    description: "A graceful rose pink silk adorned with a wide gold zari border featuring traditional swan motifs. The contrasting ivory blouse piece is included. Perfect for Ugadi, Sankranti and temple visits.",
    badge: null,
    rating: 4.6,
    reviews: 78
  },
  {
    id: 7,
    name: "Ivory Cotton-Silk Everyday",
    category: "Casual",
    silkType: "Pure Silk",
    fabric: "80% Silk, 20% Cotton",
    color: "Ivory & Copper",
    colorFamily: "white",
    price: 7800,
    originalPrice: 9500,
    image: "https://picsum.photos/seed/saree-casual-1/600/800",
    description: "Light and breathable with the sheen of silk. This ivory cotton-silk blend features a delicate copper zari stripe border — elegant for office wear, puja, and daily use without compromising on grace.",
    badge: null,
    rating: 4.5,
    reviews: 203
  },
  {
    id: 8,
    name: "Mustard Yellow Casual Silk",
    category: "Casual",
    silkType: "Pure Silk",
    fabric: "Art Silk, 50g Zari",
    color: "Mustard & Green",
    colorFamily: "yellow",
    price: 5500,
    originalPrice: 6800,
    image: "https://picsum.photos/seed/saree-casual-2/600/800",
    description: "Bright and cheerful mustard art silk with a simple green contrast border. Machine-washable and crease-resistant — the perfect everyday saree for the modern woman.",
    badge: "Value Pick",
    rating: 4.4,
    reviews: 167
  },
  {
    id: 9,
    name: "Soft Peach Daily Wear Silk",
    category: "Casual",
    silkType: "Pure Silk",
    fabric: "Art Silk, 40g Zari",
    color: "Peach & Silver",
    colorFamily: "pink",
    price: 4800,
    originalPrice: 5800,
    image: "https://picsum.photos/seed/saree-casual-3/600/800",
    description: "Understated elegance in a soothing peach tone with a slim silver zari border. Comfortable to drape and carry all day — ideal for professional settings, college events, or relaxed occasions.",
    badge: null,
    rating: 4.3,
    reviews: 141
  },
  {
    id: 10,
    name: "Midnight Blue Dharmavaram Silk",
    category: "New Arrivals",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 90g Zari",
    color: "Navy Blue & Gold",
    colorFamily: "blue",
    price: 22000,
    originalPrice: 25000,
    image: "https://picsum.photos/seed/saree-new-1/600/800",
    description: "Just launched — our latest midnight blue pure silk with an intricate gold zari geometric border inspired by Andhra temple architecture. Limited pieces available.",
    badge: "New",
    rating: 4.9,
    reviews: 18
  },
  {
    id: 11,
    name: "Coral Red Zari Striped Silk",
    category: "New Arrivals",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 70g Zari",
    color: "Coral & Gold",
    colorFamily: "red",
    price: 15500,
    originalPrice: 18000,
    image: "https://picsum.photos/seed/saree-new-2/600/800",
    description: "A fresh take on the classic Dharmavaram stripe design — coral body with alternating gold zari stripes and a contrast maroon border. Contemporary styling rooted in traditional craftsmanship.",
    badge: "New",
    rating: 4.7,
    reviews: 26
  },
  {
    id: 12,
    name: "Sage Green Lightweight Festive",
    category: "New Arrivals",
    silkType: "Pure Silk",
    fabric: "Pure Silk, 65g Zari",
    color: "Sage Green & Rose Gold",
    colorFamily: "green",
    price: 13800,
    originalPrice: 16500,
    image: "https://picsum.photos/seed/saree-new-3/600/800",
    description: "Trending for the 2025 season — a serene sage green with rose gold zari accents. The floral spray motifs on the pallu are hand-drawn by master weavers of Dharmavaram.",
    badge: "Trending",
    rating: 4.8,
    reviews: 34
  },

  /* ── Semi Silk Collection ─────────────────────────────── */
  {
    id: 13,
    name: "Mango Yellow Semi Silk Festive",
    category: "Festive",
    silkType: "Semi Silk",
    fabric: "Semi Silk, 60g Zari",
    color: "Mango Yellow & Gold",
    colorFamily: "yellow",
    price: 8500,
    originalPrice: 10200,
    image: "https://picsum.photos/seed/saree-semi-1/600/800",
    description: "Bright mango yellow semi silk with a classic wide gold zari border and floral motifs on the pallu. Lightweight and lustrous — perfect for festivals, functions and temple occasions at an accessible price.",
    badge: "Value Pick",
    rating: 4.5,
    reviews: 89
  },
  {
    id: 14,
    name: "Blush Pink Semi Silk Everyday",
    category: "Casual",
    silkType: "Semi Silk",
    fabric: "Semi Silk, 35g Zari",
    color: "Blush Pink & Silver",
    colorFamily: "pink",
    price: 3800,
    originalPrice: 4800,
    image: "https://picsum.photos/seed/saree-semi-2/600/800",
    description: "A soft blush pink semi silk with a slim silver zari border — effortless everyday elegance. Easy to drape, machine-friendly, and flattering for all ages. Great for office, college and casual outings.",
    badge: null,
    rating: 4.3,
    reviews: 156
  },
  {
    id: 15,
    name: "Forest Green Semi Silk Bridal",
    category: "Bridal",
    silkType: "Semi Silk",
    fabric: "Semi Silk, 90g Zari",
    color: "Forest Green & Gold",
    colorFamily: "green",
    price: 16500,
    originalPrice: 19500,
    image: "https://picsum.photos/seed/saree-semi-3/600/800",
    description: "A rich forest green semi silk saree with a heavy gold zari border featuring traditional peacock and lotus patterns. A beautiful bridal-grade choice that combines the grandeur of zari with the softness of semi silk.",
    badge: "New",
    rating: 4.6,
    reviews: 31
  },
  {
    id: 16,
    name: "Turquoise Semi Silk New Arrival",
    category: "New Arrivals",
    silkType: "Semi Silk",
    fabric: "Semi Silk, 55g Zari",
    color: "Turquoise & Rose Gold",
    colorFamily: "blue",
    price: 10500,
    originalPrice: 12800,
    image: "https://picsum.photos/seed/saree-semi-4/600/800",
    description: "Just arrived — a fresh turquoise semi silk with delicate rose gold zari stripes and a contrast maroon border. Contemporary styling with the comfort of semi silk, ideal for the modern saree lover.",
    badge: "New",
    rating: 4.7,
    reviews: 22
  }
];

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function buildWhatsAppLink(product) {
  const text = encodeURIComponent(
    `Hi! I'm interested in ordering:\n\n*${product.name}*\nType: ${product.silkType}\nCategory: ${product.category}\nFabric: ${product.fabric}\nColor: ${product.color}\nPrice: ${formatPrice(product.price)}\n\nPlease confirm availability and delivery details. Thank you!`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function buildCartWhatsAppLink(cartItems) {
  let lines = cartItems.map(({ product, qty }) =>
    `• ${product.name} (${product.silkType}) × ${qty} — ${formatPrice(product.price * qty)}`
  );
  const total = cartItems.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const text = encodeURIComponent(
    `Hi! I'd like to place an order:\n\n${lines.join("\n")}\n\n*Total: ${formatPrice(total)}*\n\nPlease confirm availability and share payment/delivery details. Thank you!`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
