# WeatherApp 🌤️

WeatherApp is a modern, responsive React Native application that allows users to check the weather for multiple cities. Built with React Native and featuring a beautiful dark mode UI, it offers a seamless experience for tracking weather conditions around the globe.

## Features ✨

* **Multiple Cities:** Add and track weather for multiple cities simultaneously.
* **Swipe Navigation:** Smoothly swipe horizontally between your saved cities.
* **Search Functionality:** Easily search for any city to add to your list.
* **Customizable Units:**
  * Temperature: Celsius (°C) or Fahrenheit (°F)
  * Wind Speed: km/h or mph
  * Time Format: 12-hour or 24-hour
* **Persistent Storage:** Your saved cities and settings are securely stored locally using AsyncStorage.
* **GPS Support:** Automatically detects and displays the weather for your current location (GPS).
* **Elegant UI:** A sleek, modern dark-themed interface built for excellent user experience.

## Tech Stack 🛠️

* **Framework:** [React Native](https://reactnative.dev/) (v0.86.0)
* **Icons:** [Lucide React Native](https://lucide.dev/)
* **Local Storage:** `@react-native-async-storage/async-storage`
* **Geolocation:** `@react-native-community/geolocation`
* **Safe Area Management:** `react-native-safe-area-context`

## Getting Started 🚀

Follow these steps to get the project up and running on your local machine.

### Prerequisites

Ensure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/environment-setup) for your respective platform (macOS/Windows/Linux) and target OS (iOS/Android).

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd WeatherApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS Pods (macOS only):**
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

### Running the App

**Start the Metro Bundler:**
```bash
npm start
# or
yarn start
```

**Run on Android:**
```bash
npm run android
# or
yarn android
```

**Run on iOS:**
```bash
npm run ios
# or
yarn ios
```

## Project Structure 📁

```text
WeatherApp/
├── src/
│   ├── components/      # Reusable UI components (e.g., CityWeatherView)
│   ├── screens/         # Main application screens (e.g., HomeScreen)
│   └── ...              # Other utilities or assets
├── App.tsx              # Main entry point of the application
├── package.json         # Project dependencies and scripts
└── ...
```

## License 📄

This project is licensed under the MIT License - see the LICENSE file for details.
