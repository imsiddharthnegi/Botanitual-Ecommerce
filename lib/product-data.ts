export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  basePrice: number
  discountPercent: number
  image: string
  badge: string | null
  category: string // for shop filtering
  gridCategory: "cream" | "oil" | "serum" // for home grid filtering
  sizes: string[]
  details: string
  howToUse: string
  ingredients: string
  delivery: string
}

export const productsData: Product[] = [
  {
    id: "radiance-serum",
    name: "Radiance Serum",
    tagline: "Illuminate your natural glow",
    description: "A lightweight, fast-absorbing serum infused with Vitamin C and botanical extracts. Designed to brighten, even skin tone, and reveal your skin's natural radiance.",
    basePrice: 68,
    discountPercent: 30,
    image: "/images/products/serum-bottles-1.png",
    badge: "Bestseller",
    category: "serums",
    gridCategory: "serum",
    sizes: ["50ml", "100ml"],
    details: "Our Radiance Serum combines 15% stabilized Vitamin C with rosehip seed oil and sea buckthorn extract. The formula is designed to penetrate deep into the skin, targeting dark spots and uneven tone while protecting against environmental stressors. Suitable for all skin types, this serum is your daily dose of luminosity.",
    howToUse: "Apply 3-4 drops to cleansed face and neck morning and evening. Gently pat into skin until absorbed. Follow with your favorite Botanitual moisturizer. For best results, use consistently for 4-6 weeks.",
    ingredients: "Aqua, Ascorbic Acid (Vitamin C), Rosa Canina Seed Oil, Hippophae Rhamnoides Oil, Glycerin, Niacinamide, Tocopherol (Vitamin E), Ferulic Acid, Aloe Barbadensis Leaf Juice, Citrus Aurantium Dulcis Peel Oil, Lavandula Angustifolia Oil.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "hydrating-serum",
    name: "Hydrating Serum",
    tagline: "Hyaluronic acid moisture boost",
    description: "Hyaluronic acid moisture boost for dry and dehydrated skin.",
    basePrice: 62,
    discountPercent: 30,
    image: "/images/products/eye-serum-bottles.png",
    badge: null,
    category: "serums",
    gridCategory: "serum",
    sizes: ["50ml", "100ml"],
    details: "Drench your skin in hydration with our advanced multi-weight Hyaluronic Acid complex. This serum draws moisture deep into the epidermal layers, instantly plumping fine lines and leaving a dewy, supple finish.",
    howToUse: "Apply to damp skin after cleansing. Gently pat 2-3 drops over face and neck. Lock in the moisture with a cream or oil.",
    ingredients: "Aqua, Sodium Hyaluronate, Panthenol, Glycerin, Centella Asiatica Extract, Green Tea Extract, Phenoxyethanol, Ethylhexylglycerin.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "age-defense-serum",
    name: "Age Defense Serum",
    tagline: "Retinol & peptide complex",
    description: "Retinol & peptide complex to firm and smooth fine lines.",
    basePrice: 78,
    discountPercent: 30,
    image: "/images/products/amber-dropper-bottles.png",
    badge: "New",
    category: "serums",
    gridCategory: "serum",
    sizes: ["50ml", "100ml"],
    details: "Formulated with a gentle encapsulated retinol and powerful peptides to support natural collagen production and accelerate skin cell renewal. Visibly improves firmness, texture, and the appearance of fine lines.",
    howToUse: "Use only in the evening. Apply a pea-sized amount to clean, dry skin. Start with 2-3 times a week and gradually increase frequency. Always apply SPF during the day.",
    ingredients: "Aqua, Encapsulated Retinol, Palmitoyl Tripeptide-5, Niacinamide, Squalane, Tocopheryl Acetate, Chamomile Extract, Allantoin.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "glow-serum",
    name: "Glow Serum",
    tagline: "Niacinamide brightening boost",
    description: "Niacinamide brightening boost for luminous, even skin.",
    basePrice: 58,
    discountPercent: 30,
    image: "/images/products/spray-bottles.png",
    badge: "Sale",
    category: "serums",
    gridCategory: "serum",
    sizes: ["50ml", "100ml"],
    details: "A high-performance serum featuring 10% Niacinamide and Zinc PCA. It helps clear skin congestion, minimizes the look of enlarged pores, controls excess oil production, and restores a healthy, glowing complexion.",
    howToUse: "Apply a few drops to the face morning and evening before heavier creams. Safe to use daily.",
    ingredients: "Aqua, Niacinamide, Zinc PCA, Glycerin, Tamarindus Indica Seed Gum, Pentylene Glycol, Xanthan Gum, Phenoxyethanol.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "hydra-cream",
    name: "Hydra Cream",
    tagline: "Deep moisture, lasting comfort",
    description: "A rich yet lightweight moisturizer that delivers intense hydration without heaviness. Formulated with hyaluronic acid and botanical butters for all-day nourishment.",
    basePrice: 54,
    discountPercent: 30,
    image: "/images/products/cream-jars-colored.png",
    badge: null,
    category: "moisturizers",
    gridCategory: "cream",
    sizes: ["50ml", "100ml"],
    details: "Hydra Cream features multi-weight hyaluronic acid to hydrate at every level of the skin. Shea butter and jojoba oil lock in moisture while squalane provides a silky, non-greasy finish. Perfect for normal to dry skin seeking lasting comfort.",
    howToUse: "After cleansing and serum, apply a small amount to face and neck. Massage gently in upward motions. Use morning and evening as the final step of your skincare routine.",
    ingredients: "Aqua, Butyrospermum Parkii Butter, Simmondsia Chinensis Seed Oil, Sodium Hyaluronate, Squalane, Glycerin, Cetearyl Alcohol, Calendula Officinalis Extract, Chamomilla Recutita Extract, Tocopherol.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "gentle-cleanser",
    name: "Gentle Cleanser",
    tagline: "Cleanse without compromise",
    description: "A soothing botanical wash that removes impurities while respecting your skin's natural balance. Perfect for sensitive skin and daily use.",
    basePrice: 38,
    discountPercent: 30,
    image: "/images/products/tube-bottles.png",
    badge: "Sale",
    category: "cleansers",
    gridCategory: "cream",
    sizes: ["50ml", "100ml"],
    details: "Our Gentle Cleanser uses coconut-derived surfactants that cleanse effectively without stripping. Enriched with chamomile, oat extract, and aloe vera, it calms and soothes as it cleanses. pH-balanced and dermatologist tested for sensitive skin.",
    howToUse: "Wet face with lukewarm water. Apply a small amount to fingertips and massage onto face in circular motions. Rinse thoroughly. Use morning and evening.",
    ingredients: "Aqua, Coco-Glucoside, Glycerin, Avena Sativa Kernel Extract, Aloe Barbadensis Leaf Juice, Chamomilla Recutita Extract, Panthenol, Allantoin, Citric Acid, Benzyl Alcohol, Potassium Sorbate.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "night-cream",
    name: "Night Cream",
    tagline: "Restorative overnight treatment",
    description: "Restorative overnight treatment for smooth, radiant skin.",
    basePrice: 64,
    discountPercent: 30,
    image: "/images/products/jars-wooden-lid.png",
    badge: "Bestseller",
    category: "moisturizers",
    gridCategory: "cream",
    sizes: ["50ml", "100ml"],
    details: "A deeply nourishing cream designed to work in synergy with the skin's nightly regeneration cycle. Packed with antioxidants, ceramides, and botanical oils, it repairs the skin barrier, reduces signs of fatigue, and locks in vital hydration.",
    howToUse: "Smooth over clean face and neck every evening after serums. Massage in circular, upward motions.",
    ingredients: "Aqua, Caprylic/Capric Triglyceride, Ceramide NP, Shea Butter, Rosehip Seed Oil, Evening Primrose Oil, Tocopherol, Retinyl Palmitate, Coenzyme Q10.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "day-cream-spf",
    name: "Day Cream SPF 30",
    tagline: "Protection & hydration in one",
    description: "Protection & hydration with broad-spectrum SPF 30.",
    basePrice: 58,
    discountPercent: 30,
    image: "/images/products/pump-bottles-lavender.png",
    badge: null,
    category: "moisturizers",
    gridCategory: "cream",
    sizes: ["50ml", "100ml"],
    details: "An ultra-hydrating, non-greasy day cream that provides reliable broad-spectrum UV protection. Shield your skin from environmental aggressors, blue light, and photoaging while keeping it moist and smooth all day.",
    howToUse: "Apply generously to clean face and neck 15 minutes before sun exposure. Reapply every 2 hours if outdoors.",
    ingredients: "Active Ingredients: Zinc Oxide 12%, Titanium Dioxide 4%. Inactive: Aqua, Aloe Vera Leaf Juice, Squalane, Green Tea Extract, Hyaluronic Acid, Vitamin E.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "renewal-oil",
    name: "Renewal Oil",
    tagline: "Nourish deeply, glow eternally",
    description: "A luxurious blend of precious botanical oils that deeply nourish and restore skin overnight. Wake up to softer, more supple skin.",
    basePrice: 72,
    discountPercent: 30,
    image: "/images/products/amber-dropper-bottles.png",
    badge: "New",
    category: "oils",
    gridCategory: "oil",
    sizes: ["50ml", "100ml"],
    details: "Renewal Oil combines argan, rosehip, and marula oils with vitamin E for intensive overnight nourishment. This dry oil absorbs quickly, leaving skin soft without residue. Ideal for mature or dehydrated skin seeking restoration.",
    howToUse: "Apply 4-6 drops to palms and warm between hands. Press gently onto face and neck as the final step of your evening routine. Can also be mixed with moisturizer for added hydration.",
    ingredients: "Argania Spinosa Kernel Oil, Rosa Canina Seed Oil, Sclerocarya Birrea Seed Oil, Tocopherol, Rosa Damascena Flower Oil, Lavandula Angustifolia Oil, Helianthus Annuus Seed Oil, Limonene, Linalool.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "rosehip-oil",
    name: "Rosehip Oil",
    tagline: "Pure organic rosehip extract",
    description: "Pure organic rosehip extract to target scars and fine lines.",
    basePrice: 48,
    discountPercent: 30,
    image: "/images/products/serum-bottles-1.png",
    badge: null,
    category: "oils",
    gridCategory: "oil",
    sizes: ["50ml", "100ml"],
    details: "100% organic, cold-pressed rosehip seed oil. Rich in essential fatty acids (Omega 3, 6, and 9) and Provitamin A, this oil promotes skin regeneration, softens scars and hyperpigmentation, and delivers radiant nourishment.",
    howToUse: "Massage 2-3 drops onto clean face and neck. Can be used morning and night. Perfect for mixing with your daily moisturizer.",
    ingredients: "100% Cold-Pressed Organic Rosa Canina (Rosehip) Seed Oil.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "jojoba-oil",
    name: "Jojoba Oil",
    tagline: "Balancing & lightweight moisture",
    description: "Balancing & lightweight organic oil matching skin's sebum.",
    basePrice: 42,
    discountPercent: 30,
    image: "/images/products/spray-bottles.png",
    badge: null,
    category: "oils",
    gridCategory: "oil",
    sizes: ["50ml", "100ml"],
    details: "Pure organic Jojoba Oil naturally mimics the skin's sebum, making it highly compatible and easily absorbed. It helps balance oil production, soothe irritation, and provides a lightweight protective seal of hydration.",
    howToUse: "Apply 2-3 drops to face, body, or hair. Massage gently until fully absorbed. Suitable for all skin types, including acne-prone skin.",
    ingredients: "100% Pure Organic Simmondsia Chinensis (Jojoba) Seed Oil.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "argan-oil",
    name: "Argan Oil",
    tagline: "Moroccan beauty elixir",
    description: "Moroccan beauty elixir for hair, skin, and nails.",
    basePrice: 56,
    discountPercent: 30,
    image: "/images/products/pump-bottles-cream.png",
    badge: "Bestseller",
    category: "oils",
    gridCategory: "oil",
    sizes: ["50ml", "100ml"],
    details: "Sourced sustainably from Morocco, our cold-pressed organic Argan Oil is a rich source of Vitamin E, phenols, and fatty acids. It provides ultimate hydration to dry skin, softens split ends, and strengthens brittle nails.",
    howToUse: "Warm 1-2 drops between palms and apply to face, hair ends, or cuticles as needed. Use daily for healthy shine and softness.",
    ingredients: "100% Cold-Pressed Organic Argania Spinosa (Argan) Kernel Oil.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "glow-mask",
    name: "Glow Mask",
    tagline: "Weekly brightening treatment",
    description: "Weekly brightening treatment with natural fruit enzymes.",
    basePrice: 45,
    discountPercent: 30,
    image: "/images/products/mask.jpg",
    badge: null,
    category: "masks",
    gridCategory: "cream",
    sizes: ["50ml", "100ml"],
    details: "Our Glow Mask is formulated with natural AHAs and fruit enzymes from papaya and pumpkin. This weekly treatment gently dissolves dead skin cells, unclogs pores, and resurfaces skin texture for an instant luminous glow.",
    howToUse: "Apply an even layer to clean, dry skin, avoiding the eye area. Leave on for 10-15 minutes. Rinse thoroughly with lukewarm water. Use 1-2 times a week.",
    ingredients: "Aqua, Kaolin, Glycerin, Pumpkin Fruit Ferment Extract, Papain, Glycolic Acid, Lactic Acid, Aloe Vera Extract, Phenoxyethanol.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  },
  {
    id: "balance-toner",
    name: "Balance Toner",
    tagline: "pH restoring botanical mist",
    description: "pH restoring mist with witch hazel and rose water.",
    basePrice: 32,
    discountPercent: 30,
    image: "/images/products/toner.jpg",
    badge: "New",
    category: "toners",
    gridCategory: "oil",
    sizes: ["50ml", "100ml"],
    details: "Rebalance and refresh your skin with our calming mist. Witch Hazel refines pores, while organic Rose Water and Chamomile soothe irritation and prep the skin to absorb maximum hydration from your serums and creams.",
    howToUse: "Mist onto face and neck after cleansing, or apply with a cotton pad. Follow immediately with serums and moisturizers. Can also be used during the day to refresh.",
    ingredients: "Aqua, Rosa Damascena Flower Water, Hamamelis Virginiana (Witch Hazel) Extract, Chamomile Extract, Glycerin, Sodium Benzoate.",
    delivery: "Free standard shipping on orders over $50. Express shipping available at checkout. All orders ship within 1-2 business days. Returns accepted within 30 days of purchase if product is unused and sealed."
  }
]

export function getProductPricing(basePrice: number, size: string, discountPercent: number = 30) {
  const isLarge = size === "100ml"
  const discountedPrice = isLarge ? Math.round(basePrice * 1.3) : basePrice
  const originalPrice = Math.round(discountedPrice / (1 - discountPercent / 100))
  
  return {
    discountedPrice,
    originalPrice,
    discountPercent
  }
}
