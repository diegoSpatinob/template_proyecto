# Archico para generar el archivo docker del frontend
FROM node:22-alpine
WORKDIR /app,
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]