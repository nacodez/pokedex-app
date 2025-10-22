# Pokedex App

A simple Pokemon browser built with React and TypeScript.

## Setup

```bash
npm install
npm run dev
```

App runs on `http://localhost:5173`

## Features

- Browse first 50 Pokemon from PokeAPI
- Click any Pokemon to see details (stats, types, abilities)
- Responsive grid layout
- Loading and error states

## Tech Stack

- React 19
- TypeScript
- React Router
- Vite

## Project Structure

```
src/
  pages/
    PokemonList.tsx    - Main list view
    PokemonDetail.tsx  - Detail page
  types.ts             - TypeScript interfaces
  App.tsx              - Router setup
  App.css              - Styles
```

## What I'd do with more time

- Add pagination or infinite scroll
- Cache API responses to reduce network calls
- Add search/filter functionality
- Better error handling with specific error messages
- Unit tests for components
- Maybe add some animations for page transitions
- Type badges could have different colors based on Pokemon type

## Notes

- Images load from PokeAPI sprites endpoint
- Using Promise.all to fetch all Pokemon details in parallel on list page
- Height/weight converted to meters/kg for readability
- Responsive - works on mobile and desktop