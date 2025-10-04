const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const fs = require('fs-extra');
const path = require('path');
const cors = require('cors');

// Importar módulos refactorizados
const { processMarkdown } = require('./src/server/markdown-processor');
const { processTabs, processCodeSnippets } = require('./src/server/tabs-processor');
const { loadMarkdownFiles, readFileContent, setupFileWatcher } = require('./src/server/file-manager');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;
const DOCS_DIR = path.join(__dirname, 'docs');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Asegurar que existe la carpeta docs
fs.ensureDirSync(DOCS_DIR);

// Función principal para procesar markdown completo
function processFullMarkdown(content) {
  try {
    // Procesar tabs antes del procesamiento de Markdown
    let processedContent = processTabs(content);
    
    // Procesar el Markdown con todos los procesadores
    let result = processMarkdown(processedContent);
    
    // Procesar snippets después del procesamiento de Markdown
    let finalHtml = processCodeSnippets(result);
    
    return finalHtml;
  } catch (error) {
    console.error('Error processing full Markdown:', error);
    return `<div class="error">Error procesando Markdown: ${error.message}</div>`;
  }
}

// Configurar Socket.IO
io.on('connection', (socket) => {
  console.log('Client connected');
  
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

// API Routes

// Obtener lista de archivos Markdown
app.get('/api/files', (req, res) => {
  try {
    const files = loadMarkdownFiles(DOCS_DIR);
    res.json({ files });
  } catch (error) {
    console.error('Error getting files:', error);
    res.status(500).json({ error: 'Error loading files' });
  }
});

// Obtener contenido de un archivo específico
app.get('/api/files/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(DOCS_DIR, filename);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    const content = readFileContent(filePath);
    const html = processFullMarkdown(content);
    
    res.json({ 
      content,
      html,
      filename 
    });
  } catch (error) {
    console.error('Error loading file:', error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint para procesar Markdown en tiempo real
app.post('/api/preview', (req, res) => {
  try {
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ error: 'No content provided' });
    }
    
    const html = processFullMarkdown(content);
    res.json({ html });
  } catch (error) {
    console.error('Error processing preview:', error);
    res.status(500).json({ error: error.message });
  }
});

// Configurar file watcher
const watcher = setupFileWatcher(DOCS_DIR, io);

// Manejo de errores del servidor
server.on('error', (error) => {
  console.error('Server error:', error);
});

// Manejo de cierre graceful
let isShuttingDown = false;

const gracefulShutdown = (signal) => {
  if (isShuttingDown) {
    console.log('Force exit...');
    process.exit(1);
  }
  
  isShuttingDown = true;
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  
  // Cerrar file watcher
  if (watcher) {
    watcher.close();
  }
  
  // Cerrar conexiones Socket.IO
  if (io) {
    io.close();
  }
  
  // Cerrar servidor HTTP
  server.close((err) => {
    if (err) {
      console.error('Error closing server:', err);
      process.exit(1);
    }
    console.log('Server closed successfully');
    process.exit(0);
  });
  
  // Forzar cierre después de 5 segundos
  setTimeout(() => {
    console.log('Force shutdown after timeout');
    process.exit(1);
  }, 5000);
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGUSR2', () => gracefulShutdown('SIGUSR2')); // Para nodemon

// Iniciar servidor
server.listen(PORT, () => {
  console.log(`README.com Previewer running on http://localhost:${PORT}`);
});

module.exports = { app, server, io };