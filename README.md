# hr-application-ui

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
docker build -t hr-application-ui .
```

Stop running docker containers `hr-application-ui`:
```bash
docker stop hr-application-ui
```
Create docker network:
```bash
docker network create hr-network
```

Run the image you previously built:
```bash
docker run --rm --name hr-application-ui --net hr-network -p 3100:3000 -it -m 512m -d hr-application-ui
```

Open [http://localhost:3100](http://localhost:3100) with your browser to see the result.