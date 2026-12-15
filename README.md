# Restaurants Cloud — Real-Time Digital Menu System

A containerized restaurant management system built with **Ionic, Angular, Laravel 12, MySQL 8, Docker, and Pusher**, designed for deployment on Google Cloud.

The project demonstrates full-stack development, REST API integration, container orchestration, real-time event broadcasting, and cloud deployment practices.

## Project Overview

Restaurants Cloud consists of two independent web applications connected to a shared Laravel REST API.

**Admin Dashboard:** Manages restaurant menus, sections, and items through a web interface.

**Digital Menu:** Displays restaurant menus to customers and automatically refreshes when changes are published.

**Backend API:** Handles application data, database operations, and Pusher broadcasting events.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Ionic 8, Angular 20, TypeScript |
| Backend | Laravel 12, PHP 8.3, Apache |
| Database | MySQL 8.0 |
| Real-time messaging | Pusher, Laravel Echo |
| Containers | Docker, Docker Compose, Nginx |
| Cloud infrastructure | Google Cloud Run, Cloud SQL, Artifact Registry, Secret Manager |

## Architecture

### Local Development

```text
Admin Dashboard (Angular)
         |
         v
Laravel REST API <----> MySQL 8.0
         |
         v
       Pusher
         |
         v
Digital Menu (Angular)
```

Both Angular applications communicate with the Laravel API over HTTP. When a menu item changes, Laravel broadcasts an event through Pusher, allowing the digital menu to refresh automatically.

### Google Cloud Deployment

The target cloud architecture uses:

- Cloud Run for the two Angular applications and Laravel API.
- Cloud SQL for the managed MySQL database.
- Artifact Registry for container images.
- Secret Manager for application credentials.
- Pusher for real-time messaging.

**Deployment status:** The complete application has been validated locally with Docker Compose. The Laravel container image has been published to Artifact Registry. Deployment of the running services to Google Cloud is pending.

## Repository Structure

```text
restaurantes-cloud/
├── frontend-admin/
├── frontend-menu/
├── backend-api/
├── docs/
│   └── capturas/
├── compose.yaml
├── .env.compose.example
└── README.md
```

## Prerequisites

- Docker Engine
- Docker Compose v2
- A Pusher Channels application
- Git

Google Cloud CLI is required only for cloud deployment.

## Local Setup

Clone the repository:

```bash
git clone <REPOSITORY_URL>
cd restaurantes-cloud
```

Create a local configuration file:

```bash
cp .env.compose.example .env.compose.local
```

Set your own database passwords, Laravel application key, and Pusher credentials.

Generate a Laravel application key using an installed PHP/Laravel environment:

```bash
php artisan key:generate --show
```

Run the command from the `backend-api` directory and copy the generated key into the private configuration file.

Start the containers:

```bash
docker compose --env-file .env.compose.local up -d --build
```

Pusher configuration: This repository uses a placeholder (YOUR_PUSHER_APP_KEY) instead of a production Pusher key. To enable real-time updates, configure your own Pusher Channels application and supply the corresponding frontend and Laravel credentials.

### Database Initialization

For a new installation, initialize the database using the Laravel migrations:

```bash
docker compose --env-file .env.compose.local exec api php artisan migrate
```

**Note:** A fresh database does not contain demonstration menus. Database seeders are planned for a future update. The original database backup is intentionally excluded from the public repository.

Do not run migrations automatically against an imported database without first checking its migration history.

## Local Services

| Service | URL |
|---|---|
| Admin Dashboard | http://localhost:8080 |
| Laravel API | http://localhost:8081/api |
| Digital Menu | http://localhost:8082 |
| MySQL | localhost:3307 |

## Real-Time Updates

1. An administrator modifies a menu item.
2. Angular sends a request to the Laravel REST API.
3. Laravel persists the change in MySQL.
4. Laravel broadcasts a menu update event through Pusher.
5. The digital menu receives the event using Laravel Echo.
6. The digital menu reloads the updated menu data without requiring a manual page refresh.

## Local Validation

The following functionality has been successfully tested:

- Containerized Laravel API and Angular frontends.
- MySQL connectivity through Docker networking.
- REST API queries and data modifications.
- Communication between both frontends and the API.
- Real-time menu updates using Pusher.
- Multi-container startup using Docker Compose.

## Security Considerations

This repository is intended as a technical demonstration.

The current administrative interface does not implement access control for menu management. It must not be deployed as an unrestricted public administration system in production.

Private environment files, database backups, credentials, and application secrets must never be committed to the repository.

A production deployment should implement authentication, authorization, restricted CORS origins, secure secret management, and appropriate database access controls.

## Cloud Deployment

Detailed instructions will be provided in `docs/despliegue-gcp.md` after the cloud deployment has been completed and verified.

The planned deployment includes Cloud Run, Cloud SQL, Artifact Registry, and Secret Manager.

## Project Status

- [x] Local containerization
- [x] Docker Compose integration
- [x] MySQL integration
- [x] Real-time Pusher updates
- [x] Laravel image published to Artifact Registry
- [ ] Complete Google Cloud deployment
- [ ] Database demo seeders
- [ ] Cloud architecture diagram
- [ ] Deployment screenshots and documentation

## License

License selection pending.
