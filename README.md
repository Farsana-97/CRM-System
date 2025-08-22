# 🌟 CRM Backend API  


A **RESTful CRM backend** providing secure authentication, customer management, and case/assignment tracking.  
Built with **Express.js, MongoDB, and JWT Authentication**.  

---

## 🚀 Features  

✅ **Authentication** (JWT + Password Hashing)  
✅ **Customer Management** (CRUD Operations)  
✅ **Case / Assignment Management** (Create, Update, Track Cases)  
✅ **Role-Based Access** (Admin / User)  

---


## 📡 API Endpoints  

### 🔐 Authentication  
- `POST /users/register` → Register a user/admin
- `POST /users/login` → Login & get JWT  

### 👥 Customers  
- `GET /customers` → List all customers  
- `POST /customers` → Create new customer  
- `GET /customers/:id` → Get customer by ID  
- `PATCH /customers/:id` → Update customer  
- `DELETE /customers/:id` → Delete customer  

### 📂 Cases  
- `GET /cases` → List all cases  
- `POST /cases` → Create new case  
- `GET /cases/:id` → Get case by ID  
- `PATCH /cases/:id` → Update case  
- `DELETE /cases/:id` → Delete case  

---

## 📷Screenshots

- Regsiter :
![alt text](<Screenshot (39).png>)

- Login :
![alt text](<Screenshot (40).png>)

- Get all customers :
![alt text](<Screenshot (41).png>)

- Create customer :
![alt text](<Screenshot (42).png>)

- Get all cases :
![alt text](<Screenshot (43).png>)

- Create cases :
![alt text](<Screenshot (44).png>)

- Update cases :
![alt text](<Screenshot (45).png>)

## 🛠️ Tech Stack

⚡ Backend: Node.js + Express.js

🗄️ Database: MongoDB (Mongoose ODM)

🔑 Auth: JWT, bcrypt

🧪 Testing: Postman

