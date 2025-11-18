# Offizielles Node-Image (klein & stabil)
FROM node:20-alpine

# Arbeitsverzeichnis im Container
WORKDIR /usr/src/app

# Nur package-Dateien zuerst kopieren (besserer Cache)
COPY package*.json ./

# Dependencies installieren (prod-only, wenn möglich)
RUN npm ci --omit=dev || npm install --omit=dev

# Restlichen Code kopieren
COPY . .

# Port, auf dem dein Express-Server läuft
EXPOSE 3000

# Startcommand (muss zu deinem package.json passen)
CMD ["npm", "start"]
