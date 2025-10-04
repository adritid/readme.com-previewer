# Test File para README.com Previewer

Este es un archivo de **prueba** para verificar que todas las características funcionan correctamente.

## ✅ Características Básicas

### Variables
- API Key: {{apiKey}}
- Base URL: {{baseUrl}}  
- Version: {{version}}
- Project: {{projectName}}
- User: {{userName}}

### Markdown Básico
- **Negrita**
- *Cursiva*
- `código inline`
- ~~Tachado~~

### Listas
- [x] Checkbox marcado
- [ ] Checkbox sin marcar
- Elemento normal

### Enlaces y Código

Visita [{{baseUrl}}]({{baseUrl}}) para más información.

```javascript
const config = {
  apiKey: "{{apiKey}}",
  version: "{{version}}"
};
console.log("Hello from {{projectName}}!");
```

## 🎯 Tabs Test

```tabs
tab: Curl
```bash
curl -X GET "{{baseUrl}}/test" \
  -H "Authorization: Bearer {{apiKey}}"
```

tab: JavaScript
```javascript
fetch('{{baseUrl}}/test', {
  headers: {
    'Authorization': 'Bearer {{apiKey}}'
  }
}).then(response => response.json());
```

tab: Python
```python
import requests
headers = {'Authorization': 'Bearer {{apiKey}}'}
response = requests.get('{{baseUrl}}/test', headers=headers)
```
```

## 📊 Tabla

| Feature | Status | Version |
|---------|--------|---------|
| Variables | ✅ | {{version}} |
| Tabs | ✅ | {{version}} |  
| Live Reload | ✅ | {{version}} |

## 📝 Cita

> Esta es una cita de ejemplo.  
> El previsualizador debería mostrarla correctamente.

---

## 🎉 Resultado

Si puedes ver todo esto correctamente formateado, ¡el README.com Previewer está funcionando perfectamente!

**Usuario actual**: {{userName}}  
**Proyecto**: {{projectName}}  
**Versión**: {{version}}