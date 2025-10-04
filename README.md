# Workforce Management System (WMS) - Backend

## Stack
- Node.js, Express.js
- MySQL (Sequelize), RabbitMQ
- Jest + Supertest

## Run Locally
1. Copy `.env.example` to `.env` and adjust values.
2. Install deps: `npm i`
3. Start DB + MQ via Docker: `docker-compose up -d mysql rabbitmq`
4. Run migrations: `npm run migrate`
5. Start API: `npm run start`
6. Start worker: `npm run worker`

## Run with Docker Compose
```
docker compose up --build
```

## Tests
```
NODE_ENV=test npm test
```

## Endpoints
- POST `/api/v1/departments`
- GET `/api/v1/departments/:id/employees?page=&limit=`
- POST `/api/v1/employees`
- GET `/api/v1/employees/:id`
- POST `/api/v1/leave-requests`
- GET `/health`, GET `/queue-health`

## Scalability Notes
- Proper indexes, pagination, repository/service separation
- RabbitMQ with durable exchange, prefetch, DLX-ready, idempotency table
- Rate limiting, input validation
