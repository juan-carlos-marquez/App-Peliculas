# 🎬 Movie App

React Native app to browse movies, using data from [The Movie Database (TMDB)](https://www.themoviedb.org/). Study project.

## Features

- Animated carousel with movies now playing
- Horizontal lists of popular, top rated and upcoming movies
- Detail screen with poster, rating, genres, overview, budget and cast
- Movie data in Brazilian Portuguese

## Tech

React Native, Expo, React Navigation, Axios, Reanimated Carousel

Data loading lives in two custom hooks, `useMovies` and `useMovieDetails`, separate from the screens.

## Running it

You need Node.js and a free [TMDB API key](https://developer.themoviedb.org/docs/getting-started).

1. Clone the repository and run `npm install`
2. Copy `src/config.example.js` to `src/config.js` and add your key
3. Run `npx expo start`

## Em português

App em React Native para explorar filmes: em cartaz, populares, mais bem avaliados e próximos lançamentos, com tela de detalhes e elenco. Projeto de estudo.

---

This product uses the TMDB API but is not endorsed or certified by TMDB.
