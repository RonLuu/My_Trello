# My Trello Clone

A full-stack Trello-like project built with React, Express, Firestore, JWT authentication.
<img width="1480" height="769" alt="image" src="https://github.com/user-attachments/assets/77c8e332-2210-43c8-b892-ef5c8d243439" />


---

## Features

- Email & password authentication
- JWT-based authentication
- Create, edit, delete boards
- Cards and tasks per board
- Drag & drop tasks between cards
- Protected backend APIs
- Firestore as primary database

## Unfinished features
- Sign up & sign in using Github
- Retrieve Github information
---

## Tech Stack

### Frontend
- React
- Vite
- React Router
- @tanstack/react-query
- Tailwind CSS
- dnd-kit

### Backend
- Node.js
- Express
- Firebase Firestore
- JSON Web Tokens (JWT)

---

## Project Structure
frontend/
- src/
  - component/
      - Card.jsx
      - Sidebar.jsx
      - Task.jsx
      - Workspace.jsx
  - functions/
      - fetchApi.js
  - pages/
      - auth/
        - AuthInPage.jsx
        - AuthUpPage.jsx
        - SigninPage.jsx
        - SignupPage.jsx
      - home/
        - WorkspacePage.jsx
      - App.jsx
      - main.jsx
backend/
  - server.js
  - controllers
    - board.controller.js
    - card.controller.js
    - github.controller.js
    - signin.controller.js
    - signup.controller.js
    - task.controller.js
  - database
    - board.db.handler.js
    - card.db.handler.js
    - firebase.db.handler.js
    - github.db.handler.js
    - signin.db.handler.js
    - signup.db.handler.js
    - task.db.handler.js
  - middleware
    - authorise.js
  - routes
    - auth.route.js
    - board.route.js
   
## environment variable
Create a `.env` file in the MY_TRELLO folder.

```env
PORT=5000
JWT_SECRET=your_jwt_secret

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY="your_private_key"
```
## Instalation
### Backend
```
npm install
npm run dev
```
### Frontend
```
cd frontend
npm install
npm run dev
```
