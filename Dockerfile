# Utilizar una imagen de Node.js
FROM node:22-alpine

# Definir el directorio de trabajo
WORKDIR /app

# Copiar los archivos del proyecto
COPY package.json .
COPY app.js .

# Indicar el puerto de la aplicación
EXPOSE 3000

# Ejecutar la aplicación
CMD ["node", "app.js"]