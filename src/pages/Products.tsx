import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';

const Products: React.FC = () => {
  const categories = [
    {
      title: 'Corporate Wear',
      description: 'Professional uniforms and branded apparel',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      products: ['Polo Shirts', 'Button-down Shirts', 'Blazers', 'Ties']
    },
    {
      title: 'Casual Wear',
      description: 'Comfortable everyday clothing with custom prints',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      products: ['T-Shirts', 'Hoodies', 'Tank Tops', 'Sweatshirts']
    },
    {
      title: 'Sports & Active',
      description: 'Athletic wear for teams and fitness enthusiasts',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop',
      products: ['Jerseys', 'Tracksuits', 'Sports T-Shirts', 'Caps']
    },
    {
      title: 'Promotional Items',
      description: 'Marketing materials to promote your brand',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
      products: ['Tote Bags', 'Mugs', 'Pens', 'Keychains']
    },
    {
      title: 'Event Merchandise',
      description: 'Custom items for special events and occasions',
      image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=400&h=300&fit=crop',
      products: ['Event T-Shirts', 'Badges', 'Banners', 'Wristbands']
    },
    {
      title: 'Accessories',
      description: 'Complete your look with branded accessories',
      image: 'https://images.unsplash.com/photo-1529720317453-c8da503f2051?w=400&h=300&fit=crop',
      products: ['Caps & Hats', 'Scarves', 'Badges', 'Patches']
    }
  ];

  const featuredProducts = [
    {
      name: 'Custom Polo Shirt',
      price: 'KSh 1,200',
      image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=300&h=300&fit=crop',
      description: 'High-quality cotton polo with custom embroidery'
    },
    {
      name: 'Corporate T-Shirt',
      price: 'KSh 800',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
      description: 'Premium cotton tee with screen printing'
    },
    {
      name: 'Team Jersey',
      price: 'KSh 1,500',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
      description: 'Moisture-wicking fabric with sublimation print'
    },
    {
      name: 'Branded Hoodie',
      price: 'KSh 2,200',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
      description: 'Comfortable fleece with embroidered logo'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-primary-500">Products</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              Discover our comprehensive range of custom printed and embroidered products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600">
              Popular items loved by our customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                    <button className="bg-white text-black p-2 rounded-full hover:bg-gray-100 transition-colors">
                      <Eye className="w-5 h-5" />
                    </button>
                    <button className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary-600">{product.price}</span>
                    <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors text-sm">
                      Order Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Product Categories
            </h2>
            <p className="text-xl text-gray-600">
              Explore our wide range of customizable products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Available Items:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      {category.products.map((product, productIndex) => (
                        <li key={productIndex}>{product}</li>
                      ))}
                    </ul>
                  </div>
                  <button className="w-full bg-primary-600 text-white py-2 rounded hover:bg-primary-700 transition-colors">
                    View Products
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Something Custom?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
              Can't find what you're looking for? We specialize in custom orders and unique designs tailored to your specific needs.
            </p>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors">
              Request Custom Quote
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
