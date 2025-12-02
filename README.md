# 🧑‍💼 Employee Management System (Mini HR Module)

A full-featured **MERN Stack Employee Management System** designed for HR teams to manage employee data effortlessly.  
This mini HR module includes **CRUD operations, search, sorting, and pagination**, built as a 3-day project.

---

## 🌐 Live Demo  
👉 **https://employflow-manager.vercel.app/**

---
## 🚀 Tech Stack

### Frontend (choose any)
- Next.js  

### Backend (choose any)
- Node.js + Express.js  
or  
- Java Spring Boot  

### Database
- MongoDB  
or  
- MySQL  

---

## 🎯 Objective

To build a simple Employee Management System where HR can:
- Add employees  
- View all employees  
- Edit details  
- Delete employees  
- Search employees  
- Paginate records  

---

## 📌 Features

### ✔️ Add Employee
Form includes:
- Name  
- Email (unique)  
- Phone (10 digits)  
- Department (IT, HR, Finance, etc.)  
- Salary  

Validation includes:
- Unique email  
- Required fields  
- Invalid inputs  
- Numeric salary  

---

### ✔️ View Employee List
Table displays:
- Name  
- Email  
- Phone  
- Department  
- Salary  

---

### ✔️ Edit Employee
- Pre-filled form  
- Validation  
- Update employee details  

---

### ✔️ Delete Employee
Confirmation popup:
> “Are you sure you want to delete this employee?”

---

### ✔️ Search Employees
Search by:
- Name  
- Email  
- Department  

---

### ✔️ Pagination
- Display 10 employees per page  
- Backend + frontend pagination support  

---

## 🖥️ UI Pages

### **Dashboard**
- Total employees  
- Employee count by department  

### **Employee List**
- Clean table UI  
- Search bar  
- Sorting (optional)  
- Pagination controls  
- Row hover effects  
- “No results found” message  

### **Add / Edit Employee Form**
- Easy-to-use form  
- Real-time validation messages  
- Save / Update / Cancel buttons  

### **Responsive Design**
Compatible with:
- Desktop  
- Tablets  
- Mobile  

---

## 🛠️ Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | List employees (search + pagination supported) |
| GET | `/employees/:id` | Get single employee |
| POST | `/employees` | Add new employee |
| PUT | `/employees/:id` | Update employee |
| DELETE | `/employees/:id` | Delete employee |

---

## 🗄️ Database Model

| Field | Type | Description |
|-------|------|-------------|
| id | String / Number | Primary key |
| name | String | Employee full name |
| email | String | Unique email |
| phone | String | 10-digit mobile number |
| department | String | IT / HR / Finance etc. |
| salary | Number | Salary amount |

---

## ⭐ Optional Bonus Features
You may include:
- Dark/Light mode  
- Charts (employee per department)  
- Department filter dropdown  
- Basic JWT Authentication  
- Docker setup  
- Deployment on AWS  

---

# ▶️ How to Run the Project

## 🔧 1. Backend Setup

```bash
cd backend
npm install
