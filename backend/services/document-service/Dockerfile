FROM node:22-alpine AS build
WORKDIR /app
COPY backend/package*.json backend/tsconfig.base.json ./
COPY backend/shared ./shared
COPY backend/services/document-service ./services/document-service
RUN npm install --workspace=@my-research/document-service --include-workspace-root && npm run build --workspace=@my-research/document-service
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app ./
ENV NODE_ENV=production
EXPOSE 8084
CMD ["node","services/document-service/dist/server.js"]
