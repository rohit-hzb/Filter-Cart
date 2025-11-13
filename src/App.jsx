import React, { useState, useMemo, useEffect } from 'react'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'

const initialProducts = [
  {
    id: 1,
    name: 'Laptop',
    category: 'Electronics',
    price: 1200,
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: 'T-Shirt',
    category: 'Clothing',
    price: 25,
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'The Great Gatsby',
    category: 'Books',
    price: 15,
    image:
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: 'Smartphone',
    category: 'Electronics',
    price: 800,
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Jeans',
    category: 'Clothing',
    price: 50,
    image:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: 'Sapiens',
    category: 'Books',
    price: 20,
    image:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80',
  },
]


export default function App() {
  const [products] = useState(initialProducts)
  const [selectedCategory, setSelectedCategory] = useState('All')

  // cart: { id, name, price, quantity }
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem('cart_v1')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('cart_v1', JSON.stringify(cart))
  }, [cart])

  const categories = useMemo(() => {
    const set = new Set(products.map(p => p.category))
    return ['All', ...Array.from(set)]
  }, [products])

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return products
    return products.filter(p => p.category === selectedCategory)
  }, [products, selectedCategory])

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }]
    })
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  function changeQuantity(productId, newQty) {
    setCart(prev =>
      prev.map(item => (item.id === productId ? { ...item, quantity: Math.max(1, newQty) } : item))
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 md:p-8 bg-red">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-2xl shadow p-6">
          <h1 className="text-2xl font-semibold mb-4">Dynamic Product Filter & Cart</h1>
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full border transition text-sm
                  ${selectedCategory === cat ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onAdd={() => addToCart(p)} />
            ))}

            {filtered.length === 0 && (
              <div className="col-span-full text-gray-500">No products in this category.</div>
            )}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <Cart
            items={cart}
            onRemove={removeFromCart}
            onQtyChange={changeQuantity}
          />
        </div>
      </div>
    </div>
  )
}
