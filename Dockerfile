# Multi-stage Dockerfile for MCP Visualizer

# Stage 1: Build all packages
FROM node:20-alpine AS builder

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# Copy workspace files
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY packages ./packages
COPY apps ./apps

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build all packages and apps
RUN pnpm build

# Stage 2: Production server
FROM node:20-alpine AS server

RUN npm install -g pnpm

WORKDIR /app

# Copy built server and dependencies
COPY --from=builder /app/apps/server/dist ./apps/server/dist
COPY --from=builder /app/apps/server/package.json ./apps/server/
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/package.json /app/pnpm-workspace.yaml ./

# Install production dependencies only
RUN pnpm install --prod --frozen-lockfile

WORKDIR /app/apps/server

EXPOSE 3001

CMD ["node", "dist/index.js"]

