# SQLLicense Starter Setup

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

Look at the [Prisma documentation](https://www.prisma.io/docs/orm) to learn more.

Nuxt is used as the base environment to develop the program. Nuxt is like a MVC and has a server and a client side. The server is running under Node.js.
Prisma is the local database ORM which connects the system to the Database.

Look at the [Vuetify documentation](https://vuetifyjs.com/en/) to learn more.

Vuetify is the component framework which is used to make it easier to use specific components in this project (like tabkes, buttons, etc.).
This project uses vuetify for display and is based on `vue.js`. For understanding you should have a look into [Vue.js](https://vuejs.org/).

## Prerequisites Windows

* You have to install `git`: [Download](https://git-scm.com/downloads/win)
* You have to install `Node.js`: [Download](https://nodejs.org/en/download)
* You have to install `VS Code`: [Download](https://code.visualstudio.com/)
* You can use a suitable commandline tool like `Cmder`: [Download](https://cmder.app/)
* You can install `Docker`: [Download](https://docs.docker.com/desktop/setup/install/windows-install/)

Maybe you need local admin permissions to install some of these programms.`VS Code` will provide you some extensions to install based on the project, so you do not have to find them by yourself.

## Setup

Make sure to install dependencies (programm should be executable after setup):

```bash
# git
git clone #link to repository#

# cmd
cd into repository folder

# npm
npm install

# prisma - generate client that connect to the database
npx prisma generate
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build
```

Locally preview production build:

```bash
# npm
npm run preview
```

## Docker

Start the docker container and look into the server on `http://localhost:3000`:

```bash
# start
cd into repository folder

docker-compose up

#rebuild (need if you changed somehting on the image)
docker-compose up --build
```

### Explanation of Docker file

```bash
# Build Stage 1 -- use node image based on alpine linux and name it as build

FROM node:22-alpine AS build

# install updates and openssl
RUN apk update && apk add --no-cache openssl

# create symlink for openssl
RUN [ ! -e /lib/libssl.so.3 ] && ln -s /usr/lib/libssl.so.3 /lib/libssl.so.3 || echo "Link already exists"

# change directory
WORKDIR /app

# enable corepack
RUN corepack enable

# copy package.json from local repo to image (app directory)
# Copy package.json and your lockfile, here we add pnpm-lock.yaml for illustration
COPY package.json ./

# run install for package.json file
# Install dependencies
RUN pnpm i

# copy rest of directory to working directory
# Copy the entire project
COPY . ./

# run prisma client generation
RUN npx prisma generate

# build node server
# Build the project
RUN pnpm run build

#set env variables
# Define environment variables
ENV HOST=0.0.0.0 NODE_ENV=production
ENV NODE_ENV=production

# expose port for external running of this docker container
# Expose the port the application will run on
EXPOSE 3000

# run production node server
CMD ["node", "/app/.output/server/index.mjs"]

```

### Topic

* use two compose files and two docker files to set up the correct environment variables
* please be aware to use the correct file to create the correct image

### Explanation of Docker compose file `docker-compose-dev.yml`

```yaml
# 1 level declare service
services:
  # 2 level name service
  web:
    # build || image - where is the file to start - here build from local Dockerfile for dev environment (locally on client)
    build: 
      context: .
      dockerfile: Dockerfile.dev
    # open ports - map internal port 3000 to external port 3000 (could be changed)
    ports:
      - "3000:3000"
```

### Explanation of Docker compose file `docker-compose-prod.yml`

```yaml
# 1 level declare service
services:
  # 2 level name service
  web:
    # build || image - where is the file to start - here build from local Dockerfile for dev environment (locally on client)
    build: 
      context: .
      dockerfile: Dockerfile.prod
    # open ports - map internal port 3000 to external port 3000 (could be changed)
    ports:
      - "3000:3000"
```

## App-Structure

```bash
# starting point always app.vue
- app.vue
# all sites under pages are used for navigation (see nuxt documentation) - routing possible
-- pages
--- sql
# entry point page for reporting service
---- report.vue
# entry point page for normal sql server list
---- server.vue
# reusable components could be used on every page
-- components
# table component for reporting service
--- ReportTable.vue
# table component for server reporting view
--- ServerTable.vue
# server side of the node js server (files that are not running on client side - used for API)
-- server
--- api
# get server data from database and provide this as api route ../api/server
---- server.ts
# get reporting data from database and provide this as api route ../api/report
---- report.ts
# post route to submit data to database (#.post.#) - only post data is accepted
---- submit.post.ts

```

## Local deployment for local Window Docker Desktop

```bash
# build dev docker image
docker-compose -f docker-compose-dev.yml up --build
# push image to docker registry - use VS Code for this
# build Web-App in Azure
# if image was updated restart Web-App
```

## Azure deployment

```bash
# build docker image for production
docker-compose -f docker-compose-prod.yml up --build
# push image to docker registry - use VS Code for this
# build Web-App in Azure
# if image was updated restart Web-App
```

## Deploy Image to registry

* create production image (`docker-compose....`)
* use VS-Code - go to containers
* navigate to images
* right click on latest image and click on push

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.


