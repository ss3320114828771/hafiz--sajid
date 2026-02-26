import Image from 'next/image'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import Button from '@/components/ui/Button'
import { products } from '@/lib/data'

export default function ProductsPage() {
  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))]

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <Box variant="gradient" size="full" rounded="xl" className="mb-8" animate={true}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">Our </span>
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                Products
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover our range of innovative products and services designed to transform your business
            </p>
          </Box>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${index === 0 
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white' 
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="group hover:scale-105 transition-all duration-300"
              hoverEffect={true}
              glowEffect={true}
            >
              {/* Product Image */}
              <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center text-6xl">
                  {product.category === 'Software' ? '💻' : '🛠️'}
                </div>
                
                {/* Sale Badge */}
                {product.id === 1 && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                    SALE
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                    {product.name}
                  </h3>
                  <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">
                    {product.category}
                  </span>
                </div>

                <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-600'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">({product.rating})</span>
                </div>

                {/* Price and Stock */}
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-2xl font-bold text-white">${product.price}</span>
                    {product.id === 1 && (
                      <span className="ml-2 text-sm text-gray-400 line-through">$399</span>
                    )}
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    product.inStock 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button href={`/product-cart/${product.id}`} variant="primary" size="sm" className="flex-1">
                    Buy Now
                  </Button>
                  <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <span className="text-xl">🛒</span>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Featured Products Banner */}
        <section className="mb-16">
          <Card className="p-8 bg-gradient-to-r from-orange-900/30 to-pink-900/30 border-orange-500/30">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                  Featured Product Bundle
                </h2>
                <p className="text-gray-300 mb-4 max-w-lg">
                  Get the complete AI Agent Pro Suite with Web Development Toolkit at a special discounted price
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-white">$449</span>
                  <span className="text-lg text-gray-400 line-through">$698</span>
                  <span className="text-sm text-green-400">Save 35%</span>
                </div>
              </div>
              <Button href="#" variant="primary" size="lg" className="whitespace-nowrap">
                Get the Bundle
              </Button>
            </div>
          </Card>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            Why Choose Our Products
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🚀', title: 'Cutting-edge Technology', desc: 'Built with the latest AI and web technologies' },
              { icon: '🛡️', title: 'Enterprise Security', desc: 'Bank-level security for your peace of mind' },
              { icon: '💯', title: '100% Satisfaction', desc: 'Money-back guarantee if not satisfied' },
            ].map((item, index) => (
              <Card key={index} className="p-6 text-center hover:scale-105 transition-transform">
                <div className="text-5xl mb-4 animate-bounce">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing Table */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            Pricing Plans
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Starter',
                price: 199,
                features: ['Basic AI Agent', 'Web Development', 'Email Support', '1 Project'],
                icon: '🌱',
                popular: false
              },
              {
                name: 'Professional',
                price: 399,
                features: ['Advanced AI Agent', 'Full Web Suite', 'Priority Support', '5 Projects', 'API Access'],
                icon: '⭐',
                popular: true
              },
              {
                name: 'Enterprise',
                price: 799,
                features: ['Custom AI Solutions', 'Enterprise Web Platform', '24/7 Support', 'Unlimited Projects', 'Dedicated Team'],
                icon: '👑',
                popular: false
              }
            ].map((plan, index) => (
              <Card 
                key={index} 
                className={`p-6 relative ${plan.popular ? 'border-2 border-orange-500 transform scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                
                <div className="text-center">
                  <div className="text-5xl mb-4">{plan.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-white">${plan.price}</span>
                    <span className="text-gray-400">/mo</span>
                  </div>
                  
                  <ul className="text-left space-y-2 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="text-green-400">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    href="#" 
                    variant={plan.popular ? 'primary' : 'secondary'} 
                    size="md"
                    className="w-full"
                  >
                    Choose Plan
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and bank transfers for enterprise customers.'
              },
              {
                q: 'Do you offer refunds?',
                a: 'Yes, we offer a 30-day money-back guarantee on all our products.'
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes, we offer a 14-day free trial on all our plans. No credit card required.'
              },
              {
                q: 'What kind of support do you provide?',
                a: 'We provide email support for all plans and 24/7 priority support for enterprise customers.'
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 hover:scale-105 transition-transform">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <span className="text-orange-400">Q:</span>
                  {faq.q}
                </h3>
                <p className="text-gray-400 text-sm flex items-start gap-2">
                  <span className="text-green-400">A:</span>
                  {faq.a}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="text-center">
          <Box variant="glowing" size="full" className="p-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Stay Updated</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for product updates, special offers, and tech insights
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            
            <p className="text-xs text-gray-500 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </Box>
        </section>
      </div>
    </div>
  )
}