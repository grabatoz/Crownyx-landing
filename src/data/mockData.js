// Mock data structure - This will be replaced with CMS data
export const mockFeaturedProduct = {
  id: '1',
  name: 'Premium Pro Series',
  tagline: 'Next-Generation Performance',
  description: 'Experience unparalleled quality and innovation with our flagship product. Engineered for excellence, designed for the future.',
  detailedDescription: 'The Premium Pro Series represents the pinnacle of our engineering excellence. This flagship product combines cutting-edge technology with premium materials to deliver unmatched performance. Perfect for professionals who demand the best, it features advanced processing capabilities, superior build quality, and innovative design elements that set it apart from the competition. With comprehensive warranty coverage and eco-friendly manufacturing, it\'s the ideal choice for those who value quality, performance, and sustainability.',
  price: 1299.99,
  discount: 15,
  hasDetailPage: true,
  features: [
    {
      title: 'Advanced Technology',
      description: 'Cutting-edge innovation for superior performance',
      icon: '⚡',
    },
    {
      title: 'Premium Quality',
      description: 'Built with the finest materials and craftsmanship',
      icon: '✨',
    },
    {
      title: 'Eco-Friendly',
      description: 'Sustainable manufacturing processes',
      icon: '🌱',
    },
    {
      title: 'Warranty Included',
      description: 'Comprehensive warranty coverage',
      icon: '🛡️',
    },
  ],
  specifications: [
    { label: 'Material', value: 'Premium Grade' },
    { label: 'Dimensions', value: 'Standard Size' },
    { label: 'Weight', value: 'Lightweight Design' },
    { label: 'Certification', value: 'ISO Certified' },
  ],
  rating: 4.5,
  totalReviews: 127,
  featureDetails: [
    {
      title: 'Advanced Technology',
      description: 'Experience cutting-edge innovation with our latest processor technology. This powerful engine delivers lightning-fast performance for all your computing needs, whether you\'re running complex applications or multitasking between projects.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
    },
    {
      title: 'Premium Build Quality',
      description: 'Crafted with precision using premium materials, this product is built to last. The robust construction ensures durability while maintaining an elegant, professional appearance that stands out in any environment.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    },
    {
      title: 'Eco-Friendly Design',
      description: 'Committed to sustainability, this product features eco-friendly manufacturing processes and recyclable materials. Reduce your carbon footprint without compromising on performance or quality.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop',
    },
    {
      title: 'Comprehensive Warranty',
      description: 'Shop with confidence knowing your purchase is protected. Our comprehensive warranty coverage includes parts, labor, and technical support, ensuring peace of mind for years to come.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
    },
  ],
  reviews: [
    {
      id: 1,
      customerName: 'Ahmed Al-Mansoori',
      rating: 5,
      date: '2024-01-15',
      title: 'Excellent product, highly recommended!',
      comment: 'This product exceeded my expectations. The build quality is outstanding and the performance is exactly what I needed. The customer service was also very helpful when I had questions.',
      verified: true,
      helpful: 23,
    },
    {
      id: 2,
      customerName: 'Sarah Johnson',
      rating: 4,
      date: '2024-01-10',
      title: 'Great value for money',
      comment: 'Really impressed with the quality at this price point. It does everything I need it to do. The only minor issue is the battery life could be slightly better, but overall very satisfied.',
      verified: true,
      helpful: 15,
    },
    {
      id: 3,
      customerName: 'Mohammed Hassan',
      rating: 5,
      date: '2024-01-05',
      title: 'Perfect for my business needs',
      comment: 'As a business owner, I needed something reliable and this product delivers. Fast, efficient, and professional. My team loves using it. Highly recommend for professional use.',
      verified: true,
      helpful: 31,
    },
    {
      id: 4,
      customerName: 'Emily Chen',
      rating: 4,
      date: '2023-12-28',
      title: 'Good product with minor improvements needed',
      comment: 'Overall a solid product. The design is sleek and modern. Performance is good, though I wish it had a few more ports. Still, I\'m happy with my purchase.',
      verified: true,
      helpful: 8,
    },
    {
      id: 5,
      customerName: 'David Williams',
      rating: 5,
      date: '2023-12-20',
      title: 'Outstanding quality and service',
      comment: 'Top-notch product from start to finish. The packaging was excellent, setup was easy, and the product itself is fantastic. Customer support was responsive and helpful.',
      verified: true,
      helpful: 19,
    },
  ],
}

export const mockProducts = [
  {
    id: '2',
    name: 'Elite Series',
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
    description: 'Professional grade solution for demanding applications',
    detailedDescription: 'The Elite Series is designed for professionals who require uncompromising performance. Built with premium components and engineered for reliability, this product excels in demanding environments. Whether you\'re handling complex computations, running intensive applications, or managing critical business operations, the Elite Series delivers consistent, high-performance results. With its robust construction and advanced features, it\'s the perfect choice for businesses that can\'t afford downtime.',
    price: 999.99,
    discount: 20,
    hasDetailPage: true,
  },
  {
    id: '3',
    name: 'Standard Plus',
    category: 'Standard',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop',
    description: 'Reliable performance for everyday use',
    price: 599.99,
    discount: 10,
    hasDetailPage: false, // Will redirect to external site
  },
  {
    id: '4',
    name: 'Compact Pro',
    category: 'Compact',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop',
    description: 'Space-efficient design without compromising quality',
    detailedDescription: 'The Compact Pro is the perfect solution when space is at a premium. Despite its compact footprint, this product doesn\'t compromise on performance or features. It\'s designed to fit seamlessly into any workspace while delivering the power and reliability you need. Ideal for small offices, home offices, or any environment where space optimization is crucial. The Compact Pro proves that great things truly do come in small packages.',
    price: 749.99,
    discount: 25,
    hasDetailPage: true,
  },
  {
    id: '5',
    name: 'Enterprise Edition',
    category: 'Enterprise',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
    description: 'Scalable solution for large-scale operations',
    price: 1999.99,
    discount: 12,
    hasDetailPage: false, // Will redirect to external site
  },
  {
    id: '6',
    name: 'Innovation Series',
    category: 'Innovation',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=600&fit=crop',
    description: 'Next-generation features and capabilities',
    detailedDescription: 'The Innovation Series represents the future of technology, incorporating the latest advancements and cutting-edge features. This forward-thinking product is designed for early adopters and tech enthusiasts who want to stay ahead of the curve. With its innovative design, advanced capabilities, and future-proof architecture, the Innovation Series is built to evolve with your needs. Experience tomorrow\'s technology today.',
    price: 1199.99,
    discount: 18,
    hasDetailPage: true,
  },
  {
    id: '7',
    name: 'Classic Collection',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop',
    description: 'Timeless design with modern functionality',
    price: 449.99,
    discount: 5,
    hasDetailPage: false, // Will redirect to external site
  },
]

// Helper function to get all products including featured
export const getAllProducts = () => {
  return [mockFeaturedProduct, ...mockProducts]
}

// Catalogue products by category
export const catalogueProducts = {
  'iphone-covers-cases': [
    {
      id: 'iphone-case-1',
      name: 'Premium iPhone 15 Pro Max Case',
      description: 'Clear Protective Case with MagSafe Support, Anti-Yellowing Technology',
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241f469a?w=600&h=600&fit=crop',
      price: 29.99,
      discount: 15,
      brand: 'Spigen',
      specs: ['MagSafe Compatible', 'Clear', 'Anti-Yellowing', 'Drop Protection'],
    },
    {
      id: 'iphone-case-2',
      name: 'Rugged iPhone 14 Case',
      description: 'Heavy Duty Protection, Shockproof, Water Resistant',
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241f469a?w=600&h=600&fit=crop',
      price: 39.99,
      discount: 10,
      brand: 'OtterBox',
      specs: ['Shockproof', 'Water Resistant', 'Rugged', 'Military Grade'],
    },
    {
      id: 'iphone-case-3',
      name: 'Leather iPhone 15 Case',
      description: 'Genuine Leather, Premium Feel, Wallet Stand',
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241f469a?w=600&h=600&fit=crop',
      price: 49.99,
      discount: 20,
      brand: 'Apple',
      specs: ['Genuine Leather', 'Wallet Stand', 'Premium', 'MagSafe'],
    },
  ],
  adapters: [
    {
      id: 'adapter-1',
      name: 'USB-C to HDMI Adapter',
      description: '4K 60Hz, USB-C to HDMI, Supports MacBook, iPad Pro',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 24.99,
      discount: 12,
      brand: 'Anker',
      specs: ['4K 60Hz', 'USB-C', 'HDMI', 'MacBook Compatible'],
    },
    {
      id: 'adapter-2',
      name: 'USB-C Hub Multiport Adapter',
      description: '7-in-1: HDMI, USB 3.0, SD Card, USB-C PD, Ethernet',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 49.99,
      discount: 15,
      brand: 'Satechi',
      specs: ['7-in-1', 'HDMI', 'USB 3.0', 'SD Card', 'Ethernet'],
    },
    {
      id: 'adapter-3',
      name: 'Lightning to 3.5mm Adapter',
      description: 'Audio Adapter for iPhone, iPad, iPod',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 9.99,
      discount: 0,
      brand: 'Apple',
      specs: ['Lightning', '3.5mm', 'Audio', 'iPhone Compatible'],
    },
  ],
  chargers: [
    {
      id: 'charger-1',
      name: 'Fast Wireless Charger',
      description: '15W Fast Charging, Qi Compatible, LED Indicator',
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241f469a?w=600&h=600&fit=crop',
      price: 34.99,
      discount: 18,
      brand: 'Belkin',
      specs: ['15W', 'Wireless', 'Qi Compatible', 'Fast Charge'],
    },
    {
      id: 'charger-2',
      name: 'USB-C PD Charger 65W',
      description: 'GaN Technology, Compact Design, Fast Charging for Laptops & Phones',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 44.99,
      discount: 20,
      brand: 'Anker',
      specs: ['65W', 'USB-C PD', 'GaN', 'Fast Charge'],
    },
    {
      id: 'charger-3',
      name: 'MagSafe Charger',
      description: 'Apple MagSafe Compatible, 15W Fast Charging',
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241f469a?w=600&h=600&fit=crop',
      price: 39.99,
      discount: 10,
      brand: 'Apple',
      specs: ['MagSafe', '15W', 'Wireless', 'iPhone Compatible'],
    },
  ],
  'battery-bank': [
    {
      id: 'battery-1',
      name: 'Power Bank 20000mAh',
      description: 'USB-C PD, Wireless Charging, Fast Charge, LED Display',
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241f469a?w=600&h=600&fit=crop',
      price: 59.99,
      discount: 25,
      brand: 'Anker',
      specs: ['20000mAh', 'USB-C PD', 'Wireless', 'Fast Charge'],
    },
    {
      id: 'battery-2',
      name: 'Slim Power Bank 10000mAh',
      description: 'Ultra Slim Design, USB-C, Quick Charge 3.0',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 29.99,
      discount: 15,
      brand: 'RAVPower',
      specs: ['10000mAh', 'Slim', 'USB-C', 'QC 3.0'],
    },
    {
      id: 'battery-3',
      name: 'MagSafe Power Bank 5000mAh',
      description: 'Magnetic Attachment, Wireless Charging, iPhone Compatible',
      image: 'https://images.unsplash.com/photo-1601972602237-8c79241f469a?w=600&h=600&fit=crop',
      price: 49.99,
      discount: 20,
      brand: 'Anker',
      specs: ['5000mAh', 'MagSafe', 'Wireless', 'Magnetic'],
    },
  ],
  'hdmi-cables': [
    {
      id: 'hdmi-1',
      name: 'HDMI 2.1 Cable 8K',
      description: '8K@60Hz, 4K@120Hz, Ultra High Speed, 6ft',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 19.99,
      discount: 10,
      brand: 'Cable Matters',
      specs: ['HDMI 2.1', '8K', '4K 120Hz', '6ft'],
    },
    {
      id: 'hdmi-2',
      name: 'HDMI Cable 4K Ultra HD',
      description: '4K@60Hz, High Speed, Gold Plated, 10ft',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 14.99,
      discount: 15,
      brand: 'Amazon Basics',
      specs: ['4K', '60Hz', 'Gold Plated', '10ft'],
    },
    {
      id: 'hdmi-3',
      name: 'HDMI to USB-C Cable',
      description: '4K@60Hz, USB-C to HDMI, MacBook Compatible, 6ft',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=600&fit=crop',
      price: 24.99,
      discount: 12,
      brand: 'Cable Matters',
      specs: ['USB-C', 'HDMI', '4K', 'MacBook'],
    },
  ],
  'gaming-mouse': [
    {
      id: 'mouse-1',
      name: 'RGB Gaming Mouse',
      description: '16000 DPI, RGB Lighting, Programmable Buttons, Ergonomic',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop',
      price: 79.99,
      discount: 20,
      brand: 'Razer',
      specs: ['16000 DPI', 'RGB', 'Programmable', 'Ergonomic'],
    },
    {
      id: 'mouse-2',
      name: 'Wireless Gaming Mouse',
      description: '25000 DPI, Wireless, Ultra-Lightweight, 70hr Battery',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop',
      price: 99.99,
      discount: 15,
      brand: 'Logitech',
      specs: ['25000 DPI', 'Wireless', 'Lightweight', '70hr Battery'],
    },
    {
      id: 'mouse-3',
      name: 'Pro Gaming Mouse',
      description: '12000 DPI, Wired, RGB, 8 Programmable Buttons',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop',
      price: 49.99,
      discount: 18,
      brand: 'Corsair',
      specs: ['12000 DPI', 'RGB', '8 Buttons', 'Wired'],
    },
  ],
}

// Helper function to get products by category
export const getProductsByCategory = (category) => {
  return catalogueProducts[category] || []
}

// Helper function to get catalogue product by ID
export const getCatalogueProductById = (id) => {
  for (const category in catalogueProducts) {
    const product = catalogueProducts[category].find(p => p.id === id)
    if (product) {
      return {
        ...product,
        categoryType: category,
        categoryName: category
      }
    }
  }
  return null
}

// Helper function to get product by ID (checks both main products and catalogue products)
export const getProductById = (id) => {
  // First check main products
  const allProducts = getAllProducts()
  const mainProduct = allProducts.find(product => product.id === id)
  if (mainProduct) return mainProduct
  
  // Then check catalogue products
  const catalogueProduct = getCatalogueProductById(id)
  if (catalogueProduct) return catalogueProduct
  
  return null
}
