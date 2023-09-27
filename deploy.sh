#!/bin/bash

cd /home/ubuntu/zafirina && git pull

cd /home/ubuntu/zafirina && docker compose build

cd /home/ubuntu/zafirina && docker compose down && docker compose up -d

docker image prune -a --force --filter "until=5m"
