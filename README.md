# Movie App

A responsive movie and TV discovery application built with **React,
TypeScript, Redux Toolkit Query, and the TMDB API**. Browse trending
titles, explore movies and TV shows, discover popular people, search
across TMDB, and keep a personal watchlist and browsing history.

> Movie App is a portfolio project and is not affiliated with or
> endorsed by TMDB.

## Features

-   **Discover movies and TV shows** --- browse titles by category and
    explore trending content.
-   **Detailed pages** --- view information about movies, TV shows, and
    people, including overview, ratings, cast, images, trailers, and TV
    episodes where available.
-   **Search** --- search across movies, TV shows, and people with
    debounced requests and recent search history.
-   **Watchlist** --- save movies, TV shows, and people to revisit
    later.
-   **Browsing history** --- keep track of viewed titles and people.
    History entries are automatically removed after 30 days.
-   **Persistent local data** --- watchlist and history are stored in
    the browser's local storage.
-   **Light and dark themes** --- switch between themes with a
    consistent color system.
-   **Responsive UI** --- layouts adapt to desktop, tablet, and mobile
    screens.
-   **Animations and sliders** --- subtle page and section animations,
    plus swipeable content carousels.
-   **Client-side routing** --- dedicated routes for discovery, details,
    search, watchlist, and history.

## Tech Stack

-   **React**
-   **TypeScript**
-   **Vite**
-   **Tailwind CSS v4**
-   **Redux Toolkit**
-   **RTK Query**
-   **React Router**
-   **Motion**
-   **Swiper**
-   **Lucide React**
-   **TMDB API**

## Getting Started

### Prerequisites

-   Node.js (LTS recommended)
-   npm
-   A TMDB API Read Access Token

### 1. Clone the repository

``` bash
git clone https://github.com/EslamRadwan1/Movies-App.git
cd Movies-App
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure the environment variable

Create a `.env` file in the project root:

``` env
VITE_TMDB_API_KEY=your_tmdb_api_read_access_token
```

Replace the placeholder with your TMDB API Read Access Token.

### 4. Start the development server

``` bash
npm run dev
```

Vite will print the local development URL in the terminal.

## Available Scripts

  -----------------------------------------------------------------------
  Command                             Description
  ----------------------------------- -----------------------------------
  `npm run dev`                       Start the Vite development server

  `npm run build`                     Run TypeScript project checks and
                                      create a production build

  `npm run preview`                   Preview the production build
                                      locally
  -----------------------------------------------------------------------

## Environment Variables

  -----------------------------------------------------------------------
  Variable                            Description
  ----------------------------------- -----------------------------------
  `VITE_TMDB_API_KEY`                 TMDB API Read Access Token used by
                                      the application

  -----------------------------------------------------------------------

**Important:** Vite exposes variables prefixed with `VITE_` in the
client-side bundle. Do not treat this value as a private server secret.
For production applications that require the token to remain private,
route TMDB requests through a backend or serverless function.

When deploying to Vercel, add `VITE_TMDB_API_KEY` in **Project Settings
→ Environment Variables** for the environments you use, then redeploy
the project. Do not commit your `.env` file.

## Deployment

The project is configured for deployment on Vercel.

Recommended Vercel settings:

-   **Framework Preset:** Vite
-   **Build Command:** `npm run build`
-   **Output Directory:** `dist`
-   **Install Command:** `npm install`

The repository includes a `vercel.json` rewrite configuration so
client-side routes can be served correctly when users open or refresh a
nested route directly.

## Project Routes

  Route                                  Description
  -------------------------------------- ------------------------------------
  `/`                                    Home and featured content
  `/movies`                              Movie discovery
  `/movies/:category`                    Movies by category
  `/movies/details/:movie_id`            Movie details
  `/tv-shows`                            TV show discovery
  `/tv-shows/:category`                  TV shows by category
  `/tv-shows/details/:series_id`         TV show details
  `/person/popular`                      Popular people
  `/person/popular/details/:person_id`   Person details
  `/trending`                            Trending content
  `/watchlist`                           Saved movies, TV shows, and people
  `/history`                             Recently viewed content
  `/search/:searchFor`                   Search results

## Data & Credits

Movie, TV show, and people data, including images and related metadata,
are provided by [The Movie Database
(TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Author

**Eslam Mohamed Abdelsalam**

-   GitHub: [@EslamRadwan1](https://github.com/EslamRadwan1)
-   Project Repository:
    [Movies-App](https://github.com/EslamRadwan1/Movies-App)

------------------------------------------------------------------------

Built as a practical project to apply modern React and TypeScript
development concepts.
