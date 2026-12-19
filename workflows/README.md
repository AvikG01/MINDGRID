# Solace AI - System Workflow Documentation

This directory contains comprehensive workflow documentation detailing the architecture, lifecycle, data flow, and interactions across the **Frontend**, **Backend**, and **Database** of the Solace AI Mental Health Companion application.

---

## Documentation Index

| Document | Focus Area | Description |
| :--- | :--- | :--- |
| **[FRONTEND_WORKFLOW.md](./FRONTEND_WORKFLOW.md)** | Client-Side (React + Vite) | Component hierarchy, routing, AuthContext state management, chat interaction, and Axios API communicator. |
| **[BACKEND_WORKFLOW.md](./BACKEND_WORKFLOW.md)** | Server-Side (Node.js + Express) | Express pipeline, middleware execution, validation layers, JWT & signed cookie authentication, and OpenAI integration. |
| **[DATABASE_WORKFLOW.md](./DATABASE_WORKFLOW.md)** | Persistence (MongoDB + Mongoose) | Schemas, embedded document design, CRUD query patterns, and migration/seeding pipeline. |
| **[END_TO_END_WORKFLOW.md](./END_TO_END_WORKFLOW.md)** | Full Stack Lifecycle | End-to-end Mermaid sequence diagrams for Signup, Login, Chat completion, History loading, and Logout. |

---

## High-Level System Architecture

```mermaid
flowchart TB
    subgraph Client["Frontend Client (React 18 + Vite :5173)"]
        UI["React UI (MUI + React Icons)"]
        Router["React Router (Routes & Route Guarding)"]
        AuthCtx["AuthContext (Global Session State)"]
        APICom["API Communicator (Axios with Credentials)"]
    end

    subgraph Server["Backend Server (Express 4 + TypeScript :5000)"]
        MW["Middleware (CORS, Morgan, Signed Cookie-Parser)"]
        RouterAPI["API Router (/api/v1)"]
        Val["Validation Layer (express-validator)"]
        AuthMW["Auth Middleware (verifyToken)"]
        UserCtrl["User Controllers (Signup, Login, Status)"]
        ChatCtrl["Chat Controller (Generate, Get, Delete)"]
        OpenAI["OpenAI SDK / Offline Fallback Engine"]
    end

    subgraph DB["Database Tier (MongoDB :27017)"]
        Mongoose["Mongoose ODM"]
        UsersColl[("Users Collection (Embedded Chats)")]
    end

    UI --> Router
    Router --> AuthCtx
    AuthCtx --> APICom
    UI --> APICom

    APICom -- "HTTP Requests with Signed Cookies" --> MW
    MW --> RouterAPI
    RouterAPI --> Val
    Val --> AuthMW
    AuthMW --> UserCtrl
    AuthMW --> ChatCtrl
    ChatCtrl --> OpenAI
    UserCtrl --> Mongoose
    ChatCtrl --> Mongoose
    Mongoose --> UsersColl
```

---

## Component Roles & Responsibilities

1. **Frontend (React 18 + Vite + Material UI)**
   - Delivers a compassionate, responsive user interface.
   - Maintains client-side authentication state and persistent session verification on reload.
   - Handles optimistic chat message rendering for instant feedback.
   - Communicates with the backend exclusively via an Axios instance with `withCredentials: true`.

2. **Backend (Node.js + Express + TypeScript)**
   - Enforces strict CORS policy allowing credentials from `http://localhost:5173`.
   - Validates incoming user inputs before controller execution using `express-validator`.
   - Issues and verifies 7-day HMAC-signed HTTP-only JWT session cookies.
   - Coordinates with OpenAI's `gpt-3.5-turbo` model for mental health responses, featuring an automatic compassionate offline fallback.

3. **Database (MongoDB + Mongoose)**
   - Stores user credentials with `bcryptjs` salt rounds (10).
   - Leverages an embedded document schema for user chats, ensuring fast single-query conversational history retrieval.
   - Supports automated idempotent migration and sample data seeding via `npm run migrate`.
