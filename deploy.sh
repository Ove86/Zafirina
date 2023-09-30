#!/bin/bash

cd /home/ubuntu/zafirina && git pull

cd /home/ubuntu/zafirina && docker compose build --no-cache

cd /home/ubuntu/zafirina && docker compose down && docker compose up -d

docker system prune --all -f
