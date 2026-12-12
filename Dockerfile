FROM node:24-bookworm-slim AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig*.json ./
COPY src ./src

RUN npm run build

# Stage 2: Install production dependencies
FROM node:24-bookworm-slim AS production-deps

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

# Stage 3: Production image
FROM node:24-bookworm-slim AS production

ENV NODE_ENV=production

WORKDIR /app

COPY --from=production-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./

# Run as a non-root user
USER node

# Document the application port
EXPOSE 3000

# Start the application
CMD ["node", "dist/server.js"]