# syntax=docker/dockerfile:1
#
# FoodBridge web app and API in one service, for hosts where every extra service
# counts (see "Free demo" in docs/DEPLOYMENT_GUIDE.md). Build context is the repository root:
#   docker build -f deployment/docker/app.Dockerfile -t foodbridge-app .

FROM node:24-bookworm-slim AS web
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

FROM node:24-bookworm-slim AS api
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY backend/tsconfig.json backend/tsconfig.build.json ./
COPY backend/src ./src
RUN npm run build && npm prune --omit=dev

FROM node:24-bookworm-slim
ENV NODE_ENV=production FRONTEND_DIR=/app/web
WORKDIR /app/backend
RUN groupadd --system --gid 10001 foodbridge \
    && useradd --system --uid 10001 --gid foodbridge --no-create-home --shell /usr/sbin/nologin foodbridge \
    && mkdir -p /app/uploads && chown foodbridge:foodbridge /app/uploads
COPY --from=api /app/backend/node_modules ./node_modules
COPY --from=api /app/backend/dist ./dist
COPY --from=web /app/dist /app/web
COPY backend/package.json ./
COPY database/migrations /app/database/migrations
COPY database/seeds /app/database/seeds
COPY --chmod=0755 deployment/docker/backend-entrypoint.sh /usr/local/bin/backend-entrypoint
USER foodbridge
EXPOSE 5001
ENTRYPOINT ["backend-entrypoint"]
