# Build Stage
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

#RUN STAGE
FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install -g serve
COPY . ./
EXPOSE 3000
CMD ["npm", "run", "dev"]