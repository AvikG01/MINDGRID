# Frontend Architecture & Workflow

## Overview
The Solace AI frontend is a single-page application (SPA) built using **React 18**, **Vite**, **TypeScript**, and **Material UI (MUI)**. It provides a warm, responsive interface for user authentication, session persistence, and real-time mental health conversation.

---

## 1. Application Bootstrapping & Hierarchy

The application initializes in `src/main.tsx` and wraps the core `App` component with global providers:

```mermaid
flowchart TD
    IndexHTML["index.html (#root)"] --> MainTSX["main.tsx (Entry Point)"]
    MainTSX --> AxiosConfig["Axios Defaults Setup: baseURL & withCredentials"]
    AxiosConfig --> AuthProvider["AuthProvider (Global Session Context)"]
    AuthProvider --> BrowserRouter["BrowserRouter (React Router v6)"]
    BrowserRouter --> ThemeProvider["ThemeProvider (Dark Theme Palette)"]
    ThemeProvider --> Toaster["Toaster (react-hot-toast Alerts)"]
    Toaster --> App["App.tsx (Main Layout & Routing)"]
```

### Axios Global Configuration
Before components render, `src/main.tsx` establishes:
```typescript
axios.defaults.baseURL = "http://localhost:5000/api/v1";
axios.defaults.withCredentials = true;
```
Setting `withCredentials: true` ensures that browsers automatically forward signed authentication cookies with every cross-origin request to the backend.

---

## 2. Component & Routing Tree

`src/App.tsx` defines the main layout featuring the persistent `<Header />` and route declarations:

```mermaid
flowchart TD
    App["<App />"] --> Header["<Header />"]
    App --> Routes["<Routes>"]

    Routes --> Home["Route: / (Home.tsx)"]
    Routes --> Login["Route: /login (Login.tsx)"]
    Routes --> Signup["Route: /signup (Signup.tsx)"]
    Routes --> ProtectedChat{"Auth Guard: isLoggedIn & user?"}
    ProtectedChat -- Yes --> Chat["Route: /chat (Chat.tsx)"]
    ProtectedChat -- No --> Redirect["Redirect to /login"]
    Routes --> NotFound["Route: * (NotFound.tsx)"]

    Header --> NavPublic["Public Nav (Home, Login, Signup)"]
    Header --> NavAuth["Authenticated Nav (Chat, Logout)"]
```

---

## 3. Global Authentication State (`AuthContext`)

The `AuthContext` provides centralized session management and exposes helper methods to all descendant components.

### State Structure:
```typescript
type User = {
  name: string;
  email: string;
};

type UserAuth = {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};
```

### Lifecycle & Session Hydration Flow:
```mermaid
sequenceDiagram
    autonumber
    participant Browser as Browser Client
    participant AuthCtx as AuthContext (useEffect)
    participant API as api-communicator
    participant Backend as Express API (/user/auth-status)

    Browser->>AuthCtx: App Mounts
    AuthCtx->>API: checkAuthStatus()
    API->>Backend: GET /api/v1/user/auth-status (with Signed Cookie)
    alt Valid Cookie Exists
        Backend-->>API: 200 OK { message: "OK", name, email }
        API-->>AuthCtx: Return user data
        AuthCtx->>AuthCtx: setUser({ name, email }), setIsLoggedIn(true)
    else Invalid or Expired Cookie
        Backend-->>API: 401 Unauthorized
        API-->>AuthCtx: Error thrown / null
        AuthCtx->>AuthCtx: setUser(null), setIsLoggedIn(false)
    end
```

---

## 4. Chat Page Workflow (`src/pages/Chat.tsx`)

The chat interface manages the conversation exchange, optimistic UI updates, and chat history lifecycle.

```mermaid
flowchart TD
    Mount["Chat Component Mounts (useLayoutEffect)"] --> FetchChats["Call getUserChats() via API Communicator"]
    FetchChats --> SetMessages["Populate chatMessages State Array"]
    SetMessages --> RenderItems["Render ChatItem components for each message"]

    subgraph MessageSubmission["User Submits New Message"]
        UserInput["User enters message & clicks Send / presses Enter"] --> Optimistic["Append message to chatMessages (Optimistic Update)"]
        Optimistic --> ClearInput["Clear input field ref"]
        ClearInput --> PostRequest["POST /api/v1/chat/new { message }"]
        PostRequest --> UpdateState["Update chatMessages with server response array"]
    end

    subgraph ClearHistory["User Clears Conversation"]
        ClickDelete["User clicks 'Clear Conversation'"] --> ToastLoading["Display loading toast"]
        ToastLoading --> DeleteReq["DELETE /api/v1/chat/delete"]
        DeleteReq --> ResetState["setChatMessages([])"]
        ResetState --> ToastSuccess["Display success toast"]
    end
```

### Message Rendering Breakdown:
Each chat message is rendered by `src/components/chat/ChatItem.tsx`:
- **Assistant Messages**: Rendered with the Solace AI bot avatar on dark background (`#020122`), styled with empathetic typography.
- **User Messages**: Rendered with an initials badge (e.g., `DU` for Demo User) with accent background (`#FC2288`) and highlighted container (`#004d5612`).

---

## 5. API Communicator Layer (`src/helpers/api-communicator.ts`)

Encapsulates all Axios HTTP calls into dedicated async functions:

| Function | Endpoint | HTTP Method | Expected Payload | Response |
| :--- | :--- | :--- | :--- | :--- |
| `loginUser` | `/user/login` | `POST` | `{ email, password }` | `{ message, name, email }` |
| `SignupUser` | `/user/signup` | `POST` | `{ name, email, password }` | `{ message, name, email }` |
| `checkAuthStatus` | `/user/auth-status` | `GET` | *(None, cookie attached)* | `{ message, name, email }` |
| `logoutUser` | `/user/logout` | `GET` | *(None, cookie attached)* | `{ message: "OK" }` |
| `sendChatRequest` | `/chat/new` | `POST` | `{ message }` | `{ chats: Message[] }` |
| `getUserChats` | `/chat/all-chats` | `GET` | *(None, cookie attached)* | `{ message: "OK", chats }` |
| `deleteUserChats` | `/chat/delete` | `DELETE` | *(None, cookie attached)* | `{ message: "OK" }` |
