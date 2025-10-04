# README.com Previewer Example

Bienvenido al **README.com Previewer**! Este es un ejemplo de cómo se renderiza el Markdown.

## Variables

Puedes usar variables como estas:
- API Key: {{apiKey}}
- Base URL: {{baseUrl}}
- Version: {{version}}
- Project Name: {{projectName}}

## Tabs Example

```tabs
tab: JavaScript
```javascript
const api = require('{{baseUrl}}');
const key = '{{apiKey}}';

console.log('Hello from JavaScript!');
```

tab: Python
```python
import requests

api_key = "{{apiKey}}"
base_url = "{{baseUrl}}"

print("Hello from Python!")
```

tab: cURL
```bash
curl -X GET "{{baseUrl}}/endpoint" \
  -H "Authorization: Bearer {{apiKey}}"
```
```

## Code Examples

### JavaScript Example
```javascript
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet('{{userName}}'));
```

### JSON Response
```json
{
  "status": "success",
  "data": {
    "apiKey": "{{apiKey}}",
    "version": "{{version}}"
  }
}
```

## Features

- ✅ Live reload when files change
- ✅ Variable substitution
- ✅ Tabs support
- ✅ Code syntax highlighting
- ✅ README.com-like styling

> **Note:** Este es un preview local que simula cómo se vería tu documentación en README.com
