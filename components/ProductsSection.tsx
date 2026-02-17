'use client'

import { useState } from 'react'

interface Product {
  id: number
  name: string
  category: string
  image: string
  description: string
  price: string
  material: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Classic Wood Frame',
    category: 'Weddings',
    image: '🖼️',
    description: 'Elegant wooden frames perfect for wedding photos and professional portraits.',
    material: 'Premium Oak Wood',
    price: '$49.99',
  },
  {
    id: 2,
    name: 'Modern Metal Frame',
    category: 'Home Decor',
    image: '✨',
    description: 'Sleek metallic frames that complement contemporary interior designs.',
    material: 'Brushed Aluminum',
    price: '$39.99',
  },
  {
    id: 3,
    name: 'Floating Glass Frame',
    category: 'Minimalist',
    image: '💎',
    description: 'Stunning floating frame design that makes your photo the star.',
    material: 'Anti-glare Glass',
    price: '$59.99',
  },
  {
    id: 4,
    name: 'Heritage Ornate Frame',
    category: 'Vintage',
    image: '👑',
    description: 'Beautiful ornate frames with vintage charm for classic photographs.',
    material: 'Gold-toned Resin',
    price: '$54.99',
  },
  {
    id: 5,
    name: 'Rustic Canvas Frame',
    category: 'Casual',
    image: '🎨',
    description: 'Perfect for canvas prints and casual family photos with a rustic touch.',
    material: 'Eco-friendly Wood',
    price: '$44.99',
  },
  {
    id: 6,
    name: 'Gallery Wall Set',
    category: 'Collections',
    image: '🌟',
    description: 'Complete set for creating a stunning gallery wall display.',
    material: 'Mixed Materials',
    price: '$129.99',
  },
]

const categories = ['All', 'Weddings', 'Home Decor', 'Minimalist', 'Vintage', 'Casual', 'Collections']

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Frame Collections</h2>
          <p className="section-subtitle">
            Beautifully crafted frames for every occasion and style
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-orange-400 text-gray-900 shadow-lg'
                  : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-orange-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className={`h-64 flex items-center justify-center text-8xl transition-all duration-300 ${
                hoveredProduct === product.id ? 'bg-gradient-to-br from-orange-400 to-red-500' : 'bg-gray-100'
              }`}>
                {product.image}
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {product.name}
                    </h3>
                    <span className="text-sm text-orange-400 font-semibold">
                      {product.category}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4">
                  {product.description}
                </p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs text-gray-500">
                    {product.material}
                  </span>
                  <span className="text-2xl font-bold text-orange-400">
                    {product.price}
                  </span>
                </div>

                <button className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 ${
                  hoveredProduct === product.id
                    ? 'bg-orange-400 text-gray-900'
                    : 'bg-gray-900 text-white hover:bg-opacity-90'
                }`}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6 text-lg">
            Can't find what you're looking for? We offer custom framing solutions!
          </p>
          <button className="btn-secondary">
            Request a Custom Frame
          </button>
        </div>
      </div>
    </section>
  )
}
