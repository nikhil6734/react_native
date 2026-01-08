# React Native Navigation App

A fully functional React Native application using Expo with Bottom Tab Navigation and Drawer Navigation.

## ✨ Features

- ✅ Bottom Tab Navigation with 4 screens
- ✅ Drawer Navigation wrapping Bottom Tabs
- ✅ Four screens: Home, Profile, Notifications, Settings
- ✅ Smooth navigation transitions
- ✅ Clean and modern UI
- ✅ Fully functional navigation between screens
- ✅ Custom drawer menu with icons

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) app on your mobile device (for testing)

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd react-native
```

2. Install dependencies:
```bash
npm install
```

3. Start the Expo development server:
```bash
npx expo start
```

### Running the App

Once the development server is running, you can:

- **Mobile Device**: Scan the QR code with Expo Go app (iOS/Android)
- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Web Browser**: Press `w` in the terminal

## 📁 Project Structure

```
react-native/
├── screens/              # Screen components
│   ├── HomeScreen.js
│   ├── ProfileScreen.js
│   ├── NotificationsScreen.js
│   └── SettingsScreen.js
├── navigation/           # Navigation configuration
│   ├── BottomTabNavigator.js
│   └── DrawerNavigator.js
├── App.js                # Main app component
├── package.json          # Dependencies and scripts
├── app.json              # Expo configuration
├── babel.config.js       # Babel configuration
└── README.md            # This file
```

## Navigation Structure

- **Drawer Navigator** (outermost)
  - Main Tabs (Bottom Tab Navigator)
  - Home (direct link)
  - Profile (direct link)
  - Notifications (direct link)
  - Settings (direct link)

- **Bottom Tab Navigator** (wrapped by Drawer)
  - Home
  - Profile
  - Notifications
  - Settings

## 🛠️ Tech Stack

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
  - `@react-navigation/native` - Core navigation
  - `@react-navigation/bottom-tabs` - Bottom tab navigation
  - `@react-navigation/drawer` - Drawer navigation
  - `@react-navigation/native-stack` - Stack navigation

## 📱 Screenshots

_Add screenshots of your app here_

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/react-native-navigation-app/issues).

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- React Navigation team for the excellent navigation library
- Expo team for the amazing development platform

