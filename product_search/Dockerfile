FROM python:3.15-alpine

WORKDIR /srv/app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

RUN pip install --upgrade pip

RUN apk add --no-cache \
  gcc \
  libpq-dev \
  postgresql-client

COPY ./requirements.txt .
RUN pip install -r requirements.txt

COPY ./entrypoint.sh .


# On a production project you would only copy the files that are needed.
# I'm not going to have much extra files here so taking Dockerfile along for the ride is fine.
COPY . . 

ENTRYPOINT ["/srv/app/entrypoint.sh"]
