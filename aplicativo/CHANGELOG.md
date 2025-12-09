# Changelog

Todos los cambios notables de este proyecto serán documentados en este archivo.

## [1.0.0] - 2024-12-08

### ✨ Características Iniciales

#### Autenticación
- Sistema de login simple con usuario y contraseña
- Sesión persistente en localStorage
- Avatares generados automáticamente
- Cierre de sesión

#### Reportes
- Formulario completo para reportar incidentes
- 6 tipos de incidentes: robo de vehículo, casa, persona, asalto, vandalismo, otro
- Geolocalización automática con reverse geocoding
- Opción de reporte anónimo
- Opción de envío a la PNP
- Almacenamiento local de reportes

#### Mapa Interactivo
- Visualización de ubicación del usuario en tiempo real
- Marcadores de reportes cercanos con código de colores
- Sistema de colores por antigüedad:
  - Rojo: últimas 24 horas
  - Amarillo: última semana
  - Verde: más antiguos
- Zonas de peligro visualizadas
- Filtros por radio de distancia (1, 2, 5, 10 km)
- Popups informativos con detalles de cada reporte
- Cálculo de distancia desde ubicación del usuario

#### Comunidad
- Visualización de todos los reportes de la comunidad
- Filtros por tipo de incidente
- Filtros por fecha (hoy, última semana, último mes)
- Estadísticas en tiempo real:
  - Total de reportes
  - Reportes del día
  - Zona más activa

#### Emergencias
- Acceso rápido a números de emergencia:
  - PNP: 105
  - Emergencias: 911
  - SAMU: 106
  - Bomberos: 116
- Botón de pánico para emergencias inmediatas
- Información sobre cómo actuar en emergencias
- Envío automático de ubicación en emergencias

#### Interfaz de Usuario
- Diseño responsive para móviles y escritorio
- Sistema de pestañas para navegación
- Iconos de Font Awesome
- Animaciones y transiciones suaves
- Notificaciones toast
- Loading spinner
- Footer completo con enlaces

#### PWA (Progressive Web App)
- Manifest.json para instalación
- Service Worker para funcionalidad offline
- Caché de recursos estáticos
- Instalable en dispositivos móviles

#### SEO y Accesibilidad
- Meta tags optimizados
- Open Graph para redes sociales
- Structured Data (Schema.org)
- Etiquetas ARIA
- Navegación por teclado
- Focus styles

#### Seguridad
- Headers de seguridad configurados
- Validación de formularios
- Manejo de errores global
- Detección de conexión online/offline

### 🎨 Diseño
- Gradientes modernos
- Paleta de colores consistente
- Tipografía legible
- Espaciado coherente
- Sombras y elevaciones

### 📱 Compatibilidad
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- iOS Safari
- Android Chrome

### 🔧 Tecnologías
- HTML5
- CSS3
- JavaScript (Vanilla)
- Leaflet.js para mapas
- Font Awesome para iconos
- LocalStorage para persistencia
- Geolocation API
- Service Workers

### 📦 Archivos del Proyecto
- index.html - Página principal
- styles.css - Estilos
- script.js - Lógica
- manifest.json - Configuración PWA
- sw.js - Service Worker
- README.md - Documentación
- CHANGELOG.md - Historial de cambios
- .gitignore - Archivos ignorados
- netlify.toml - Configuración Netlify
- vercel.json - Configuración Vercel

---

## Formato del Changelog

Este changelog sigue el formato de [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

### Tipos de cambios
- **✨ Características** - para nuevas funcionalidades
- **🐛 Correcciones** - para corrección de bugs
- **🔧 Cambios** - para cambios en funcionalidades existentes
- **🗑️ Eliminado** - para funcionalidades eliminadas
- **🔒 Seguridad** - para vulnerabilidades corregidas
- **📝 Documentación** - para cambios en documentación
- **🎨 Estilos** - para cambios que no afectan funcionalidad
- **⚡ Rendimiento** - para mejoras de rendimiento
