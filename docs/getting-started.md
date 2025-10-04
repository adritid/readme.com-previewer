# Getting Started Guide

¡Bienvenido a **{{projectName}}**! Esta guía te ayudará a empezar rápidamente.

## Instalación

### Opción 1: NPM

```bash
npm install {{projectName}}
```

### Opción 2: Yarn

```bash
yarn add {{projectName}}
```

### Opción 3: CDN

```html
<script src="https://cdn.jsdelivr.net/npm/{{projectName}}@{{version}}/dist/bundle.min.js"></script>
```

## Configuración Inicial

### 1. Obtén tu API Key

Primero necesitas registrarte y obtener tu API key desde el dashboard:

1. Ve a [{{baseUrl}}/dashboard]({{baseUrl}}/dashboard)
2. Crea una nueva aplicación
3. Copia tu API key: `{{apiKey}}`

### 2. Configuración Básica

```tabs
tab: JavaScript (ES6)
```javascript
import { Client } from '{{projectName}}';

const client = new Client({
  apiKey: '{{apiKey}}',
  baseUrl: '{{baseUrl}}',
  version: '{{version}}'
});

// Tu primer request
const result = await client.getData();
console.log(result);
```

tab: JavaScript (CommonJS)
```javascript
const { Client } = require('{{projectName}}');

const client = new Client({
  apiKey: '{{apiKey}}',
  baseUrl: '{{baseUrl}}',
  version: '{{version}}'
});

client.getData()
  .then(result => console.log(result))
  .catch(error => console.error(error));
```

tab: TypeScript
```typescript
import { Client, ClientConfig } from '{{projectName}}';

const config: ClientConfig = {
  apiKey: '{{apiKey}}',
  baseUrl: '{{baseUrl}}',
  version: '{{version}}'
};

const client = new Client(config);

async function fetchData() {
  try {
    const result = await client.getData();
    console.log(result);
  } catch (error) {
    console.error('Error:', error);
  }
}
```
```

## Ejemplos Rápidos

### Ejemplo 1: Obtener Datos

```javascript
// Obtener todos los usuarios
const users = await client.users.getAll();

// Obtener un usuario específico
const user = await client.users.get(123);

// Filtrar usuarios
const activeUsers = await client.users.getAll({ 
  status: 'active',
  limit: 10 
});
```

### Ejemplo 2: Crear Recursos

```javascript
// Crear un nuevo usuario
const newUser = await client.users.create({
  name: '{{userName}}',
  email: 'user@example.com',
  role: 'member'
});

console.log(`Usuario creado con ID: ${newUser.id}`);
```

### Ejemplo 3: Manejo de Errores

```javascript
try {
  const result = await client.getData();
  console.log('Éxito:', result);
} catch (error) {
  switch (error.status) {
    case 401:
      console.error('API key inválida');
      break;
    case 429:
      console.error('Rate limit excedido');
      break;
    default:
      console.error('Error desconocido:', error.message);
  }
}
```

## Configuración Avanzada

### Variables de Entorno

Crea un archivo `.env`:

```bash
PROJECT_API_KEY={{apiKey}}
PROJECT_BASE_URL={{baseUrl}}
PROJECT_VERSION={{version}}
PROJECT_DEBUG=true
```

### Configuración con Variables

```javascript
const client = new Client({
  apiKey: process.env.PROJECT_API_KEY,
  baseUrl: process.env.PROJECT_BASE_URL,
  version: process.env.PROJECT_VERSION,
  debug: process.env.PROJECT_DEBUG === 'true'
});
```

## Siguientes Pasos

Ahora que tienes la configuración básica:

- ✅ Lee la [documentación completa de la API](./api-docs.md)
- ✅ Explora los [ejemplos avanzados](./examples.md)
- ✅ Únete a nuestra [comunidad en Discord](https://discord.gg/example)
- ✅ Revisa el [changelog](./changelog.md) para las últimas actualizaciones

## Soporte

¿Necesitas ayuda? Contáctanos:

- 📧 Email: support@{{projectName}}.com
- 💬 Chat: Disponible en el dashboard
- 📚 Documentación: [docs.{{projectName}}.com](https://docs.{{projectName}}.com)

---

> **💡 Tip**: Guarda tu API key en un lugar seguro y nunca la compartas públicamente.

¡Ya estás listo para empezar a construir cosas increíbles con **{{projectName}}**! 🚀