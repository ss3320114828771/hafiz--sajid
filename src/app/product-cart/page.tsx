'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import Button from '@/components/ui/Button'
import { products, initialCart } from '@/lib/data'

export default function ProductCartPage() {
  const [cart, setCart] = useState({
    items: [
      {
        id: 1,
        name: 'AI Agent Pro',
        price: 299,
        quantity: 1,
        image: '🤖',
        category: 'Software'
      },
      {
        id: 2,
        name: 'Web Development Suite',
        price: 199,
        quantity: 2,
        image: '💻',
        category: 'Software'
      }
    ],
    total: 697,
    itemCount: 3
  })

  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [shippingMethod, setShippingMethod] = useState('standard')

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    
    setCart(prevCart => {
      const updatedItems = prevCart.items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
      
      const newTotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const newItemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
      
      return {
        items: updatedItems,
        total: newTotal,
        itemCount: newItemCount
      }
    })
  }

  const removeItem = (id: number) => {
    setCart(prevCart => {
      const updatedItems = prevCart.items.filter(item => item.id !== id)
      const newTotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const newItemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
      
      return {
        items: updatedItems,
        total: newTotal,
        itemCount: newItemCount
      }
    })
  }

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'save20') {
      setPromoApplied(true)
    }
  }

  const getSubtotal = () => cart.total
  const getShipping = () => shippingMethod === 'express' ? 15 : 5
  const getDiscount = () => promoApplied ? cart.total * 0.2 : 0
  const getTotal = () => getSubtotal() + getShipping() - getDiscount()

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Box variant="gradient" size="full" rounded="xl" className="mb-4" animate={true}>
            <h1 className="text-4xl sm:text-5xl font-bold">
              <span className="text-white">Shopping </span>
              <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Cart
              </span>
            </h1>
          </Box>
          
          {/* Cart Summary */}
          <div className="flex justify-center gap-6 text-gray-300">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🛒</span>
              <span>{cart.itemCount} items</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">💰</span>
              <span>Total: ${cart.total}</span>
            </div>
          </div>
        </div>

        {cart.items.length === 0 ? (
          // Empty Cart
          <Card className="p-12 text-center">
            <div className="text-8xl mb-6 animate-bounce">🛒</div>
            <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet</p>
            <Button href="/products" variant="primary" size="lg">
              Continue Shopping
            </Button>
          </Card>
        ) : (
          // Cart with Items
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <Card key={item.id} className="p-6 hover:scale-102 transition-transform">
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-5xl">{item.image}</span>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-400">{item.category}</p>
                        </div>
                        <div className="text-xl font-bold text-white">
                          ${item.price * item.quantity}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-12 text-center text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                          >
                            +
                          </button>
                        </div>

                        {/* Price per item and Remove */}
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-400">
                            ${item.price} each
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-400 hover:text-red-300 transition-colors text-sm flex items-center gap-1"
                          >
                            <span>🗑️</span>
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar for bulk discount */}
                  {item.quantity >= 3 && (
                    <div className="mt-4 p-2 bg-green-500/10 rounded-lg">
                      <p className="text-xs text-green-400 flex items-center gap-2">
                        <span>🎉</span>
                        Bulk discount applied! You saved ${(item.price * 0.1 * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  )}
                </Card>
              ))}

              {/* Continue Shopping */}
              <div className="flex justify-between items-center pt-4">
                <Link href="/products" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span>←</span>
                  Continue Shopping
                </Link>
                <button 
                  onClick={() => setCart({ items: [], total: 0, itemCount: 0 })}
                  className="text-red-400 hover:text-red-300 transition-colors text-sm"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  Order Summary
                </h2>

                {/* Promo Code */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-400 mb-2">Promo Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500"
                    />
                    <button
                      onClick={applyPromoCode}
                      className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-green-400 text-sm mt-2 flex items-center gap-1">
                      <span>✓</span>
                      Promo code applied! 20% discount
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
                          className="accent-green-500"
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
                          className="accent-green-500"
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

                {/* Price Breakdown */}
                <div className="space-y-3 border-t border-white/10 pt-4">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal</span>
                    <span>${getSubtotal()}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span>${getShipping()}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount (20%)</span>
                      <span>-${getDiscount().toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-white pt-3 border-t border-white/10">
                    <span>Total</span>
                    <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                      ${getTotal().toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button href="/checkout" variant="primary" size="lg" className="w-full mt-6">
                  Proceed to Checkout
                </Button>

                {/* Payment Methods */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500 mb-2">We accept</p>
                  <div className="flex justify-center gap-3 text-2xl">
                    <span>💳</span>
                    <span>📱</span>
                    <span>🏦</span>
                    <span>💰</span>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="mt-4 p-3 bg-green-500/10 rounded-lg text-center">
                  <p className="text-xs text-green-400 flex items-center justify-center gap-2">
                    <span>🔒</span>
                    Secure Checkout
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Recommended Products */}
        {cart.items.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              You Might Also Like
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.filter(p => !cart.items.some(item => item.id === p.id)).slice(0, 3).map((product) => (
                <Card key={product.id} className="p-4 text-center hover:scale-105 transition-transform">
                  <div className="text-5xl mb-3">{product.category === 'Software' ? '💻' : '🛠️'}</div>
                  <h3 className="font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-white">${product.price}</span>
                    <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg text-sm hover:opacity-90 transition-opacity">
                      Add to Cart
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}