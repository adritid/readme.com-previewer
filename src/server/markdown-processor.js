const MarkdownIt = require('markdown-it');
const hljs = require('highlight.js');

// Variables de prueba para reemplazar en el contenido
const mockVariables = {
  '{{apiKey}}': 'demo_api_key_12345',
  '{{baseUrl}}': 'https://api.opengateway.telefonica.com',
  '{{version}}': 'v1.2.0',
  '{{clientId}}': 'your_client_id',
  '{{clientSecret}}': 'your_client_secret',
  '{{redirectUri}}': 'https://your-app.com/callback'
};

// Configurar markdown-it con highlight.js
function createProcessor() {
  try {
    return new MarkdownIt({
      html: true,
      breaks: true,
      linkify: true,
      typographer: true,
      highlight: function (str, lang) {
        if (lang && hljs.getLanguage(lang)) {
          try {
            // Highlight first, then the result is already HTML-safe
            const highlighted = hljs.highlight(str, { language: lang, ignoreIllegals: true }).value;
            return highlighted;
          } catch (__) {}
        }
        
        // If no highlighting, escape HTML manually
        return str.replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;')
                  .replace(/"/g, '&quot;')
                  .replace(/'/g, '&#39;');
      }
    });
  } catch (error) {
    console.error('Error creating processor:', error);
    return new MarkdownIt();
  }
}

// Función para procesar frontmatter y metadatos
function processFrontmatter(content) {
  // Detectar frontmatter YAML al inicio del archivo
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);
  
  if (match) {
    const frontmatterContent = match[1];
    const mainContent = match[2];
    
    // Parsear metadatos básicos
    const titleMatch = frontmatterContent.match(/title:\s*(.+)/);
    const excerptMatch = frontmatterContent.match(/excerpt:\s*(.+)/);
    const categoryMatch = frontmatterContent.match(/category:\s*(.+)/);
    
    let processedContent = mainContent;
    
    // Si hay título en frontmatter, agregarlo como H1 si no existe
    if (titleMatch && !mainContent.startsWith('#')) {
      const title = titleMatch[1].trim();
      processedContent = `# ${title}\n\n${mainContent}`;
    }
    
    // Si hay excerpt, agregarlo después del título con línea separadora
    if (excerptMatch) {
      const excerpt = excerptMatch[1].trim();
      // Buscar el primer encabezado H1 y agregar el excerpt después con separador
      if (processedContent.includes('# ')) {
        processedContent = processedContent.replace(
          /(^# .+\n\n)/, 
          `$1<div class="excerpt">${excerpt}</div>\n\n<hr class="excerpt-separator">\n\n`
        );
      } else {
        // Si no hay título H1, agregar el excerpt al principio con separador
        processedContent = `<div class="excerpt">${excerpt}</div>\n\n<hr class="excerpt-separator">\n\n${processedContent}`;
      }
    }
    
    return processedContent;
  }
  
  return content;
}

// Función para procesar variables en el contenido Markdown
function processVariables(content) {
  let processedContent = content;
  Object.keys(mockVariables).forEach(variable => {
    const regex = new RegExp(variable.replace(/[{}]/g, '\\$&'), 'g');
    processedContent = processedContent.replace(regex, mockVariables[variable]);
  });
  return processedContent;
}

// Función para agregar características básicas de GitHub Flavored Markdown
function processGFM(content) {
  // Procesar strikethrough
  content = content.replace(/~~(.*?)~~/g, '<del>$1</del>');
  
  // Procesar checkboxes
  content = content.replace(/- \[ \]/g, '- <input type="checkbox" disabled>');
  content = content.replace(/- \[x\]/g, '- <input type="checkbox" checked disabled>');
  
  return content;
}

// Función para procesar cajas informativas especiales
function processInfoBoxes(content) {
  // Procesar blockquotes con emoji como cajas especiales
  const infoBoxRegex = />\\s*([📘📙📗📕📓🔥💡⚠️❌✅])\\s*(.*?)\\n>\\s*(.*?)(?=\\n\\n|\\n(?!>)|$)/gs;
  
  content = content.replace(infoBoxRegex, (match, emoji, title, description) => {
    let boxClass = 'info-box';
    let iconColor = '#018ef5';
    
    // Diferentes estilos según el emoji
    switch(emoji) {
      case '📘': 
        boxClass = 'info-box info-box-blue';
        iconColor = '#018ef5';
        break;
      case '⚠️':
        boxClass = 'info-box info-box-warning';
        iconColor = '#d1242f';
        break;
      case '✅':
        boxClass = 'info-box info-box-success';
        iconColor = '#1a7f37';
        break;
      case '💡':
        boxClass = 'info-box info-box-tip';
        iconColor = '#9a6700';
        break;
    }
    
    // Limpiar el título de cualquier emoji duplicado
    const cleanTitle = title.trim().replace(/^[📘📙📗📕📓🔥💡⚠️❌✅]\s*/, '');
    
    return `<div class="${boxClass}">
      <div class="info-box-header">
        <span class="info-box-icon" style="color: ${iconColor}">${emoji}</span>
        <strong>${cleanTitle}</strong>
      </div>
      <div class="info-box-content">${description.trim()}</div>
    </div>`;
  });
  
  return content;
}

// Función principal para procesar Markdown
function processMarkdown(content) {
  try {
    // Procesar frontmatter primero
    let processedContent = processFrontmatter(content);
    
    // Procesar variables
    processedContent = processVariables(processedContent);
    
    // Procesar cajas informativas especiales antes de GFM
    processedContent = processInfoBoxes(processedContent);
    
    // Procesar características de GFM manualmente
    processedContent = processGFM(processedContent);
    
    // Procesar el Markdown con markdown-it
    const md = createProcessor();
    let result = md.render(processedContent);
    
    return result;
  } catch (error) {
    console.error('Error processing Markdown:', error);
    return `<div class="error">Error procesando Markdown: ${error.message}</div>`;
  }
}

module.exports = {
  processMarkdown,
  mockVariables
};