# System Architecture — Restaurants Cloud

## 1. Overview

Restaurants Cloud is a containerized restaurant menu management system developed with Ionic, Angular, Laravel, MySQL, Docker, and Pusher Channels.

The architecture separates the presentation layer, application services, database persistence, and real-time event distribution.

The system includes three application components:

- **Admin Dashboard:** A web interface for managing restaurant menus, sections, and items.
- **Digital Menu:** A customer-facing application that displays restaurant menus and receives real-time updates.
- **REST API:** A Laravel backend responsible for business operations, database persistence, and event broadcasting.

## 2. Local Architecture

The local development environment uses Docker Compose to orchestrate four containers.

```mermaid
flowchart TB
    A["Admin Dashboard<br/>Ionic + Angular"]
    M["Digital Menu<br/>Ionic + Angular"]
    API["Laravel 12 REST API<br/>PHP 8.3 + Apache"]
    DB[("MySQL 8.0")]
    P["Pusher Channels"]

    A -->|"HTTP REST"| API
    M -->|"HTTP REST"| API
    API -->|"SQL"| DB
    API -->|"Broadcast events"| P
    P -->|"WebSocket events"| M
```

### Container configuration

| Service | Technology | Local port |
|---|---|---|
| Admin Dashboard | Angular + Nginx | 8080 |
| Laravel API | PHP 8.3 + Apache | 8081 |
| Digital Menu | Angular + Nginx | 8082 |
| Database | MySQL 8.0 | 3307 |

The frontend containers serve compiled Angular applications through Nginx.

Laravel runs in a separate Apache container and connects to MySQL using Docker's internal service networking.

MySQL data is persisted using a named Docker volume.

Pusher Channels is an external managed service and is not deployed as a local container.

## 3. Backend Architecture

The backend uses Laravel 12 and exposes REST endpoints for the restaurant menu domain.

### Domain entities

```mermaid
erDiagram
    MENUS ||--o{ SECTIONS : contains
    SECTIONS ||--o{ ITEM_SECTION : has
    ITEMS ||--o{ ITEM_SECTION : belongs_to

    MENUS {
        bigint id PK
        string type
        string schedule
    }

    SECTIONS {
        bigint id PK
        string title
        bigint menu_id FK
    }

    ITEMS {
        bigint id PK
        string name
        text description
        decimal price
        string image_path
    }

    ITEM_SECTION {
        bigint id PK
        bigint item_id FK
        bigint section_id FK
    }
```

Each menu contains multiple sections. Each section can contain multiple items, and items may be associated with multiple sections.

The many-to-many relationship is implemented through the `item_section` pivot table.

Laravel Eloquent manages the relationships and database operations.

## 4. Real-Time Communication

The application uses Pusher Channels and Laravel Echo to synchronize menu changes.

```mermaid
sequenceDiagram
    participant Admin as Admin Dashboard
    participant API as Laravel API
    participant DB as MySQL
    participant Pusher as Pusher Channels
    participant Menu as Digital Menu

    Admin->>API: Create, update or delete menu data
    API->>DB: Persist changes
    DB-->>API: Database result
    API->>Pusher: Broadcast MenuUpdated event
    Pusher-->>Menu: menu.updated
    Menu->>API: Reload menu data
    API->>DB: Query updated menus
    DB-->>API: Menu data
    API-->>Menu: JSON response
    Menu->>Menu: Refresh displayed content
```

### Implementation details

- Broadcasting service: Pusher Channels
- Frontend integration: Laravel Echo and Pusher JavaScript SDK
- Channel: `menus`
- Event name: `menu.updated`
- Refresh strategy: Reload the menu data after receiving an update notification

This strategy favors implementation simplicity over granular state synchronization.

The frontend retrieves updated data from the API instead of including the complete menu state in each broadcast event.

## 5. Google Cloud Target Architecture

The planned Google Cloud deployment uses managed infrastructure services.

```mermaid
flowchart TB
    U["Web Users"]
    ADMIN["Cloud Run<br/>Admin Dashboard"]
    MENU["Cloud Run<br/>Digital Menu"]
    API["Cloud Run<br/>Laravel API"]
    SQL[("Cloud SQL<br/>MySQL")]
    AR["Artifact Registry"]
    SM["Secret Manager"]
    PUSHER["Pusher Channels"]

    U --> ADMIN
    U --> MENU
    ADMIN -->|"HTTPS REST"| API
    MENU -->|"HTTPS REST"| API
    API -->|"Private database connection"| SQL
    API -->|"Read credentials"| SM
    API -->|"Broadcast events"| PUSHER
    PUSHER -->|"WebSocket"| MENU
    AR -.->|"Container images"| ADMIN
    AR -.->|"Container images"| MENU
    AR -.->|"Container images"| API
```

### Planned cloud services

| Service | Responsibility |
|---|---|
| Cloud Run | Execute containerized frontend and backend services |
| Cloud SQL | Managed MySQL database |
| Artifact Registry | Store versioned Docker images |
| Secret Manager | Store sensitive application credentials |
| Pusher Channels | Distribute real-time notifications |

The planned deployment region is `northamerica-south1` (Querétaro, Mexico).

The Google Cloud deployment will be temporary to validate the architecture, collect evidence, and evaluate operating costs.

**Deployment status:** The local architecture has been validated. The Laravel Docker image has been published to Artifact Registry. The Cloud Run and Cloud SQL deployment remains pending.

## 6. Configuration and Security

Application configuration is provided through environment variables.

The public repository contains example configuration files rather than production credentials.

Security considerations include:

- Never storing database passwords or Laravel application secrets in Git.
- Using Secret Manager for sensitive cloud configuration.
- Using HTTPS for public API communication.
- Restricting CORS to approved frontend origins in the cloud environment.
- Preventing unauthorized access to administrative operations.
- Using a separate Pusher application or credentials for demonstrations.
- Avoiding production data in public demonstrations.

The current administrative functionality requires additional access controls before unrestricted public deployment.

## 7. Database Reproducibility

Laravel migrations define the database schema.

Dedicated seeders generate fictional demonstration data:

- 2 menus
- 6 sections
- 12 items
- 12 item-section associations

The seeders were validated against a separate MySQL test database and executed repeatedly without creating duplicate demonstration records.

The original database backup is excluded from the public repository.

## 8. Architectural Decisions

### Docker Compose for local orchestration

Docker Compose allows all application components to run together with consistent networking and configuration.

### Independent frontend applications

Separating the administrative interface and digital menu allows each frontend to evolve independently.

### REST API as a shared backend

Both applications communicate with a common Laravel API, avoiding direct database access from the browser.

### Managed real-time messaging

Pusher provides WebSocket connectivity without requiring a custom WebSocket server.

### Managed cloud infrastructure

Cloud Run and Cloud SQL are intended to reduce infrastructure administration while supporting a container-based deployment model.

## 9. Current Limitations and Future Improvements

- Implement authentication and authorization for administrative operations.
- Add automated tests and continuous integration.
- Configure production-specific CORS restrictions.
- Improve real-time event granularity if application traffic increases.
- Add monitoring and structured observability.
- Evaluate infrastructure costs and performance after cloud deployment.

## 10. Project Status

| Component | Status |
|---|---|
| Angular frontends | Validated locally |
| Laravel API | Validated locally |
| MySQL database | Validated locally |
| Docker Compose | Validated locally |
| Pusher integration | Validated locally |
| Database migrations and seeders | Validated in a test database |
| Artifact Registry | Laravel image published |
| Cloud Run | Pending |
| Cloud SQL | Pending |
| Secret Manager integration | Pending |
