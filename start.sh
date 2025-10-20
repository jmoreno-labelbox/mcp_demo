#!/bin/bash

# MCP Visualizer Quick Start Script

echo "🚀 Starting MCP Visualizer..."
echo ""

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Installing..."
    npm install -g pnpm
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    pnpm install
fi

# Check if packages are built
if [ ! -d "packages/types/dist" ]; then
    echo "🔨 Building packages..."
    pnpm build
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Starting servers..."
echo "  - Backend: http://localhost:3001"
echo "  - Frontend: http://localhost:5173"
echo "  - WebSocket: ws://localhost:3001/stream"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both servers in parallel
pnpm dev

