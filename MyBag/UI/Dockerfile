# Production-ready Dockerfile for React (Vite) Frontend + Nginx

# --- Stage 1: Build Stage ---
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy full application source
COPY . .

# Build-time Argument for VITE API base URL
# If empty, relative URL proxying via Nginx will be used
ARG VITE_API_BASE_URL=""
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

# Increase Node memory limit for Vite production bundle
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Build static bundle for production
RUN npm run build

# --- Stage 2: Production Web Server ---
FROM nginx:stable-alpine AS runner

# Install curl for health check
RUN apk add --no-cache curl

# Remove default Nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled SPA static files from build stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# Health check probe
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
