# Contributing to MCP Visualizer

Thank you for your interest in contributing! This guide will help you get started.

## Development Setup

1. **Prerequisites:**
   - Node.js 20+
   - pnpm 8+
   - Git

2. **Clone and Install:**
   ```bash
   git clone <your-repo>
   cd mcp_demo
   pnpm install
   ```

3. **Build Packages:**
   ```bash
   pnpm build
   ```

4. **Start Development:**
   ```bash
   # Terminal 1: Backend
   cd apps/server
   pnpm dev

   # Terminal 2: Frontend
   cd apps/web
   pnpm dev
   ```

## Project Structure

```
mcp_demo/
├── apps/
│   ├── web/          # React frontend
│   │   ├── src/
│   │   │   ├── components/  # UI components
│   │   │   ├── store/       # Zustand state
│   │   │   ├── lib/         # Utilities
│   │   │   └── App.tsx
│   │   └── package.json
│   └── server/       # Node.js backend
│       ├── src/
│       │   ├── routes/      # API routes
│       │   ├── websocket.ts # WebSocket logic
│       │   └── index.ts
│       └── package.json
├── packages/
│   ├── types/        # Shared types
│   ├── mocks/        # Mock data
│   └── mcp-client/   # MCP client
└── package.json
```

## Making Changes

### Adding a New Component

1. Create component file in `apps/web/src/components/`
2. Follow existing patterns for styling and animations
3. Use Framer Motion for animations
4. Export from component file

### Adding a New API Endpoint

1. Add route in `apps/server/src/routes/`
2. Update session manager if needed
3. Add types in `packages/types/src/index.ts`

### Adding a New Tool

1. Define schema in `apps/server/src/session-manager.ts`
2. Implement execution logic
3. Add to mock sessions if desired

### Updating Types

1. Modify `packages/types/src/index.ts`
2. Rebuild: `cd packages/types && pnpm build`
3. Dependent packages will use updated types

## Code Style

- Use TypeScript for all new code
- Follow existing naming conventions
- Use Prettier for formatting (auto-format on save)
- Run `pnpm typecheck` before committing

## Testing

Currently, the project doesn't have comprehensive tests. Contributions to add:
- Unit tests with Vitest
- Component tests with Testing Library
- E2E tests with Playwright

would be very welcome!

## Commit Messages

Use clear, descriptive commit messages:
- `feat: add new theme preset`
- `fix: websocket reconnection bug`
- `docs: update API documentation`
- `refactor: simplify event handling`

## Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Test thoroughly
5. Submit a PR with clear description

## Questions?

Feel free to open an issue for discussion!

