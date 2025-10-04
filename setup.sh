#!/bin/bash

# README Previewer - Development Setup Script
# This script sets up the development environment for the README Previewer

set -e

echo "🚀 Setting up README Previewer Development Environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (version 14 or higher)"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "❌ Node.js version 14 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from example..."
    cp .env.example .env
    echo "✅ Created .env file. You can modify it as needed."
fi

# Create docs directory if it doesn't exist
if [ ! -d "docs" ]; then
    echo "📁 Creating docs directory..."
    mkdir -p docs
    
    # Create a sample markdown file
    cat > docs/welcome.md << 'EOF'
# Welcome to README Previewer! 🎉

This is a sample markdown file to get you started.

## Features

- ✨ Live preview of markdown files
- 🔄 Real-time file watching and updates  
- 🎨 GitHub-style markdown rendering
- 📱 Responsive design
- 🚀 Fast and lightweight

## Getting Started

1. Add your markdown files to the `docs/` directory
2. Open your browser to `http://localhost:3000`
3. Select a file from the sidebar
4. Start editing and see changes in real-time!

> **Info Box Example**
> This is an info box. You can use it to highlight important information.

## Code Example

```javascript
// Hello World in JavaScript
function helloWorld() {
    console.log("Hello, World! 🌍");
}

helloWorld();
```

Happy writing! 📝
EOF
    echo "✅ Created sample markdown file in docs/welcome.md"
fi

# Build the project
echo "🔨 Building the project..."
npm run build

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "To start the development server:"
echo "  npm start"
echo ""
echo "To start with development mode (auto-restart):"
echo "  npm run dev"
echo ""
echo "Then open your browser to: http://localhost:3000"
echo ""
echo "📁 Add your markdown files to the 'docs' directory to see them in the previewer."