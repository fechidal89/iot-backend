# IoT Backend

## Project Overview

This project is a RESTful API backend built with [NestJS](https://nestjs.com/) and [TypeORM](https://typeorm.io/) for managing IoT-related resources such as Sites, Offices, and Bookings.  
It uses PostgreSQL with the PostGIS extension for spatial data support and is designed for production deployment using Docker Compose.

### Requirements

- **Node.js:** v20.x (Alpine-compatible)
- **PostgreSQL:** 13+ (with PostGIS extension)
- **Docker & Docker Compose:** For containerized deployment
- **npm:** v9+ (comes with Node.js)

---

## Running with Docker Compose (Production-like)

1. **Configure Environment Variables**

   Edit the `.env` file in the project root. Example:

   ```
   PORT=3000
   POSTGRES_HOST=db
   POSTGRES_PORT=5432
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=postgres
   POSTGRES_DB=iot_db
   API_KEY=your-secure-api-key
   FRONTEND_PORT=8080
   ```

2. **Build and Start Services**

   From the project root, run:

   ```bash
   docker compose up --build
   ```

   This will:
   - Start a PostgreSQL database with PostGIS (`db` service)
   - Build and run the NestJS backend (`backend` service)
   - Automatically run database migrations on startup
   - Expose the API on the port specified in `.env` (default: 3000)
   - The database data is persisted in a Docker volume (`db_data`).

3. **Access the API**

   - **API Base URL:** [http://localhost:3000](http://localhost:3000)
   - **Swagger Documentation:** [http://localhost:3000/api](http://localhost:3000/api)
   - Connect to the backend using the provided frontend project.

---

## Running in Development Mode

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Start a Local PostgreSQL Database**

   You can use Docker for a local database:

   ```bash
   docker run --name iot-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=iot_db -p 5432:5432 -d postgis/postgis:latest
   ```

   Or use your own PostgreSQL/PostGIS installation.

   #### Database Setup
   
   The backend requires a PostgreSQL database with the PostGIS extension enabled.  
   If running outside Docker, install PostGIS with:
   
   ```bash
   sudo apt-get install postgis postgresql-contrib
   ```
   
---

3. **Configure Environment Variables**

   Edit `.env` to match your local database settings.

4. **Run Database Migrations**

   ```bash
   npm run migrations:run
   ```

5. **Start the Backend in Development Mode**

   ```bash
   npm run start:dev
   ```

   This will start the NestJS server with hot-reloading.

---

## Running Unit Tests

1. **Run All Unit Tests**

   ```bash
   npm run test
   ```

2. **Test Coverage**

   ```bash
   npm run test:cov
   ```

---

## Additional Notes

- **API Key Security:**  
  All endpoints require an `x-api-key` header. The key value is set in `.env` (`API_KEY`).

- **Swagger Documentation:**  
The API is fully documented with Swagger. Visit `/api` for interactive documentation, where you can explore all available endpoints, view detailed request and response schemas, and even try out the API directly from your browser. This makes it easy to understand, test, and integrate the API into your applications. We highly recommend using the Swagger docs as your primary reference during development.

---
