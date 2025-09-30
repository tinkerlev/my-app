// Mock data for Marmoreria Italmar
export const mockData = {
  company: {
    name: "Marmoreria Italmar",
    tagline: "Luxury Stone & Marble Solutions",
    description: "Premium marble and stone craftsmanship for residential and commercial projects",
    phone: "+1 (555) 123-4567",
    email: "info@marmoleriaitalmar.com",
    address: "123 Stone Avenue, Marble City, MC 12345"
  },
  
  services: [
    {
      id: 1,
      title: "Marble Countertops",
      description: "Custom marble countertops for kitchens, bathrooms, and commercial spaces",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop",
      priceRange: "$80-150/sq ft",
      features: ["Custom Design", "Professional Installation", "Lifetime Warranty"]
    },
    {
      id: 2,
      title: "Stone Flooring",
      description: "Elegant marble and natural stone flooring solutions",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=300&fit=crop",
      priceRange: "$60-120/sq ft",
      features: ["Slip Resistant", "Easy Maintenance", "Timeless Beauty"]
    },
    {
      id: 3,
      title: "Custom Sculptures",
      description: "Artistic marble sculptures and monuments",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop",
      priceRange: "Custom Quote",
      features: ["Artistic Design", "Premium Materials", "Handcrafted"]
    },
    {
      id: 4,
      title: "Commercial Projects", 
      description: "Large-scale marble installations for hotels, offices, and restaurants",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop",
      priceRange: "Project Based",
      features: ["Project Management", "Commercial Grade", "Fast Installation"]
    }
  ],

  portfolio: [
    {
      id: 1,
      title: "Luxury Kitchen Renovation",
      category: "Residential",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1556909105-f6d1b501d0c5?w=300&h=200&fit=crop",
      description: "Complete marble countertop installation with matching backsplash"
    },
    {
      id: 2,
      title: "Corporate Lobby",
      category: "Commercial",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&h=200&fit=crop",
      description: "Grand marble entrance with custom stone columns"
    },
    {
      id: 3,
      title: "Master Bathroom",
      category: "Residential", 
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1584622781564-1d987370fda2?w=300&h=200&fit=crop",
      description: "Luxurious marble bathroom with vanity and shower surround"
    },
    {
      id: 4,
      title: "Restaurant Interior",
      category: "Commercial",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop", 
      beforeImage: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=300&h=200&fit=crop",
      description: "Elegant marble bar tops and dining surfaces"
    },
    {
      id: 5,
      title: "Memorial Sculpture",
      category: "Custom Art",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
      description: "Custom marble memorial with intricate carved details"
    },
    {
      id: 6,
      title: "Luxury Flooring",
      category: "Residential",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop",
      beforeImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop", 
      description: "Premium marble flooring with custom patterns"
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Maria Rodriguez",
      role: "Homeowner",
      content: "Exceptional quality and craftsmanship. Our kitchen countertops are absolutely stunning!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "David Chen",
      role: "Restaurant Owner", 
      content: "Professional service from start to finish. The marble bar tops transformed our space completely.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Sarah Johnson",
      role: "Interior Designer",
      content: "I've worked with many marble contractors, but Italmar's attention to detail is unmatched.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ],

  marbleTypes: [
    { name: "Carrara", origin: "Italy", color: "White/Gray", price: "$80-120/sq ft" },
    { name: "Calacatta", origin: "Italy", color: "White/Gold", price: "$150-200/sq ft" },
    { name: "Statuario", origin: "Italy", color: "Pure White", price: "$200-300/sq ft" },
    { name: "Emperador", origin: "Spain", color: "Brown", price: "$60-90/sq ft" },
    { name: "Nero Marquina", origin: "Spain", color: "Black", price: "$70-100/sq ft" },
    { name: "Travertine", origin: "Turkey", color: "Beige/Cream", price: "$40-80/sq ft" }
  ]
};

export const quoteCalculatorOptions = {
  projectTypes: [
    { value: "countertops", label: "Kitchen Countertops", multiplier: 1.0 },
    { value: "bathroom", label: "Bathroom Vanity", multiplier: 1.2 },
    { value: "flooring", label: "Floor Installation", multiplier: 0.8 },
    { value: "commercial", label: "Commercial Project", multiplier: 1.5 },
    { value: "sculpture", label: "Custom Sculpture", multiplier: 3.0 }
  ],
  
  marbleGrades: [
    { value: "standard", label: "Standard Grade", price: 80 },
    { value: "premium", label: "Premium Grade", price: 120 },
    { value: "luxury", label: "Luxury Grade", price: 200 }
  ],

  finishes: [
    { value: "polished", label: "Polished", additionalCost: 0 },
    { value: "honed", label: "Honed", additionalCost: 10 },
    { value: "brushed", label: "Brushed", additionalCost: 15 },
    { value: "tumbled", label: "Tumbled", additionalCost: 20 }
  ]
};