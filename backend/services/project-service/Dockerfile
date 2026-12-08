FROM node:22-alpine AS build
WORKDIR /app
COPY backend/package*.json backend/tsconfig.base.json ./
COPY backend/shared ./shared
COPY backend/services/project-service ./services/project-service
RUN npm install --workspace=@my-research/project-service --include-workspace-root && npm run build --workspace=@my-research/project-service
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app ./
ENV NODE_ENV=production
EXPOSE 8083
CMD ["node","services/project-service/dist/server.js"]
