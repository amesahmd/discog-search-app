# Discogs Search App

A modern React Native mobile application for searching the Discogs music database, viewing detailed release information, and managing favorite releases. Built with TypeScript, React Query, and React Navigation.

## 📱 Features

- **🔍 Real-time Search**: Search the Discogs database with debounced input (300ms) to minimize API calls
- **📋 Detailed Release Information**: View comprehensive details including:
  - Cover art and metadata
  - Artist information and roles
  - Track listings with durations
  - Record labels and catalog numbers
  - Genres, styles, and formats
  - Release notes
- **⭐ Save Favorites**: Save and manage your favorite releases locally
- **📜 Search History**: Track your last 10 searches with result counts
- **🎲 Random Discovery**: Discover random releases from your search results
- **💾 Offline Support**: Saved items and search history persist across app restarts
- **⚡ Performance Optimized**: 
  - React Query caching (5-10 minute cache times)
  - Debounced search input
  - Efficient state management
- **🎨 Modern UI**: Clean, intuitive interface with loading states and error handling

## 🛠️ Tech Stack

### Core Technologies
- **React Native** 0.84.0 - Cross-platform mobile framework
- **TypeScript** 5.8.3 - Type-safe JavaScript
- **React** 19.2.3 - UI library

### Key Libraries
- **@tanstack/react-query** ^5.90.21 - Server state management, caching, and data synchronization
- **@react-navigation/native** ^7.1.28 - Navigation library
- **@react-navigation/native-stack** ^7.12.0 - Stack navigator
- **@react-native-async-storage/async-storage** ^2.2.0 - Local data persistence
- **axios** ^1.13.5 - HTTP client
- **react-native-vector-icons** ^10.2.0 - Icon library

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **TypeScript** - Type checking

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 22.11.0
- **npm** or **yarn**
- **React Native development environment** set up:
  - For **iOS**: Xcode, CocoaPods, and a Mac
  - For **Android**: Android Studio, JDK, and Android SDK

For detailed setup instructions, see the [React Native Environment Setup Guide](https://reactnative.dev/docs/set-up-your-environment).

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd assessment
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. iOS Setup (macOS only)

Install CocoaPods dependencies:

```bash
# First time setup
bundle install

# Install iOS dependencies
cd ios
bundle exec pod install
cd ..
```

### 4. Android Setup

No additional setup required. The project uses Gradle for dependency management.

## 🏃 Running the App

### Start Metro Bundler

```bash
npm start
# or
yarn start
```

### Run on iOS

```bash
npm run ios
# or
yarn ios
```

### Run on Android

```bash
npm run android
# or
yarn android
```

## 📁 Project Structure

```
assessment/
├── src/
│   ├── api/              # API client and Discogs API methods
│   │   ├── client.ts     # Axios instance configuration
│   │   └── discogs.ts    # Discogs API endpoints
│   ├── components/       # Reusable UI components
│   │   ├── EmptyState.tsx
│   │   ├── Icon.tsx
│   │   ├── RandomItemModal.tsx
│   │   ├── SearchBar.tsx
│   │   └── SearchResultItem.tsx
│   ├── constants/        # Configuration constants
│   │   └── config.ts     # Colors, spacing, API config
│   ├── hooks/            # Custom React hooks
│   │   ├── useDebounce.ts    # Debounce hook
│   │   ├── useDiscogs.ts     # Discogs API hooks
│   │   └── useStorage.ts     # Local storage hooks
│   ├── navigation/       # Navigation configuration
│   │   ├── RootNavigator.tsx
│   │   └── types.ts
│   ├── screens/          # Screen components
│   │   ├── DetailScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── SavedItemsScreen.tsx
│   │   └── SearchScreen.tsx
│   ├── types/           # TypeScript type definitions
│   │   └── index.ts
│   └── utils/           # Utility functions
│       └── storage.ts
├── android/             # Android native code
├── ios/                 # iOS native code
├── App.tsx              # Root component
└── package.json
```

## 🔌 API Integration

This app integrates with the [Discogs API](https://www.discogs.com/developers/), a comprehensive music database.

### API Configuration

- **Base URL**: `https://api.discogs.com`
- **Authentication**: Public API (no authentication required for basic searches)
- **Rate Limiting**: 1 second delay between requests
- **User Agent**: Required by Discogs API

### Endpoints Used

- `GET /database/search` - Search releases, masters, artists, and labels
- `GET /releases/{id}` - Get detailed release information
- `GET /masters/{id}` - Get master release information

## 🎯 Key Features Explained

### Search with Debouncing

The search input uses a 300ms debounce delay to prevent excessive API calls while the user is typing. This reduces API usage by 80-90% during active typing.

### React Query Caching

- **Search results**: Cached for 5 minutes
- **Release details**: Cached for 10 minutes
- Automatic background refetching
- Request deduplication

### Local Storage

- **Saved Items**: Persisted using AsyncStorage
- **Search History**: Last 10 searches tracked
- Data survives app restarts

### Error Handling

- Loading states for all async operations
- Error boundaries to catch JavaScript errors
- User-friendly error messages
- Empty states with helpful guidance

## 🧪 Testing

Run tests with:

```bash
npm test
# or
yarn test
```

## 🧹 Code Quality

### Linting

```bash
npm run lint
# or
yarn lint
```

### Type Checking

TypeScript is configured to check types during development. Ensure your IDE is configured to show TypeScript errors.

## 📱 Platform-Specific Notes

### iOS
- Requires CocoaPods for native dependencies
- Minimum iOS version: As specified in Podfile
- Uses native stack navigation with iOS-specific styling

### Android
- Uses Gradle for build management
- Minimum SDK version: As specified in `android/app/build.gradle`
- Vector icons are automatically linked via `fonts.gradle`

## 🔧 Configuration

### Environment Variables

No environment variables are required. The app uses the public Discogs API.

### Customization

Key configuration values can be modified in `src/constants/config.ts`:
- API timeout and rate limiting
- Cache durations
- Debounce delays
- Color scheme
- Spacing and typography

## 🐛 Troubleshooting

### iOS Build Issues

If you encounter CocoaPods issues:

```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

### Android Build Issues

If you encounter duplicate resource errors:

```bash
cd android
./gradlew clean
cd ..
```

### Metro Bundler Issues

Clear Metro cache:

```bash
npm start -- --reset-cache
```




