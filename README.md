# MERN Stack Production-Ready To-Do Application

A full-stack, production-ready To-Do List Web Application with a modern, glassmorphic UI, rich animations, and a secure authentication system.

## 🌟 Features

- **Robust Authentication:** Secure JWT-based login/signup system with password hashing (bcrypt).
- **Creative Task Management:** Full CRUD operations seamlessly presented in an intuitive UI.
- **Drag-and-Drop Workflow:** Reorder tasks or drag them to the interactive **"Trash Zone"**. 
- **Productivity Tracking:** Built-in statistics measuring daily completion rates and tasks.
- **Rich User Experience:**
  - `framer-motion` staggered micro-animations and smooth page transitions.
  - Dark Mode Toggle.
  - Advanced search and smart time-filtration (Overdue, Today, High Priority).
  - Confetti celebrations upon task completion.
  - Keyboard shortcut (`N`) to add tasks instantly.

## 🛠️ Technology Stack

- **Frontend:** React, Vite, Tailwind CSS, Headless UI Contexts, `@hello-pangea/dnd`, `framer-motion`.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (via Mongoose).

---

## 🚀 How to Start the Application Locally

You will need to run both the **Backend** server and the **Frontend** server simultaneously in two separate terminals.

### Prerequisites
- [Node.js](https://nodejs.org/en/) installed on your machine.
- A local MongoDB instance installed and running, OR a [MongoDB Atlas](https://www.mongodb.com/atlas/database) cloud cluster.

### Step 1: Start the Backend Server

1. Open a new terminal.
2. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. **Configure Environment Variables:**
   Open the `backend/.env` file. By default, it looks like this:
   ```env
   MONGO_URI=mongodb://localhost:27017/mern-todo
   JWT_SECRET=supersecretjwtkey_12345
   PORT=5000
   ```
   *(If you are using MongoDB Atlas, replace the `MONGO_URI` value with your actual connection string).*
5. Start the server in development mode:
   ```bash
   npm run dev
   ```
   You should see: `Server running on port 5000` and `MongoDB Connected`.

### Step 2: Start the Frontend Server

1. Open a **second, separate terminal**.
2. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
5. Open your browser and go to the link provided (usually `http://localhost:5173`).

---

## 🎨 Walkthrough of the "Trash Zone" Delete Flow

1. On the dashboard, click and hold any Task Card.
2. An interactive "Trash Zone" will slide up from the bottom of your screen.
3. Drag the task card directly into the Trash Zone. It will glow red and prompt you to drop it.
4. Upon dropping the task, a protective delete confirmation modal will pop up.
5. Choose **"Restore"** to put the task back or **"Delete Forever"** to permanently remove it from your database!
