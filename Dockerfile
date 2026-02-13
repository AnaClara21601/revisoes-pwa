FROM php:8.2-apache

# Instala extensões necessárias
RUN apt-get update && apt-get install -y libpq-dev nodejs npm \
    && docker-php-ext-install pdo pdo_pgsql

# Configura o Apache para o Laravel
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf

# Copia o projeto e instala as dependências
COPY . /var/www/html
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer
RUN composer install --no-dev
RUN npm install && npm run build

RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache
