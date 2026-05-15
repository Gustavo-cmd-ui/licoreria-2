FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/
COPY packages/database/package*.json ./packages/database/

RUN npm install

COPY . .

RUN cd packages/database && ../../node_modules/.bin/prisma generate

EXPOSE 3002

CMD ["npm", "run", "dev", "--workspace=apps/backend"]
