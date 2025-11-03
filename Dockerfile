# Dockerfile
# Используем официальный образ Node.js
FROM node:lts-slim

# Создаем директорию для приложения
WORKDIR /usr/src/app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install --production

# Копируем исходный код приложения
COPY . .

# Приложение слушает порт 3000 (стандарт для Node.js)
EXPOSE 3000

# Запуск приложения
CMD ["npm", "start"]