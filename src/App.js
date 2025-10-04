import React, { useState, useEffect } from 'react';
import './App.css';

// Conectar con Socket.IO usando la variable global
const socket = window.io ? window.io() : null;

function App() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [appLoading, setAppLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar lista de archivos al montar el componente
  useEffect(() => {
    loadFiles();
  }, []);

  // Configurar Socket.IO listeners
  useEffect(() => {
    if (socket) {
      socket.on('fileChanged', (data) => {
        if (selectedFile && data.filename === selectedFile) {
          setFileContent(data.content);
          setHtmlContent(data.html);
        }
      });

      socket.on('fileAdded', () => {
        loadFiles();
      });

      socket.on('fileRemoved', (data) => {
        loadFiles();
        if (selectedFile === data.filename) {
          setSelectedFile(null);
          setFileContent('');
          setHtmlContent('');
        }
      });

      return () => {
        socket.off('fileChanged');
        socket.off('fileAdded');
        socket.off('fileRemoved');
      };
    }
  }, [selectedFile, socket]);

  const loadFiles = async () => {
    try {
      setError(null);
      const response = await fetch('/api/files');
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      const fileList = data.files ? data.files.map(file => file.name) : data;
      setFiles(fileList);
      
      // Si no hay archivo seleccionado y hay archivos disponibles, seleccionar el primero
      if (!selectedFile && fileList.length > 0) {
        handleFileSelect(fileList[0]);
      }
      
      setAppLoading(false);
    } catch (error) {
      console.error('Error loading files:', error);
      setError(error.message);
      setAppLoading(false);
    }
  };

  const handleFileSelect = async (filename) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/files/${filename}`);
      const data = await response.json();
      
      setSelectedFile(filename);
      setFileContent(data.content);
      setHtmlContent(data.html);
    } catch (error) {
      console.error('Error loading file:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mostrar pantalla de carga inicial
  if (appLoading) {
    return (
      <div className="app-loading">
        <div className="loading-content">
          <div className="spinner"></div>
          <h2>🚀 README.com Previewer</h2>
          <p>Cargando archivos Markdown...</p>
        </div>
      </div>
    );
  }

  // Mostrar error si hay problemas
  if (error) {
    return (
      <div className="app-error">
        <div className="error-content">
          <h2>❌ Error de Conexión</h2>
          <p>No se pudo conectar con el servidor:</p>
          <code>{error}</code>
          <button onClick={loadFiles} className="retry-button">
            🔄 Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <h1>README.com Previewer</h1>
          <div className="header-info">
            {selectedFile && (
              <span className="current-file">📄 {selectedFile}</span>
            )}
          </div>
        </div>
      </header>

      <div className="app-body">
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-header">
            <h3>📁 Markdown Files</h3>
          </div>
          <div className="file-list">
            {files.length === 0 ? (
              <div className="no-files">
                <p>No se encontraron archivos .md</p>
                <p className="hint">Agrega archivos .md en la carpeta /docs</p>
              </div>
            ) : (
              files.map(file => (
                <button
                  key={file}
                  className={`file-item ${selectedFile === file ? 'active' : ''}`}
                  onClick={() => handleFileSelect(file)}
                >
                  <span className="file-icon">📄</span>
                  <span className="file-name">{file}</span>
                </button>
              ))
            )}
          </div>
          <div className="sidebar-footer">
            <p className="hint">
              💡 Los cambios en archivos .md se reflejan automáticamente
            </p>
          </div>
        </aside>

        <main className="main-content">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Cargando archivo...</p>
            </div>
          ) : selectedFile ? (
            <div className="preview-container">
              <div className="readme-content" 
                   dangerouslySetInnerHTML={{ __html: htmlContent }} />
            </div>
          ) : (
            <div className="welcome">
              <div className="welcome-content">
                <h2>👋 Bienvenido al README.com Previewer</h2>
                <p>Selecciona un archivo Markdown del sidebar para comenzar.</p>
                <div className="features">
                  <div className="feature">
                    <span className="feature-icon">🔄</span>
                    <span>Live reload automático</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">🔧</span>
                    <span>Soporte para variables {{variable}}</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">📑</span>
                    <span>Tabs y snippets</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">🎨</span>
                    <span>Estilo README.com</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;