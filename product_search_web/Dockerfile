FROM node:lts-slim

WORKDIR /srv/app/

COPY package.json ./
COPY package-lock.json ./

RUN npm install

COPY . .

CMD ["npm", "run", "dev"]
