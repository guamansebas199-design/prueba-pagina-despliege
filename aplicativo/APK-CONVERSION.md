# 📱 Guía para Convertir ReportaSeguro a APK

## 🎯 PROBLEMA SOLUCIONADO
La geolocalización no funcionaba en APKs convertidas desde web apps. Ahora está configurado correctamente.

## ✅ ARCHIVOS NECESARIOS PARA APK

### 1. **config.xml** (Configuración de Cordova)
- ✅ Permisos de ubicación para Android
- ✅ Plugins necesarios (geolocation, device, etc.)
- ✅ Configuración de seguridad
- ✅ Iconos y splash screens

### 2. **script.js** (Código actualizado)
- ✅ Detección automática de entorno (web vs APK)
- ✅ Manejo específico para Cordova/PhoneGap
- ✅ Timeouts aumentados para móviles (30 segundos)
- ✅ Mensajes de error específicos para APK

## 🛠️ HERRAMIENTAS RECOMENDADAS

### **Opción 1: Cordova CLI (Recomendado)**
```bash
# Instalar Cordova
npm install -g cordova

# Crear proyecto
cordova create ReportaSeguro com.reportaseguro.app ReportaSeguro

# Copiar archivos web a www/
# Copiar config.xml a la raíz

# Agregar plataforma Android
cordova platform add android

# Instalar plugins
cordova plugin add cordova-plugin-geolocation
cordova plugin add cordova-plugin-device
cordova plugin add cordova-plugin-whitelist

# Compilar APK
cordova build android
```

### **Opción 2: PhoneGap Build**
1. Subir archivos a PhoneGap Build
2. Incluir config.xml en la raíz
3. Compilar automáticamente

### **Opción 3: Convertidores Online**
- **Website 2 APK Builder** (básico)
- **AppsGeyser** (con limitaciones)
- **Appy Pie** (de pago)

⚠️ **IMPORTANTE:** Los convertidores online pueden no soportar todos los permisos necesarios.

## 📋 CHECKLIST ANTES DE CONVERTIR

### ✅ Archivos Preparados:
- [ ] `index.html` - Página principal
- [ ] `script.js` - JavaScript con soporte Cordova
- [ ] `styles.css` - Estilos CSS
- [ ] `config.xml` - Configuración de Cordova
- [ ] `manifest.json` - Manifest PWA
- [ ] Iconos en diferentes tamaños

### ✅ Configuración Verificada:
- [ ] Permisos de ubicación en config.xml
- [ ] Plugin de geolocalización instalado
- [ ] Detección de Cordova en JavaScript
- [ ] Timeouts aumentados para móviles
- [ ] Manejo de errores específico para APK

## 🔧 CONFIGURACIÓN IMPLEMENTADA

### **Permisos Android (config.xml):**
```xml
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.INTERNET" />
```

### **Plugin de Geolocalización:**
```xml
<plugin name="cordova-plugin-geolocation" spec="^4.1.0">
    <variable name="GEOLOCATION_USAGE_DESCRIPTION" value="Esta app necesita acceso a tu ubicación para reportar incidentes de seguridad" />
</plugin>
```

### **Detección de Entorno (JavaScript):**
```javascript
function esCordova() {
    return !!(window.cordova || window.PhoneGap || window.phonegap);
}
```

## 📱 INSTRUCCIONES PARA EL USUARIO FINAL

### **Después de Instalar la APK:**
1. **Dar Permisos:**
   - Configuración → Aplicaciones → ReportaSeguro
   - Permisos → Ubicación → Permitir

2. **Activar GPS:**
   - Configuración → Ubicación → Activar

3. **Probar Ubicación:**
   - Abrir ReportaSeguro
   - Ir a "Reportar" → "Usar mi ubicación actual"
   - Debe funcionar correctamente

## 🐛 SOLUCIÓN DE PROBLEMAS

### **Si la ubicación no funciona:**
1. Verificar permisos de la app
2. Verificar que GPS esté activado
3. Salir al exterior para mejor señal
4. Reiniciar la app
5. Reinstalar si es necesario

### **Errores Comunes:**
- **"Permiso denegado"** → Activar permisos en Configuración
- **"Ubicación no disponible"** → Activar GPS
- **"Timeout"** → Salir al exterior, mejor señal

## 📞 SOPORTE TÉCNICO

### **Para Desarrolladores:**
- Verificar que config.xml esté en la raíz
- Verificar que los plugins estén instalados
- Revisar logs de Cordova: `cordova run android --verbose`

### **Para Usuarios:**
- Seguir instrucciones de permisos
- Contactar soporte si persisten problemas

---

**ReportaSeguro APK** - Versión optimizada para Android 🛡️📱

## 🎉 RESULTADO ESPERADO

Después de seguir esta guía:
- ✅ La APK tendrá permisos de ubicación
- ✅ Los botones de ubicación funcionarán
- ✅ El mapa se centrará correctamente
- ✅ Los reportes incluirán coordenadas GPS
- ✅ Funcionará sin conexión a internet (para ubicación)

**¡Tu app ReportaSeguro estará lista para Android!** 🚀