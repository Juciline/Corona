# Backend Dockerfile - Multi-stage build
FROM node:20-alpine AS base

# Install OpenSSL for Prisma engine detection
RUN apk add --no-cache openssl

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
COPY prisma ./prisma/
RUN npm ci

# Build stage
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

# Production stage
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nestjs

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/docker-entrypoint.sh ./docker-entrypoint.sh

RUN chmod +x ./docker-entrypoint.sh

# Create uploads directory and fix permissions
RUN mkdir -p /app/uploads && chown -R nestjs:nodejs /app/uploads /app/node_modules

USER nestjs

EXPOSE 3001

ENV PORT=3001

ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["node", "dist/main"]
