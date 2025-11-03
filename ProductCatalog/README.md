# Product Catalog System

An interactive Product Catalog System built with React Native (Expo).

## Features

- Display products in a responsive grid of cards
- Each card shows product image, name, and price
- Tap to flip card and view product details (category and description)
- Fuzzy search functionality to filter products by name or category
- Clean and responsive UI using React Native StyleSheet

## Setup Instructions

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Open the app on your device

   - On iOS: Press `i` to open in iOS Simulator, or `e` to open in Expo Go.
   - On Android: Press `a` to open in Android Emulator, or `e` to open in Expo Go.
   - On web: Press `w` to open in web browser.

## Project Structure

- `app/(tabs)/index.tsx`: Main screen with product grid and search
- `components/ProductCard.tsx`: Individual product card component with flip animation
- `components/SearchBar.tsx`: Search input component
- `data/products.ts`: Sample product data

## Dependencies

- `fuse.js`: For fuzzy search functionality
- `react-native-flip-card`: For card flip animation (installed but not used in favor of simple state-based flip)

## Reset the project

To reset the project to its initial state, run:

```bash
npm run reset-project
```

This will move the current `app` directory to `app-example` and create a new `app` directory with the initial starter code.
