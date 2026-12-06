# django-product-search

## Description
Repo contains a dockerized django app with a react front end that will display and filter products by categories and tags.

## Prereqs
* Docker and Docker Compose
* ports 80 and 8000 free

## Instructions
* There is a helper script start.sh at the root of the repo that will build and run the project.
* During the script running it will ask you to create a super user to use with the django admin
* ```bash start.sh```

## Instructions Without start.sh
* docker compose build
* docker compose up -d --wait
* docker compose exec product_search python manage.py migrate
* docker compose exec product_search python manage.py loaddata sample_data
* docker compose exec product_search python manage.py createsuperuser

## Accessing the app
* App: http://localhost
* Django Admin: http://localhost:8000/admin
* API: http://localhost:8000/product http://localhost:8000/category http://localhost:8000/tags

## Tests
* There is a test.sh for a quick pytest execution in the running docker container. It should be run after the stack is up
* Command that the script runs is docker compose exec product_search pytest -v
* ```bash test.sh```

## Sample Data
* Sample data was generated through django admin and then exported as a fixture to be loaded.

## Assumptions 
* Search looks at both name and description of products
* Only one category per product
* Many tags per product
* When selecting multiple tags we are searching for products that have all the tags and not any

## Front-end Framework
* React with Typescript has been used and is dockerized so the building of it is handled by the compose file

## Attribution
AI was used to generate the front end code. I have reviewed and edited parts of the code afterwards. Also it was consulted when syntax was needed like one would use Stack Overflow to refresh ones mind. 
