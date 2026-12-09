# PostgreSQL REST API

A RESTful user management API built with **Node.js, Express, TypeScript, and PostgreSQL**. Implements CRUD operations, parameterized SQL queries, connection pooling, pagination, and dynamic SQL query construction for partial updates.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- `pg` (node-postgres)

## Features

- **User Management** – Create, retrieve, update, and delete user records.
- **Pagination** – Retrieve records using SQL `LIMIT` and `OFFSET`.
- **Partial Updates** – Update individual user fields using PATCH.
- **Parameterized Queries** – Execute SQL queries safely using parameter placeholders.
- **Dynamic SQL Updates** – Generate UPDATE statements based on the fields provided, with an allowlist of permitted columns.
- **Connection Pooling** – Manage database connections using PostgreSQL connection pools.
- **Error Handling** – Propagate asynchronous errors through Express middleware.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/user` | Create a user |
| GET | `/user` | Retrieve users with pagination |
| GET | `/user/:id` | Retrieve a user by ID |
| PATCH | `/user/:id` | Partially update a user |
| DELETE | `/user/:id` | Delete a user |

## Example Requests

### Create User

`POST /user`

```json
{
  "name": "Abhishek",
  "email": "abhishek@example.com",
  "age": 25
}
```

### Update User

`PATCH /user/2`

```json
{
  "name": "Sathyan",
  "age": 40
}
```

Only the specified fields are updated. Other fields remain unchanged.

## Database Schema

The API uses a PostgreSQL `users` table.

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    age INTEGER,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- npm

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root and configure your PostgreSQL connection.

Refer to `src/config/database.ts` for the required environment variable names.

Keep database credentials out of version control.

### Run the Application

```bash
npm run dev
```

## Database Implementation

Database operations are implemented using PostgreSQL and the `pg` library, with SQL queries executed directly rather than through an ORM.

The implementation includes parameterized queries, connection pooling, pagination with window functions, and dynamic query construction for partial updates.
