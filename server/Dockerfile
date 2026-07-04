FROM node:20-alpine

WORKDIR /usr/src/app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install --production

# Copy source
COPY src ./src
COPY init_db.js ./src/init_db.js
COPY db.sqlite ./db.sqlite

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "src/index.js"]
