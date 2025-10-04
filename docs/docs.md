# 📋 Documentación Completa - README.com Previewer

¡Bienvenido al **README.com Previewer MVP**! Esta documentación cubre todo lo que necesitas saber.

## 🚀 Características Principales

### ✅ **Procesamiento de Markdown**
- **Motor**: `markdown-it` (estable y confiable)
- **Variables**: Sustitución automática de `{{variable}}`
- **Tabs**: Soporte para tabs de código estilo README.com
- **GFM**: Características de GitHub Flavored Markdown
- **Sintaxis**: Strikethrough, checkboxes, links automáticos

### ✅ **Interfaz de Usuario**
- **Framework**: React 18 + Webpack 5
- **Estilos**: CSS puro que simula README.com
- **Responsive**: Funciona en desktop y móvil  
- **Sidebar**: Navegación de archivos con toggle
- **Live Reload**: Actualización automática sin recargar

### ✅ **Backend Robusto**
- **Servidor**: Express + Socket.IO
- **File Watching**: Chokidar para detectar cambios
- **API REST**: Endpoints para archivos y contenido
- **WebSockets**: Comunicación en tiempo real

## 🏗️ Arquitectura del Sistema

```
README.com Previewer
├── Frontend (React)
│   ├── Interfaz de usuario moderna
│   ├── Sidebar con lista de archivos
│   ├── Preview area responsive
│   └── Socket.IO client para live reload
│
├── Backend (Node.js)
│   ├── Express server (puerto 3000)
│   ├── API REST para archivos
│   ├── Socket.IO para WebSockets
│   ├── File watcher (Chokidar)
│   └── Procesador Markdown (markdown-it)
│
└── Docs Directory
    ├── Archivos .md para previsualizar
    ├── Variables mock automáticas
    └── Detección automática de cambios
```

## 🔧 Variables Mock Incluidas

El sistema incluye estas variables que se sustituyen automáticamente:

| Variable | Valor Mock | Uso Ejemplo |
|----------|------------|-------------|
| `{{apiKey}}` | `sk-1234567890abcdef` | API keys y tokens |
| `{{baseUrl}}` | `https://api.example.com` | URLs base de APIs |
| `{{version}}` | `v1.2.3` | Números de versión |
| `{{projectName}}` | `My Awesome Project` | Nombres de proyecto |
| `{{userName}}` | `john_doe` | Nombres de usuario |

### Agregar Nuevas Variables

Edita el objeto `mockVariables` en `server.js`:

```javascript
const mockVariables = {
  '{{tuVariable}}': 'tu-valor',
  '{{otraVariable}}': 'otro-valor'
};
```

## 📑 Sintaxis de Tabs

Usa esta sintaxis especial para crear tabs como en README.com:

````markdown
```tabs
tab: JavaScript
```javascript
console.log('Hello from JavaScript!');
```

tab: Python  
```python
print("Hello from Python!")
```

tab: Bash
```bash
echo "Hello from Bash!"
```
```
````

## 🎨 Personalización de Estilos

### Colores Principales
- **Texto**: `#24292e` (gris oscuro)
- **Enlaces**: `#0366d6` (azul GitHub)
- **Fondo**: `#f8f9fa` (gris claro)
- **Borders**: `#e1e4e8` (gris border)

### Tipografía
- **Font Stack**: `-apple-system, BlinkMacSystemFont, 'Segoe UI'...`
- **Monospace**: `'SFMono-Regular', Consolas, 'Liberation Mono'...`

### Modificar Estilos
Los estilos principales están en `src/App.css`. Puedes:
1. Cambiar colores en las variables CSS
2. Ajustar espaciado y márgenes
3. Personalizar componentes específicos
4. Agregar temas adicionales

## 📱 Uso del Previsualizador

### 1. **Iniciar el Sistema**
```bash
# Opción 1: Script automático
./start.sh

# Opción 2: Comandos manuales
npm install
npm run build
npm start
```

### 2. **Agregar Archivos**
- Coloca archivos `.md` en la carpeta `docs/`
- Aparecerán automáticamente en el sidebar
- Selecciona para ver el preview

### 3. **Editar Contenido**
- Edita cualquier archivo en `docs/`
- Los cambios se reflejan automáticamente
- No necesitas recargar la página

### 4. **Usar Variables**
```markdown
# Mi API de {{projectName}}

La API está disponible en {{baseUrl}}

## Autenticación
Usa tu API key: {{apiKey}}
```

## 🚀 Scripts Disponibles

| Script | Comando | Propósito |
|--------|---------|-----------|
| **Desarrollo** | `npm run dev` | Servidor con nodemon |
| **Producción** | `npm start` | Servidor optimizado |
| **Build** | `npm run build` | Compilar frontend |
| **Watch** | `npm run watch` | Webpack en modo watch |

## 🔄 Flujo de Desarrollo

1. **Editas** un archivo `.md` en `docs/`
2. **Chokidar** detecta el cambio
3. **Server** procesa el Markdown con variables
4. **Socket.IO** envía el HTML al cliente
5. **React** actualiza la interfaz automáticamente
6. **Ves** el cambio instantáneamente

## 🎯 Archivos Incluidos

### 📄 **Ejemplos Funcionales**
- `example.md` - Demo completo con todas las features
- `api-docs.md` - Documentación de API realista
- `getting-started.md` - Guía de inicio para usuarios
- `test.md` - Archivo de prueba para verificar funcionalidad
- `docs.md` - Este archivo (documentación completa)

### 🛠️ **Archivos del Sistema**
- `server.js` - Backend Express + Socket.IO
- `src/App.js` - Componente React principal
- `src/App.css` - Estilos README.com
- `webpack.config.js` - Configuración de build
- `package.json` - Dependencias y scripts

## 💡 Tips y Trucos

### **Variables Dinámicas**
```markdown
Mi proyecto **{{projectName}}** usa la API {{baseUrl}}/{{version}}
```

### **Tabs con Contenido Mixto**
```tabs
tab: Config
```json
{
  "apiKey": "{{apiKey}}",
  "baseUrl": "{{baseUrl}}"
}
```

tab: Usage
```bash
curl -H "Authorization: Bearer {{apiKey}}" {{baseUrl}}/data
```
```

### **Checkboxes Interactivos**
```markdown
## Checklist
- [x] Configurar proyecto
- [x] Instalar dependencias  
- [ ] Escribir documentación
- [ ] Hacer deploy
```

## 🐛 Troubleshooting

### **Pantalla en Blanco**
- Verifica que el servidor esté corriendo en puerto 3000
- Revisa la consola del navegador por errores
- Asegúrate de que `npm run build` se ejecutó correctamente

### **Variables No Se Sustituyen**
- Verifica la sintaxis: `{{variable}}` (dobles llaves)
- Revisa que la variable esté en `mockVariables` en `server.js`

### **Tabs No Funcionan**
- Verifica la sintaxis exacta de tabs
- Asegúrate de que hay espacios correctos
- Revisa que JavaScript esté habilitado

## 🎉 ¡Listo para Usar!

El README.com Previewer está **100% funcional** con:

✅ **Markdown processing** sin errores  
✅ **Variables mock** funcionando  
✅ **Tabs de código** estilo README.com  
✅ **Live reload** automático  
✅ **UI moderna** y responsive  
✅ **Estilos fidedignos** a README.com  

**¡Empieza a previsualizar tu documentación ahora mismo!** 🚀