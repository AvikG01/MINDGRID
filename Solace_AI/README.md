# Solace AI - Mental Health Chatbot
Solace AI is a mental health chatbot designed to provide empathetic conversations and support to users. Built using the MERN stack (MongoDB, Express, React, Node.js), it includes functionalities such as user login, signup, JWT authentication, and the generation of empathized chat responses.

## Features
- User authentication (login and signup) with JWT tokens
- Persistent user sessions
- Empathetic chat responses generated using OpenAI's GPT model
- Chat history saved for each user
- Secure and private interactions

## Technologies Used
- Frontend: React, Axios
- Backend: Node.js, Express, MongoDB, Mongoose, JWT
- Chatbot: OpenAI GPT model

## Architecture & System Workflows

Comprehensive architectural documentation with Mermaid sequence diagrams, state machines, and data flow models can be found in the [`workflows/`](./workflows/README.md) directory:
- [**Frontend Workflow**](./workflows/FRONTEND_WORKFLOW.md): Component hierarchy, route guarding, AuthContext lifecycle, and Axios communicator.
- [**Backend Workflow**](./workflows/BACKEND_WORKFLOW.md): Middleware pipeline, signed cookie encryption, JWT verification, and OpenAI fallback logic.
- [**Database Workflow**](./workflows/DATABASE_WORKFLOW.md): MongoDB schemas, embedded document models, and idempotent migration logic.
- [**End-to-End System Workflow**](./workflows/END_TO_END_WORKFLOW.md): Full-stack sequence diagrams for Auth, Chat, Persistence, and Sessions.

## Quick Start & Database Migration

### 1. Environment Configuration
Create a `.env` file in `Backend/` (or copy from `Backend/.env.example`):
```env
PORT=5000
MONGODB_URL=mongodb://127.0.0.1:27017/solace_ai
JWT_SECRET=solace_ai_jwt_secret_token_key_2024
COOKIE_SECRET=solace_ai_cookie_secret_key_2024
OPENAI_API_KEY=dummy_key_or_replace_with_actual
```

### 2. Database Migration & Sample Data Seeding
To populate MongoDB with sample users and realistic mental health chat history for testing the frontend:
```bash
# From the Backend directory:
npm run migrate
# Or from the Solace_AI root:
npm run migrate
```
To drop existing records before seeding:
```bash
node dist/db/migrate.js --drop
```

#### Seeded Demo Accounts:
| Name | Email | Password | Pre-loaded Chats |
|---|---|---|---|
| **Demo User** | `demo@solace.ai` | `Password123!` | 6 mindful messages |
| **Alex Rivera** | `alex@solace.ai` | `Password123!` | 4 bedtime relaxation messages |

### 3. Run Backend & Frontend
```bash
# Terminal 1 - Backend
cd Backend
npm run dev

# Terminal 2 - Frontend
cd Frontend
npm run dev
```

## Home Page
![Screenshot 2024-06-05 064608](https://github.com/Aadhya-Sharma/Solace_AI/assets/121510222/4f0e7d64-4d31-4872-b4ad-28167a34064b)

## Signup Page
![Screenshot 2024-06-05 064747](https://github.com/Aadhya-Sharma/Solace_AI/assets/121510222/4ff2e376-b924-41b1-a82b-f6936fff6dfe)

## Login Page
![Screenshot 2024-06-05 064715](https://github.com/Aadhya-Sharma/Solace_AI/assets/121510222/b1553492-afe5-4260-9d03-dd9268713eec)



