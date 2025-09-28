# MyProject Mobile

React Native mobile application for the MyProject.

## Features

- Cross-platform mobile app (iOS & Android)
- Modern UI with React Native Paper
- Navigation with React Navigation
- TypeScript support
- API integration with FastAPI backend
- Search and filtering functionality
- Pull-to-refresh
- Responsive design

## Prerequisites

- Node.js 16+
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. For iOS (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

3. Start Metro bundler:
   ```bash
   npm start
   ```

4. Run the app:
   ```bash
   # Android
   npm run android
   
   # iOS
   npm run ios
   ```

## Project Structure

```
src/
├── screens/           # App screens
│   ├── HomeScreen.tsx
│   ├── ItemsScreen.tsx
│   ├── ItemDetailScreen.tsx
│   └── ProfileScreen.tsx
└── theme/            # App theme
    └── theme.ts
```

## Configuration

Update the API base URL in the screens if your backend is running on a different host/port.

## Building

### Android
```bash
npm run build:android
```

### iOS
```bash
npm run build:ios
```

## Testing

```bash
npm test
```

## Linting

```bash
npm run lint
```


