FROM node:22-alpine AS build
WORKDIR /app
COPY backend/package*.json backend/tsconfig.base.json ./
COPY backend/shared ./shared
COPY backend/services/api-gateway ./services/api-gateway
RUN npm install --workspace=@my-research/api-gateway --include-workspace-root
RUN npm run build --workspace=@my-research/api-gateway
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app ./
ENV NODE_ENV=production
EXPOSE 8080
CMD ["node","services/api-gateway/dist/server.js"]
