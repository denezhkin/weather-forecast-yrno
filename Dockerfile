# --- Build stage ---
FROM node:20-alpine AS builder

WORKDIR /app

# Install deps
COPY package.json package-lock.json* ./
RUN npm install

# Build
COPY tsconfig.json ./
COPY src ./src
COPY web ./web
RUN npm run build

# --- Runtime stage ---
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Only prod deps
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

# Copy compiled app + static files
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/web ./web

EXPOSE 3000

CMD ["node", "dist/server.js"]