// This file contains data for recyclable materials with their prices
// Prices are per kilogram (₹/kg)

export const materials = [
  {
    id: 1,
    name: "Paper",
    category: "Paper Products",
    price: 12,
    unit: "kg",
    description: "Newspapers, magazines, notebooks, cardboard boxes",
    icon: "📰",
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 2,
    name: "Plastic Bottles",
    category: "Plastics",
    price: 15,
    unit: "kg",
    description: "PET bottles, water bottles, soft drink bottles",
    icon: "🍼",
    color: "bg-green-100 text-green-600"
  },
  {
    id: 3,
    name: "Mixed Plastic",
    category: "Plastics",
    price: 8,
    unit: "kg",
    description: "Plastic bags, wrappers, containers",
    icon: "🛍️",
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: 4,
    name: "Iron/Steel",
    category: "Metals",
    price: 25,
    unit: "kg",
    description: "Old utensils, metal scraps, iron rods",
    icon: "🔧",
    color: "bg-gray-100 text-gray-600"
  },
  {
    id: 5,
    name: "Aluminum",
    category: "Metals",
    price: 110,
    unit: "kg",
    description: "Aluminum cans, foil, old vessels",
    icon: "🥫",
    color: "bg-indigo-100 text-indigo-600"
  },
  {
    id: 6,
    name: "Copper",
    category: "Metals",
    price: 450,
    unit: "kg",
    description: "Copper wires, old electrical items",
    icon: "⚡",
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    id: 7,
    name: "Glass Bottles",
    category: "Glass",
    price: 5,
    unit: "kg",
    description: "Beer bottles, wine bottles, glass containers",
    icon: "🍾",
    color: "bg-teal-100 text-teal-600"
  },
  {
    id: 8,
    name: "E-Waste",
    category: "Electronics",
    price: 20,
    unit: "kg",
    description: "Old phones, computers, keyboards, cables",
    icon: "💻",
    color: "bg-red-100 text-red-600"
  },
  {
    id: 9,
    name: "Cardboard",
    category: "Paper Products",
    price: 10,
    unit: "kg",
    description: "Cardboard boxes, packaging material",
    icon: "📦",
    color: "bg-amber-100 text-amber-600"
  },
  {
    id: 10,
    name: "Books",
    category: "Paper Products",
    price: 14,
    unit: "kg",
    description: "Old textbooks, novels, magazines",
    icon: "📚",
    color: "bg-pink-100 text-pink-600"
  }
];

// Get unique categories
export const categories = [...new Set(materials.map(m => m.category))];
