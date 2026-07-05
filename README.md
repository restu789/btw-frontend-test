# BTW Task Manager

A Task Management web application built as part of the **BTW Edutech Frontend Technical Test**.

The application allows users to manage tasks with CRUD operations, rich text descriptions, drag-and-drop ordering, dashboard statistics, and responsive layouts.

---

# Features

- User Authentication (Basic Login)
- Protected Routes
- Dashboard with Task Statistics
- Task List
- Create Task
- Edit Task
- Delete Task
- Task Detail Page
- Search Task
- Rich Text Editor (TipTap)
- Drag & Drop Task Ordering (@dnd-kit)
- Current Time via WebSocket
- Responsive Layout (Desktop, Tablet, Mobile)

---

# Tech Stack

- React
- TypeScript
- Vite
- React Router DOM
- Zustand
- Axios
- React Hook Form
- Zod
- TipTap
- dnd-kit
- JSON Server
- CSS3

---

# Project Structure

```text
src
├── components
├── hooks
├── lib
├── pages
├── routes
├── services
├── store
├── types
└── main.tsx
```

---

# Installation

Clone repository

```bash
git clone https://github.com/YOUR_USERNAME/btw-frontend-test.git
```

Install dependencies

```bash
npm install
```

Run frontend

```bash
npm run dev
```

Run mock API

```bash
npm run server
```

Frontend

```
http://localhost:5173
```

Mock API

```
http://localhost:3001
```

---

# Main Libraries

| Library | Purpose |
|----------|---------|
| React Router DOM | Routing |
| Zustand | State Management |
| Axios | HTTP Client |
| React Hook Form | Form Handling |
| Zod | Form Validation |
| TipTap | Rich Text Editor |
| dnd-kit | Drag & Drop |
| JSON Server | Mock Backend |

---

# Architecture Decisions

- React Router is used for client-side routing.
- Zustand manages global state such as authentication and tasks.
- Axios handles communication with the mock API.
- React Hook Form and Zod are used for form handling and validation.
- TipTap is used to provide a rich text editing experience for task descriptions.
- JSON Server simulates a backend API and persists CRUD operations in a local JSON file.
- Local Storage is used only to persist the user's login session for the basic authentication flow.

---

# Notes

- The application uses **JSON Server** as a mock backend.
- Task data is persisted in `data/db.json`.
- Authentication is implemented as a simple client-side login because no backend authentication API is provided.
- Current time is displayed using the provided WebSocket service.

---

# Author

**Restu Widiani**

GitHub:
https://github.com/restu789