import { useState } from 'react'
import './Consultas.css'

function Consultas() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicle: '',
    message: '',
    consultType: 'repuesto'
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    // Aquí integrarías con tu sistema de consultas
    console.log('Consulta enviada:', formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        vehicle: '',
        message: '',
        consultType: 'repuesto'
      })
    }, 3000)
  }

  const faqItems = [
    {
      question: "¿Cómo sé qué repuesto necesito?",
      answer: "Puedes buscar por marca, modelo y año de tu vehículo. También puedes enviarnos el número de chasis o contactarnos directamente para asesoramiento personalizado."
    },
    {
      question: "¿Los repuestos tienen garantía?",
      answer: "Sí, todos nuestros repuestos tienen garantía. Los originales tienen 12 meses y los alternativos 6 meses, ambos contra defectos de fabricación."
    },
    {
      question: "¿Hacen envíos a todo el país?",
      answer: "Sí, enviamos a toda Argentina. Los envíos son gratis para compras superiores a $25,000. Tiempo de entrega: 24-48hs en CABA y GBA, 3-5 días resto del país."
    },
    {
      question: "¿Puedo retirar personalmente?",
      answer: "Sí, tenemos local en Villa Crespo, CABA. Horarios: Lun a Vie 8:30-18:00, Sáb 9:00-13:00. Te recomendamos llamar antes para asegurar stock."
    },
    {
      question: "¿Qué formas de pago aceptan?",
      answer: "Aceptamos efectivo, tarjetas de débito/crédito, transferencia bancaria y Mercado Pago. También financiamos con tarjeta en cuotas sin interés."
    }
  ]

  return (
    <section className="consultas-section">
      <div className="consultas-container">
        <div className="consultas-header">
          <h2>Consultas y Asesoramiento</h2>
          <p>¿Necesitas ayuda para encontrar el repuesto correcto? Nuestros especialistas están aquí para ayudarte.</p>
        </div>

        <div className="consultas-content">
          {/* Formulario de Consulta */}
          <div className="consultation-form">
            <h3>Hacer una Consulta</h3>
            
            {isSubmitted ? (
              <div className="success-message">
                <div className="success-icon">✅</div>
                <h4>¡Consulta Enviada!</h4>
                <p>Nos contactaremos contigo dentro de las próximas 2 horas en horario comercial.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="consult-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre Completo *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Teléfono</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+54 11 1234-5678"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Tipo de Consulta</label>
                    <select
                      name="consultType"
                      value={formData.consultType}
                      onChange={handleInputChange}
                    >
                      <option value="repuesto">Búsqueda de Repuesto</option>
                      <option value="compatibilidad">Compatibilidad</option>
                      <option value="precio">Consulta de Precio</option>
                      <option value="garantia">Garantía</option>
                      <option value="envio">Envío</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Vehículo (Marca, Modelo, Año)</label>
                  <input
                    type="text"
                    name="vehicle"
                    value={formData.vehicle}
                    onChange={handleInputChange}
                    placeholder="Ej: Ford Focus 2018"
                  />
                </div>

                <div className="form-group">
                  <label>Mensaje *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Describe qué repuesto necesitas o cuál es tu consulta..."
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Enviar Consulta
                </button>
              </form>
            )}
          </div>

          {/* Información de Contacto */}
          <div className="contact-info">
            <h3>Otras formas de contacto</h3>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-icon">📞</div>
                <div className="contact-details">
                  <h4>Teléfono</h4>
                  <p>+54 11 4857-3692</p>
                  <span>Lun a Vie 8:30-18:00</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">📱</div>
                <div className="contact-details">
                  <h4>WhatsApp</h4>
                  <p>+54 9 11 2345-6789</p>
                  <span>Respuesta inmediata</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">✉️</div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <p>info@massrepuestos.com</p>
                  <span>Respuesta en 24hs</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">📍</div>
                <div className="contact-details">
                  <h4>Local</h4>
                  <p>Av. Corrientes 4567<br/>Villa Crespo, CABA</p>
                  <span>Lun a Sáb</span>
                </div>
              </div>
            </div>

            <div className="consultation-benefits">
              <h4>¿Por qué consultarnos?</h4>
              <ul>
                <li>✅ Más de 15 años de experiencia</li>
                <li>✅ Asesoramiento técnico especializado</li>
                <li>✅ Garantía en todos los productos</li>
                <li>✅ Precios competitivos</li>
                <li>✅ Stock permanente</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h3>Preguntas Frecuentes</h3>
          <div className="faq-grid">
            {faqItems.map((item, index) => (
              <div key={index} className="faq-item">
                <h4 className="faq-question">{item.question}</h4>
                <p className="faq-answer">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Consultas