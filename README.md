# customer-notification-ui

## Getting Started

1. Create a copy of the `.env.example` file into root folder and rename it `.env.local`
2. Update `.env.local` file with values for `_SECRET` parameters.
3. Run the development server:

```bash
yarn install
# then
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

<hr>

## Start app in Docker

Go to the root path and build Docker image:
```bash
docker build -t customer-notification-ui .
```

Stop running docker containers `customer-notification-ui`:
```bash
docker stop customer-notification-ui
```
Create docker network:
```bash
docker network create cybersecurity-net
```

Run the image you previously built:
```bash
docker run --rm --name customer-notification-ui --net cybersecurity-net -p 3100:3000 -it -m 512m -d customer-notification-ui
```

Open [http://localhost:3100](http://localhost:3100) with your browser to see the result.