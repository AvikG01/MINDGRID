# End-to-End System Workflows

This document visualizes the complete end-to-end interactions between the **User Browser**, **Frontend React Client**, **Express Backend**, **MongoDB Database**, and the **OpenAI API**.

---

## 1. User Registration Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant Browser as React SPA (Frontend)
    participant AuthCtx as AuthContext
    participant Backend as Express Server (Backend)
    participant DB as MongoDB

    User->>Browser: Enters Name, Email, Password on /signup & clicks Submit
    Browser->>AuthCtx: auth.signup(name, email, password)
    AuthCtx->>Backend: POST /api/v1/user/signup { name, email, password }
    Backend->>Backend: Run signupValidator (Validate name & password rules)
    Backend->>DB: User.findOne({ email })
    alt Email already in use
        DB-->>Backend: Existing user found
        Backend-->>Browser: 401 Unauthorized: "User already exists"
        Browser-->>User: Toast alert: "Signup Failed"
    else New User
        Backend->>Backend: bcrypt.hash(password, 10)
        Backend->>DB: new User({ name, email, password: hash }).save()
        DB-->>Backend: Document saved
        Backend->>Backend: createToken(user._id, email, "7d")
        Backend-->>Browser: 201 Created + Set-Cookie: auth_token=jwt (Signed, HttpOnly)
        Browser->>AuthCtx: setUser({ name, email }), setIsLoggedIn(true)
        Browser->>Browser: navigate("/chat")
        Browser-->>User: Renders Chat Page
    end
```

---

## 2. User Login & Session Rehydration Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant Browser as React SPA
    participant AuthCtx as AuthContext
    participant Backend as Express Server
    participant DB as MongoDB

    User->>Browser: Enters credentials on /login & clicks Submit
    Browser->>AuthCtx: auth.login(email, password)
    AuthCtx->>Backend: POST /api/v1/user/login { email, password }
    Backend->>Backend: Run loginValidator (email format, password min 8)
    Backend->>DB: User.findOne({ email })
    alt User not found
        DB-->>Backend: null
        Backend-->>Browser: 401 Unauthorized: "User does not exist"
        Browser-->>User: Toast alert: "Signing In Failed"
    else User exists
        Backend->>Backend: bcrypt.compare(password, user.password)
        alt Password Mismatch
            Backend-->>Browser: 403 Forbidden: "Incorrect Password"
            Browser-->>User: Toast alert: "Signing In Failed"
        else Password Valid
            Backend->>Backend: createToken(user._id, email, "7d")
            Backend-->>Browser: 200 OK + Set-Cookie: auth_token=jwt (Signed, HttpOnly)
            Browser->>AuthCtx: setUser({ name, email }), setIsLoggedIn(true)
            Browser->>Browser: navigate("/chat")
            Browser-->>User: Displays Chat Screen
        end
    end
```

---

## 3. Page Refresh & Session Verification Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant Browser as React SPA
    participant AuthCtx as AuthContext (useEffect)
    participant Backend as Express Server
    participant DB as MongoDB

    User->>Browser: Reloads page / opens browser tab
    Browser->>AuthCtx: Application mounts
    AuthCtx->>Backend: GET /api/v1/user/auth-status (Browser attaches Signed Cookie)
    Backend->>Backend: verifyToken: decrypts & verifies signed JWT
    alt Token Missing or Expired
        Backend-->>Browser: 401 Unauthorized
        Browser->>AuthCtx: setUser(null), setIsLoggedIn(false)
        Browser-->>User: Displays public landing page / redirects to /login
    else Token Valid
        Backend->>DB: User.findById(jwtData.id)
        DB-->>Backend: user record
        Backend-->>Browser: 200 OK { message: "OK", name, email }
        Browser->>AuthCtx: setUser({ name, email }), setIsLoggedIn(true)
        Browser-->>User: Restores authenticated session seamlessly
    end
```

---

## 4. Chat Message & AI Companion Generation Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant ChatUI as Chat.tsx
    participant Backend as Express Server
    participant DB as MongoDB
    participant OpenAI as OpenAI GPT-3.5 API

    User->>ChatUI: Types message & clicks Send (or presses Enter)
    ChatUI->>ChatUI: Append message to local state (Optimistic Render)
    ChatUI->>Backend: POST /api/v1/chat/new { message } (Signed Cookie attached)
    Backend->>Backend: verifyToken (Extract user id)
    Backend->>DB: User.findById(userId)
    DB-->>Backend: user document
    Backend->>Backend: user.chats.push({ role: "user", content: message })

    alt OpenAI API Key Configured
        Backend->>OpenAI: chat.completions.create(model: "gpt-3.5-turbo", messages)
        alt OpenAI Success
            OpenAI-->>Backend: Assistant reply text
        else OpenAI Call Failed
            Backend->>Backend: Catch error -> Use graceful empathetic fallback
        end
    else Offline / Dummy Key Mode
        Backend->>Backend: Generate warm, validating offline mental health response
    end

    Backend->>Backend: user.chats.push({ role: "assistant", content: reply })
    Backend->>DB: user.save()
    DB-->>Backend: Document updated
    Backend-->>ChatUI: 200 OK { chats: user.chats }
    ChatUI->>ChatUI: Replace state with server chats array
    ChatUI-->>User: Renders assistant reply with Solace AI avatar
```

---

## 5. Clear Chat History Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant ChatUI as Chat.tsx
    participant Backend as Express Server
    participant DB as MongoDB

    User->>ChatUI: Clicks "Clear Conversation" button
    ChatUI->>ChatUI: toast.loading("Deleting Chats")
    ChatUI->>Backend: DELETE /api/v1/chat/delete (Signed Cookie attached)
    Backend->>Backend: verifyToken (Extract user id)
    Backend->>DB: User.findById(userId)
    DB-->>Backend: user document
    Backend->>Backend: user.chats = []
    Backend->>DB: user.save()
    DB-->>Backend: Changes persisted
    Backend-->>ChatUI: 200 OK { message: "OK" }
    ChatUI->>ChatUI: setChatMessages([])
    ChatUI-->>User: toast.success("Chats Deleted Successfully") & empty chat view
```

---

## 6. User Logout Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant Header as Header.tsx
    participant AuthCtx as AuthContext
    participant Backend as Express Server

    User->>Header: Clicks "Logout" link
    Header->>AuthCtx: auth.logout()
    AuthCtx->>Backend: GET /api/v1/user/logout (Signed Cookie attached)
    Backend->>Backend: res.clearCookie("auth_token", { domain: "localhost", path: "/" })
    Backend-->>AuthCtx: 200 OK { message: "OK" }
    AuthCtx->>AuthCtx: setUser(null), setIsLoggedIn(false)
    AuthCtx->>Header: window.location.reload()
    Header-->>User: Shows unauthenticated Header & Home Page
```
