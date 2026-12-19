# Backend Architecture & Workflow

## Overview
The Solace AI backend is an **Express 4** application written in **TypeScript** (ES Modules / NodeNext), responsible for request routing, input validation, cryptographic session handling, database interactions, and AI chat generation.

---

## 1. Server Architecture & Middleware Pipeline

When a request arrives at the server, it passes sequentially through the global middleware pipeline before reaching router handlers:

```mermaid
flowchart TD
    Req["Incoming HTTP Request"] --> CORS["cors({ origin: 'http://localhost:5173', credentials: true })"]
    CORS --> JSONParser["express.json() (Parse JSON Request Body)"]
    JSONParser --> CookieParser["cookieParser(process.env.COOKIE_SECRET) (Decrypt & Verify Signed Cookies)"]
    CookieParser --> Logger["morgan('dev') (HTTP Request Logger)"]
    Logger --> RouterMount["Router Mounted at /api/v1"]

    RouterMount --> UserRoutes["/api/v1/user (user-routes.ts)"]
    RouterMount --> ChatRoutes["/api/v1/chat (chat-routes.ts)"]
```

### Key Middleware Details:
1. **CORS**: Explicitly restricted to `http://localhost:5173` with `credentials: true`. This permits the browser to share signed cookies across the port boundary.
2. **Signed Cookies**: `cookie-parser` utilizes `process.env.COOKIE_SECRET` to sign cookies with HMAC-SHA256, protecting against client-side tampering.
3. **Database Connection**: `index.ts` establishes the MongoDB connection using `connectToDatabase()` before calling `app.listen(PORT)` to prevent handling requests against an unready database.

---

## 2. Request Validation Pipeline (`src/utils/validators.ts`)

Validation is enforced using `express-validator` chains wrapped by a higher-order middleware function `Validate()`:

```mermaid
flowchart TD
    ReqBody["Incoming Request Body"] --> ValChain["Iterate Validations (loginValidator / signupValidator / chatValidator)"]
    ValChain --> CheckErrors{"validationResult(req).isEmpty()?"}
    CheckErrors -- Yes --> Next["return next() (Proceed to Controller)"]
    CheckErrors -- No --> Err422["Return 422 Unprocessable Entity { errors }"]
```

### Defined Validator Rules:
- **`loginValidator`**:
  - `email`: Trimmed, validated as proper email format.
  - `password`: Trimmed, minimum 8 characters.
- **`signupValidator`**:
  - `name`: Must not be empty.
  - Inherits all `loginValidator` rules.
- **`chatCompletionValidator`**:
  - `message`: Must not be empty.

---

## 3. Authentication & Token Management (`src/utils/token_manager.ts`)

Authentication relies on JWTs encapsulated in signed HTTP-only cookies, eliminating the vulnerability of storing tokens in browser `localStorage`.

```mermaid
flowchart TD
    subgraph TokenIssuance["Token Issuance (Signup / Login)"]
        UserAuth["User Authenticated"] --> CreateJWT["jwt.sign({ id, email }, JWT_SECRET, { expiresIn: '7d' })"]
        CreateJWT --> ClearOld["res.clearCookie('auth_token')"]
        ClearOld --> SetCookie["res.cookie('auth_token', token, { httpOnly: true, signed: true, path: '/', domain: 'localhost', expires: 7d })"]
    end

    subgraph TokenVerification["Token Verification (verifyToken Middleware)"]
        Incoming["Protected Request"] --> ReadCookie["Extract req.signedCookies['auth_token']"]
        ReadCookie --> HasToken{"Cookie Present & Non-Empty?"}
        HasToken -- No --> Ret401["401 Unauthorized: 'Token Not Received'"]
        HasToken -- Yes --> Verify["jwt.verify(token, JWT_SECRET)"]
        Verify -- Failure --> RetExp["401 Unauthorized: 'Token Expired'"]
        Verify -- Success --> Inject["res.locals.jwtData = payload; next()"]
    end
```

---

## 4. Chat Controller Workflow (`src/controllers/chat-controller.ts`)

The chat endpoint `/api/v1/chat/new` handles incoming mental health messages, builds conversational memory, and communicates with OpenAI or activates a compassionate offline response:

```mermaid
flowchart TD
    Start["POST /api/v1/chat/new with { message }"] --> TokenCheck["verifyToken Middleware (Extract res.locals.jwtData.id)"]
    TokenCheck --> FindUser["User.findById(userId)"]
    FindUser --> UserCheck{"User Exists?"}
    UserCheck -- No --> UserNotFound["401 Unauthorized"]

    UserCheck -- Yes --> AppendUserMsg["user.chats.push({ role: 'user', content: message })"]
    AppendUserMsg --> CheckAIKey{"Valid OPENAI_API_KEY Available?"}

    CheckAIKey -- Yes --> OpenAICall["OpenAI API Call (model: 'gpt-3.5-turbo')\nSystem Prompt: 'Warm, compassionate mental health companion'\nMessages: Full User Chat History"]
    OpenAICall --> AISuccess{"API Success?"}
    AISuccess -- Yes --> GetAIResponse["Extract assistant message content"]
    AISuccess -- No --> AIFallback["Catch Error -> Use Fallback Compassionate Message"]

    CheckAIKey -- No --> OfflineFallback["Use Offline Warm Fallback Response:\n'Thank you for sharing your thoughts with me...'"]

    GetAIResponse --> AppendAssistant["user.chats.push({ role: 'assistant', content })"]
    AIFallback --> AppendAssistant
    OfflineFallback --> AppendAssistant

    AppendAssistant --> SaveDB["await user.save() (Persist to MongoDB)"]
    SaveDB --> ReturnResponse["200 OK: return { chats: user.chats }"]
```

---

## 5. API Endpoint Summary

| Route | Method | Middleware | Controller Handler | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `/api/v1/user/` | `GET` | None | `getAllUsers` | Fetch all user records (diagnostic/admin). |
| `/api/v1/user/signup` | `POST` | `Validate(signupValidator)` | `userSignup` | Register user, hash password, issue cookie. |
| `/api/v1/user/login` | `POST` | `Validate(loginValidator)` | `userLogin` | Authenticate password, issue cookie. |
| `/api/v1/user/auth-status`| `GET` | `verifyToken` | `verifyUser` | Hydrate client session from signed cookie. |
| `/api/v1/user/logout` | `GET` | `verifyToken` | `UserLogout` | Clear auth cookie and end session. |
| `/api/v1/chat/new` | `POST` | `Validate(chatValidator)`, `verifyToken` | `generateChatCompletion` | Generate mental health companion response. |
| `/api/v1/chat/all-chats` | `GET` | `verifyToken` | `sendChatsToUser` | Retrieve user chat history. |
| `/api/v1/chat/delete` | `DELETE`| `verifyToken` | `deleteChats` | Clear all messages from user chat array. |
