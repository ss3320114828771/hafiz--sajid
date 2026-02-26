'use client'

import { useState } from 'react'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import Button from '@/components/ui/Button'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  category: string
  seller: string
}

interface SavedItem {
  id: number
  name: string
  price: number
  image: string
  category: string
}

export default function CartPage() {
  const [cart, setCart] = useState<{
    items: CartItem[]
    savedForLater: SavedItem[]
  }>({
    items: [
      {
        id: 1,
        name: 'AI Agent Pro',
        price: 299,
        quantity: 1,
        image: '🤖',
        category: 'Software',
        seller: 'HSS Technologies'
      },
      {
        id: 2,
        name: 'Web Development Suite',
        price: 199,
        quantity: 2,
        image: '💻',
        category: 'Software',
        seller: 'HSS Technologies'
      },
      {
        id: 3,
        name: 'AI Consulting Package',
        price: 499,
        quantity: 1,
        image: '📊',
        category: 'Service',
        seller: 'HSS Technologies'
      }
    ],
    savedForLater: [
      {
        id: 4,
        name: 'Premium Support Package',
        price: 99,
        image: '🛠️',
        category: 'Service'
      }
    ]
  })

  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [shippingMethod, setShippingMethod] = useState('standard')
  const [giftWrap, setGiftWrap] = useState(false)
  const [insurance, setInsurance] = useState(false)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    
    setCart(prevCart => {
      const updatedItems = prevCart.items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
      
      return {
        ...prevCart,
        items: updatedItems
      }
    })
  }

  const removeItem = (id: number) => {
    setCart(prevCart => ({
      ...prevCart,
      items: prevCart.items.filter(item => item.id !== id)
    }))
  }

  const saveForLater = (id: number) => {
    const item = cart.items.find(item => item.id === id)
    if (item) {
      const savedItem: SavedItem = {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category
      }
      setCart(prevCart => ({
        items: prevCart.items.filter(i => i.id !== id),
        savedForLater: [...prevCart.savedForLater, savedItem]
      }))
    }
  }

  const moveToCart = (id: number) => {
    const item = cart.savedForLater.find(item => item.id === id)
    if (item) {
      const cartItem: CartItem = {
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
        image: item.image,
        category: item.category,
        seller: 'HSS Technologies'
      }
      setCart(prevCart => ({
        items: [...prevCart.items, cartItem],
        savedForLater: prevCart.savedForLater.filter(i => i.id !== id)
      }))
    }
  }

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'save20') {
      setPromoApplied(true)
    }
  }

  // Calculations
  const subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = shippingMethod === 'express' ? 15 : 5
  const giftWrapCost = giftWrap ? 5 : 0
  const insuranceCost = insurance ? 10 : 0
  const discount = promoApplied ? subtotal * 0.2 : 0
  const tax = (subtotal - discount) * 0.1 // 10% tax
  const total = subtotal + shipping + giftWrapCost + insuranceCost + tax - discount

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Box variant="gradient" size="full" rounded="xl" className="mb-4" animate={true}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
              <span className="text-white">Shopping </span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Cart
              </span>
            </h1>
          </Box>
          
          {/* Cart Progress */}
          <div className="flex justify-center items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <span className="text-white">Cart</span>
            </div>
            <div className="w-12 h-0.5 bg-white/20"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-gray-400">2</div>
              <span className="text-gray-400">Checkout</span>
            </div>
            <div className="w-12 h-0.5 bg-white/20"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-gray-400">3</div>
              <span className="text-gray-400">Payment</span>
            </div>
          </div>
        </div>

        {cart.items.length === 0 ? (
          // Empty Cart
          <Card className="p-16 text-center">
            <div className="text-8xl mb-6 animate-bounce">🛒</div>
            <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-8 text-lg">Looks like you haven't added anything to your cart yet</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/products" variant="primary" size="lg">
                Continue Shopping
              </Button>
              <Button href="/products" variant="secondary" size="lg">
                View Deals
              </Button>
            </div>

            {/* Recently Viewed */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <h3 className="text-lg font-bold text-white mb-4">Recently Viewed</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="text-4xl mb-2 text-center">💻</div>
                    <p className="text-sm text-gray-300 text-center">Product {item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ) : (
          <>
            {/* Cart Items and Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {/* Free Shipping Progress */}
                <Card className="p-4 bg-gradient-to-r from-green-500/10 to-blue-500/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">Free Shipping Progress</span>
                    <span className="text-sm text-green-400">${(500 - subtotal).toFixed(2)} away</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((subtotal / 500) * 100, 100)}%` }}
                    ></div>
                  </div>
                </Card>

                {cart.items.map((item) => (
                  <Card key={item.id} className="p-6 group hover:scale-[1.02] transition-all duration-300">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Product Image */}
                      <div className="relative w-24 h-24 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-5xl transform group-hover:scale-110 transition-transform">
                          {item.image}
                        </span>
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <h3 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                              {item.name}
                            </h3>
                            <p className="text-sm text-gray-400">Sold by: {item.seller}</p>
                            <p className="text-xs text-gray-500 mt-1">Category: {item.category}</p>
                          </div>
                          <div className="text-2xl font-bold text-white">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="w-12 text-center text-white font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => saveForLater(item.id)}
                              className="text-sm text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-1"
                              aria-label="Save for later"
                            >
                              <span>⏰</span>
                              Save for later
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-sm text-red-400 hover:text-red-300 transition-colors flex items-center gap-1"
                              aria-label="Remove item"
                            >
                              <span>🗑️</span>
                              Remove
                            </button>
                          </div>
                        </div>

                        {/* Delivery Estimate */}
                        <div className="mt-4 text-xs text-gray-500 flex items-center gap-2">
                          <span>📦</span>
                          <span>Estimated delivery: {shippingMethod === 'express' ? '2-3' : '5-7'} business days</span>
                        </div>

                        {/* Special Offer */}
                        {item.quantity >= 2 && (
                          <div className="mt-3 p-2 bg-green-500/10 rounded-lg">
                            <p className="text-xs text-green-400 flex items-center gap-2">
                              <span>🎉</span>
                              Bulk discount applied! You saved ${(item.price * 0.1 * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Saved for Later */}
                {cart.savedForLater.length > 0 && (
                  <Card className="p-6">
                    <h3 className="text-lg font-bold mb-4 text-white flex items-center gap-2">
                      <span>⏰</span>
                      Saved for Later ({cart.savedForLater.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {cart.savedForLater.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg">
                          <span className="text-3xl">{item.image}</span>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">{item.name}</p>
                            <p className="text-sm text-gray-400">${item.price}</p>
                          </div>
                          <button
                            onClick={() => moveToCart(item.id)}
                            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                            aria-label="Move to cart"
                          >
                            Move to cart
                          </button>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-24">
                  <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Order Summary
                  </h2>

                  {/* Promo Code */}
                  <div className="mb-6">
                    <label htmlFor="promo-code" className="block text-sm text-gray-400 mb-2">Promo Code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="promo-code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                      <button
                        onClick={applyPromoCode}
                        className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                      >
                        Apply
                      </button>
                    </div>
                    {promoApplied && (
                      <p className="text-green-400 text-sm mt-2 flex items-center gap-1">
                        <span>✓</span>
                        Promo SAVE20 applied! 20% discount
                      </p>
                    )}
                  </div>

                  {/* Shipping Method */}
                  <div className="mb-6">
                    <label className="block text-sm text-gray-400 mb-2">Shipping Method</label>
                    <div className="space-y-2">
                      <label className="flex items-center justify-between p-3 bg-white/5 rounded-lg cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            value="standard"
                            checked={shippingMethod === 'standard'}
                            onChange={(e) => setShippingMethod(e.target.value)}
                            className="accent-blue-500"
                          />
                          <div>
                            <p className="text-white text-sm">Standard Shipping</p>
                            <p className="text-xs text-gray-400">5-7 business days</p>
                          </div>
                        </div>
                        <span className="text-white">$5.00</span>
                      </label>

                      <label className="flex items-center justify-between p-3 bg-white/5 rounded-lg cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            value="express"
                            checked={shippingMethod === 'express'}
                            onChange={(e) => setShippingMethod(e.target.value)}
                            className="accent-blue-500"
                          />
                          <div>
                            <p className="text-white text-sm">Express Shipping</p>
                            <p className="text-xs text-gray-400">2-3 business days</p>
                          </div>
                        </div>
                        <span className="text-white">$15.00</span>
                      </label>
                    </div>
                  </div>

                  {/* Additional Options */}
                  <div className="mb-6 space-y-2">
                    <label className="flex items-center gap-3 p-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                        className="accent-blue-500"
                      />
                      <span className="text-sm text-gray-300">Gift wrap ($5.00)</span>
                    </label>
                    <label className="flex items-center gap-3 p-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={insurance}
                        onChange={(e) => setInsurance(e.target.checked)}
                        className="accent-blue-500"
                      />
                      <span className="text-sm text-gray-300">Purchase protection ($10.00)</span>
                    </label>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3 border-t border-white/10 pt-4">
                    <div className="flex justify-between text-gray-300">
                      <span>Subtotal ({cart.items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Shipping</span>
                      <span>${shipping.toFixed(2)}</span>
                    </div>
                    {giftWrap && (
                      <div className="flex justify-between text-gray-300">
                        <span>Gift Wrap</span>
                        <span>$5.00</span>
                      </div>
                    )}
                    {insurance && (
                      <div className="flex justify-between text-gray-300">
                        <span>Insurance</span>
                        <span>$10.00</span>
                      </div>
                    )}
                    {promoApplied && (
                      <div className="flex justify-between text-green-400">
                        <span>Discount (20%)</span>
                        <span>-${discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-300">
                      <span>Tax (10%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-white pt-3 border-t border-white/10">
                      <span>Total</span>
                      <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <Button href="/checkout" variant="primary" size="lg" className="w-full mt-6">
                    Proceed to Checkout
                  </Button>

                  {/* Payment Methods */}
                  <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500 mb-3">We accept</p>
                    <div className="flex justify-center gap-4 text-2xl">
                      <span className="hover:scale-110 transition-transform cursor-pointer" title="Visa">💳</span>
                      <span className="hover:scale-110 transition-transform cursor-pointer" title="Mastercard">💳</span>
                      <span className="hover:scale-110 transition-transform cursor-pointer" title="PayPal">📱</span>
                      <span className="hover:scale-110 transition-transform cursor-pointer" title="Apple Pay">🍎</span>
                    </div>
                  </div>

                  {/* Security Badge */}
                  <div className="mt-4 p-3 bg-green-500/10 rounded-lg text-center">
                    <p className="text-xs text-green-400 flex items-center justify-center gap-2">
                      <span>🔒</span>
                      Secure Checkout - 256-bit SSL Encrypted
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Recommended Products */}
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                You Might Also Like
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((item) => (
                  <Card key={item} className="p-4 text-center hover:scale-105 transition-transform group">
                    <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform">
                      {item === 1 ? '🛡️' : item === 2 ? '📱' : item === 3 ? '💾' : '🔧'}
                    </div>
                    <h3 className="font-bold text-white mb-2">Product Name {item}</h3>
                    <p className="text-gray-400 text-sm mb-3">Short description here</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-white">$99</span>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg text-sm hover:opacity-90 transition-opacity">
                        Add to Cart
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Recently Viewed */}
            <section className="mt-12">
              <h3 className="text-lg font-bold text-white mb-4">Recently Viewed</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer text-center">
                    <div className="text-3xl mb-2">📦</div>
                    <p className="text-xs text-gray-400">Product {item}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Need Help */}
            <section className="mt-8 text-center">
              <Card className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">❓</span>
                    <div className="text-left">
                      <h4 className="text-white font-semibold">Need help with your order?</h4>
                      <p className="text-sm text-gray-400">Contact our support team</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <a href="tel:03084591993" className="text-blue-400 hover:text-blue-300 transition-colors">
                      📞 Call us
                    </a>
                    <a href="/contact" className="text-purple-400 hover:text-purple-300 transition-colors">
                      ✉️ Email us
                    </a>
                  </div>
                </div>
              </Card>
            </section>
          </>
        )}
      </div>
    </div>
  )
}