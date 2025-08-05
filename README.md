# URL Group Scraping Service

A NestJS application that allows creating groups of URLs and scraping their content.

## Features

- Create URL groups with custom names
- Scrape content from URLs automatically
- Store URL content and metadata in PostgreSQL
- REST API endpoints for managing URL groups

## Prerequisites

- Node.js v22.12.0
- PostgreSQL
- Docker (optional, for containerized database)

## Installation

```bash
# Install dependencies
npm install
```

## Environment Setup

### Quick run:

 ### local execution:
```bash
$ npm run db:docker:init
$ npm run start:dev
```

### docker-compose deployment:
```bash
npm run start:docker-compose
```

based on values in  `.env` file.

## Database Setup

There are two ways to set up the database:

### 1. Using Docker

```bash
# Run PostgreSQL in Docker and initialize the database
npm run db:docker:init
```

### 2. Manual Setup

```bash
# Initialize database with provided credentials
npm run db:init

# Run migrations
npm run migration:run
```

## Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## API Endpoints

### URL Groups

- `GET /url-groups/:groupName` - Get a URL group by name
- `GET /url-groups` - list all existing URL groups
- `POST /url-groups/:groupName` - Create a new URL group
  ```json
  {
    "urls": ["https://example.com", "https://example.org"]
  }
  ```

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Project Structure

- `src/` - Source code
  - `scraping/` - URL scraping and group management
  - `migrations/` - Database migrations
- `test/` - Test files
- `scripts/` - Utility scripts

## Technologies

- NestJS
- TypeORM
- PostgreSQL
- Jest
- TypeScript
- pg-mem ( in memory pg instance for testing)

## License

[UNLICENSED](LICENSE)