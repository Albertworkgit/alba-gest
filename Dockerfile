# Étape 1 : construction des assets du frontend (Vite)
FROM node:20-alpine AS frontend
WORKDIR /app/front
COPY front/package.json front/package-lock.json ./
RUN npm ci
COPY front/ ./
RUN npm run build

# Étape 2 : application PHP + Apache
FROM php:8.3-apache

RUN apt-get update \
    && apt-get install -y --no-install-recommends git unzip libzip-dev \
    && docker-php-ext-install pdo_mysql mysqli zip \
    && rm -rf /var/lib/apt/lists/*

RUN a2enmod rewrite headers

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
ARG APP_BUILD_DATE
ARG SOURCE_DATE_EPOCH

# Dépendances PHP (FPDF, PHPMailer) installées dans l'image
COPY composer.json composer.lock ./
RUN composer install --no-dev --optimize-autoloader --no-interaction --no-scripts

COPY . .
RUN if [ -n "$APP_BUILD_DATE" ]; then build_date="$APP_BUILD_DATE"; \
    elif [ -n "$SOURCE_DATE_EPOCH" ]; then build_date="$(date -u -d "@$SOURCE_DATE_EPOCH" +%Y-%m-%d)"; \
    else build_date="$(date -u +%Y-%m-%d)"; fi \
    && printf '%s\n' "$build_date" > front/build-version.txt

# Assets générés par l'étape frontend (front/build est ignoré par Git)
COPY --from=frontend /app/front/build ./front/build

# Le dossier des fichiers envoyés doit être accessible en écriture par Apache
RUN mkdir -p backend/uploads \
    && chown -R www-data:www-data backend/uploads

EXPOSE 80

CMD ["sh", "-c", "php backend/bin/migrate.php && exec apache2-foreground"]
