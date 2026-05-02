# Slooze Full-Stack Food Ordering Platform

A premium, production-ready full-stack web application built for the Slooze take-home challenge. It features a modern, beautiful UI and a highly secure, role-based backend architecture.

## 🚀 Tech Stack

### Backend
- **Framework**: NestJS
- **API**: GraphQL (Code-first approach using Apollo Server)
- **Database**: PostgreSQL with Prisma ORM
- **Security**: JWT Authentication, Role-Based Access Control (RBAC), Relation-Based Access Control (Re-BAC)

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React
- **State Management**: Apollo Client (GraphQL), React Context (Cart & Auth)
- **Styling**: Tailwind CSS, Lucide React (Icons)

---

## 🔒 Security & Architecture (RBAC & Re-BAC)

The application implements strict data isolation based on two vectors:
1. **Role-Based Access Control (RBAC)**: Users are assigned `ADMIN`, `MANAGER`, or `MEMBER` roles.
   - **Admins**: Can create/manage payment methods, and cancel any order.
   - **Managers**: Can cancel orders.
   - **Members**: Can browse restaurants, build carts, and create orders, but cannot manage payments or cancel active orders.
2. **Relation-Based Access Control (Re-BAC)**: Users are bound to a specific `Country` (e.g., `INDIA`, `AMERICA`). 
   - A user in `INDIA` can *only* see restaurants and orders located in `INDIA`.
   - Cross-country data leakage is strictly blocked at the GraphQL resolver level.

---

## 🛠️ Local Development Setup

### Prerequisites
- **Node.js** (v18+ recommended)
- **PostgreSQL** (running locally or via Docker/cloud provider)
- **npm** or **yarn**

### 1. Database & Environment Configuration

First, create a PostgreSQL database. Then, navigate to the `slooze-backend` directory and set up your environment variables.

Create a `.env` file in the `slooze-backend/` directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/slooze?schema=public"
JWT_SECRET="super-secret-jwt-key-change-in-production"
```

### 2. Bootstrapping the Backend

In the `slooze-backend/` directory, run the following commands to install dependencies, initialize the database, and seed test data:

```bash
cd slooze-backend
npm install

# Push the schema to your PostgreSQL database
npx prisma db push

# Seed the database with test users, restaurants, and menu items
npx ts-node prisma/seed.ts

# Start the NestJS backend in development mode
npm run start:dev
```
The backend will now be running at `http://localhost:3001/graphql`. You can access the Apollo Server Sandbox here.

### 3. Bootstrapping the Frontend

Open a new terminal window, navigate to the `slooze-frontend` directory, and set up the environment variables.

Create a `.env.local` (or `.env`) file in the `slooze-frontend/` directory:
```env
NEXT_PUBLIC_GRAPHQL_URL="http://localhost:3001/graphql"
```

Then, install dependencies and start the Next.js development server:

```bash
cd slooze-frontend
npm install

# Start the Next.js frontend
npm run dev
```
The frontend will now be running at `http://localhost:3000`.

---

## 🧪 Automated Testing

The project includes a comprehensive, bash-based end-to-end integration test suite that verifies Auth, RBAC, Re-BAC, ordering, and payment method flows against the live backend.

To run the tests, ensure your backend is running, then execute the script from the root directory:
```bash
bash slooze-test-and-clean.sh
```

---

## 🔑 Test Accounts

The database seeder automatically generates the following accounts to help you test the RBAC and Re-BAC systems. 

**All accounts share the exact same password:** `password123`

### 🇮🇳 India Region Accounts
- **Admin**: `admin_india@slooze.com`
- **Manager**: `manager_india@slooze.com`
- **Member**: `member_india@slooze.com`

### 🇺🇸 America Region Accounts
- **Admin**: `admin_america@slooze.com`
- **Manager**: `manager_america@slooze.com`
- **Member**: `member_america@slooze.com`
