const fs = require('fs-extra');
const path = require('path');
const chokidar = require('chokidar');

// Función para cargar todos los archivos Markdown
function loadMarkdownFiles(docsDir) {
  try {
    const files = fs.readdirSync(docsDir);
    const markdownFiles = files
      .filter(file => file.endsWith('.md'))
      .map(file => ({
        name: file,
        path: path.join(docsDir, file),
        displayName: file.replace('.md', '').replace(/-/g, ' ')
      }));
    
    return markdownFiles;
  } catch (error) {
    console.error('Error loading markdown files:', error);
    return [];
  }
}

// Función para leer el contenido de un archivo
function readFileContent(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    console.error('Error reading file:', error);
    throw new Error(`Error reading file: ${error.message}`);
  }
}

// Función para configurar el watcher de archivos
function setupFileWatcher(docsDir, io) {
  const watcher = chokidar.watch(path.join(docsDir, '*.md'), {
    ignored: /^\./, 
    persistent: true
  });

  watcher
    .on('add', filePath => {
      const fileName = path.basename(filePath);
      console.log(`File added: ${fileName}`);
      io.emit('fileAdded', fileName);
    })
    .on('change', filePath => {
      const fileName = path.basename(filePath);
      console.log(`File changed: ${fileName}`);
      io.emit('fileChanged', fileName);
    })
    .on('unlink', filePath => {
      const fileName = path.basename(filePath);
      console.log(`File removed: ${fileName}`);
      io.emit('fileRemoved', fileName);
    })
    .on('error', error => console.log(`Watcher error: ${error}`));

  return watcher;
}

module.exports = {
  loadMarkdownFiles,
  readFileContent,
  setupFileWatcher
};