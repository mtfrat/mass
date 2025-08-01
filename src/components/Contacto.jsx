import './Contacto.css'

function Contacto() {
  return (
    <section className="contacto-section">
      <div className="contacto-container">
        <div className="contacto-header">
          <h2>Contacto</h2>
          <p>Visitanos, llamanos o escribinos. Estamos aquí para ayudarte.</p>
        </div>

        <div className="contacto-content">
          {/* Información Principal */}
          <div className="contact-main">
            <div className="business-info">
              <h3>Mass Repuestos</h3>
              <div className="business-details">
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <div>
                    <strong>Dirección</strong>
                    <p>Av. Corrientes 4567<br/>Villa Crespo, C1414 CABA</p>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">📞</span>
                  <div>
                    <strong>Teléfono</strong>
                    <p>+54 11 4857-3692</p>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">📱</span>
                  <div>
                    <strong>WhatsApp</strong>
                    <p>+54 9 11 2345-6789</p>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">✉️</span>
                  <div>
                    <strong>Email</strong>
                    <p>info@massrepuestos.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Horarios */}
            <div className="schedule-info">
              <h3>Horarios de Atención</h3>
              <div className="schedule-grid">
                <div className="schedule-item">
                  <strong>Lunes a Viernes</strong>
                  <span>8:30 - 18:00</span>
                </div>
                <div className="schedule-item">
                  <strong>Sábados</strong>
                  <span>9:00 - 13:00</span>
                </div>
                <div className="schedule-item">
                  <strong>Domingos</strong>
                  <span>Cerrado</span>
                </div>
                <div className="schedule-item">
                  <strong>WhatsApp</strong>
                  <span>24/7 respuesta automática</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa y Cómo Llegar */}
          <div className="location-info">
            <h3>Cómo Llegar</h3>
            
            <div className="map-placeholder">
              <div className="map-icon">🗺️</div>
              <p>Av. Corrientes 4567, Villa Crespo</p>
              <small>Mapa interactivo disponible próximamente</small>
            </div>

            <div className="transport-info">
              <h4>Transporte Público</h4>
              <div className="transport-options">
                <div className="transport-option">
                  <span className="transport-icon">🚇</span>
                  <div>
                    <strong>Subte</strong>
                    <p>Línea B - Estación Malabia<br/>
                    A 3 cuadras del local</p>
                  </div>
                </div>

                <div className="transport-option">
                  <span className="transport-icon">🚌</span>
                  <div>
                    <strong>Colectivos</strong>
                    <p>Líneas: 15, 19, 24, 36, 71, 99, 109, 146, 168</p>
                  </div>
                </div>

                <div className="transport-option">
                  <span className="transport-icon">🚗</span>
                  <div>
                    <strong>Auto</strong>
                    <p>Estacionamiento disponible en la zona<br/>
                    Acceso fácil desde Av. Corrientes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Información Adicional */}
        <div className="additional-info">
          <div className="info-cards">
            <div className="info-card">
              <div className="card-icon">🚚</div>
              <h4>Envíos</h4>
              <p>Envíos a todo el país<br/>
              Gratis desde $25,000<br/>
              24-48hs CABA/GBA</p>
            </div>

            <div className="info-card">
              <div className="card-icon">💳</div>
              <h4>Formas de Pago</h4>
              <p>Efectivo, Tarjetas<br/>
              Transferencia bancaria<br/>
              Mercado Pago</p>
            </div>

            <div className="info-card">
              <div className="card-icon">🔧</div>
              <h4>Servicios</h4>
              <p>Asesoramiento técnico<br/>
              Búsqueda de repuestos<br/>
              Instalación recomendada</p>
            </div>

            <div className="info-card">
              <div className="card-icon">✅</div>
              <h4>Garantía</h4>
              <p>12 meses originales<br/>
              6 meses alternativos<br/>
              Cambios y devoluciones</p>
            </div>
          </div>
        </div>

        {/* Enlaces Rápidos */}
        <div className="quick-contact">
          <h3>Contacto Rápido</h3>
          <div className="quick-contact-buttons">
            <a 
              href="tel:+541148573692" 
              className="contact-btn phone-btn"
            >
              📞 Llamar Ahora
            </a>
            
            <a 
              href="https://wa.me/5491123456789" 
              target="_blank" 
              rel="noopener noreferrer"
              className="contact-btn whatsapp-btn"
            >
              💬 WhatsApp
            </a>
            
            <a 
              href="mailto:info@massrepuestos.com" 
              className="contact-btn email-btn"
            >
              ✉️ Enviar Email
            </a>
            
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="contact-btn maps-btn"
            >
              🗺️ Ver en Maps
            </a>
          </div>
        </div>

        {/* Redes Sociales */}
        <div className="social-media">
          <h4>Seguinos en Redes</h4>
          <div className="social-links">
            <a href="#" className="social-link facebook">
              📘 Facebook
            </a>
            <a href="#" className="social-link instagram">
              📷 Instagram
            </a>
            <a href="#" className="social-link youtube">
              📺 YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacto