// Función para procesar tabs de README.com con títulos en bloques de código
function processTabs(content) {
  // Primero procesar bloques de código consecutivos con títulos
  const lines = content.split('\n');
  const processedLines = [];
  let i = 0;
  
  while (i < lines.length) {
    const line = lines[i];
    
    // Detectar si esta línea inicia un bloque de código con título
    const codeBlockMatch = line.match(/^```(\w+)\s+(.+)$/);
    
    if (codeBlockMatch) {
      const language = codeBlockMatch[1];
      const title = codeBlockMatch[2].trim();
      
      // Buscar bloques consecutivos
      const codeBlocks = [{
        language: language,
        title: title,
        code: ''
      }];
      
      // Leer el contenido del primer bloque
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeBlocks[0].code += lines[i] + '\n';
        i++;
      }
      i++; // Saltar el cierre ```
      
      // Buscar bloques adicionales consecutivos (solo separados por líneas vacías)
      while (i < lines.length) {
        // Saltar líneas vacías
        while (i < lines.length && lines[i].trim() === '') {
          i++;
        }
        
        if (i < lines.length) {
          const nextBlockMatch = lines[i].match(/^```(\w+)\s+(.+)$/);
          if (nextBlockMatch) {
            const nextLanguage = nextBlockMatch[1];
            const nextTitle = nextBlockMatch[2].trim();
            
            const nextBlock = {
              language: nextLanguage,
              title: nextTitle,
              code: ''
            };
            
            // Leer el contenido del bloque
            i++;
            while (i < lines.length && !lines[i].startsWith('```')) {
              nextBlock.code += lines[i] + '\n';
              i++;
            }
            i++; // Saltar el cierre ```
            
            codeBlocks.push(nextBlock);
          } else {
            break;
          }
        }
      }
      
      // Generar HTML para tabs si hay múltiples bloques
      if (codeBlocks.length > 1) {
        let tabsHtml = '<div class="readme-tabs">';
        let tabButtons = '<div class="tab-buttons">';
        let tabContents = '<div class="tab-contents">';
        
        codeBlocks.forEach((block, index) => {
          const isActive = index === 0 ? 'active' : '';
          
          tabButtons += `<button class="tab-button ${isActive}" onclick="switchTab(${index})">${block.title}</button>`;
          tabContents += `<div class="tab-content ${isActive}">
            <div class="code-block-wrapper">
              <div class="code-block-header">
                <span class="code-language">${block.language}</span>
                <button class="copy-button" onclick="copyCode(this)">Copy</button>
              </div>
              <pre class="code-block"><code class="language-${block.language}">${block.code.trim()}</code></pre>
            </div>
          </div>`;
        });
        
        tabButtons += '</div>';
        tabContents += '</div>';
        tabsHtml += tabButtons + tabContents + '</div>';
        
        processedLines.push(tabsHtml);
        processedLines.push(''); // Añadir línea vacía para separación
      } else {
        // Solo un bloque, procesarlo normalmente
        processedLines.push(`\`\`\`${codeBlocks[0].language}`);
        processedLines.push(codeBlocks[0].code.trim());
        processedLines.push('```');
        processedLines.push(''); // Añadir línea vacía para separación
      }
    } else {
      processedLines.push(line);
      i++;
    }
  }
  
  content = processedLines.join('\n');
  
  // También procesar el formato de tabs original
  const tabsRegex = /```tabs\s*\n([\s\S]*?)```/g;
  return content.replace(tabsRegex, (match, tabsContent) => {
    const lines = tabsContent.split('\n');
    let tabsHtml = '<div class="readme-tabs">';
    let tabButtons = '<div class="tab-buttons">';
    let tabContents = '<div class="tab-contents">';
    
    let currentTab = null;
    let tabIndex = 0;
    
    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('tab:')) {
        if (currentTab) {
          tabContents += '</div>';
        }
        currentTab = trimmedLine.replace('tab:', '').trim();
        tabButtons += `<button class="tab-button ${tabIndex === 0 ? 'active' : ''}" onclick="switchTab(${tabIndex})">${currentTab}</button>`;
        tabContents += `<div class="tab-content ${tabIndex === 0 ? 'active' : ''}">`;
        tabIndex++;
      } else if (currentTab && trimmedLine) {
        tabContents += line + '\n';
      }
    });
    
    if (currentTab) {
      tabContents += '</div>';
    }
    
    tabButtons += '</div>';
    tabContents += '</div>';
    tabsHtml += tabButtons + tabContents + '</div>';
    
    return tabsHtml;
  });
}

// Función para procesar snippets después del procesamiento de Markdown
function processCodeSnippets(html) {
  // Aquí podrías agregar procesamiento adicional de snippets de código
  // Por ahora, simplemente retorna el HTML tal como está
  return html;
}

module.exports = {
  processTabs,
  processCodeSnippets
};