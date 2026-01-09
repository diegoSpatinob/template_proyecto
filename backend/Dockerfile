# Usa Node con Alpine
FROM node:22-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia package.json y package-lock.json
COPY package*.json ./

# Instala dependencias
RUN npm install

# Expone el puerto
EXPOSE 5000

# Comando por defecto (dev con ts-node-dev)
CMD ["npm", "run", "dev"]

