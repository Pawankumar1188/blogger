# Bloger

A modern, full-stack, premium SaaS-style blogging application built with Next.js (App Router), MongoDB Atlas, NextAuth, Tailwind CSS v4, and Framer Motion.

## 🚀 Features

* Full Stack Next.js App Router Architecture
* Secure Authentication with NextAuth
* Password Hashing using bcryptjs
* MongoDB Atlas Database Integration
* Create, Read, Update, Delete (CRUD) Blog Posts
* User-specific Dashboard
* Markdown Support using react-markdown
* Responsive Design
* Modern Glassmorphism UI
* Framer Motion Animations
* Protected Routes & Authorization
* Server-Side Rendering (SSR)

---

## 🛠 Tech Stack

### Frontend

* Next.js
* React.js
* Tailwind CSS v4
* Framer Motion

### Backend

* Next.js API Routes
* NextAuth
* MongoDB Atlas
* Mongoose

### Deployment

* Vercel

---

## 📸 Project Screenshots

### Home Page

![Home Page](./Screenshot%202026-06-20%20012615.png)

### Login Page

![Login Page](./Screenshot%202026-06-20%20012638.png)

### Dashboard

![Dashboard](./Screenshot%202026-06-20%20012711.png)

### Create New Post

![Create New Post](./Screenshot%202026-06-20%20012742.png)

### Blog Post View

![Blog Post View](./Screenshot%202026-06-20%20012604.png)

---

## ⚙️ Local Development Setup

### 1. Clone Repository

```bash
git clone https://github.com/Pawankumar1188/blogger.git
cd blogger
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/bloger

NEXTAUTH_SECRET=my_super_secure_randomly_generated_string_123

NEXTAUTH_URL=http://localhost:3000
```

### 4. Start Development Server

```bash
npm run dev
```

The application will run at:

```text
http://localhost:3000
```

---

## 🔐 Authentication

The application uses NextAuth Credentials Provider with secure password hashing using bcryptjs.

Features:

* User Registration
* Login
* Logout
* Protected Dashboard
* Session Management
* Password Encryption

---

## 🗄 Database Schema

### User

```javascript
{
  name,
  email,
  password,
  createdAt
}
```

### Post

```javascript
{
  title,
  slug,
  body,
  author,
  createdAt,
  updatedAt
}
```

---

## ✨ Key Functionalities

### Public Users

* View all blog posts
* Read individual blog articles
* Browse the homepage

### Authenticated Users

* Create Posts
* Edit Own Posts
* Delete Own Posts
* Manage Posts from Dashboard

---

## 🚀 Deployment

The project is deployed on Vercel and connected to MongoDB Atlas.

### Production Environment Variables

```env
MONGODB_URI=<mongodb_atlas_connection_string>

NEXTAUTH_SECRET=<nextauth_secret>

NEXTAUTH_URL=<vercel_deployment_url>
```

### Build Command

```bash
npm run build
```

---

## 👨‍💻 Author

**Pawan Kumar**
B.Tech CSE Final Year, NSUT 
Full Stack Developer | DSA Enthusiast | ML | AI

---

## 📄 License

This project was developed for educational and portfolio purposes.


