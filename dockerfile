# syntax=docker/dockerfile:1
FROM node:16.15.1

WORKDIR /app

EXPOSE 80

COPY . .

RUN npm install

CMD ["node", "server.js"]