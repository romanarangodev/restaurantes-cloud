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
| Database | MySQL 8 (local), Cloud SQL for MySQL 8.4 (Google Cloud) |
| Real-time messaging | Pusher, Laravel Echo |
| Containers | Docker, Docker Compose, Nginx |
| Cloud infrastructure | Google Cloud Run, Cloud SQL, Artifact Registry, Secret Manager |

## Architecture
### Cloud Architecture Diagram

```mermaid

flowchart TB
    U["Clientes"] --> FM["Frontend Menu<br/>Angular + Ionic<br/>Cloud Run público"]
    A["Administrador autorizado"] --> IAM["Proxy local autenticado<br/>Google Cloud IAM"]
    IAM --> FA["Frontend Admin<br/>Angular + Ionic<br/>Cloud Run privado"]

    FM -->|"Node.js proxy<br/>ID Token"| API["Laravel 12 REST API<br/>Cloud Run privado"]
    FA -->|"Node.js proxy<br/>ID Token"| API

    API <-->|"Consultas SQL"| DB[("Cloud SQL<br/>MySQL 8.4")]
    API -->|"Evento menu.updated"| P["Pusher Channels"]
    P -->|"WebSocket"| FM

    SM["Secret Manager"] -.->|"Credenciales"| API
    AR["Artifact Registry"] -.->|"Imágenes Docker"| FM
    AR -.->|"Imágenes Docker"| FA
    AR -.->|"Imágenes Docker"| API
```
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

The application has been successfully deployed and validated on Google Cloud Platform.

The cloud architecture consists of three independent Cloud Run services:

- **frontend-menu:** Public Ionic/Angular application that displays restaurant menus and receives real-time updates.
- **frontend-admin:** Private Ionic/Angular administration application accessed through authenticated Cloud Run requests.
- **laravel-api:** Private Laravel 12 REST API responsible for database operations and event broadcasting.

Both frontend containers use a Node.js server that authenticates requests to the private Laravel API using Google Cloud IAM identity tokens.

The backend connects to a managed **Cloud SQL for MySQL 8.4** instance.

Additional infrastructure includes:

- **Artifact Registry:** Stores the Docker images.
- **Secret Manager:** Protects database and Pusher credentials.
- **IAM and service accounts:** Restrict communication between services.
- **Pusher Channels:** Delivers real-time events to connected digital menus.

### Deployment Validation

The following functionality has been successfully verified in Google Cloud:

- Deployment of all three containerized services to Cloud Run.
- Connection between Laravel and Cloud SQL.
- Retrieval of restaurant menus from the managed database.
- Authenticated communication between frontend services and the private API.
- Administrative access through an authenticated local Cloud Run proxy.
- Real-time menu updates using Laravel broadcasting, Pusher Channels, and Laravel Echo.

The deployment was performed as a temporary technical demonstration rather than a production-ready public service.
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

This project is a technical demonstration designed to validate a containerized, cloud-based architecture. It is not intended to be deployed as a production-ready restaurant management platform.

### Implemented Security Measures

- **Private backend:** The Laravel API is deployed as a private Cloud Run service, protected by Google Cloud IAM.
- **Private administration application:** The Angular administration service requires authenticated access through Cloud Run IAM.
- **Service-to-service authentication:** Both frontend services use dedicated service accounts and Google-issued identity tokens to invoke the private Laravel API.
- **Restricted public API proxy:** The public digital menu only forwards approved read-only menu requests to Laravel.
- **Secret management:** Sensitive credentials are stored in Google Secret Manager rather than embedded in container images or committed to Git.
- **Database permissions:** The Laravel runtime uses a database account with restricted privileges.
- **Encrypted communication:** Cloud Run endpoints use HTTPS, and Pusher connections use TLS.

### Current Limitations

The administration application does not implement its own user authentication and role-based authorization system.

Although the administration service is protected by Cloud Run IAM, additional application-level authentication and authorization would be required before making the platform available to restaurant staff or external customers.

The project also requires additional production hardening, including automated testing, operational monitoring, backup policies, and a comprehensive security review.

### Repository Security

Private environment files, database backups, passwords, access tokens, and application secrets must never be committed to the repository.

The frontend uses a placeholder for the Pusher application key in the published source code. A valid Pusher application key must be supplied when building a functional deployment.

## Cloud Deployment

The application has been successfully deployed and tested on Google Cloud Platform.

The deployment uses three independent Cloud Run services, a managed Cloud SQL for MySQL 8.4 database, Artifact Registry, Secret Manager, and IAM-based service authentication.

The public digital menu communicates with the private Laravel API through a restricted Node.js proxy. The administration application also uses an authenticated proxy and remains protected by Cloud Run IAM.

Real-time updates have been verified using Laravel broadcasting, Pusher Channels, and Laravel Echo.

The infrastructure was deployed as a temporary technical demonstration to validate a cloud-native architecture.

Detailed deployment instructions and supporting screenshots will be added to `docs/despliegue-gcp.md`.

## Project Status

- [x] Local containerization
- [x] Docker Compose integration
- [x] Local MySQL integration
- [x] Real-time Pusher updates
- [x] Docker images published to Artifact Registry
- [x] Laravel API deployed to Cloud Run
- [x] Angular administration application deployed to Cloud Run
- [x] Angular digital menu deployed to Cloud Run
- [x] Cloud SQL for MySQL 8.4 integration
- [x] IAM-based service-to-service authentication
- [x] Secret Manager integration
- [x] End-to-end real-time updates validated on Google Cloud
- [ ] Database demo seeders in the repository
- [ ] Cloud architecture diagram
- [ ] Deployment screenshots and documentation

## Deployment Screenshots

The following screenshots document the successful deployment and validation of Restaurants Cloud on Google Cloud Platform.

### Cloud Run Services

Three independent services deployed on Google Cloud Run: Laravel API, Angular administration dashboard, and Angular digital menu.

![Cloud Run Services](docs/capturas/cloud-run-services.png)

### Cloud SQL Database

Managed Cloud SQL for MySQL 8.4 instance used by the Laravel backend.

![Cloud SQL Instance](docs/capturas/cloud-sql-instance.png)

### Digital Menu

Customer-facing Ionic/Angular application running on Cloud Run and retrieving menu data from Cloud SQL.

![Digital Menu](docs/capturas/frontend-menu.png)

### Administration Dashboard

Private Ionic/Angular administration application running on Cloud Run and accessed through an authenticated proxy.

![Administration Dashboard](docs/capturas/frontend-admin.png)

## License

License selection pending.
