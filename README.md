# 🎬 React Movie App

A modern, responsive movie discovery web application built with **React 19**, **Vite**, **Bootstrap 5**, and powered by **The Movie Database (TMDB) API**. Explore trending movies, search your favorite titles, check detailed cast & crew information, and manage your personal watchlist with light/dark theme support.

---

## 📸 Screenshots

### 🏠 Home & Discovery
Browse through popular movies with a responsive hero banner and instant search.
![Home Page](screenshots/home.png)

### 🎬 Movie Details & Overview
Deep dive into ratings, genres, storyline, director, writers, and full cast members.
![Movie Details](screenshots/movie-detail.png)

---

## ✨ Features

- **🔥 Trending & Popular Movies:** Real-time feed of trending and top-rated movies fetched via TMDB API.
- **🔍 Powerful Search:** Instant search functionality to quickly find movies by title.
- **📄 Comprehensive Movie Details:**
  - High-resolution posters and backdrops.
  - Runtime, release date, and genre badges.
  - TMDB audience score indicator.
  - Production companies, director, and screenwriter credits.
  - Cast members and similar movie recommendations.
- **❤️ Watchlist System:** Add or remove movies to your personal watchlist with live item count in the navigation bar.
- **🌓 Light / Dark Mode:** Seamless theme toggling with preference persisted in `localStorage`.
- **🔐 Authentication Interface:** User login and registration pages with client-side form validation.
- **📱 Fully Responsive:** Optimized for desktops, tablets, and mobile devices using Bootstrap 5.

---

## 🛠️ Tech Stack

- **Frontend Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Routing:** [React Router v7](https://reactrouter.com/)
- **Styling & UI:** [Bootstrap 5](https://getbootstrap.com/) & [Bootstrap Icons](https://icons.getbootstrap.com/)
- **State Management:** React Context API (`ThemeContext`, `UserContext`)
- **Data Source:** [The Movie Database (TMDB) API](https://developer.themoviedb.org/docs)

---

## 📂 Project Structure

```text
MovieApp/
├── public/              # Static assets
├── screenshots/         # Application preview screenshots
│   ├── home.png
│   └── movie-detail.png
├── src/
│   ├── components/      # Reusable UI components (Movie cards, Navbar, SearchForm, etc.)
│   ├── config/          # Configuration & TMDB API constants
│   ├── contexts/        # Theme & User Context providers
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Layout wrappers (MainLayout)
│   ├── pages/           # Application views (Home, MovieDetails, Search, Watchlist, Auth)
│   ├── utils/           # Helper functions
│   ├── App.jsx          # Route definitions
│   ├── index.css        # Global CSS styles
│   └── main.jsx         # App entry point
├── .env.example         # Environment variable template
├── index.html           # HTML template
├── package.json         # Project metadata & scripts
└── vite.config.js       # Vite configuration
```

---

## 🚀 Getting Started

Follow these steps to get a local copy up and running.

### Prerequisites

- **Node.js**: `v18.x` or higher
- **npm**: `v9.x` or higher
- **TMDB API Key**: A free API key from [The Movie Database](https://www.themoviedb.org/settings/api).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mstfnce/MovieApp.git
   cd MovieApp
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to a new `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   Open [.env](file:///.env) and enter your TMDB API Key:
   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`.

---

## 📜 Available Scripts

In the project directory, you can run:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server at `localhost:5173`. |
| `npm run build` | Builds the production bundle in the `dist` folder. |
| `npm run preview` | Locally previews the production build. |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues. |

---

## 🔑 TMDB API Attribution

This product uses the TMDB API but is not endorsed or certified by [TMDB](https://www.themoviedb.org/).

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
