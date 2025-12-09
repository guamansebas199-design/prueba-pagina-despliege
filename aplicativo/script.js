// Almacenamiento de reportes y usuario
let reportes = [];
let usuario = null;
let mapa = null;
let marcadorUbicacion = null;
let miUbicacion = null;
let watchId = null;

// Base de datos de números de serenazgo - SOLO NÚMEROS FUNCIONALES DE AREQUIPA
const serenazgoDistritos = {
    'alto-selva-alegre': {
        nombre: 'Serenazgo Alto Selva Alegre',
        telefono: '974213981',
        whatsapp: '51974213981',
        region: 'Arequipa'
    },
    'cerro-colorado': {
        nombre: 'Serenazgo Cerro Colorado',
        telefono: '932119360',
        whatsapp: '51932119360',
        region: 'Arequipa'
    },
    'characato': {
        nombre: 'Serenazgo Characato',
        telefono: '963412208',
        whatsapp: '51963412208',
        region: 'Arequipa'
    },
    'jacobo-hunter': {
        nombre: 'Serenazgo Jacobo Hunter',
        telefono: '959517897',
        whatsapp: '51959517897',
        region: 'Arequipa'
    },
    'mariano-melgar': {
        nombre: 'Serenazgo Mariano Melgar',
        telefono: '924097403',
        whatsapp: '51924097403',
        region: 'Arequipa'
    },
    'miraflores': {
        nombre: 'Serenazgo Miraflores',
        telefono: '999906717',
        whatsapp: '51999906717',
        region: 'Arequipa'
    },
    'tiabaya': {
        nombre: 'Serenazgo Tiabaya',
        telefono: '988222326',
        whatsapp: '51988222326',
        region: 'Arequipa'
    },
    'vitor': {
        nombre: 'Serenazgo Vítor',
        telefono: '950156649',
        whatsapp: '51950156649',
        region: 'Arequipa'
    },
    'sachaca': {
        nombre: 'Serenazgo Sachaca',
        telefono: '966938130',
        whatsapp: '51966938130',
        region: 'Arequipa'
    },
    'sabandia': {
        nombre: 'Serenazgo Sabandía',
        telefono: '949335680',
        whatsapp: '51949335680',
        region: 'Arequipa'
    },
    'yarabamba': {
        nombre: 'Serenazgo Yarabamba',
        telefono: '914989643',
        whatsapp: '51914989643',
        region: 'Arequipa'
    },
    'yura': {
        nombre: 'Serenazgo Yura',
        telefono: '949079445',
        whatsapp: '51949079445',
        region: 'Arequipa'
    }
};

// Zonas de riesgo predefinidas por región
const zonasRiesgo = {
    // AREQUIPA
    arequipa: [
        {
            nombre: 'Centro Histórico - Zona Comercial',
            coordenadas: [-16.3988, -71.5369],
            radio: 800,
            nivel: 'medio',
            descripcion: 'Zona comercial con alta concentración de personas. Riesgo de hurtos y robos menores.',
            incidentes: ['robo-persona', 'hurto']
        },
        {
            nombre: 'Terminal Terrestre',
            coordenadas: [-16.4045, -71.5249],
            radio: 600,
            nivel: 'alto',
            descripcion: 'Área de terminal con mucho movimiento. Alto riesgo de robos y estafas.',
            incidentes: ['robo-persona', 'robo-vehiculo', 'estafa']
        },
        {
            nombre: 'Mercado San Camilo',
            coordenadas: [-16.3967, -71.5347],
            radio: 400,
            nivel: 'medio',
            descripcion: 'Mercado tradicional con aglomeraciones. Riesgo de carteristas.',
            incidentes: ['robo-persona', 'hurto']
        },
        {
            nombre: 'Cerro Colorado - Zona Industrial',
            coordenadas: [-16.3742, -71.5847],
            radio: 1000,
            nivel: 'alto',
            descripcion: 'Zona industrial con poca iluminación nocturna. Alto riesgo de asaltos.',
            incidentes: ['asalto', 'robo-vehiculo']
        },
        {
            nombre: 'Paucarpata - Zona Comercial',
            coordenadas: [-16.4234, -71.5456],
            radio: 600,
            nivel: 'medio',
            descripcion: 'Centro comercial de Paucarpata. Riesgo moderado de hurtos.',
            incidentes: ['robo-persona', 'hurto']
        },
        {
            nombre: 'Alto Selva Alegre - Laderas',
            coordenadas: [-16.3456, -71.5289],
            radio: 700,
            nivel: 'alto',
            descripcion: 'Zona de laderas con accesos limitados. Riesgo de asaltos en horas nocturnas.',
            incidentes: ['asalto', 'robo-casa']
        },
        {
            nombre: 'Mariano Melgar - Zona Residencial',
            coordenadas: [-16.3789, -71.5123],
            radio: 500,
            nivel: 'medio',
            descripcion: 'Zona residencial con actividad comercial. Riesgo moderado.',
            incidentes: ['robo-persona', 'vandalismo']
        },
        {
            nombre: 'Jacobo Hunter - Zona Industrial',
            coordenadas: [-16.4567, -71.5678],
            radio: 800,
            nivel: 'medio',
            descripcion: 'Zona industrial y residencial. Riesgo moderado de robos.',
            incidentes: ['robo-vehiculo', 'robo-casa']
        },
        {
            nombre: 'Yanahuara - Centro',
            coordenadas: [-16.3912, -71.5456],
            radio: 400,
            nivel: 'bajo',
            descripcion: 'Zona turística y residencial. Riesgo bajo pero presente.',
            incidentes: ['robo-persona', 'hurto']
        }
    ],
    
    // LIMA METROPOLITANA
    lima: [
        {
            nombre: 'Centro de Lima - Zona Comercial',
            coordenadas: [-12.0464, -77.0428],
            radio: 1000,
            nivel: 'alto',
            descripcion: 'Centro histórico con alta concentración comercial. Riesgo elevado de hurtos y robos.',
            incidentes: ['robo-persona', 'hurto', 'estafa']
        },
        {
            nombre: 'Los Olivos - Zona Comercial',
            coordenadas: [-11.9756, -77.0707],
            radio: 800,
            nivel: 'medio',
            descripcion: 'Zona comercial activa. Riesgo moderado de robos menores.',
            incidentes: ['robo-persona', 'hurto']
        },
        {
            nombre: 'San Juan de Lurigancho - Laderas',
            coordenadas: [-11.9889, -76.9875],
            radio: 1200,
            nivel: 'alto',
            descripcion: 'Zona de laderas con accesos limitados. Alto riesgo de asaltos.',
            incidentes: ['asalto', 'robo-casa', 'robo-vehiculo']
        },
        {
            nombre: 'Comas - Zona Norte',
            coordenadas: [-11.9387, -77.0516],
            radio: 900,
            nivel: 'medio',
            descripcion: 'Distrito populoso con actividad comercial. Riesgo moderado.',
            incidentes: ['robo-persona', 'vandalismo']
        },
        {
            nombre: 'Villa María del Triunfo - Zona Sur',
            coordenadas: [-12.1594, -76.9375],
            radio: 1000,
            nivel: 'alto',
            descripcion: 'Zona sur con problemas de seguridad. Alto riesgo nocturno.',
            incidentes: ['asalto', 'robo-vehiculo', 'robo-casa']
        }
    ],
    
    // CUSCO
    cusco: [
        {
            nombre: 'Centro Histórico de Cusco',
            coordenadas: [-13.5164, -71.9785],
            radio: 600,
            nivel: 'medio',
            descripcion: 'Zona turística con alta concentración de visitantes. Riesgo de hurtos a turistas.',
            incidentes: ['robo-persona', 'hurto', 'estafa']
        },
        {
            nombre: 'Mercado San Pedro',
            coordenadas: [-13.5186, -71.9794],
            radio: 400,
            nivel: 'medio',
            descripcion: 'Mercado tradicional con aglomeraciones. Riesgo de carteristas.',
            incidentes: ['robo-persona', 'hurto']
        }
    ],
    
    // TRUJILLO
    trujillo: [
        {
            nombre: 'Centro Histórico de Trujillo',
            coordenadas: [-8.1116, -79.0287],
            radio: 700,
            nivel: 'medio',
            descripcion: 'Centro histórico con actividad comercial. Riesgo moderado de hurtos.',
            incidentes: ['robo-persona', 'hurto']
        }
    ]
};

// Cargar datos del localStorage de forma segura
try {
    reportes = JSON.parse(localStorage.getItem('reportes')) || [];
    usuario = JSON.parse(localStorage.getItem('usuario')) || null;
} catch (error) {
    console.error('Error al cargar datos del localStorage:', error);
    reportes = [];
    usuario = null;
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    verificarSesion();
    actualizarEstadisticas();
    mostrarReportesComunidad();
    
    // Establecer fecha máxima como hoy
    const fechaInput = document.getElementById('fecha');
    if (fechaInput) {
        const hoy = new Date().toISOString().split('T')[0];
        fechaInput.max = hoy;
        fechaInput.value = hoy;
    }
    
    // Configurar pestañas
    configurarPestanas();
    
    // Configurar modal
    configurarModal();
    
    // Verificar si hay permisos de geolocalización
    if (navigator.geolocation) {
        navigator.permissions.query({name: 'geolocation'}).then(function(result) {
            if (result.state === 'granted') {
                console.log('Permisos de geolocalización concedidos');
            } else if (result.state === 'prompt') {
                console.log('Se solicitarán permisos de geolocalización');
            } else {
                console.log('Permisos de geolocalización denegados');
            }
        }).catch(function(error) {
            console.log('Error al verificar permisos:', error);
        });
    }
    
    // Configurar form de login en inicio
    const loginFormHome = document.getElementById('loginFormHome');
    if (loginFormHome) {
        loginFormHome.addEventListener('submit', function(e) {
            e.preventDefault();
            const usuario = document.getElementById('loginUsuario').value.trim();
            const password = document.getElementById('loginPassword').value;
            loginSimple(usuario, password);
        });
    }
    
    // Configurar form de reporte
    const reportForm = document.getElementById('reportForm');
    if (reportForm) {
        reportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!usuario) {
                mostrarNotificacion('Debes iniciar sesión para reportar', 'error');
                mostrarLogin();
                return;
            }
            
            const distritoSeleccionado = document.getElementById('distrito').value;
            
            if (!distritoSeleccionado) {
                mostrarNotificacion('Por favor selecciona tu distrito', 'error');
                return;
            }
            
            const nuevoReporte = {
                id: Date.now(),
                tipo: document.getElementById('tipo').value,
                fecha: document.getElementById('fecha').value,
                hora: document.getElementById('hora').value,
                distrito: distritoSeleccionado,
                ubicacion: document.getElementById('ubicacion').value,
                latitud: document.getElementById('latitud').value || null,
                longitud: document.getElementById('longitud').value || null,
                descripcion: document.getElementById('descripcion').value,
                contacto: document.getElementById('contacto').value,
                anonimo: document.getElementById('anonimo').checked,
                enviarSerenazgo: true, // Siempre enviar al serenazgo
                usuario: usuario.nombre,
                fechaCreacion: new Date().toISOString()
            };
            
            reportes.unshift(nuevoReporte);
            localStorage.setItem('reportes', JSON.stringify(reportes));
            
            // Enviar reporte automáticamente al serenazgo correspondiente
            enviarReporteSerenazgo(nuevoReporte);
            
            let mensaje = 'Reporte enviado exitosamente y notificado al Serenazgo';
            
            mostrarNotificacion(mensaje, 'success');
            
            this.reset();
            const fechaInput = document.getElementById('fecha');
            if (fechaInput) {
                fechaInput.value = new Date().toISOString().split('T')[0];
            }
            document.getElementById('latitud').value = '';
            document.getElementById('longitud').value = '';
            
            actualizarEstadisticas();
            mostrarReportesComunidad();
            
            // Actualizar mapa si está inicializado
            if (mapa) {
                mostrarReportesCercanos();
            }
        });
    }
});

// Sistema de Pestañas
function configurarPestanas() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            cambiarPestana(tabId);
        });
    });
}

function cambiarPestana(tabId) {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Remover active de todos
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    // Activar el seleccionado
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(`tab-${tabId}`).classList.add('active');
    
    // Si es la pestaña del mapa, inicializar el mapa
    if (tabId === 'mapa') {
        if (!mapa) {
            setTimeout(inicializarMapa, 200);
        } else {
            // Si el mapa ya existe, redimensionar y actualizar
            setTimeout(() => {
                mapa.invalidateSize();
                if (miUbicacion) {
                    mapa.setView(miUbicacion, 16);
                }
            }, 100);
        }
    }
}

// Modal de Login
function configurarModal() {
    const modal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close-modal');
    
    closeBtn.onclick = function() {
        modal.classList.remove('show');
        modal.style.display = 'none';
    }
    
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.classList.remove('show');
            modal.style.display = 'none';
        }
    }
    
    // Form de login del modal
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const usuario = document.getElementById('loginUsuarioModal').value;
        const password = document.getElementById('loginPasswordModal').value;
        loginSimple(usuario, password);
    });
}

function mostrarLogin() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

function loginSimple(nombreUsuario, password) {
    // Validación simple - acepta cualquier usuario y contraseña
    if (!nombreUsuario || !password) {
        mostrarNotificacion('Por favor completa todos los campos', 'error');
        return;
    }
    
    if (password.length < 4) {
        mostrarNotificacion('La contraseña debe tener al menos 4 caracteres', 'error');
        return;
    }
    
    // Mostrar loading
    mostrarLoading(true);
    
    // Simular delay de autenticación para mejor UX
    setTimeout(() => {
        // Crear objeto de usuario
        const nuevoUsuario = {
            nombre: nombreUsuario,
            username: nombreUsuario,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(nombreUsuario)}&background=667eea&color=fff&bold=true`,
            fechaRegistro: new Date().toISOString()
        };
        
        guardarSesion(nuevoUsuario);
        mostrarLoading(false);
    }, 500);
}

// Función para mostrar/ocultar loading
function mostrarLoading(mostrar) {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.style.display = mostrar ? 'flex' : 'none';
    }
}

function guardarSesion(user) {
    try {
        usuario = user;
        localStorage.setItem('usuario', JSON.stringify(user));
        verificarSesion();
        
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        }
        
        mostrarNotificacion(`¡Bienvenido ${user.nombre}!`, 'success');
    } catch (error) {
        console.error('Error al guardar sesión:', error);
        mostrarNotificacion('Error al iniciar sesión. Intenta de nuevo.', 'error');
    }
}

function verificarSesion() {
    if (usuario) {
        // Header
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('userInfo').style.display = 'flex';
        document.getElementById('userName').textContent = usuario.nombre;
        document.getElementById('userAvatar').src = usuario.avatar;
        
        // Página de inicio
        const loginSection = document.getElementById('loginSection');
        const welcomeSection = document.getElementById('welcomeSection');
        
        if (loginSection && welcomeSection) {
            loginSection.style.display = 'none';
            welcomeSection.style.display = 'block';
            document.getElementById('welcomeName').textContent = usuario.nombre;
            document.getElementById('welcomeAvatar').src = usuario.avatar;
        }
    } else {
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('userInfo').style.display = 'none';
        
        // Página de inicio
        const loginSection = document.getElementById('loginSection');
        const welcomeSection = document.getElementById('welcomeSection');
        
        if (loginSection && welcomeSection) {
            loginSection.style.display = 'block';
            welcomeSection.style.display = 'none';
        }
    }
}

function cerrarSesion() {
    usuario = null;
    localStorage.removeItem('usuario');
    verificarSesion();
    mostrarNotificacion('Sesión cerrada', 'success');
}



// Función para actualizar información del serenazgo según distrito
function actualizarSerenazgo() {
    const distritoSelect = document.getElementById('distrito');
    const serenazgoInfo = document.getElementById('serenazgoInfo');
    const serenazgoNombre = document.getElementById('serenazgoNombre');
    const serenazgoTelefono = document.getElementById('serenazgoTelefono');
    
    const distritoSeleccionado = distritoSelect.value;
    
    if (distritoSeleccionado && serenazgoDistritos[distritoSeleccionado]) {
        const serenazgo = serenazgoDistritos[distritoSeleccionado];
        
        serenazgoNombre.textContent = serenazgo.nombre;
        serenazgoTelefono.innerHTML = `
            📞 ${serenazgo.telefono}<br>
            <small style="color: #666; font-size: 0.85rem;">
                <i class="fas fa-map-marker-alt"></i> ${serenazgo.region}
            </small>
        `;
        
        serenazgoInfo.style.display = 'block';
    } else {
        serenazgoInfo.style.display = 'none';
    }
}

// Detectar si estamos en Cordova/PhoneGap
function esCordova() {
    return !!(window.cordova || window.PhoneGap || window.phonegap);
}

// Función para verificar permisos de geolocalización
async function verificarPermisosUbicacion() {
    if (!navigator.geolocation) {
        return false;
    }
    
    // Si estamos en Cordova, verificar de manera diferente
    if (esCordova()) {
        // En Cordova, si geolocation existe, asumimos que tenemos permisos
        return true;
    }
    
    try {
        // Verificar permisos en navegador web
        if (navigator.permissions) {
            const permission = await navigator.permissions.query({name: 'geolocation'});
            return permission.state === 'granted' || permission.state === 'prompt';
        }
        return true; // Asumir que está disponible si no se puede verificar
    } catch (error) {
        console.log('No se pueden verificar permisos:', error);
        return true;
    }
}

// Geolocalización para formulario de reporte
async function obtenerUbicacionActual() {
    // Verificar soporte de geolocalización
    if (!navigator.geolocation) {
        mostrarNotificacion('Tu dispositivo no soporta geolocalización', 'error');
        if (!esCordova()) {
            mostrarInstruccionesUbicacion();
        }
        return;
    }
    
    // En Cordova, esperar a que el dispositivo esté listo
    if (esCordova() && !window.device) {
        mostrarNotificacion('Esperando que la app esté lista...', 'success');
        document.addEventListener('deviceready', obtenerUbicacionActual, false);
        return;
    }
    
    // Verificar permisos (solo en web)
    if (!esCordova()) {
        const tienePermisos = await verificarPermisosUbicacion();
        if (!tienePermisos) {
            mostrarNotificacion('Permisos de ubicación denegados', 'error');
            mostrarInstruccionesUbicacion();
            return;
        }
    }
    
    mostrarNotificacion('Obteniendo ubicación... (puede tomar unos segundos)', 'success');
    
    // Opciones optimizadas según el entorno
    const opciones = esCordova() ? {
        // Opciones para Cordova/APK
        enableHighAccuracy: true,
        timeout: 30000, // 30 segundos para APK
        maximumAge: 600000 // 10 minutos
    } : {
        // Opciones para navegador web
        enableHighAccuracy: true,
        timeout: 15000, // 15 segundos
        maximumAge: 300000 // 5 minutos
    };
    
    navigator.geolocation.getCurrentPosition(
        function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const precision = position.coords.accuracy;
            
            // Actualizar campos del formulario
            document.getElementById('latitud').value = lat.toFixed(6);
            document.getElementById('longitud').value = lng.toFixed(6);
            
            // Guardar ubicación global
            miUbicacion = [lat, lng];
            
            // Mostrar precisión al usuario
            let mensajeExito = 'Ubicación obtenida correctamente';
            if (precision > 100) {
                mensajeExito += ` (precisión: ±${precision.toFixed(0)}m)`;
            }
            
            // Obtener dirección aproximada usando reverse geocoding
            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
                .then(response => response.json())
                .then(data => {
                    if (data.display_name) {
                        document.getElementById('ubicacion').value = data.display_name;
                        mostrarNotificacion(mensajeExito, 'success');
                    }
                })
                .catch(() => {
                    mostrarNotificacion('Ubicación obtenida (sin dirección)', 'success');
                });
        },
        function(error) {
            let mensaje = 'No se pudo obtener la ubicación';
            let solucion = '';
            
            switch(error.code) {
                case 1: // PERMISSION_DENIED
                    mensaje = 'Permiso de ubicación denegado';
                    solucion = esCordova() ? 
                        'Ve a Configuración → Aplicaciones → ReportaSeguro → Permisos → Ubicación → Permitir' : 
                        'Activa los permisos de ubicación en tu navegador';
                    break;
                case 2: // POSITION_UNAVAILABLE
                    mensaje = 'Ubicación no disponible';
                    solucion = esCordova() ?
                        'Activa el GPS en Configuración → Ubicación → Activar' :
                        'Verifica que tengas GPS activado y buena señal';
                    break;
                case 3: // TIMEOUT
                    mensaje = 'Tiempo de espera agotado';
                    solucion = 'Sal al exterior para mejor señal GPS e intenta de nuevo';
                    break;
                default:
                    mensaje = 'Error desconocido al obtener ubicación';
                    solucion = esCordova() ? 
                        'Reinicia la app y verifica los permisos' : 
                        'Intenta recargar la página';
            }
            
            mostrarNotificacion(`${mensaje}. ${solucion}`, 'error');
            
            // Mostrar instrucciones específicas
            if (esCordova()) {
                mostrarInstruccionesAPK();
            } else {
                mostrarInstruccionesUbicacion();
            }
        },
        opciones
    );
}

// Función para mostrar instrucciones de ubicación (navegador web)
function mostrarInstruccionesUbicacion() {
    const instrucciones = `
        📱 INSTRUCCIONES PARA ACTIVAR UBICACIÓN:
        
        🔹 Chrome/Safari: Toca el ícono de candado/información en la barra de direcciones
        🔹 Selecciona "Permisos del sitio" o "Configuración"
        🔹 Activa "Ubicación" o "Geolocalización"
        🔹 Recarga la página
        
        ⚠️ IMPORTANTE: Esta app necesita HTTPS para funcionar correctamente en móviles
    `;
    
    if (confirm('¿Quieres ver las instrucciones para activar la ubicación?')) {
        alert(instrucciones);
    }
}

// Función para mostrar instrucciones específicas para APK
function mostrarInstruccionesAPK() {
    const instrucciones = `
        📱 INSTRUCCIONES PARA APK - ACTIVAR UBICACIÓN:
        
        🔹 Ve a CONFIGURACIÓN de tu Android
        🔹 Busca APLICACIONES o APPS
        🔹 Encuentra "ReportaSeguro"
        🔹 Toca PERMISOS
        🔹 Activa UBICACIÓN → PERMITIR
        
        📍 TAMBIÉN VERIFICA:
        🔹 Configuración → Ubicación → ACTIVAR
        🔹 Sal al exterior para mejor señal GPS
        🔹 Reinicia la app después de dar permisos
        
        ⚠️ IMPORTANTE: La app necesita permisos de ubicación para funcionar
    `;
    
    if (confirm('¿Quieres ver las instrucciones para activar la ubicación en la APK?')) {
        alert(instrucciones);
    }
}

// Inicializar Mapa con Leaflet - Muestra ubicación y reportes cercanos
function inicializarMapa() {
    if (mapa) return;
    
    // Coordenadas de Arequipa, Perú por defecto
    const centroDefault = [-16.4090, -71.5375];
    
    try {
        mapa = L.map('map').setView(centroDefault, 13);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(mapa);
        
        mostrarNotificacion('Mapa inicializado correctamente', 'success');
        
        // Obtener y mostrar ubicación del usuario automáticamente
        setTimeout(() => {
            actualizarMiUbicacion();
        }, 500);
        
    } catch (error) {
        console.error('Error al inicializar mapa:', error);
        mostrarNotificacion('Error al cargar el mapa. Recarga la página.', 'error');
    }
}

function actualizarMapa() {
    if (!mapa) {
        mostrarNotificacion('Inicializando mapa...', 'success');
        inicializarMapa();
        return;
    }
    
    actualizarMiUbicacion();
    setTimeout(() => {
        mostrarReportesCercanos();
    }, 1000);
}

function centrarEnMiUbicacion() {
    if (!mapa) {
        mostrarNotificacion('El mapa no está inicializado. Inicializando...', 'error');
        inicializarMapa();
        return;
    }
    
    if (miUbicacion) {
        mapa.setView(miUbicacion, 16);
        mostrarNotificacion('Mapa centrado en tu ubicación', 'success');
    } else {
        mostrarNotificacion('Obteniendo tu ubicación...', 'success');
        actualizarMiUbicacion();
    }
}

// Nueva función para obtener ubicación desde el mapa
async function obtenerUbicacionMapa() {
    if (!navigator.geolocation) {
        mostrarNotificacion('Tu dispositivo no soporta geolocalización', 'error');
        if (esCordova()) {
            mostrarInstruccionesAPK();
        } else {
            mostrarInstruccionesUbicacion();
        }
        return;
    }
    
    // En Cordova, esperar a que el dispositivo esté listo
    if (esCordova() && !window.device) {
        mostrarNotificacion('Esperando que la app esté lista...', 'success');
        document.addEventListener('deviceready', obtenerUbicacionMapa, false);
        return;
    }
    
    // Verificar permisos (solo en web)
    if (!esCordova()) {
        const tienePermisos = await verificarPermisosUbicacion();
        if (!tienePermisos) {
            mostrarNotificacion('Permisos de ubicación denegados', 'error');
            mostrarInstruccionesUbicacion();
            return;
        }
    }
    
    mostrarNotificacion('Obteniendo tu ubicación...', 'success');
    actualizarMiUbicacion();
}

function actualizarMiUbicacion() {
    if (!navigator.geolocation) {
        mostrarNotificacion('Tu navegador no soporta geolocalización', 'error');
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const precision = position.coords.accuracy;
            
            miUbicacion = [lat, lng];
            
            // Actualizar información en la interfaz
            const infoLatitud = document.getElementById('infoLatitud');
            const infoLongitud = document.getElementById('infoLongitud');
            const infoPrecision = document.getElementById('infoPrecision');
            const infoActualizacion = document.getElementById('infoActualizacion');
            const infoDireccion = document.getElementById('infoDireccion');
            
            if (infoLatitud) infoLatitud.textContent = lat.toFixed(6);
            if (infoLongitud) infoLongitud.textContent = lng.toFixed(6);
            if (infoPrecision) infoPrecision.textContent = `±${precision.toFixed(0)} metros`;
            if (infoActualizacion) infoActualizacion.textContent = new Date().toLocaleTimeString('es-ES');
            
            // Si el mapa existe, actualizar marcador
            if (mapa) {
                // Remover marcador anterior si existe
                if (marcadorUbicacion) {
                    mapa.removeLayer(marcadorUbicacion);
                }
                
                // Limpiar círculos de precisión anteriores
                mapa.eachLayer(function(layer) {
                    if (layer instanceof L.Circle && layer.options.color === '#4285f4') {
                        mapa.removeLayer(layer);
                    }
                });
                
                // Crear icono personalizado con Font Awesome
                const iconoAzul = L.divIcon({
                    html: '<i class="fas fa-map-marker-alt" style="font-size: 40px; color: #4285f4; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);"></i>',
                    iconSize: [40, 40],
                    iconAnchor: [20, 40],
                    popupAnchor: [0, -40],
                    className: 'custom-marker'
                });
                
                // Crear nuevo marcador
                marcadorUbicacion = L.marker([lat, lng], {
                    icon: iconoAzul
                }).addTo(mapa);
                
                marcadorUbicacion.bindPopup(`
                    <div style="text-align: center; min-width: 200px;">
                        <strong style="color: #4285f4; font-size: 1.2rem;"><i class="fas fa-map-marker-alt"></i> Tu Ubicación Actual</strong><br>
                        <p style="margin: 10px 0; color: #555;">
                            <strong>Latitud:</strong> ${lat.toFixed(6)}<br>
                            <strong>Longitud:</strong> ${lng.toFixed(6)}
                        </p>
                        <p style="color: #666; font-size: 0.9rem;"><i class="fas fa-bullseye"></i> Precisión: ±${precision.toFixed(0)} metros</p>
                        <p style="color: #888; font-size: 0.8rem;"><i class="fas fa-clock"></i> ${new Date().toLocaleTimeString('es-ES')}</p>
                    </div>
                `).openPopup();
                
                // Agregar círculo de precisión
                L.circle([lat, lng], {
                    color: '#4285f4',
                    fillColor: '#4285f4',
                    fillOpacity: 0.1,
                    radius: Math.min(precision, 500), // Limitar radio máximo
                    weight: 2
                }).addTo(mapa);
                
                // Centrar mapa en la ubicación
                mapa.setView([lat, lng], 16);
            }
            
            // Obtener dirección usando reverse geocoding
            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`)
                .then(response => response.json())
                .then(data => {
                    if (data.display_name && infoDireccion) {
                        infoDireccion.textContent = data.display_name;
                    }
                })
                .catch(() => {
                    if (infoDireccion) {
                        infoDireccion.textContent = 'No se pudo obtener la dirección';
                    }
                });
            
            mostrarNotificacion('Ubicación actualizada correctamente', 'success');
            
            // Actualizar reportes cercanos después de obtener ubicación
            setTimeout(() => {
                mostrarReportesCercanos();
            }, 500);
        },
        function(error) {
            let mensaje = 'No se pudo obtener tu ubicación';
            if (error.code === 1) {
                mensaje = 'Permiso de ubicación denegado. Actívalo en tu navegador.';
            } else if (error.code === 2) {
                mensaje = 'Ubicación no disponible. Verifica tu conexión GPS.';
            } else if (error.code === 3) {
                mensaje = 'Tiempo de espera agotado. Intenta de nuevo.';
            }
            mostrarNotificacion(mensaje, 'error');
            
            // Actualizar interfaz con error
            const infoDireccion = document.getElementById('infoDireccion');
            if (infoDireccion) {
                infoDireccion.textContent = 'Error al obtener ubicación';
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Mostrar reportes cercanos y zonas de riesgo en el mapa
function mostrarReportesCercanos() {
    if (!mapa || !miUbicacion) return;
    
    const radioKm = parseFloat(document.getElementById('filtroRadio')?.value || 2);
    let reportesCercanos = 0;
    
    // Limpiar marcadores anteriores de reportes y zonas de riesgo
    mapa.eachLayer(function(layer) {
        if (layer instanceof L.Marker && layer !== marcadorUbicacion) {
            mapa.removeLayer(layer);
        }
        if (layer instanceof L.Circle && layer.options.color !== '#4285f4') {
            mapa.removeLayer(layer);
        }
        if (layer instanceof L.Polygon) {
            mapa.removeLayer(layer);
        }
    });
    
    // Verificar qué elementos mostrar según los toggles
    const mostrarZonas = document.getElementById('mostrarZonas')?.checked !== false;
    const mostrarReportesToggle = document.getElementById('mostrarReportes')?.checked !== false;
    
    // Mostrar zonas de riesgo primero (para que estén debajo) si está habilitado
    if (mostrarZonas) {
        mostrarZonasRiesgo();
    }
    
    // Solo procesar reportes si el toggle está activado
    if (!mostrarReportesToggle) {
        // Actualizar contador indicando que los reportes están ocultos
        const infoElement = document.getElementById('infoReportesCercanos');
        if (infoElement) {
            infoElement.innerHTML = '<span style="color: #999;">Reportes ocultos</span>';
        }
        return;
    }
    
    // Filtrar reportes con coordenadas
    const reportesConUbicacion = reportes.filter(r => r.latitud && r.longitud);
    
    reportesConUbicacion.forEach(reporte => {
        const lat = parseFloat(reporte.latitud);
        const lng = parseFloat(reporte.longitud);
        
        // Calcular distancia
        const distancia = calcularDistancia(miUbicacion[0], miUbicacion[1], lat, lng);
        
        if (distancia <= radioKm) {
            reportesCercanos++;
            
            // Determinar color según antigüedad y tipo
            const fechaReporte = new Date(reporte.fecha);
            const hoy = new Date();
            const diffDias = Math.floor((hoy - fechaReporte) / (1000 * 60 * 60 * 24));
            
            let color = '#34a853'; // Verde por defecto
            if (reporte.tipo === 'robo-vehiculo' || reporte.tipo === 'robo-persona' || reporte.tipo === 'asalto' || reporte.tipo === 'emergencia') {
                if (diffDias === 0) {
                    color = '#ea4335'; // Rojo para últimas 24h
                } else if (diffDias <= 7) {
                    color = '#fbbc04'; // Amarillo para última semana
                } else {
                    color = '#ff6b6b'; // Rojo claro para más antiguo
                }
            }
            
            // Crear icono personalizado con animación para reportes recientes
            let iconHtml = `<i class="fas fa-exclamation-triangle" style="font-size: 28px; color: ${color};"></i>`;
            if (diffDias === 0) {
                iconHtml = `<i class="fas fa-exclamation-triangle pulse-danger" style="font-size: 28px; color: ${color};"></i>`;
            }
            
            const iconoReporte = L.divIcon({
                html: iconHtml,
                iconSize: [30, 30],
                iconAnchor: [15, 30],
                popupAnchor: [0, -30],
                className: 'custom-marker'
            });
            
            const marcador = L.marker([lat, lng], {
                icon: iconoReporte
            }).addTo(mapa);
            
            const tipoTexto = obtenerTextoTipo(reporte.tipo);
            const fechaFormateada = formatearFecha(reporte.fecha);
            
            // Determinar nivel de peligro
            let nivelPeligro = 'Bajo';
            let colorPeligro = '#34a853';
            if (diffDias === 0) {
                nivelPeligro = 'MUY ALTO';
                colorPeligro = '#ea4335';
            } else if (diffDias <= 3) {
                nivelPeligro = 'Alto';
                colorPeligro = '#ff6b6b';
            } else if (diffDias <= 7) {
                nivelPeligro = 'Medio';
                colorPeligro = '#fbbc04';
            }
            
            marcador.bindPopup(`
                <div style="min-width: 250px;">
                    <div style="background: ${colorPeligro}; color: white; padding: 8px; margin: -8px -8px 10px -8px; border-radius: 5px 5px 0 0;">
                        <strong style="font-size: 1.1rem;">⚠️ ${tipoTexto}</strong>
                        <div style="font-size: 0.9rem; opacity: 0.9;">Nivel de Riesgo: ${nivelPeligro}</div>
                    </div>
                    <p style="margin: 10px 0; color: #555;">
                        <i class="fas fa-map-marker-alt"></i> <strong>${reporte.ubicacion}</strong><br>
                        <i class="fas fa-calendar"></i> ${fechaFormateada}<br>
                        <i class="fas fa-clock"></i> ${reporte.hora}<br>
                        <i class="fas fa-ruler-horizontal"></i> ${distancia.toFixed(2)} km de ti
                    </p>
                    <p style="color: #666; font-size: 0.9rem; border-top: 1px solid #eee; padding-top: 8px;">
                        ${reporte.descripcion.substring(0, 100)}${reporte.descripcion.length > 100 ? '...' : ''}
                    </p>
                    <div style="margin-top: 10px; padding: 8px; background: #f0f0f0; border-radius: 5px; font-size: 0.85rem;">
                        <i class="fas fa-shield-alt"></i> <strong>Recomendación:</strong> ${obtenerRecomendacionSeguridad(reporte.tipo, diffDias)}
                    </div>
                </div>
            `);
            
            // Agregar círculo de zona de peligro para reportes recientes y graves
            if (diffDias <= 7 && (reporte.tipo === 'robo-vehiculo' || reporte.tipo === 'robo-persona' || reporte.tipo === 'asalto')) {
                const radioCirculo = diffDias === 0 ? 300 : diffDias <= 3 ? 200 : 150;
                L.circle([lat, lng], {
                    color: color,
                    fillColor: color,
                    fillOpacity: diffDias === 0 ? 0.25 : 0.15,
                    radius: radioCirculo,
                    weight: 2,
                    dashArray: diffDias === 0 ? null : '5, 5'
                }).addTo(mapa);
            }
        }
    });
    
    // Actualizar contador de reportes cercanos con más detalle
    const infoElement = document.getElementById('infoReportesCercanos');
    if (infoElement) {
        const reportesRecientes = reportesConUbicacion.filter(r => {
            const distancia = calcularDistancia(miUbicacion[0], miUbicacion[1], parseFloat(r.latitud), parseFloat(r.longitud));
            const diffDias = Math.floor((new Date() - new Date(r.fecha)) / (1000 * 60 * 60 * 24));
            return distancia <= radioKm && diffDias <= 7;
        }).length;
        
        infoElement.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 5px;">
                <span>${reportesCercanos} reporte${reportesCercanos !== 1 ? 's' : ''} en ${radioKm} km</span>
                <span style="font-size: 0.9rem; opacity: 0.8;">${reportesRecientes} reciente${reportesRecientes !== 1 ? 's' : ''} (última semana)</span>
            </div>
        `;
        infoElement.style.color = reportesCercanos > 5 ? '#ea4335' : reportesCercanos > 2 ? '#fbbc04' : '#34a853';
        infoElement.style.fontWeight = 'bold';
    }
}

// Función para mostrar zonas de riesgo predefinidas
function mostrarZonasRiesgo() {
    if (!mapa || !miUbicacion) return;
    
    const radioKm = parseFloat(document.getElementById('filtroRadio')?.value || 2);
    
    // Determinar qué zonas mostrar según la ubicación
    let zonasAMostrar = [];
    
    // Detectar región basada en coordenadas aproximadas
    const lat = miUbicacion[0];
    const lng = miUbicacion[1];
    
    if (lat >= -17 && lat <= -15 && lng >= -72 && lng <= -70) {
        // Región Arequipa
        zonasAMostrar = zonasRiesgo.arequipa || [];
    } else if (lat >= -13 && lat <= -11 && lng >= -78 && lng <= -76) {
        // Región Lima
        zonasAMostrar = zonasRiesgo.lima || [];
    } else if (lat >= -14 && lat <= -13 && lng >= -72 && lng <= -71) {
        // Región Cusco
        zonasAMostrar = zonasRiesgo.cusco || [];
    } else if (lat >= -9 && lat <= -7 && lng >= -80 && lng <= -78) {
        // Región Trujillo
        zonasAMostrar = zonasRiesgo.trujillo || [];
    }
    
    zonasAMostrar.forEach(zona => {
        const distancia = calcularDistancia(miUbicacion[0], miUbicacion[1], zona.coordenadas[0], zona.coordenadas[1]);
        
        // Solo mostrar zonas dentro del radio seleccionado
        if (distancia <= radioKm + 2) { // +2 km de margen para zonas limítrofes
            let color, fillOpacity;
            
            switch (zona.nivel) {
                case 'alto':
                    color = '#dc3545';
                    fillOpacity = 0.3;
                    break;
                case 'medio':
                    color = '#ffc107';
                    fillOpacity = 0.2;
                    break;
                case 'bajo':
                    color = '#28a745';
                    fillOpacity = 0.15;
                    break;
                default:
                    color = '#6c757d';
                    fillOpacity = 0.1;
            }
            
            // Crear círculo de zona de riesgo
            const circuloZona = L.circle(zona.coordenadas, {
                color: color,
                fillColor: color,
                fillOpacity: fillOpacity,
                radius: zona.radio,
                weight: 2,
                dashArray: '10, 5'
            }).addTo(mapa);
            
            // Crear marcador central de la zona
            const iconoZona = L.divIcon({
                html: `<i class="fas fa-exclamation-triangle" style="font-size: 24px; color: ${color}; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));"></i>`,
                iconSize: [24, 24],
                iconAnchor: [12, 24],
                popupAnchor: [0, -24],
                className: 'custom-marker zona-riesgo'
            });
            
            const marcadorZona = L.marker(zona.coordenadas, {
                icon: iconoZona
            }).addTo(mapa);
            
            // Popup informativo de la zona
            marcadorZona.bindPopup(`
                <div style="min-width: 280px;">
                    <div style="background: ${color}; color: white; padding: 10px; margin: -8px -8px 12px -8px; border-radius: 5px 5px 0 0;">
                        <strong style="font-size: 1.2rem;">🚨 ZONA DE RIESGO</strong>
                        <div style="font-size: 1rem; margin-top: 5px;">${zona.nombre}</div>
                    </div>
                    <div style="margin-bottom: 10px;">
                        <strong style="color: ${color};">Nivel de Riesgo: ${zona.nivel.toUpperCase()}</strong>
                    </div>
                    <p style="margin: 10px 0; color: #555; line-height: 1.4;">
                        ${zona.descripcion}
                    </p>
                    <div style="background: #f8f9fa; padding: 10px; border-radius: 5px; margin: 10px 0;">
                        <strong style="color: #495057;">Incidentes Comunes:</strong><br>
                        ${zona.incidentes.map(inc => `<span style="background: #e9ecef; padding: 2px 6px; border-radius: 3px; margin: 2px; display: inline-block; font-size: 0.85rem;">${obtenerTextoTipo(inc)}</span>`).join('')}
                    </div>
                    <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 8px; border-radius: 5px; font-size: 0.9rem;">
                        <i class="fas fa-lightbulb"></i> <strong>Recomendación:</strong><br>
                        ${obtenerRecomendacionZona(zona.nivel)}
                    </div>
                    <div style="margin-top: 10px; font-size: 0.8rem; color: #6c757d;">
                        <i class="fas fa-ruler-horizontal"></i> Radio de influencia: ${zona.radio}m
                    </div>
                </div>
            `);
        }
    });
}

// Función para obtener recomendaciones de seguridad según el tipo de incidente
function obtenerRecomendacionSeguridad(tipo, diasTranscurridos) {
    const recomendaciones = {
        'robo-persona': diasTranscurridos === 0 ? 'Evita transitar solo por esta zona. Mantente alerta.' : 'Transita con precaución, evita mostrar objetos de valor.',
        'robo-vehiculo': 'No dejes objetos visibles en el vehículo. Usa estacionamientos vigilados.',
        'robo-casa': 'Refuerza la seguridad del hogar. Coordina con vecinos.',
        'asalto': diasTranscurridos === 0 ? 'ZONA PELIGROSA: Evita transitar, especialmente de noche.' : 'Transita acompañado y en horarios seguros.',
        'vandalismo': 'Reporta actividades sospechosas a las autoridades.',
        'emergencia': 'Zona con emergencia reciente. Mantente alejado.',
        'otro': 'Mantente alerta y reporta cualquier actividad sospechosa.'
    };
    
    return recomendaciones[tipo] || 'Mantente alerta en esta zona.';
}

// Función para obtener recomendaciones según el nivel de zona de riesgo
function obtenerRecomendacionZona(nivel) {
    const recomendaciones = {
        'alto': 'Evita transitar solo, especialmente de noche. Mantén comunicación constante con familiares.',
        'medio': 'Transita con precaución. Evita mostrar objetos de valor y mantente alerta.',
        'bajo': 'Zona relativamente segura, pero mantén precauciones básicas.'
    };
    
    return recomendaciones[nivel] || 'Mantén precauciones generales de seguridad.';
}

// Calcular distancia entre dos puntos (fórmula de Haversine)
function calcularDistancia(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radio de la Tierra en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// Función para enviar reporte al Serenazgo por WhatsApp
function enviarReporteSerenazgo(reporte) {
    // Obtener información del serenazgo según el distrito
    const serenazgo = serenazgoDistritos[reporte.distrito];
    
    if (!serenazgo) {
        mostrarNotificacion('No se encontró información del serenazgo para este distrito', 'error');
        return;
    }
    
    // Crear mensaje estructurado para el serenazgo
    const tipoTexto = obtenerTextoTipo(reporte.tipo);
    const fechaFormateada = formatearFecha(reporte.fecha);
    const nombreReportante = reporte.anonimo ? 'Anónimo' : reporte.usuario;
    const distritoNombre = serenazgo.nombre.replace('Serenazgo ', '');
    
    let mensaje = `🚨 *REPORTE DE SEGURIDAD - REPORTASEGURO*\n\n`;
    mensaje += `🏛️ *Distrito:* ${distritoNombre}\n`;
    mensaje += `📋 *Tipo:* ${tipoTexto}\n`;
    mensaje += `📅 *Fecha:* ${fechaFormateada}\n`;
    mensaje += `🕐 *Hora:* ${reporte.hora}\n`;
    mensaje += `📍 *Ubicación:* ${reporte.ubicacion}\n`;
    
    if (reporte.latitud && reporte.longitud) {
        mensaje += `🌐 *Coordenadas:* ${reporte.latitud}, ${reporte.longitud}\n`;
        mensaje += `🗺️ *Google Maps:* https://maps.google.com/?q=${reporte.latitud},${reporte.longitud}\n`;
    }
    
    mensaje += `📝 *Descripción:* ${reporte.descripcion}\n`;
    mensaje += `👤 *Reportado por:* ${nombreReportante}\n`;
    
    if (reporte.contacto && !reporte.anonimo) {
        mensaje += `📞 *Contacto:* ${reporte.contacto}\n`;
    }
    
    mensaje += `⏰ *Hora del reporte:* ${new Date().toLocaleString('es-ES')}\n`;
    mensaje += `🆔 *ID del reporte:* ${reporte.id}\n\n`;
    mensaje += `_Mensaje enviado automáticamente desde ReportaSeguro_`;
    
    // Codificar mensaje para URL
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    // Crear URL de WhatsApp con el número específico del distrito
    const urlWhatsApp = `https://wa.me/${serenazgo.whatsapp}?text=${mensajeCodificado}`;
    
    // Abrir WhatsApp en una nueva ventana
    window.open(urlWhatsApp, '_blank');
    
    console.log(`Reporte enviado al ${serenazgo.nombre}:`, reporte.id);
    mostrarNotificacion(`Reporte enviado al ${serenazgo.nombre}`, 'success');
}



// Función específica para enviar emergencias al Serenazgo
function enviarEmergenciaSerenazgo(reporte) {
    // Para emergencias, intentar detectar el distrito o usar uno por defecto
    let serenazgo = null;
    
    if (reporte.distrito && serenazgoDistritos[reporte.distrito]) {
        serenazgo = serenazgoDistritos[reporte.distrito];
    } else {
        // Si no hay distrito, usar Arequipa Cercado como predeterminado
        serenazgo = serenazgoDistritos['arequipa'];
    }
    
    const distritoNombre = serenazgo.nombre.replace('Serenazgo ', '');
    
    let mensaje = `🚨🆘 *EMERGENCIA ACTIVADA - REPORTASEGURO* 🆘🚨\n\n`;
    mensaje += `⚠️ *ATENCIÓN: PERSONA EN PELIGRO INMEDIATO*\n\n`;
    mensaje += `🏛️ *Distrito:* ${distritoNombre}\n`;
    mensaje += `📍 *Ubicación de emergencia:* ${reporte.ubicacion}\n`;
    mensaje += `🌐 *Coordenadas exactas:* ${reporte.latitud}, ${reporte.longitud}\n`;
    mensaje += `🗺️ *Ver ubicación inmediatamente:* https://maps.google.com/?q=${reporte.latitud},${reporte.longitud}\n\n`;
    mensaje += `👤 *Persona en peligro:* ${reporte.usuario}\n`;
    mensaje += `📞 *Contacto:* ${reporte.contacto}\n`;
    mensaje += `⏰ *Hora de activación:* ${new Date().toLocaleString('es-ES')}\n`;
    mensaje += `🆔 *Código de emergencia:* EMG-${reporte.id}\n\n`;
    mensaje += `🚨 *REQUIERE ATENCIÓN INMEDIATA* 🚨\n`;
    mensaje += `_Botón de pánico activado desde ReportaSeguro_`;
    
    const mensajeCodificado = encodeURIComponent(mensaje);
    const urlWhatsApp = `https://wa.me/${serenazgo.whatsapp}?text=${mensajeCodificado}`;
    
    window.open(urlWhatsApp, '_blank');
    console.log(`Emergencia enviada al ${serenazgo.nombre}:`, reporte.id);
}



// Reporte de Emergencia
function reporteEmergencia() {
    if (!usuario) {
        mostrarNotificacion('Debes iniciar sesión primero', 'error');
        mostrarLogin();
        return;
    }
    
    if (!navigator.geolocation) {
        mostrarNotificacion('Tu navegador no soporta geolocalización', 'error');
        return;
    }
    
    if (confirm('¿Estás en una situación de emergencia? Se enviará tu ubicación a las autoridades.')) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                const reporteEmergencia = {
                    id: Date.now(),
                    tipo: 'emergencia',
                    fecha: new Date().toISOString().split('T')[0],
                    hora: new Date().toTimeString().split(' ')[0].substring(0, 5),
                    ubicacion: `EMERGENCIA - Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`,
                    latitud: lat.toFixed(6),
                    longitud: lng.toFixed(6),
                    descripcion: '🆘 EMERGENCIA ACTIVADA - Botón de pánico presionado. Persona en peligro inmediato.',
                    contacto: usuario.email || usuario.nombre,
                    anonimo: false,
                    enviarSerenazgo: true,
                    usuario: usuario.nombre,
                    fechaCreacion: new Date().toISOString()
                };
                
                reportes.unshift(reporteEmergencia);
                localStorage.setItem('reportes', JSON.stringify(reportes));
                
                // Enviar automáticamente al serenazgo
                enviarEmergenciaSerenazgo(reporteEmergencia);
                
                mostrarNotificacion('🆘 Alerta de emergencia enviada al Serenazgo', 'success');
                
                actualizarEstadisticas();
                mostrarReportesComunidad();
                
                // Abrir dialer con 911
                setTimeout(() => {
                    if (confirm('¿Deseas llamar al 911 ahora?')) {
                        window.location.href = 'tel:911';
                    }
                }, 1000);
            },
            function() {
                mostrarNotificacion('No se pudo obtener tu ubicación', 'error');
            }
        );
    }
}

// Función para mostrar reportes de la comunidad
function mostrarReportesComunidad() {
    const reportesList = document.getElementById('reportesComunidadList');
    
    if (!reportesList) return;
    
    if (reportes.length === 0) {
        reportesList.innerHTML = '<p class="no-reports">No hay reportes aún. Sé el primero en reportar.</p>';
        return;
    }
    
    reportesList.innerHTML = reportes.map(reporte => {
        const tipoTexto = obtenerTextoTipo(reporte.tipo);
        const fechaFormateada = formatearFecha(reporte.fecha);
        const nombreUsuario = reporte.anonimo ? 'Anónimo' : (reporte.usuario || 'Usuario');
        
        // Todos los reportes se envían automáticamente al serenazgo
        const indicadores = ' • 🛡️ Enviado al Serenazgo';
        
        return `
            <div class="report-card">
                <span class="report-type">${tipoTexto}</span>
                <h3>${reporte.ubicacion}</h3>
                <div class="report-meta">
                    👤 ${nombreUsuario}<br>
                    📅 ${fechaFormateada} • 🕐 ${reporte.hora}${indicadores}
                </div>
                <p class="report-description">${reporte.descripcion}</p>
                ${reporte.tipo === 'emergencia' ? '<div class="report-status">🆘 EMERGENCIA</div>' : ''}
            </div>
        `;
    }).join('');
}

// Filtrar reportes de la comunidad
function filtrarReportesComunidad() {
    const filtroTipo = document.getElementById('filtroTipoComunidad').value;
    const filtroFecha = document.getElementById('filtroFecha').value;
    
    let reportesFiltrados = [...reportes];
    
    // Filtrar por tipo
    if (filtroTipo !== 'todos') {
        reportesFiltrados = reportesFiltrados.filter(r => r.tipo === filtroTipo);
    }
    
    // Filtrar por fecha
    if (filtroFecha !== 'todos') {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        
        reportesFiltrados = reportesFiltrados.filter(r => {
            const fechaReporte = new Date(r.fecha + 'T00:00:00');
            
            if (filtroFecha === 'hoy') {
                return fechaReporte.getTime() === hoy.getTime();
            } else if (filtroFecha === 'semana') {
                const semanaAtras = new Date(hoy);
                semanaAtras.setDate(semanaAtras.getDate() - 7);
                return fechaReporte >= semanaAtras;
            } else if (filtroFecha === 'mes') {
                const mesAtras = new Date(hoy);
                mesAtras.setMonth(mesAtras.getMonth() - 1);
                return fechaReporte >= mesAtras;
            }
            return true;
        });
    }
    
    // Mostrar resultados filtrados
    const reportesList = document.getElementById('reportesComunidadList');
    
    if (reportesFiltrados.length === 0) {
        reportesList.innerHTML = '<p class="no-reports">No se encontraron reportes con estos filtros.</p>';
        return;
    }
    
    reportesList.innerHTML = reportesFiltrados.map(reporte => {
        const tipoTexto = obtenerTextoTipo(reporte.tipo);
        const fechaFormateada = formatearFecha(reporte.fecha);
        const nombreUsuario = reporte.anonimo ? 'Anónimo' : (reporte.usuario || 'Usuario');
        
        // Todos los reportes se envían automáticamente al serenazgo
        const indicadores = ' • 🛡️ Enviado al Serenazgo';
        
        return `
            <div class="report-card">
                <span class="report-type">${tipoTexto}</span>
                <h3>${reporte.ubicacion}</h3>
                <div class="report-meta">
                    👤 ${nombreUsuario}<br>
                    📅 ${fechaFormateada} • 🕐 ${reporte.hora}${indicadores}
                </div>
                <p class="report-description">${reporte.descripcion}</p>
                ${reporte.tipo === 'emergencia' ? '<div class="report-status">🆘 EMERGENCIA</div>' : ''}
            </div>
        `;
    }).join('');
}

// Función para actualizar estadísticas
function actualizarEstadisticas() {
    document.getElementById('totalReportes').textContent = reportes.length;
    
    const hoy = new Date().toISOString().split('T')[0];
    const reportesHoy = reportes.filter(r => r.fecha === hoy).length;
    document.getElementById('reportesHoy').textContent = reportesHoy;
    
    if (reportes.length > 0) {
        const ubicaciones = {};
        reportes.forEach(r => {
            const zona = r.ubicacion.split(',')[0].trim();
            ubicaciones[zona] = (ubicaciones[zona] || 0) + 1;
        });
        
        const zonaActiva = Object.keys(ubicaciones).reduce((a, b) => 
            ubicaciones[a] > ubicaciones[b] ? a : b
        );
        
        document.getElementById('zonaActiva').textContent = zonaActiva;
    }
}

// Función para obtener texto del tipo de reporte
function obtenerTextoTipo(tipo) {
    const tipos = {
        'robo-vehiculo': 'Robo de Vehículo',
        'robo-casa': 'Robo a Casa',
        'robo-persona': 'Robo a Persona',
        'asalto': 'Asalto',
        'vandalismo': 'Vandalismo',
        'emergencia': '🆘 EMERGENCIA',
        'otro': 'Otro'
    };
    return tipos[tipo] || tipo;
}

// Función para formatear fecha
function formatearFecha(fecha) {
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', opciones);
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = 'success') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.textContent = mensaje;
    notification.className = 'notification show';
    
    if (tipo === 'error') {
        notification.classList.add('error');
    }
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Función para mostrar modal de serenazgos
function mostrarSerenazgos() {
    const modal = document.getElementById('serenazgosModal');
    const grid = document.getElementById('serenazgosGrid');
    
    // Limpiar grid
    grid.innerHTML = '';
    
    // Organizar serenazgos por región
    const serenazgosPorRegion = {};
    Object.entries(serenazgoDistritos).forEach(([key, serenazgo]) => {
        const region = serenazgo.region;
        if (!serenazgosPorRegion[region]) {
            serenazgosPorRegion[region] = [];
        }
        serenazgosPorRegion[region].push({ key, ...serenazgo });
    });
    
    // Crear secciones por región
    Object.entries(serenazgosPorRegion).forEach(([region, serenazgos]) => {
        // Crear título de región
        const regionTitle = document.createElement('div');
        regionTitle.className = 'region-title';
        regionTitle.innerHTML = `
            <h3><i class="fas fa-map-marked-alt"></i> ${region}</h3>
        `;
        grid.appendChild(regionTitle);
        
        // Crear items de serenazgo para esta región
        serenazgos.forEach(serenazgo => {
            const item = document.createElement('div');
            item.className = 'serenazgo-item';
            
            const distritoNombre = serenazgo.nombre;
            
            item.innerHTML = `
                <h4><i class="fas fa-shield-alt"></i> ${distritoNombre}</h4>
                <p class="telefono"><i class="fas fa-phone"></i> ${serenazgo.telefono}</p>
                <a href="https://wa.me/${serenazgo.whatsapp}" target="_blank" class="whatsapp-btn">
                    <i class="fab fa-whatsapp"></i> Abrir WhatsApp
                </a>
            `;
            
            grid.appendChild(item);
        });
    });
    
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

// Función para cerrar modal de serenazgos
function cerrarSerenazgos() {
    const modal = document.getElementById('serenazgosModal');
    modal.classList.remove('show');
    setTimeout(() => modal.style.display = 'none', 300);
}

// Manejo global de errores
window.addEventListener('error', function(event) {
    console.error('Error global:', event.error);
    mostrarNotificacion('Ha ocurrido un error. Por favor recarga la página.', 'error');
});

// Manejo de promesas rechazadas
window.addEventListener('unhandledrejection', function(event) {
    console.error('Promesa rechazada:', event.reason);
    mostrarNotificacion('Error de conexión. Verifica tu internet.', 'error');
});

// Detectar si está online/offline
window.addEventListener('online', function() {
    mostrarNotificacion('Conexión restaurada', 'success');
});

window.addEventListener('offline', function() {
    mostrarNotificacion('Sin conexión a internet', 'error');
});

// Prevenir pérdida de datos al cerrar
window.addEventListener('beforeunload', function(e) {
    // Guardar datos pendientes si los hay
    if (reportes.length > 0) {
        try {
            localStorage.setItem('reportes', JSON.stringify(reportes));
        } catch (error) {
            console.error('Error al guardar reportes:', error);
        }
    }
});

// Soporte adicional para Cordova/PhoneGap APK
if (esCordova()) {
    // Esperar a que Cordova esté listo
    document.addEventListener('deviceready', function() {
        console.log('Cordova/PhoneGap está listo');
        
        // Verificar que los plugins estén disponibles
        if (navigator.geolocation) {
            console.log('Plugin de geolocalización disponible');
        } else {
            console.error('Plugin de geolocalización NO disponible');
        }
        
        // Configurar eventos específicos de la app móvil
        document.addEventListener('pause', function() {
            console.log('App pausada');
        }, false);
        
        document.addEventListener('resume', function() {
            console.log('App reanudada');
        }, false);
        
    }, false);
}

// Detectar si estamos en una APK y mostrar información
if (esCordova()) {
    console.log('🔧 MODO APK DETECTADO');
    console.log('📱 Configuración optimizada para aplicación móvil');
    console.log('🌍 Geolocalización: Plugin nativo de Cordova');
} else {
    console.log('🌐 MODO WEB DETECTADO');
    console.log('📱 Configuración para navegador web');
    console.log('🌍 Geolocalización: API nativa del navegador');
}