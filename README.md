**Scalable Web App with Authentication & Dashboard**

A full-stack web application featuring secure User Registration, Login, JWT Authentication, and a protected Dashboard that fetches user details.

**🚀 Features**

✅ Frontend (Next.js 14 — App Router)
* Register new users
* Login with JWT
* Store token in localStorage
* Protected Dashboard with user profile
* Clean UI (no CSS frameworks, simple styling)
  
**🛠 Backend (Node.js + Express + MongoDB Atlas)**

* Secure password hashing (bcryptjs)
* JWT-based authentication
* Protected routes (middleware)
* MongoDB Atlas cloud DB
* CORS enabled
* 
**📁 Project Structure**
  
frontend-task/
│── backend/
│   ├── config/db.js
│   ├── models/User.js
│   ├── server.js
│   ├── package.json
│
│── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   ├── styles/
│   ├── package.json
│
└── .gitignore

**⚙️ How to Run the Project Locally**

**1️⃣ Clone the repository**
git clone <your-repo-link>
cd frontend-task

**2️⃣ Setup Backend**
cd backend
npm install

Create a .env file:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Run backend:
node server.js

**3️⃣ Setup Frontend**
cd ../frontend
npm install
npm run dev

Frontend runs at: 👉 http://localhost:3000
Backend runs at: 👉 http://localhost:5000

**🔐 Authentication Flow**

User registers
User logs in → receives JWT
Token stored in localStorage
Dashboard fetches /api/profile using header:


Authorization: Bearer <token>
