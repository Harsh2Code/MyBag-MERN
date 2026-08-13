# Production-ready Dockerfile for Express.js Backend

# Stage 1: Build & Dependencies
FROM node:20-alpine AS deps
WORKDIR /app

# Install build dependencies if native modules are required
COPY package*.json ./
RUN npm ci --only=production

# Stage 2: Production Runtime
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

# Install curl for healthcheck
RUN apk add --no-cache curl

# Copy installed production dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY package*.json ./

# Copy application source code
COPY . .

# Security Hardening: Use unprivileged node user
USER node

EXPOSE 5000

# Health check endpoint probe
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD curl -f http://localhost:5000/api/auth/check-auth || exit 1

# Start backend server
CMD ["node", "server.js"]
