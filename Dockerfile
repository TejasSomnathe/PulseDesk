# Builds and runs the API for local Docker Compose.
# The client is built by its own nginx container in docker-compose.yml.

FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY app.js server.js ./
COPY src ./src
ENV NODE_ENV=production
EXPOSE 5000
CMD ["node", "server.js"]
