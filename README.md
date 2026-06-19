# Bloger

A modern, full-stack, premium SaaS-style blogging application built with Next.js (App Router), MongoDB Atlas, and styled with Tailwind CSS v4 and Framer Motion. 

## Features

- **Full Stack Next.js:** Utilizes native App Router, Server Components, and Server Actions.
- **Dynamic Modern UI:** Glassmorphism, Framer Motion animations, and custom Tailwind styling.
- **Secure Authentication:** `next-auth` deployed via Credentials Provider with `bcryptjs` password hashing.
- **Robust Database Engine:** Document relationships mapping Users to their authorial Posts natively via `mongoose`.
- **Markdown Processing:** Out-of-the-box support for comprehensive GitHub-flavored Markdown text composition via `react-markdown`.

---

## Local Development Setup

To run this application on your local machine, follow these instructions:

### 1. Install Dependencies
Make sure you have Node installed. Clone the repository, navigate into the project directory, and install its dependencies via `npm`.

```bash
npm install
```

### 2. Configure Environment Variables
In the root directory of the project, create a `.env.local` file. 
You will need to provide it with your MongoDB connection string and a secret key for NextAuth sessions:

```env
# Your MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/bloger

# A randomly generated long string used to encrypt JWT keys
NEXTAUTH_SECRET=my_super_secure_randomly_generated_string_123
```

### 3. Start the Development Server
Once the packages are installed and the environment configuration is connected, start the application.

```bash
npm run dev
```

The application will spin up at [http://localhost:3000](http://localhost:3000). 
Enjoy seamlessly writing, editing, and publishing your articles!
