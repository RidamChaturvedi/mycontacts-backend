# 🚀 MyContacts Backend

A secure, scalable backend system for managing personal contacts with full **User Authentication**, **Authorization**, and **Contact CRUD** powered by **Node.js**, **Express**, **MongoDB**, and **JWT** 🔐

---

## 🛠️ Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB + Mongoose**
* **JWT Authentication**
* **bcrypt Password Hashing**
* **Thunder Client / Postman Testing**

---

## ⭐ Key Features

✅ Register & Login Users
✅ JWT-based Authentication & Authorization
✅ Secure Password Hashing (bcrypt)
✅ CRUD Operations for Contacts 📇
✅ Protected Routes 🔒
✅ Centralized Error Handling
✅ Async Handler Middleware
✅ Database Validation

---

## 🔐 Authentication Flow

```
Signup / Login → Server verifies credentials → JWT issued →
Client stores token → Access protected routes → Token verified → Success ✅
```

---

## 📂 Project Structure

```
mycontacts-backend/
│-- controllers/
│-- middleware/
│-- models/
│-- routes/
│-- config/
│-- server.js
│-- package.json
```

---

## 📌 API Endpoints (Sample)

| Method | Endpoint            | Description       | Protected |
| ------ | ------------------- | ----------------- | --------- |
| POST   | /api/users/register | Register new user | ❌         |
| POST   | /api/users/login    | Login & get token | ❌         |
| GET    | /api/contacts       | Get all contacts  | ✅         |
| POST   | /api/contacts       | Add new contact   | ✅         |
| PUT    | /api/contacts/:id   | Update contact    | ✅         |
| DELETE | /api/contacts/:id   | Delete contact    | ✅         |

---

## 🧪 API Testing

Tested using **Thunder Client** / **Postman** ✅

---

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/RidamChaturvedi/mycontacts-backend.git
cd mycontacts-backend

# Install dependencies
npm install

# Setup environment
create .env file and add:
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key

# Start the server
npm run dev
```

---

## 🚀 Future Enhancements

* Role-based Authorization
* Forgot Password Flow
* Rate Limiting for Security
* Cloud Deployment (Render / Vercel / AWS)

---

## 👨‍💻 Author

Designed & Developed by **Ridam Chaturvedi** ⭐

If you like this project, please ⭐ the repo! 😊
