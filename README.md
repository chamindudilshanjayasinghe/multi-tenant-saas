<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Multi-Tenant SaaS Backend (NestJS + MySQL)

A modular, production-ready backend for a multi-tenant SaaS application built with [NestJS](https://nestjs.com/) and MySQL. This project demonstrates best practices for scalable, maintainable, and secure SaaS APIs.

---

## Features

- **Multi-Tenancy**: Isolated data per tenant (organization)
- **User Authentication**: JWT-based login/register endpoints
- **Project Management**: CRUD APIs for projects, scoped to each tenant
- **Modular Structure**: Clean separation of features (users, tenants, projects, auth)
- **MySQL Integration**: TypeORM for database access
- **Environment Config**: `.env` for secrets and DB settings

---

## Folder Structure

```
src/
  auth/           # Authentication (JWT, guards, strategies)
  projects/       # Project CRUD (controller, service, entity)
    entities/
  tenant/         # Tenant management (controller, service, entity)
    entities/
  users/          # User model (entity)
    entities/
  entities/       # Shared entities (Subscription, etc.)
  app.module.ts   # Main app module
  main.ts         # App entry point
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file in the project root:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=yourpassword
DB_NAME=saas_db
JWT_SECRET=your_jwt_secret
```

### 3. Run the App

```bash
npm run start:dev
```

---

## API Overview

### Auth
- `POST /auth/register` — Register a new user (requires tenantId)
- `POST /auth/login` — Login and receive JWT

### Tenants
- `POST /tenants` — Create a new tenant
- `GET /tenants` — List all tenants
- `GET /tenants/:id` — Get tenant by ID

### Projects (JWT required)
- `GET /projects` — List projects for your tenant
- `POST /projects` — Create a project (auto-assigns your tenant)
- `PUT /projects/:id` — Update a project (your tenant only)
- `DELETE /projects/:id` — Delete a project (your tenant only)

---

## Extending
- Add more modules (billing, notifications, etc.) in their own folders
- Add DTOs for validation in each module
- Add e2e and unit tests in the `test/` folder

---

## License

MIT
