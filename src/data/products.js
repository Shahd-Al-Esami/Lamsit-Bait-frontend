const products = [
  {
    id: 1,
    name: "Luxury Cotton Bedding Set",
    category: "Bedroom",
    price: 85,
    oldPrice: 100,
    colors: ["Beige", "White", "Pink"],
    sizes: ["Single", "Double", "King"],
    fabrics: ["Cotton"],
    image: "/images/products/bedding-1.jpg",
    isFeatured: true,
  },

  {
    id: 2,
    name: "Velvet Sofa Cover",
    category: "Living Room",
    price: 65,
    oldPrice: null,
    colors: ["Grey", "Brown", "Beige"],
    sizes: ["Standard", "Large"],
    fabrics: ["Velvet"],
    image: "/images/products/sofa-cover.jpg",
    isFeatured: true,
  },

  {
    id: 3,
    name: "Elegant Window Curtains",
    category: "Curtains",
    price: 45,
    oldPrice: 55,
    colors: ["White", "Beige"],
    sizes: ["Medium", "Large"],
    fabrics: ["Cotton", "Satin"],
    image: "/images/products/curtains.jpg",
    isFeatured: false,
  },
];

export default products;