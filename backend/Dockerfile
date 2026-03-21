FROM php:8.2-fpm-alpine

RUN docker-php-ext-enable opcache \
    && apk add --no-cache sqlite-dev \
    && docker-php-ext-install pdo_sqlite

RUN mkdir -p /var/data && chmod 777 /var/data

WORKDIR /var/www/html

COPY src/     ./src/
COPY public/  ./public/

RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"

COPY php-fpm.conf /usr/local/etc/php-fpm.d/www.conf

EXPOSE 9000
