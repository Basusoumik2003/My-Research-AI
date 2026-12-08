FROM node:22-alpine AS build
WORKDIR /app
COPY backend/package*.json backend/tsconfig.base.json ./
COPY backend/shared ./shared
COPY backend/services/auth-service ./services/auth-service
RUN npm install --workspace=@my-research/auth-service --include-workspace-root
RUN npm run build --workspace=@my-research/auth-service
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app ./
ENV NODE_ENV=production
EXPOSE 8081
CMD ["node","services/auth-service/dist/server.js"]
