FROM node:20-alpine AS base

# 1. Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN \
  if [ -f package-lock.json ]; then npm ci; \
  else echo "Lockfile not found." && exit 1; \
  fi

# alt. dev server
FROM base as dev
ARG NEXT_PORT
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
ENV PORT ${NEXT_PORT}
RUN apk add --no-cache ca-certificates openssl
RUN update-ca-certificates
CMD ["sh"]

# 2. Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN apk add --no-cache ca-certificates openssl
RUN npm run build

# 3. Production image, copy all the files and run next
FROM base AS runner
ARG NEXT_PORT
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

COPY --from=builder /app/public ./public

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static


USER nextjs

EXPOSE ${NEXT_PORT}

ENV PORT ${NEXT_PORT}
ENV HOSTNAME localhost

CMD ["node", "server.js"]