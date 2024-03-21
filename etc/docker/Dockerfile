FROM node:18

COPY ./ ./app

WORKDIR /app

RUN npm ci

RUN npm run build

EXPOSE 4321

CMD npm run start -- --host
