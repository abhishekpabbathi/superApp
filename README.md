# 🚀 SuperApp

A responsive React and Vite web application that combines personalized entertainment, live weather updates, latest news, note-taking, and productivity tools into a single dashboard.

---

# 📖 Project Overview

SuperApp is a modern dashboard application inspired by the provided Figma design. It brings together multiple everyday utilities into a single, clean, and responsive interface.

Users can personalize their experience by selecting entertainment categories, viewing live weather information, reading current news headlines, exploring movie recommendations, writing personal notes, and using a countdown timer.

The project emphasizes clean architecture, reusable React components, responsive design, and API integration.

---

# ✨ Features

* User registration
* Personalized dashboard
* Entertainment category selection
* Live weather information
* Latest news headlines
* Movie recommendations
* Movie details popup
* Notes with automatic persistence
* Countdown timer
* Responsive user interface
* Local Storage persistence

---

# 🛠 Tech Stack

### Frontend

* React
* Vite
* JavaScript
* CSS3

### APIs

* OpenWeather API
* NewsAPI
* TMDB API

### State Management

* React Hooks
* Custom Hooks
* Local Storage

---

# 📂 Project Structure

```text
src/
│
├── assets/
├── components/
├── hooks/
├── pages/
├── services/
├── store/
└── App.jsx

public/
package.json
vite.config.js
```

---

# 🔌 APIs Used

### OpenWeather API

* Current weather
* Temperature
* Humidity
* Pressure
* Wind speed

### NewsAPI

* Latest news headlines
* Article descriptions
* News links

### TMDB API

* Movie recommendations
* Movie posters
* Movie information

---

# 🏗 Architecture

The application follows a modular component-based architecture.

```text
Pages
   │
Components
   │
Custom Hooks
   │
Services
   │
External APIs
```

Each layer has a single responsibility, making the application easier to maintain and extend.

---

# 💾 Data Persistence

The application stores:

* User information
* Selected categories
* Personal notes

using Local Storage to preserve data between browser sessions.

---

# 🎯 Key Design Decisions

* Component-based architecture
* Reusable React components
* Modular folder structure
* Separation of UI and API logic
* Custom Hooks for reusable functionality
* Environment variables for API configuration
* Responsive layout
* Clean and maintainable code

---

# ⚙ Environment Variables

Create a `.env` file in the project root.

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
VITE_WEATHER_CITY=YOUR_CITY

VITE_TMDB_API_KEY=YOUR_API_KEY

VITE_NEWS_API_KEY=YOUR_API_KEY
VITE_NEWS_COUNTRY=YOUR_COUNTRY
VITE_NEWS_CATEGORY=YOUR_CATEGORY
```

> Do not commit the `.env` file or API keys to the repository.

---

# 🚀 Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

---

# 🔮 Future Improvements

* Backend integration
* User authentication
* Database support
* Search functionality
* Favorite movies
* Dark mode
* Progressive Web App (PWA)

---

# 👨‍💻 Author

**Abhishek Pabbathi**

GitHub: https://github.com/abhishekpabbathi

---

# 🙏 Acknowledgements

* React
* Vite
* OpenWeather API
* NewsAPI
* TMDB API
* Vercel
