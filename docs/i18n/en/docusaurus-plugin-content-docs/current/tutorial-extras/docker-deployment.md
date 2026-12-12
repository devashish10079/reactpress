---
sidebar_position: 5
id: docker-deployment
title: Docker deployment guide
description: ReactPress Docker deployment — container architecture, docker-compose setup, production images, and operations.
keywords: [reactpress, docker, deployment, container, compose]
---

# Docker deployment guide

ReactPress supports containerized deployment with Docker so you can run the same stack consistently across environments.

## Docker architecture

The production Compose file starts MySQL 5.7 (`db`) and the reverse proxy (`nginx`). The API and visitor site run separately on the host. Compose mounts the built admin site from `web/dist` and reads the proxy configuration from `nginx.conf`. Prepare both before starting nginx.

## Directory layout

```
reactpress/
├── docker-compose.prod.yml
├── themes/hello-world/
├── web/dist/
└── nginx.conf
```

## Quick start

### 1. Prerequisites

```bash
docker --version
docker compose version
```

### 2. Clone the project

```bash
git clone https://github.com/reactpressjs/reactpress.git
cd reactpress
```

### 3. Environment variables

For a local example, create `.env` in the project root. Replace both password placeholders before starting MySQL.

```env
MYSQL_ROOT_PASSWORD=replace-with-a-root-password
DB_USER=reactpress
DB_PASSWD=replace-with-a-different-password
DB_DATABASE=reactpress
NGINX_PORT=80
CLIENT_SITE_URL=http://localhost
SERVER_SITE_URL=http://localhost
```

The hostname `db` works inside the Compose network. The production file does not publish MySQL to the host. Configure the host API to use a reachable database.

### 4. Start services

```bash
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs -f
```

Open `http://localhost` once the host applications are running. If port 80 is busy, set `NGINX_PORT=8080`, change both site URLs to `http://localhost:8080` and rerun the `up -d` command.

## Configuration

| Service | Host port | Container port |
| ------- | --------- | -------------- |
| nginx entry point | `NGINX_PORT` (default 80) | 80 |
| nginx admin | `WEB_ADMIN_PORT` (default 3000) | 3000 |
| nginx redirects | 3001 and 3002 | 3001 and 3002 |
| MySQL | Unpublished | 3306 |

Check for conflicts on all published ports. If the host applications already bind 3001 and 3002, remove the corresponding redirect mappings from your local Compose configuration before starting nginx.

## Development with Docker

Stop the production stack first. The development file reuses the container names and publishes MySQL on `DB_PORT` (default 3306). Start the application processes separately on the host.

```bash
docker compose -f docker-compose.prod.yml down
docker compose -f docker-compose.dev.yml up -d
docker compose -f docker-compose.dev.yml ps
docker compose -f docker-compose.dev.yml logs -f
docker compose -f docker-compose.dev.yml down
```

## Common operations

```bash
# Production lifecycle
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml down
docker compose -f docker-compose.prod.yml restart
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs -f

# Database shell
docker compose -f docker-compose.prod.yml exec db mysql -u reactpress -p reactpress
```

## Troubleshooting

1. **Port conflict** — change host ports in compose or stop the blocking process.
2. **Database connection refused** — ensure the `db` service is healthy and `.env` matches compose.
3. **Permission errors** — check volume mounts and container user permissions.

## Security

- Change default database passwords in production.
- Avoid exposing unnecessary ports.
- Keep base images and dependencies updated.
