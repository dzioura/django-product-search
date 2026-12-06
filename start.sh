#!/bin/sh

docker compose build
docker compose up -d --wait

docker compose exec product_search python manage.py migrate
docker compose exec product_search python manage.py loaddata sample_data
docker compose exec product_search python manage.py createsuperuser
