
FROM node:22-alpine

WORKDIR /app

COPY package.json .
COPY app.js .

EXPOSE 10000

CMD ["node", "app.js"]
