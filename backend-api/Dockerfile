
FROM php:8.3-cli AS build

WORKDIR /app

# Extensiones necesarias para Composer y Laravel
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    unzip \
    libonig-dev \
    libzip-dev \
    libicu-dev \
    && docker-php-ext-install \
    mbstring \
    pdo_mysql \
    bcmath \
    zip \
    opcache \
    intl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY . .

RUN composer install \
    --no-dev \
    --no-interaction \
    --prefer-dist \
    --optimize-autoloader

# ------------------------------------
# Imagen final
# ------------------------------------
FROM php:8.3-apache

WORKDIR /var/www/html

RUN apt-get update && apt-get install -y --no-install-recommends \
    libonig-dev \
    libzip-dev \
    libicu-dev \
    && docker-php-ext-install \
    mbstring \
    pdo_mysql \
    bcmath \
    zip \
    opcache \
    intl \
    && rm -rf /var/lib/apt/lists/*

# Habilitar mod_rewrite
RUN a2enmod rewrite

# Apache escuchará en el puerto 8080
RUN sed -i 's/Listen 80/Listen 8080/' /etc/apache2/ports.conf

COPY docker/apache/000-default.conf \
    /etc/apache2/sites-available/000-default.conf

# Copiar aplicación
COPY . .

# Copiar dependencias de Composer
COPY --from=build /app/vendor ./vendor

# Permisos para Laravel
RUN chown -R www-data:www-data \
    storage \
    bootstrap/cache

EXPOSE 8080

CMD ["apache2-foreground"]

