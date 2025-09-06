# Todo Backend (Nest.js + TypeORM + MySQL)

A clean-architecture style Todo API using the repository pattern, JWT middleware, TypeORM migrations, and DTO validation.

## Requirements
- Node.js >= 18
- Docker (for MySQL) or a running MySQL 8 instance

## Setup
```bash
npm install
cp .env.example .env



### Run MySQL
```bash
docker-compose up -d
```

### Migrate DB
```bash
npm run migration:run
```

### Start Dev
```bash
npm run start:dev
```

The API runs at `http://localhost:3000`.

## Auth
All `/todos` routes require a Bearer token. The token must be signed with `JWT_SECRET` from `.env`.

Example header:
```
Authorization: Bearer <your.jwt.token>
```

## Endpoints
- `POST /todos` – create { title, description?, status? }
- `GET /todos?status=PENDING|IN_PROGRESS|DONE` – list
- `GET /todos/:id` – get by id
- `PUT /todos/:id` – update any of { title, description, status }
- `DELETE /todos/:id` – delete

## Testing
```bash
npm test
```

