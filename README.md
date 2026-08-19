# 🎬 CineVerse - Movie Ticket Booking System

CineVerse is a full-stack **Movie Ticket Booking System** developed to demonstrate **Server-Side Rendering (SSR)** and **Client-Side Rendering (CSR)** using **Next.js**.

The application provides a movie-focused interface where users can browse movies, view movie information, explore theatres, and understand the difference between server-rendered and client-rendered data fetching.

The project uses **Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB**.

---

# 🌐 Live Demo

## Server-Side Rendering (SSR)

👉 https://cineverse-lab910-f547vm0rq-amlanshankers-projects.vercel.app/

The main CineVerse page demonstrates **Server-Side Rendering**. Movie data is fetched on the server before the page is rendered.

---

## Client-Side Rendering (CSR)

👉 https://cineverse-lab910-f547vm0rq-amlanshankers-projects.vercel.app/client

The `/client` page demonstrates **Client-Side Rendering**. Movie data is fetched in the browser using React's `useEffect()` after the page loads.

---

## GitHub Repository

👉 https://github.com/AmlanShanker/FSD_SSR_CSR_NEXT.JS

---

# 📌 Project Overview

CineVerse is a movie ticket booking themed web application created to demonstrate how **SSR and CSR work in Next.js**.

The project contains two different movie browsing implementations:

### 🖥️ Server-Side Rendering

The main page fetches movie data on the server using Next.js server components.

```text
Browser
   |
   v
Next.js Server
   |
   | Fetch Movie Data
   v
Express API
   |
   v
MongoDB Atlas
   |
   v
Movie Data
   |
   v
Rendered HTML
   |
   v
Browser
```

### 💻 Client-Side Rendering

The `/client` page loads the application in the browser and uses React state and `useEffect()` to retrieve movie data.

```text
Browser
   |
   v
Next.js Client Page
   |
   | useEffect()
   v
Express API
   |
   v
MongoDB Atlas
   |
   v
Movie Data
   |
   v
React State
   |
   v
Updated UI
```

---

# 🎯 Project Objectives

The main objectives of CineVerse are:

* Understand Server-Side Rendering in Next.js
* Understand Client-Side Rendering in Next.js
* Fetch data from a REST API
* Connect Next.js with an Express backend
* Store movie information in MongoDB
* Create reusable React components
* Build a responsive movie-themed interface
* Demonstrate dynamic movie details fetching
* Deploy the application using Vercel

---

# 🚀 Features

## 🎬 Movie Browsing

Users can:

* View available movies
* View movie posters
* View movie titles
* View movie genres
* View movie ratings
* View ticket prices
* View movie details

---

# 🖥️ Server-Side Rendering

The main CineVerse page demonstrates **SSR**.

The page is implemented as an asynchronous Next.js server component.

Movie data is retrieved using:

```typescript
async function getMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/movies`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  return response.json();
}
```

The movies are fetched before the page is rendered.

```text
User Request
      |
      v
Next.js Server
      |
      v
Fetch Movies API
      |
      v
Express Server
      |
      v
MongoDB
      |
      v
Movie Data
      |
      v
Next.js Rendering
      |
      v
HTML Response
```

This demonstrates how data can be retrieved on the server and included in the rendered page.

---

# 💻 Client-Side Rendering

The `/client` route demonstrates **CSR**.

The page uses:

```typescript
"use client";
```

and React hooks:

```typescript
useEffect()
useState()
```

Movie data is fetched after the page loads:

```typescript
useEffect(() => {
  fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies`)
    .then((response) => response.json())
    .then((data) => {
      setMovies(data);
      setLoading(false);
    });
}, []);
```

The user can also select a movie and fetch its individual details:

```typescript
fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies/${id}`)
```

The selected movie is then displayed dynamically in the interface.

---

# 🔄 SSR vs CSR

| Feature             | SSR                        | CSR                     |
| ------------------- | -------------------------- | ----------------------- |
| Rendering           | Server                     | Browser                 |
| Data fetching       | Server-side                | Client-side             |
| Next.js component   | Server Component           | Client Component        |
| React `useEffect()` | Not required               | Used                    |
| Initial data        | Available during rendering | Loaded after page loads |
| Interactivity       | Can use server-rendered UI | Highly interactive      |
| Route               | `/`                        | `/client`               |

### SSR

```text
User
 ↓
Next.js Server
 ↓
API
 ↓
MongoDB
 ↓
HTML
 ↓
Browser
```

### CSR

```text
User
 ↓
Next.js Page
 ↓
Browser
 ↓
useEffect()
 ↓
API
 ↓
MongoDB
 ↓
React State
 ↓
UI Update
```

---

# 🎨 Frontend

The CineVerse frontend is built using **Next.js and React with TypeScript**.

The interface includes:

* Movie cards
* Movie posters
* Movie ratings
* Genre badges
* Ticket prices
* Movie details
* Theatre cards
* Responsive layouts
* Dark movie-themed UI
* SSR demonstration
* CSR demonstration

The reusable `MovieCard` component displays the poster, rating, genre, movie title, ticket price, and booking button.

---

# 🛠️ Technology Stack

| Technology    | Purpose                     |
| ------------- | --------------------------- |
| Next.js       | React framework and SSR/CSR |
| React         | Frontend UI                 |
| TypeScript    | Type-safe development       |
| Tailwind CSS  | UI styling                  |
| Node.js       | Backend runtime             |
| Express.js    | REST API                    |
| MongoDB Atlas | Database                    |
| Mongoose      | MongoDB ODM                 |
| Vercel        | Deployment                  |

The client uses Next.js 16, React 19, TypeScript, and Tailwind CSS.

The backend uses Express, Mongoose, CORS, dotenv, and Nodemon.

---

# 📂 Project Structure

```text
FSD_SSR_CSR_NEXT.JS/
│
├── client/
│   │
│   ├── app/
│   │   ├── client/
│   │   │   └── page.tsx
│   │   │
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   └── Moviecard.tsx
│   │
│   ├── public/
│   │
│   ├── .gitignore
│   ├── eslint.config.mjs
│   ├── next.config.ts
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.mjs
│   └── tsconfig.json
│
├── server/
│   │
│   ├── model/
│   │   └── movie.js
│   │
│   ├── routes/
│   │   └── movieRoutes.js
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── seed.js
│   └── server.js
│
└── .gitignore
```

The repository separates the Next.js frontend from the Express/MongoDB backend.

---

# 🔌 REST API

The Express backend exposes REST endpoints for movie data.

## Get All Movies

```http
GET /movies
```

Returns all movies stored in MongoDB.

---

## Get Movie by ID

```http
GET /movies/:id
```

Example:

```http
GET /movies/1
```

Returns the movie matching the specified ID.

The backend implements both endpoints using Mongoose's `Movie.find()` and `Movie.findOne()` operations.

---

# 🗄️ MongoDB Database

MongoDB Atlas is used as the persistent database.

The movie schema contains:

```text
Movie
│
├── id
├── title
├── genre
├── rating
├── price
└── poster
```

The Mongoose schema defines all six fields as required, with `id` stored as a unique number.

---

# 🎥 Movie Document

Example:

```json
{
  "id": 1,
  "title": "Avengers Doomsday",
  "genre": "Action",
  "rating": 4.8,
  "price": 400,
  "poster": "https://image.tmdb.org/..."
}
```

Movie posters are stored as external image URLs and rendered directly by the Next.js frontend.

---

# 🌱 Database Seeding

The project contains a `seed.js` file for inserting movie data into MongoDB.

The seed script:

1. Connects to MongoDB using `MONGO_URI`
2. Deletes existing movie documents
3. Inserts the predefined movie dataset
4. Terminates the process

```text
seed.js
   |
   v
MongoDB Connection
   |
   v
Delete Existing Movies
   |
   v
Insert Movie Dataset
   |
   v
MovieDB
```

The current seed data contains four movies.

---

# ⚙️ Installation and Setup

## 1. Clone the Repository

```bash
git clone https://github.com/AmlanShanker/FSD_SSR_CSR_NEXT.JS.git
```

Navigate into the project:

```bash
cd FSD_SSR_CSR_NEXT.JS
```

---

# 🖥️ Backend Setup

Navigate to the server:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the server:

```bash
node server.js
```

The Express server runs on:

```text
http://localhost:5000
```

The backend connects to MongoDB through Mongoose and exposes the `/movies` route.

---

# 💻 Frontend Setup

Open another terminal and navigate to:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the Next.js development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

# 🌍 Deployment

The project is deployed using **Vercel**.

## Frontend

```text
Next.js
   |
   v
Vercel
   |
   v
CineVerse
```

## Backend

```text
Node.js
   +
Express.js
   |
   v
Vercel
   |
   v
REST API
```

## Database

```text
MongoDB Atlas
```

---

# 🔗 Production Architecture

```text
                  ┌─────────────────────────┐
                  │      CineVerse          │
                  │      Next.js App        │
                  └────────────┬────────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
                 ▼                           ▼
        ┌────────────────┐          ┌────────────────┐
        │      SSR       │          │      CSR       │
        │       /        │          │    /client     │
        └───────┬────────┘          └───────┬────────┘
                │                           │
                └───────────┬───────────────┘
                            │
                            ▼
                  ┌────────────────────┐
                  │   Express REST API  │
                  │      /movies        │
                  └──────────┬─────────┘
                             │
                             ▼
                  ┌────────────────────┐
                  │    MongoDB Atlas   │
                  │   Movie Database   │
                  └────────────────────┘
```

---

# 🧪 API Testing

The backend API can be tested using:

* Postman
* Thunder Client
* Browser
* Fetch API
* Next.js
* React

### Get all movies

```http
GET /movies
```

### Get individual movie

```http
GET /movies/1
```

---

# 📚 Concepts Demonstrated

This project demonstrates:

* Next.js
* Server-Side Rendering
* Client-Side Rendering
* React Server Components
* React Client Components
* `useEffect()`
* `useState()`
* TypeScript
* REST API
* HTTP GET requests
* JSON data exchange
* Express routing
* Node.js
* MongoDB
* Mongoose
* Database seeding
* Environment variables
* CORS
* Responsive UI
* Tailwind CSS
* Vercel deployment

---

# 🔍 SSR Implementation

The SSR implementation uses the Next.js server component:

```text
app/page.tsx
```

The page retrieves movie data before rendering:

```text
Next.js Server
      ↓
getMovies()
      ↓
Express API
      ↓
MongoDB
      ↓
Movie Data
      ↓
Server Render
```

This allows the initial page to be generated with movie data already available.

---

# 🔍 CSR Implementation

The CSR implementation uses:

```text
app/client/page.tsx
```

The page contains:

```typescript
"use client";
```

and retrieves data using:

```typescript
useEffect()
```

The flow is:

```text
Next.js Page
      ↓
Browser
      ↓
useEffect()
      ↓
Fetch API
      ↓
Express Server
      ↓
MongoDB
      ↓
setMovies()
      ↓
React Re-render
```

The CSR implementation also supports fetching individual movie details when the user clicks **View Movie Details**.

---

# 🎯 SSR vs CSR Demonstration

The main purpose of the project is to provide a practical comparison between SSR and CSR.

### Server-Side Rendering

```text
Data fetched on server
        ↓
Page rendered
        ↓
HTML sent to browser
```

### Client-Side Rendering

```text
Page loaded
        ↓
JavaScript executes
        ↓
API request
        ↓
Data received
        ↓
UI updated
```

This makes CineVerse a practical demonstration of two important rendering strategies used in modern web applications.

---

# 📱 Responsive Design

The CineVerse interface is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

Tailwind CSS responsive utility classes are used to create adaptive movie grids, theatre sections, navigation elements, and movie details layouts.

---

# ☁️ Deployment Architecture

```text
                    Vercel
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
     Next.js App             Express API
          │                       │
          │                       │
          └───────────┬───────────┘
                      │
                      ▼
                MongoDB Atlas
```

---

# 📌 Important Routes

| Route         | Purpose                          |
| ------------- | -------------------------------- |
| `/`           | Server-Side Rendering movie page |
| `/client`     | Client-Side Rendering movie page |
| `/movies`     | Get all movies                   |
| `/movies/:id` | Get individual movie             |

---

# 👨‍💻 Author

**Amlan Shanker**

MCA - Computer Applications

---

# 📄 License

This project was developed for **academic and educational purposes**.

---
