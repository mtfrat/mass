# Mass Repuestos - Tienda Online de Repuestos Automotrices

Una moderna tienda online de repuestos automotrices desarrollada con React + Vite, inspirada en las mejores prácticas de las tiendas líderes del sector como AUTODOC, Oscaro, y DAPARTO.

## 🚀 Características Principales

### 🎯 Funcionalidades
- **Landing Page Atractiva**: Hero section con gradientes modernos y búsqueda por vehículo
- **Catálogo de Productos**: Más de 24 productos organizados en 6 categorías
- **Sistema de Filtros**: Búsqueda por categoría, texto y ordenamiento
- **Carrito de Compras**: Funcional con actualización de cantidades
- **Formularios de Consulta**: Para asesoramiento técnico personalizado
- **Sección de Contacto**: Información completa y múltiples canales
- **Checkout Preparado**: Listo para integrar Mercado Pago

### 🎨 Diseño y UX
- **Responsive Design**: Optimizado para móvil, tablet y desktop
- **Colores Modernos**: Esquema inspirado en marcas automotrices profesionales
- **Micro-animaciones**: Hover effects y transiciones suaves
- **Tipografía Optimizada**: Segoe UI para máxima legibilidad
- **Gradientes Profesionales**: Efectos visuales modernos sin sobrecargar

## 📱 Secciones de la Web

### 1. **Inicio/Landing**
- Hero section con búsqueda por vehículo
- Productos destacados
- Estadísticas de la empresa
- Call-to-actions estratégicos

### 2. **Repuestos**
- Sidebar con categorías:
  - Suspensión y Amortiguadores
  - Encendido
  - Motor
  - Bulbos
  - Inyección
  - Filtros
- Grid de productos responsive
- Filtros y ordenamiento
- Badges de productos destacados y sin stock

### 3. **Consultas**
- Formulario de consulta técnica
- Información de contacto múltiple
- FAQ con preguntas frecuentes
- Beneficios del servicio

### 4. **Contacto**
- Información completa de la empresa
- Horarios de atención
- Formas de llegar (transporte público)
- Enlaces de contacto rápido
- Redes sociales

### 5. **Carrito**
- Sidebar deslizante
- Control de cantidades
- Formulario de checkout
- Resumen de pedido
- Preparado para Mercado Pago

## 🛠️ Tecnologías Utilizadas

- **React 19.1.0**: Framework frontend
- **Vite 7.0.4**: Build tool y dev server
- **CSS3**: Estilos modernos con Flexbox y Grid
- **ESLint**: Linting para código limpio

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Comandos Disponibles
```bash
# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Preview de producción
npm run preview

# Ejecutar linting
npm run lint
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Header.jsx          # Navegación principal
│   ├── Hero.jsx            # Sección hero del inicio
│   ├── ProductGrid.jsx     # Grid de productos con filtros
│   ├── Cart.jsx            # Carrito lateral
│   ├── Consultas.jsx       # Formulario de consultas
│   ├── Contacto.jsx        # Información de contacto
│   ├── Footer.jsx          # Pie de página
│   └── *.css               # Estilos de cada componente
├── App.jsx                 # Componente principal
├── App.css                 # Estilos globales
├── main.jsx                # Punto de entrada
└── index.css               # Estilos base
```

## 🎨 Paleta de Colores

- **Primario**: #ff6b35 (Naranja vibrante)
- **Secundario**: #2c3e50 (Azul oscuro)
- **Fondo**: #fafafa (Gris muy claro)
- **Texto**: #333333 (Gris oscuro)
- **Éxito**: #28a745 (Verde)
- **Información**: #007bff (Azul)

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🛒 Funcionalidades del Carrito

- Agregar/quitar productos
- Actualizar cantidades
- Cálculo automático de totales
- Formulario de checkout con validación
- Integración preparada para Mercado Pago

## 📞 Información de Contacto (Simulada)

- **Dirección**: Av. Corrientes 4567, Villa Crespo, CABA
- **Teléfono**: +54 11 4857-3692
- **WhatsApp**: +54 9 11 2345-6789
- **Email**: info@massrepuestos.com
- **Horarios**: Lun-Vie 8:30-18:00, Sáb 9:00-13:00

## 🚀 Próximos Pasos para Integración

### Mercado Pago
1. Obtener credenciales de Mercado Pago
2. Instalar SDK: `npm install mercadopago`
3. Configurar en `Cart.jsx` el método `handleCheckout`
4. Implementar webhook para confirmación de pagos

### Base de Datos
1. Conectar a base de datos (MongoDB/PostgreSQL)
2. Crear API para productos
3. Sistema de usuarios y pedidos
4. Panel de administración

### SEO y Performance
1. Implementar React Helmet para meta tags dinámicas
2. Lazy loading de componentes
3. Optimización de imágenes
4. Service Worker para PWA

## 🎯 Características Inspiradas en Líderes del Mercado

### De AUTODOC:
- Búsqueda por vehículo en hero
- Amplio catálogo organizado
- Información técnica detallada

### De Oscaro:
- Design limpio y profesional
- Filtros avanzados
- Garantías destacadas

### De DAPARTO:
- Comparación de precios/marcas
- Multiple opciones de contacto
- Enfoque en ahorro para el cliente

## 📈 Optimizaciones Implementadas

- **Performance**: Componentes optimizados sin re-renders innecesarios
- **UX**: Transiciones suaves y feedback visual
- **Accessibility**: Contraste adecuado y navegación por teclado
- **Mobile-First**: Diseño responsive desde móvil hacia desktop
- **SEO-Ready**: Meta tags y estructura semántica

## 🔧 Personalización

Para adaptar la tienda a tu negocio:

1. **Productos**: Modificar array en `ProductGrid.jsx`
2. **Colores**: Actualizar variables CSS en cada archivo
3. **Contenido**: Cambiar textos en cada componente
4. **Imágenes**: Reemplazar emojis por imágenes reales
5. **Contacto**: Actualizar información en `Contacto.jsx`

## 📝 Notas de Desarrollo

- Todos los estados se manejan con React hooks (useState)
- No se usa localStorage (por restricciones del entorno)
- CSS modular para fácil mantenimiento
- Componentes reutilizables y escalables
- Código comentado para fácil comprensión

---

**Desarrollado con ❤️ para Mass Repuestos**

*¿Necesitas ayuda con la integración? ¡Contacta al desarrollador!*