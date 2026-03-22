<<<<<<< HEAD
# 📚 StudyHub 

# 🚀 Project Overview

Study Hub is a centralized academic platform designed to improve student learning and communication. It provides easy access to study materials, real-time interaction through a chatbox, and timely updates via events and announcements. All modules are securely managed by an admin to ensure organized, reliable, and verified content delivery.

# 🎯 Problem Statement

Students often struggle to find reliable study materials, academic updates, and communication channels in one place. Resources are scattered across multiple platforms, leading to confusion and missed information. Study Hub solves this problem by providing a single, admin-controlled platform that centralizes academic resources and improves student engagement.

---

## 🚀 Features
 - AI-powered Chatbox for student queries

### 👨‍🎓 Student Module

- Access and download study materials

- Chatbox for academic discussions and collaboration

- View academic events and announcements

- Simple and user-friendly interface  


### 👩‍💼 Admin Module
- Upload, update, and manage study materials  

- Create and manage events and announcements  

- Monitor and control chatbox activity  

- Full administrative control over platform content  

---

## 🔐 Role-Based Authentication

- **Admin login** → Redirects to **Admin Panel**
- **Student login** → Redirects to **Student Dashboard**
- Access is restricted based on user role

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|-----------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python (Flask) |
| Database | SQLite3 |
| AI Integration | Groq API |
| Styling | Custom CSS |
| Tools | VS Code |

---

## 📁 Project Folder Structure

```
STUDYHUB/
│
├── static/
│ ├── login.css
│ ├── login.js
│ ├── main.css
│ ├── main.js
│ ├── material.css
│ ├── material.js
│ ├── subject.css
│ ├── subject.js
│ └── theme.js
│
├── templates/
│ ├── admin_events.html
│ ├── batch.html
│ ├── chat.html
│ ├── course.html
│ ├── dept.html
│ ├── events.html
│ ├── home.html
│ ├── landing.html
│ ├── login.html
│ ├── main.html
│ ├── material.html
│ ├── subject.html
│ └── chat.html   ← chatbox UI
│
├── uploads/ # Uploaded PDFs
├── venv/ # Virtual environment
├── ai.py # Groq AI integration
├── app.py # Main Flask app
├── db.py # Database logic
└── README.md

```
---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Project
```bash
git clone <your-repository-url>
cd STUDYHUB
2️⃣ Create Virtual Environment
bash
Copy code
python -m venv venv
3️⃣ Activate Virtual Environment
Windows

bash
Copy code
venv\Scripts\activate
Mac / Linux

bash
Copy code
source venv/bin/activate
4️⃣ Install Required Packages
bash
Copy code
pip install flask
pip install groq
pip install sqlite3
pip install werkzeug
✅ Groq is used for AI-related features inside ai.py

▶️ Run the Application
bash
Copy code
python app.py
Open your browser and go to:

cpp
Copy code
http://127.0.0.1:5000/
🧠 Groq API Setup
Create a Groq API key

Add the key inside ai.py

Ensure pip install groq is completed

Restart the Flask server

```

# 📄 File Upload Rules

- Only PDF files are allowed

- Files are stored in the uploads/ folder

- Uploaded files appear immediately in the admin panel



# 🔒 Security

- Passwords are hashed using werkzeug.security

- Role-based route protection

- File upload validation

# 🎯 Future Enhancements

-Search and filter materials

- User registration system

- Cloud storage for PDFs

- Download analytics

- Improved UI animations

# 👨‍💻 Developer

- Yamunasri Raja - Frontend Developer
- Nivedha - Backend Developer
- Kavinilavu  - Database Administrator

Project Name: StudyHub

Developed Using: Flask & Web Technologies

Editor: Visual Studio Code

✅ Status

✔️ Actively Developed

✔️ Academic Project Ready

✔️ VS Code Compatible
=======
# studyhub
A web-based platform for students to upload, manage, and access study materials with AI-powered assistance.
>>>>>>> 02eb57255bc39fc3b5efc13c14ef4948d4813d78
