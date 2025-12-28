# CORS Safe Frontend Integration Demo

## 🎯 Project Aim
To demonstrate:
- Same-origin API call
- Cross-origin request blocked due to CORS
- Cross-origin request working after enabling CORS

---

## 🧩 Project Structure

cors-demo/
│
├── api-same      → Same-origin backend (port 4000)
├── api-cross     → Cross-origin backend (port 5000)
└── frontend      → HTML UI

---

## 🚀 How to Run

### 1️⃣ Same-origin API

cd api-same
npm install
node server.js

Runs on: http://localhost:4000

### 2️⃣ Cross-origin API

cd api-cross
npm install
node server.js

Runs on: http://localhost:5000

### 3️⃣ Frontend
Open `frontend/index.html` in your browser

---

## ❓ What is CORS?

CORS stands for **Cross Origin Resource Sharing**.

When a browser:

- is running on one domain or port
- tries to send a request to another domain or port

the browser blocks the request for security reasons.

Typical error message:

“Access blocked by CORS policy”

CORS is a security mechanism to prevent malicious cross-site requests.

---

## 🧪 Demo Explanation

### ✔ Same-origin request
frontend (4000) → backend (4000)  
→ request is allowed

### ❌ Cross-origin without CORS
frontend (5500) → backend (5000)  
→ request is blocked by the browser

### ✔ Cross-origin with CORS enabled
After adding on backend:

app.use(cors())

→ cross-origin request is allowed

---

## 🛠️ Technologies Used
- HTML
- JavaScript (Fetch API)
- Node.js
- Express.js
- CORS middleware

---

## 🧠 What We Learned

- What CORS (Cross Origin Resource Sharing) is
- Concept of Same Origin Policy and why it is needed
- Why browsers block cross-origin requests
- Practical demonstration of real CORS error
- Role of the "Access-Control-Allow-Origin" header
- How to enable CORS in Express using middleware
- Difference between same-origin and cross-origin requests
- How to call APIs from frontend using fetch()
- That cross-domain communication works after enabling CORS
- How to use Developer Tools → Network tab to inspect requests
- How to integrate backend APIs with a simple frontend UI

### 🔎 Additional Learning

- How security and usability are balanced on the web
- Role of CORS in real-world web apps (React, Angular, APIs etc.)
- Basic idea of preflight (OPTIONS) requests

---

## ✅ Conclusion
CORS is an important **browser security feature**.  
A server must explicitly allow another origin, otherwise the browser blocks the request.  
This project practically demonstrates how CORS works and how to enable it safely.



<img width="1920" height="1080" alt="Screenshot (96)" src="https://github.com/user-attachments/assets/d4d24e9e-af13-40a6-9d7d-aab0802c0b18" />

