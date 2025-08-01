import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import Contacto from './components/Contacto'
import Consultas from './components/Consultas'
import Footer from './components/Footer'
import Cart from './components/Cart'

function App() {
  const [currentSection, setCurrentSection] = useState('inicio')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('todos')

  const addToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id)
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  return (
    <div className="App">
      <Header 
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        cartItemsCount={getTotalItems()}
        setIsCartOpen={setIsCartOpen}
      />
      
      {currentSection === 'inicio' && (
        <>
          <Hero setCurrentSection={setCurrentSection} />
          <div className="featured-products">
            <h2>Productos Destacados</h2>
            <ProductGrid 
              selectedCategory="destacados"
              addToCart={addToCart}
              limit={8}
            />
          </div>
        </>
      )}
      
      {currentSection === 'repuestos' && (
        <ProductGrid 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          addToCart={addToCart}
        />
      )}
      
      {currentSection === 'consultas' && <Consultas />}
      {currentSection === 'contacto' && <Contacto />}
      
      <Cart
        isOpen={isCartOpen}
        setIsOpen={setIsCartOpen}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        totalPrice={getTotalPrice()}
      />
      
      <Footer setCurrentSection={setCurrentSection} />
    </div>
  )
}

export default App