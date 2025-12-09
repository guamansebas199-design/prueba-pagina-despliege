# 🛡️ ReportaSeguro - App de Reporte de Robos

## 📋 Descripción

ReportaSeguro es una plataforma web para reportar incidentes de seguridad, robos y emergencias en tu comunidad. Ayuda a mantener informados a los ciudadanos sobre la seguridad en su zona mediante reportes en tiempo real y un mapa interactivo.

## ✨ Características Principales

### 🔐 Sistema de Autenticación
- Login simple con usuario y contraseña
- Sesión persistente en el navegador
- Perfiles de usuario con avatares personalizados

### 📝 Reportar Incidentes
- Formulario completo para reportar diferentes tipos de incidentes:
  - Robo de vehículo
  - Robo a casa/departamento
  - Robo a persona
  - Asalto
  - Vandalismo
  - Otros
- Geolocalización automática
- Opción de reporte anónimo
- Envío directo a la Policía Nacional del Perú (PNP)

### 🗺️ Mapa de Seguridad
- Visualización de tu ubicación en tiempo real
- Marcadores de reportes cercanos con código de colores:
  - 🔴 Rojo: Incidentes de las últimas 24 horas
  - 🟡 Amarillo: Incidentes de la última semana
  - 🟢 Verde: Otros incidentes
- Zonas de peligro visualizadas con círculos
- Filtros por radio de distancia (1, 2, 5, 10 km)
- Información detallada de cada reporte

### 👥 Reportes de la Comunidad
- Visualización de todos los reportes
- Filtros por tipo de incidente
- Filtros por fecha (hoy, última semana, último mes)
- Estadísticas en tiempo real

### 🚨 Emergencias
- Acceso rápido a números de emergencia:
  - PNP: 105
  - Emergencias: 911
  - SAMU: 106
  - Bomberos: 116
- Botón de pánico para emergencias inmediatas
- Información sobre cómo actuar en emergencias

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet
- Permisos de geolocalización (opcional pero recomendado)

### Instalación Local

1. Descarga todos los archivos del proyecto
2. Abre el archivo `index.html` en tu navegador
3. ¡Listo! La aplicación está funcionando

### Estructura de Archivos

```
reportaseguro/
│
├── index.html          # Página principal
├── styles.css          # Estilos de la aplicación
├── script.js           # Lógica de la aplicación
├── manifest.json       # Configuración PWA
├── sw.js              # Service Worker para funcionalidad offline
└── README.md          # Este archivo
```

## 📱 Uso de la Aplicación

### 1. Iniciar Sesión
- Ingresa cualquier nombre de usuario
- Ingresa una contraseña (mínimo 4 caracteres)
- Haz clic en "Iniciar Sesión"

### 2. Crear un Reporte
- Ve a la pestaña "Reportar"
- Completa el formulario con los detalles del incidente
- Usa el botón "Usar mi ubicación actual" para geolocalización automática
- Marca si deseas enviar el reporte a la PNP
- Envía el reporte

### 3. Ver el Mapa
- Ve a la pestaña "Mapa de Seguridad"
- Permite el acceso a tu ubicación cuando se solicite
- Visualiza tu ubicación y los reportes cercanos
- Haz clic en los marcadores para ver detalles

### 4. Ver Reportes de la Comunidad
- Ve a la pestaña "Comunidad"
- Usa los filtros para buscar reportes específicos
- Visualiza estadísticas en tiempo real

### 5. Emergencias
- Ve a la pestaña "Emergencias"
- Haz clic en los botones para llamar directamente
- Usa el botón de pánico en caso de emergencia inmediata

## 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos y animaciones
- **JavaScript (Vanilla)**: Lógica de la aplicación
- **Leaflet.js**: Mapas interactivos
- **Font Awesome**: Iconos
- **LocalStorage**: Almacenamiento de datos
- **Geolocation API**: Ubicación del usuario
- **Service Workers**: Funcionalidad offline (PWA)

## 🌐 Compatibilidad

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Dispositivos móviles (iOS y Android)

## 📊 Características Técnicas

### PWA (Progressive Web App)
- Instalable en dispositivos móviles y escritorio
- Funcionalidad offline básica
- Caché de recursos estáticos
- Manifest para instalación

### Responsive Design
- Adaptable a todos los tamaños de pantalla
- Optimizado para móviles
- Touch-friendly

### Accesibilidad
- Etiquetas ARIA
- Navegación por teclado
- Alto contraste
- Textos alternativos

### SEO
- Meta tags optimizados
- Open Graph para redes sociales
- Structured Data (Schema.org)
- Sitemap friendly

## 🔒 Privacidad y Seguridad

- Los datos se almacenan localmente en tu navegador
- No se envían datos a servidores externos (excepto APIs de mapas)
- Opción de reportes anónimos
- Sin tracking ni analytics

## 🚀 Despliegue en Producción

### Opción 1: GitHub Pages
1. Sube los archivos a un repositorio de GitHub
2. Ve a Settings > Pages
3. Selecciona la rama main
4. Tu app estará disponible en `https://tuusuario.github.io/reportaseguro`

### Opción 2: Netlify
1. Arrastra la carpeta del proyecto a Netlify Drop
2. Tu app estará disponible en `https://tu-app.netlify.app`

### Opción 3: Vercel
1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta `vercel` en la carpeta del proyecto
3. Sigue las instrucciones

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👥 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Haz fork del proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Para reportar bugs o solicitar features, por favor abre un issue en el repositorio.

## 🎯 Roadmap Futuro

- [ ] Backend con base de datos real
- [ ] Autenticación con OAuth (Google, Facebook)
- [ ] Notificaciones push
- [ ] Chat en tiempo real
- [ ] Integración con APIs de policía
- [ ] Análisis de datos y estadísticas avanzadas
- [ ] Modo oscuro
- [ ] Múltiples idiomas

---

**Desarrollado con ❤️ para crear comunidades más seguras**

🛡️ ReportaSeguro © 2024
