# Changelog

Registro de cambios de **{{projectName}}** - Version {{version}}

## [1.0.0] - 2024-10-03

### ✨ Nuevas Características

- **MVP Completo**: Primera versión del README.com Previewer
- **Live Reload**: Recarga automática cuando cambias archivos .md  
- **Variables Mock**: Soporte para variables como `{{apiKey}}`, `{{baseUrl}}`
- **Tabs de Código**: Renderizado de tabs como en README.com
- **Estilo Oficial**: CSS que simula el diseño de README.com
- **Interfaz Moderna**: Sidebar con navegación de archivos

### 🛠️ Tecnologías Incluidas

```tabs
tab: Backend
```javascript
// Stack del servidor
const stack = {
  runtime: 'Node.js',
  framework: 'Express',
  realtime: 'Socket.IO',
  markdown: 'Remark + plugins',
  watcher: 'Chokidar'
};
```

tab: Frontend  
```javascript
// Stack del cliente
const clientStack = {
  library: 'React 18',
  bundler: 'Webpack 5',
  transpiler: 'Babel',
  styling: 'CSS puro',
  websockets: 'Socket.IO Client'
};
```

tab: DevTools
```bash
# Herramientas de desarrollo
npm install    # Instalar dependencias
npm run build  # Compilar frontend  
npm start      # Servidor de producción
npm run dev    # Servidor con hot reload
```
```

### 📁 Estructura Creada

```
md-previewer/
├── 📄 README.md              # Documentación principal
├── 🚀 server.js              # Servidor Express + Socket.IO
├── 📦 package.json           # Dependencias y scripts
├── ⚙️ webpack.config.js      # Configuración Webpack
├── 🏁 start.sh              # Script de inicio rápido
├── 📂 src/                   # Código fuente React
│   ├── App.js               # Componente principal
│   ├── App.css              # Estilos README.com
│   ├── index.js             # Punto de entrada React
│   └── index.html           # Template HTML
├── 📂 docs/                  # Carpeta para archivos MD
│   ├── example.md           # Ejemplo con todas las features
│   ├── api-docs.md          # Documentación de API
│   ├── getting-started.md   # Guía de inicio
│   └── changelog.md         # Este archivo
└── 📂 public/                # Archivos compilados
    ├── bundle.js            # JavaScript compilado
    └── index.html           # HTML final
```

### 🎯 Variables Mock Incluidas

| Variable | Valor | Uso |
|----------|-------|-----|
| `{{apiKey}}` | `sk-1234567890abcdef` | Claves de API |
| `{{baseUrl}}` | `https://api.example.com` | URLs base |
| `{{version}}` | `v1.2.3` | Versiones |
| `{{projectName}}` | `My Awesome Project` | Nombres de proyecto |
| `{{userName}}` | `john_doe` | Nombres de usuario |

### 📱 Características de UI

- ✅ **Responsive Design**: Funciona en desktop y mobile
- ✅ **Sidebar Colapsable**: Para mejor uso del espacio
- ✅ **Live Preview**: Actualización automática sin recargar página
- ✅ **Syntax Highlighting**: Resaltado de código automático
- ✅ **Copy Buttons**: Botones para copiar código
- ✅ **Tab Navigation**: Navegación por pestañas como README.com

### 🔄 Sistema de Live Reload

El sistema detecta cambios usando:

1. **Chokidar** monitorea la carpeta `docs/`
2. **Socket.IO** envía cambios al cliente
3. **React** actualiza la interfaz automáticamente  
4. **No necesita recargar** la página

### 🎨 Fidelidad de Estilo

El CSS simula con precisión:

- **Tipografía**: System fonts de GitHub/README.com
- **Colores**: Paleta oficial (#24292e, #0366d6, etc.)
- **Espaciado**: Márgenes y padding exactos
- **Componentes**: Tabs, code blocks, tables, blockquotes
- **Responsive**: Breakpoints similares

### 🚀 Instrucciones de Uso

```bash
# Método 1: Script automático
./start.sh

# Método 2: Comandos manuales  
npm install
npm run build
npm start

# Abrir en navegador
open http://localhost:3000
```

### 📋 Próximas Versiones

- [ ] **v1.1.0**: Editor integrado con split view
- [ ] **v1.2.0**: Variables desde archivo de configuración
- [ ] **v1.3.0**: Soporte para más sintaxis de README.com
- [ ] **v2.0.0**: Exportar HTML estático + temas

---

### 🎉 ¡Listo para Usar!

El README.com Previewer está **100% funcional** y listo para previsualizar tu documentación Markdown con el estilo oficial de README.com.

**Características MVP completas** ✅:
- ✅ Servidor local en localhost:3000
- ✅ Lectura de archivos .md desde carpeta `docs/`  
- ✅ Procesamiento con remark + remark-html
- ✅ Variables mock tipo `{{apiKey}}`
- ✅ Tabs de código estilo README.com
- ✅ CSS fiel al diseño oficial
- ✅ Live reload automático
- ✅ Interfaz React moderna

¡Todo funcionando perfectamente! 🚀