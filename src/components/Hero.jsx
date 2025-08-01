import './Hero.css'

function Hero({ setCurrentSection }) {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h2>Los Mejores Repuestos para tu Vehículo</h2>
          <p>Más de 50,000 repuestos originales y alternativos. Calidad garantizada, precios competitivos y envío rápido a todo el país.</p>
          
          <div className="hero-features">
            <div className="feature">
              <div className="feature-icon">🚚</div>
              <span>Envío Gratis desde $25,000</span>
            </div>
            <div className="feature">
              <div className="feature-icon">✅</div>
              <span>Garantía en todos los productos</span>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <span>Entrega en 24-48hs</span>
            </div>
          </div>

          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={() => setCurrentSection('repuestos')}
            >
              Ver Repuestos
            </button>
            <button 
              className="btn-secondary"
              onClick={() => setCurrentSection('consultas')}
            >
              Hacer Consulta
            </button>
          </div>
        </div>

        <div className="hero-search">
          <h3>Buscar por tu vehículo</h3>
          <div className="vehicle-search">
            <select className="vehicle-select">
              <option value="">Marca</option>
              <option value="ford">Ford</option>
              <option value="chevrolet">Chevrolet</option>
              <option value="volkswagen">Volkswagen</option>
              <option value="fiat">Fiat</option>
              <option value="toyota">Toyota</option>
              <option value="renault">Renault</option>
              <option value="peugeot">Peugeot</option>
            </select>
            
            <select className="vehicle-select">
              <option value="">Modelo</option>
              <option value="ka">Ka</option>
              <option value="focus">Focus</option>
              <option value="fiesta">Fiesta</option>
              <option value="ecosport">EcoSport</option>
            </select>
            
            <select className="vehicle-select">
              <option value="">Año</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
            </select>
            
            <button className="search-vehicle-btn">
              Buscar Repuestos
            </button>
          </div>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <span className="stat-number">50K+</span>
          <span className="stat-label">Repuestos</span>
        </div>
        <div className="stat">
          <span className="stat-number">15K+</span>
          <span className="stat-label">Clientes</span>
        </div>
        <div className="stat">
          <span className="stat-number">98%</span>
          <span className="stat-label">Satisfacción</span>
        </div>
      </div>
    </section>
  )
}

export default Hero