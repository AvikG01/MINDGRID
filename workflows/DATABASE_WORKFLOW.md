# Database Architecture & Workflow

## Overview
The Solace AI data layer is powered by **MongoDB** accessed via the **Mongoose 7 ODM** (Object Data Modeling) library. The database employs an embedded document pattern optimized for fast, single-query retrieval of conversational sessions.

---

## 1. Schema & Document Architecture

All persistent user data and conversational interactions reside in the `users` collection:

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string name "Full Name"
        string email "Unique Email Address"
        string password "Bcrypt Password Hash (10 rounds)"
        array pdfTextChunks "Document Context Chunks"
    }

    CHAT_MESSAGE {
        ObjectId _id PK
        string role "user | assistant | system"
        string content "Message text content"
    }

    USER ||--o{ CHAT_MESSAGE : "embeds array of chats"
```

### Mongoose Schema Definition:
```typescript
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  chats: [
    {
      role: String,
      content: String,
    },
  ],
  pdfTextChunks: [
    {
      type: String,
    },
  ],
});
```

---

## 2. Why the Embedded Document Pattern?

Instead of maintaining a separate relational `messages` table, chat messages are embedded directly inside the `User` document:

1. **Atomic Updates**: When a new conversation exchange happens, both the user's prompt and the AI's response are appended to `user.chats` in a single atomic `user.save()` operation.
2. **Zero Joins / Fast Reads**: Loading chat history on page refresh requires a simple `User.findById(id)` query with zero table joins or cross-collection lookups.
3. **Natural Boundary**: A user's mental health journal and chats are strictly private and bound to their individual identity.
4. **Clean Reset**: Clearing conversation history simply re-assigns `user.chats = []` and persists the updated document.

---

## 3. Database Operation Lifecycle

```mermaid
flowchart TD
    subgraph Connect["Connection Initialization (src/db/connection.ts)"]
        Init["app startup"] --> ConnectDB["mongoose.connect(process.env.MONGODB_URL)"]
        ConnectDB --> OnSuccess["Log: Server Open & Connected To Database!"]
        ConnectDB --> OnFail["Catch Error -> Log & Exit Process"]
    end

    subgraph CRUD["Application CRUD Queries"]
        SignupOp["Signup: User.findOne({ email }) -> new User().save()"]
        LoginOp["Login: User.findOne({ email }) -> bcrypt.compare()"]
        AuthOp["Verify: User.findById(res.locals.jwtData.id)"]
        AddChatOp["Append Chat: user.chats.push() -> user.save()"]
        GetChatsOp["Get Chats: User.findById(id).chats"]
        DelChatsOp["Clear Chats: user.chats = [] -> user.save()"]
    end
```

---

## 4. Database Migration & Seeding Workflow (`src/db/migrate.ts`)

The migration utility provides an idempotent, self-healing mechanism to seed the database with initial users and realistic mental health conversations:

```mermaid
flowchart TD
    StartMigration["Execute: npm run migrate"] --> LoadConfig["Load .env (process.env.MONGODB_URL)"]
    LoadConfig --> MongoConnect["Connect Mongoose to MongoDB"]
    MongoConnect --> CheckFlags{"CLI has --drop flag?"}

    CheckFlags -- Yes --> DropColl["await User.deleteMany({}) (Clean Slate)"]
    CheckFlags -- No --> LoopUsers["Iterate sampleUsers Array"]

    DropColl --> LoopUsers

    LoopUsers --> HashPass["Hash Password using bcryptjs (10 rounds)"]
    HashPass --> CheckExisting{"User.findOne({ email })?"}

    CheckExisting -- User Exists --> UpdateUser["Update name, password hash, and sample chats"]
    CheckExisting -- User Not Found --> CreateUser["new User({ name, email, password, chats }).save()"]

    UpdateUser --> NextUser{"More Sample Users?"}
    CreateUser --> NextUser

    NextUser -- Yes --> LoopUsers
    NextUser -- No --> PrintCredentials["Print Formatted Demo Credentials Table"]
    PrintCredentials --> DisconnectDB["await mongoose.disconnect()"]
    DisconnectDB --> End["Exit with Code 0"]
```

### Seeding Features:
- **Idempotence**: Safe to run repeatedly without duplicate key crashes on `email: unique`.
- **Pre-hashed Passwords**: Computes standard bcrypt hashes matching the authentication controller.
- **Realistic Data**: Injects complete conversational turns that validate both user and assistant rendering states on the frontend.
