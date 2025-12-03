export const categories = [
  {
    slug: "relax-massages",
    name: "Relax Massages",
    image: "/img/service-img1.png",
    description:
      "A soothing massage designed to release tension and calm the mind. Gentle pressure and slow movements help improve circulation and melt stress away.",
    procedures: [
      {
        title: "Consultation",
        text:
          "Our expert stylists begin with a personalized consultation to understand your goals and lifestyle.",
      },
      {
        title: "Preparation – Before Care",
        text:
          "Your hair is gently cleansed and conditioned using premium products to ensure a smooth, healthy base.",
      },
      {
        title: "Hair cut & Styling",
        text:
          "We refine the shape and finish with professional styling techniques for a salon-perfect finish.",
      },
    ],
    subServices: [
      {
        key: "regular",
        label: "Regular Facials",
        explore: [
          { name: "Face Relax Massage (10-15 min)", price: 500 },
          { name: "Hands Relax Massage (10-15 min)", price: 600 },
          { name: "Foot Relax Massage (15-20 min)", price: 650 },
          { name: "Back Relax Massage (15-20 min)", price: 700 },
        ],
      },
      {
        key: "cleanups",
        label: "Cleanups",
        explore: [
          { name: "Coconut Oil Massage (15-20 min)", price: 500 },
          { name: "Figaro Oil Massage (15-20 min)", price: 600 },
          { name: "Argan Oil Massage (20-25 min)", price: 1000 },
        ],
      },
    ],
    relatedPackages: [
      {
        name: "Women's Haircut and Styling",
        desc: "Uses Dreamron premium shampoo and conditioner",
        price: 550,
        image: "/img/service-img1.png",
      },
      {
        name: "Women's Haircut and Styling",
        desc: "Uses Dreamron premium shampoo and conditioner",
        price: 550,
        image: "/img/service-img1.png",
      },
      {
        name: "Women's Haircut and Styling",
        desc: "Uses Dreamron premium shampoo and conditioner",
        price: 550,
        image: "/img/service-img1.png",
      },
    ],
    products: Array.from({ length: 10 }).map((_, i) => ({
      id: `rm-${i + 1}`,
      name: "Women's Haircut and Styling",
      desc: "Uses Dreamron premium shampoo and conditioner",
      price: 550,
      rating: 4.5,
      image: "/img/service-img1.png",
    })),
  },
  {
    slug: "skin-care-beauty",
    name: "Skin care & Beauty",
    image: "/img/service-img1.png",
    description:
      "Soothing treatments to improve glow and hydration for refreshed skin.",
    procedures: [],
    subServices: [
      { key: "regular-facials", label: "Regular Facials", explore: [{ name: "Tan Clear Facial", price: 1700 }] },
      { key: "cleanups", label: "Cleanups", explore: [{ name: "Tan Clear Facial", price: 1700 }] },
      { key: "hydra", label: "Hydra Facial", explore: [{ name: "Hydra Basic", price: 2200 }] },
    ],
    relatedPackages: [],
    products: Array.from({ length: 8 }).map((_, i) => ({
      id: `sc-${i + 1}`,
      name: "Regular Facial",
      desc: "Glow facial with premium care",
      price: 1700,
      rating: 4.6,
      image: "/img/service-img1.png",
    })),
  },
];

export const allCategoriesSummary = categories.map((c) => ({ slug: c.slug, name: c.name, image: c.image }));
