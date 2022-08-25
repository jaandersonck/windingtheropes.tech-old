# syntax=docker/dockerfile:1
FROM node:16.16.0

WORKDIR /app

EXPOSE 80

COPY . .

RUN npm i npm
RUN npm install

CMD ["node", "server/server.js"]