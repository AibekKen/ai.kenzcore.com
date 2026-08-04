FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY server/package.json ./server/
COPY server/index.js ./server/
WORKDIR /app/server
ENV PORT=8090
EXPOSE 8090
CMD ["node", "index.js"]
