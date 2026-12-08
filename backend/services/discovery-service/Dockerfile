FROM node:22-alpine AS build
WORKDIR /app
COPY backend/package*.json backend/tsconfig.base.json ./
COPY backend/shared ./shared
COPY backend/services/discovery-service ./services/discovery-service
RUN npm install --workspace=@my-research/discovery-service --include-workspace-root && npm run build --workspace=@my-research/discovery-service
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app ./
ENV NODE_ENV=production
EXPOSE 8085
CMD ["node","services/discovery-service/dist/server.js"]
