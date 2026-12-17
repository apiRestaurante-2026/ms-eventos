# --- Etapa 1: Build ---
FROM node:20-alpine AS builder

WORKDIR /app

# Compilar @apirestaurante/contracts en /tmp/contracts
COPY ms-contracts /tmp/contracts
RUN cd /tmp/contracts && npm ci && npm run build

# Dependencias del microservicio
COPY ms-eventos/package*.json ./
RUN npm ci

# Instalar contratos compilados antes del build del microservicio
RUN mkdir -p ./node_modules/@apirestaurante/contracts \
  && cp -r /tmp/contracts/package.json /tmp/contracts/dist ./node_modules/@apirestaurante/contracts/

COPY ms-eventos/ ./
RUN rm -rf dist tsconfig.tsbuildinfo \
  && npm run build \
  && npm prune --omit=dev \
  && mkdir -p ./node_modules/@apirestaurante/contracts \
  && cp -r /tmp/contracts/package.json /tmp/contracts/dist ./node_modules/@apirestaurante/contracts/

# --- Etapa 2: Runtime endurecido (sin root) ---
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache dumb-init

COPY --chown=node:node --from=builder /app/package*.json ./
COPY --chown=node:node --from=builder /app/node_modules ./node_modules
COPY --chown=node:node --from=builder /app/dist ./dist

USER node

EXPOSE 3000

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/main.js"]
