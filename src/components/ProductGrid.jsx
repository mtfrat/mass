import { useState, useMemo } from 'react'
import './ProductGrid.css'

function ProductGrid({ selectedCategory, setSelectedCategory, addToCart, limit }) {
  const [sortBy, setSortBy] = useState('name')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'todos', label: 'Todos los Repuestos', icon: '🔧' },
    { id: 'suspension', label: 'Suspensión y Amortiguadores', icon: '🔩' },
    { id: 'encendido', label: 'Encendido', icon: '⚡' },
    { id: 'motor', label: 'Motor', icon: '🔧' },
    { id: 'bulbos', label: 'Bulbos', icon: '💡' },
    { id: 'inyeccion', label: 'Inyección', icon: '⛽' },
    { id: 'filtros', label: 'Filtros', icon: '🔽' },
  ]

  const products = [
    // Suspensión y Amortiguadores
    { id: 1, name: 'Amortiguador Delantero Monroe', category: 'suspension', price: 45000, image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=300&fit=crop', brand: 'Monroe', inStock: true, featured: true },
    { id: 2, name: 'Kit Suspensión Delantera', category: 'suspension', price: 85000, image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300&h=300&fit=crop', brand: 'KYB', inStock: true, featured: false },
    { id: 3, name: 'Espiral Trasero', category: 'suspension', price: 25000, image: 'https://images.unsplash.com/photo-1609592153353-c16be4a0dd5b?w=300&h=300&fit=crop', brand: 'Valeo', inStock: true, featured: false },
    { id: 4, name: 'Amortiguador Trasero Bilstein', category: 'suspension', price: 55000, image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=300&fit=crop', brand: 'Bilstein', inStock: false, featured: true },
    
    // Encendido
    { id: 5, name: 'Bujías NGK Iridium', category: 'encendido', price: 8500, image: 'https://images.unsplash.com/photo-1632571401005-ad0d51c0b483?w=300&h=300&fit=crop', brand: 'NGK', inStock: true, featured: true },
    { id: 6, name: 'Bobina de Encendido Bosch', category: 'encendido', price: 32000, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=300&fit=crop', brand: 'Bosch', inStock: true, featured: false },
    { id: 7, name: 'Cables de Bujía Champion', category: 'encendido', price: 15000, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=300&fit=crop', brand: 'Champion', inStock: true, featured: false },
    { id: 8, name: 'Distribuidor Completo', category: 'encendido', price: 75000, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=300&fit=crop', brand: 'Valeo', inStock: true, featured: true },
    
    // Motor
    { id: 9, name: 'Kit de Distribución Gates', category: 'motor', price: 65000, image: 'https://images.unsplash.com/photo-1609592153353-c16be4a0dd5b?w=300&h=300&fit=crop', brand: 'Gates', inStock: true, featured: true },
    { id: 10, name: 'Bomba de Agua', category: 'motor', price: 28000, image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300&h=300&fit=crop', brand: 'Hepu', inStock: true, featured: false },
    { id: 11, name: 'Correa Poly-V', category: 'motor', price: 12000, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=300&fit=crop', brand: 'Continental', inStock: true, featured: false },
    { id: 12, name: 'Tensor de Correa', category: 'motor', price: 18000, image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300&h=300&fit=crop', brand: 'INA', inStock: true, featured: true },
    
    // Bulbos
    { id: 13, name: 'Foco H4 Osram', category: 'bulbos', price: 3500, image: 'https://images.unsplash.com/photo-1632571401005-ad0d51c0b483?w=300&h=300&fit=crop', brand: 'Osram', inStock: true, featured: false },
    { id: 14, name: 'LED H7 Philips', category: 'bulbos', price: 8500, image: 'https://images.unsplash.com/photo-1632571401005-ad0d51c0b483?w=300&h=300&fit=crop', brand: 'Philips', inStock: true, featured: true },
    { id: 15, name: 'Foco Xenon D1S', category: 'bulbos', price: 15000, image: 'https://images.unsplash.com/photo-1632571401005-ad0d51c0b483?w=300&h=300&fit=crop', brand: 'Osram', inStock: false, featured: false },
    { id: 16, name: 'Kit LED H11', category: 'bulbos', price: 12000, image: 'https://images.unsplash.com/photo-1632571401005-ad0d51c0b483?w=300&h=300&fit=crop', brand: 'Philips', inStock: true, featured: false },
    
    // Inyección
    { id: 17, name: 'Inyector Bosch', category: 'inyeccion', price: 45000, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=300&fit=crop', brand: 'Bosch', inStock: true, featured: true },
    { id: 18, name: 'Bomba de Combustible', category: 'inyeccion', price: 85000, image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300&h=300&fit=crop', brand: 'Pierburg', inStock: true, featured: false },
    { id: 19, name: 'Regulador de Presión', category: 'inyeccion', price: 22000, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=300&fit=crop', brand: 'Bosch', inStock: true, featured: false },
    { id: 20, name: 'Sensor MAP', category: 'inyeccion', price: 18000, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=300&fit=crop', brand: 'Valeo', inStock: true, featured: true },
    
    // Filtros
    { id: 21, name: 'Filtro de Aceite Mann', category: 'filtros', price: 4500, image: 'https://images.unsplash.com/photo-1609592153353-c16be4a0dd5b?w=300&h=300&fit=crop', brand: 'Mann', inStock: true, featured: false },
    { id: 22, name: 'Filtro de Aire K&N', category: 'filtros', price: 25000, image: 'https://images.unsplash.com/photo-1609592153353-c16be4a0dd5b?w=300&h=300&fit=crop', brand: 'K&N', inStock: true, featured: true },
    { id: 23, name: 'Filtro de Combustible', category: 'filtros', price: 8500, image: 'https://images.unsplash.com/photo-1609592153353-c16be4a0dd5b?w=300&h=300&fit=crop', brand: 'Mahle', inStock: true, featured: false },
    { id: 24, name: 'Filtro Habitáculo', category: 'filtros', price: 12000, image: 'https://images.unsplash.com/photo-1609592153353-c16be4a0dd5b?w=300&h=300&fit=crop', brand: 'Bosch', inStock: true, featured: false },
  ]

  const filteredProducts = useMemo(() => {
    let filtered = products

    // Filtrar por categoría
    if (selectedCategory && selectedCategory !== 'todos') {
      if (selectedCategory === 'destacados') {
        filtered = filtered.filter(product => product.featured)
      } else {
        filtered = filtered.filter(product => product.category === selectedCategory)
      }
    }

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'brand':
          return a.brand.localeCompare(b.brand)
        default:
          return a.name.localeCompare(b.name)
      }
    })

    // Limitar resultados si se especifica
    if (limit) {
      filtered = filtered.slice(0, limit)
    }

    return filtered
  }, [selectedCategory, searchTerm, sortBy, limit])

  return (
    <section className="products-section">
      {!limit && (
        <div className="products-header">
          <h2>Nuestros Repuestos</h2>
          
          <div className="products-controls">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Buscar repuestos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">Ordenar por Nombre</option>
              <option value="price-low">Precio: Menor a Mayor</option>
              <option value="price-high">Precio: Mayor a Menor</option>
              <option value="brand">Marca</option>
            </select>
          </div>
        </div>
      )}

      <div className="products-container">
        {!limit && setSelectedCategory && (
          <aside className="categories-sidebar">
            <h3>Categorías</h3>
            <div className="categories-list">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-label">{category.label}</span>
                </button>
              ))}
            </div>
          </aside>
        )}

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              {product.featured && <div className="featured-badge">Destacado</div>}
              {!product.inStock && <div className="out-of-stock-badge">Sin Stock</div>}
              
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="product-placeholder" style={{display: 'none'}}>
                  <span className="placeholder-icon">🔧</span>
                </div>
              </div>
              
              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
                <p className="product-brand">{product.brand}</p>
                <div className="product-price">
                  ${product.price.toLocaleString()}
                </div>
                
                <button
                  className={`add-to-cart-btn ${!product.inStock ? 'disabled' : ''}`}
                  onClick={() => product.inStock && addToCart(product)}
                  disabled={!product.inStock}
                >
                  {product.inStock ? 'Agregar al Carrito' : 'Sin Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <p>No se encontraron productos que coincidan con tu búsqueda.</p>
        </div>
      )}
    </section>
  )
}

export default ProductGrid