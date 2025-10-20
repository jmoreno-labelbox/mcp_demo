# Quick Start Guide

Get the MCP Visualizer running in 3 simple steps!

## Prerequisites

- **Node.js 20+**: [Download here](https://nodejs.org/)
- **pnpm**: Install with `npm install -g pnpm`

## Installation

### Option 1: Automated Script (Recommended)

```bash
./start.sh
```

The script will:
1. Check and install pnpm if needed
2. Install all dependencies
3. Build packages
4. Start both frontend and backend servers

### Option 2: Manual Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Build packages
pnpm build

# 3. Start development servers (in separate terminals)

# Terminal 1: Backend
cd apps/server
pnpm dev

# Terminal 2: Frontend  
cd apps/web
pnpm dev
```

## Access the App

Once both servers are running:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **WebSocket**: ws://localhost:3001/stream

## First Steps

1. **Start a Session**: Click "Start Mock" in the header
2. **Watch the Demo**: See automated tool calls and responses
3. **Explore Events**: Click any event to view details in the Inspector
4. **Try Themes**: Click the palette icon to switch themes
5. **Control Playback**: Use play/pause buttons for mock sessions

## Demo Features to Try

### 1. Mock Session Demo
- Showcases weather queries
- Demonstrates search functionality  
- Shows file writing operations
- Includes progress tracking and streaming

### 2. Theme Customization
- Switch between Light and Dark modes
- Try presets: Neon, Terminal, Minimal, Glass
- Adjust font size (80%-120%)
- Change font family

### 3. Event Inspector
- Click any event in the timeline
- View metadata and raw JSON
- Inspect tool inputs and outputs
- Debug with detailed information

## Common Issues

**"Cannot find pnpm"**
```bash
npm install -g pnpm
```

**"Port 3001 already in use"**
```bash
# Find and kill the process
lsof -ti:3001 | xargs kill -9
```

**"WebSocket connection failed"**
- Ensure backend is running on port 3001
- Check browser console for errors
- Try refreshing the page

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines
- Explore the code in `apps/web/src/components/` for UI components
- Review `packages/mocks/src/sessions.ts` for mock session examples

## Need Help?

Open an issue or check the troubleshooting section in the main README.

---

Happy exploring! 🚀

