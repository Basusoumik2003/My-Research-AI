FROM node:22-alpine AS build
WORKDIR /app
COPY backend/package*.json backend/tsconfig.base.json ./
COPY backend/shared ./shared
COPY backend/services/user-service ./services/user-service
RUN npm install --workspace=@my-research/user-service --include-workspace-root && npm run build --workspace=@my-research/user-service
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app ./
ENV NODE_ENV=production
EXPOSE 8082
CMD ["node","services/user-service/dist/server.js"]
