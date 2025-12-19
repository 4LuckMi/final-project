<<<<<<< HEAD
FROM node:20-alpine AS development

WORKDIR /app

COPY package*.json ./

=======
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
>>>>>>> 37137d0042c6d6e3d35fbb295d069512bb28e0de
RUN npm install

COPY . .

ENV PORT=3000

RUN npm run build

<<<<<<< HEAD
# Production stage
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Remove default nginx static files
RUN rm -rf ./*

# Copy built application from builder stage
COPY --from=development /app/dist .

EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
=======
FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
>>>>>>> 37137d0042c6d6e3d35fbb295d069512bb28e0de
