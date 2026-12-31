FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY src ./src
ENTRYPOINT ["node", "/app/src/server.mjs"]
