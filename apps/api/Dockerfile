# Build the TypeScript code
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Final image, only what the API needs to run
FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY migrations ./migrations
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
# Update the database, add products, then start the API
CMD ["sh", "-c", "npm run migrate:up && node dist/db/seed.js && exec node dist/server.js"]