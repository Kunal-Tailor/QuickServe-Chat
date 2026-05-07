# ⚡ QuickServe Chat

> A real-time, on-demand home-services marketplace built with **React Native (Expo)** and **Firebase**. Customers post service requests, nearby providers send live quotes, and both parties communicate through an integrated WhatsApp-style chat — all in one app.

---

## 📑 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Screens & User Flows](#screens--user-flows)
- [Firebase Data Model](#firebase-data-model)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the App](#running-the-app)
- [Demo Accounts](#demo-accounts)
- [Building for Production](#building-for-production)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**QuickServe Chat** connects **Customers** who need home services (plumbing, electrical, cleaning, etc.) with **Service Providers** who can fulfil those jobs — in real time.

The complete lifecycle of a service request flows through the app:

```
Post Job → Receive Quotes → Accept & Chat → Track Progress → Complete & Rate
```

---

## Key Features

### 🏠 Customer Side
| Feature | Description |
|---|---|
| **Post a Job** | Select a service category, set budget via slider, attach an image, and auto-detect location |
| **Live Job Feed** | Real-time list of your active, completed, and cancelled jobs |
| **View Provider Quotes** | See incoming quotes from providers with price, message, and estimated time |
| **Accept & Chat** | Accept a quote to automatically open a chat thread with the provider |
| **Real-Time Messaging** | Send text, images (via gallery), and share live GPS location |
| **Job Status Tracking** | Visual stepper showing `pending → accepted → in_progress → completed` |
| **Ratings & Reviews** | Star-based rating with written review after job completion |
| **Unread Badges** | Real-time notification badges for unread chat messages |
| **Profile Management** | Edit name, phone, and profile photo |

### 🔧 Provider Side
| Feature | Description |
|---|---|
| **Provider Dashboard** | Live feed of matching jobs filtered by the provider's selected skill categories |
| **Online / Offline Toggle** | Switch availability status; persisted in Firestore in real time |
| **Send Quotes** | Submit a price, message, and estimated completion time for any posted job |
| **My Jobs** | Segmented view of active vs. completed jobs with earning badges |
| **Earnings Dashboard** | Weekly and monthly earnings summary with bar-chart visualization |
| **Profile & Skills** | Editable profile with selectable service category chips |
| **Chat with Customers** | Full messaging with image sharing and location sharing |

### 🔐 Authentication
| Feature | Description |
|---|---|
| **Email / Password Auth** | Firebase Auth with persistent sessions via AsyncStorage |
| **Role-Based Routing** | Automatic navigation split — Customers and Providers see entirely different tab bars |
| **Forgot Password** | Firebase password-reset email flow |
| **Onboarding Slides** | Three-slide intro carousel for first-time users |
| **Demo Mode** | One-tap demo login for both Customer and Provider roles (auto-creates accounts) |

### ⚡ Real-Time
| Feature | Description |
|---|---|
| **Firestore Listeners** | All data (jobs, quotes, chats, messages) updates in real time via `onSnapshot` |
| **Typing Indicator** | Visual typing animation in chat |
| **Unread Count Sync** | Per-role unread counters updated atomically with `increment()` |
| **Push Notifications** | Expo push-token registration and notification tap deep-linking |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React Native 0.74 via Expo SDK 51 |
| **Navigation** | React Navigation 6 (Native Stack + Bottom Tabs) |
| **Backend / BaaS** | Firebase 10 (Auth, Firestore, Storage) |
| **State Management** | React Context API (`AuthContext`) |
| **Real-Time Data** | Firestore `onSnapshot` listeners + custom `useRealtime` hook |
| **Location** | `expo-location` (foreground permissions) |
| **Camera / Gallery** | `expo-image-picker` |
| **Notifications** | `expo-notifications` + `expo-device` |
| **Charts** | `react-native-chart-kit` + `react-native-svg` |
| **Maps** | `react-native-maps` |
| **Animations** | `react-native-reanimated` |
| **Date Utils** | `date-fns` |
| **Persistence** | `@react-native-async-storage/async-storage` |

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                      App.js                         │
│         AuthProvider  →  RootNavigator              │
├────────────────────┬────────────────────────────────┤
│   Auth Navigator   │   Role-Based Navigator         │
│  ┌──────────────┐  │  ┌────────────┐ ┌────────────┐│
│  │ Onboarding   │  │  │ Customer   │ │ Provider   ││
│  │ Login        │  │  │ Tabs       │ │ Tabs       ││
│  │ Signup       │  │  │ ─ Home     │ │ ─ Home     ││
│  │ ForgotPass   │  │  │ ─ Jobs     │ │ ─ Jobs     ││
│  └──────────────┘  │  │ ─ Chats    │ │ ─ Earnings ││
│                    │  │ ─ Profile  │ │ ─ Profile  ││
│                    │  └────────────┘ └────────────┘│
│                    │                                │
│                    │  Shared Modals / Screens:      │
│                    │  PostJob, SendQuote, Chat,     │
│                    │  Rating, ProviderProfileView   │
├────────────────────┴────────────────────────────────┤
│              Firebase Services Layer                │
│   firebase.js │ firebaseService.js │ notification   │
├─────────────────────────────────────────────────────┤
│                 Firebase Cloud                      │
│   Auth  │  Firestore  │  Storage                    │
└─────────────────────────────────────────────────────┘
```

---

## Project Structure

```
quickserve-chat/
├── App.js                          # Entry point — wraps app in AuthProvider
├── app.json                        # Expo config (permissions, plugins)
├── app.config.js                   # Dynamic config — injects env vars into expo
├── eas.json                        # EAS Build profiles
├── .env.example                    # Template for required environment variables
├── package.json
│
└── src/
    ├── components/                 # Reusable UI components
    │   ├── Button.js               #   Primary / Secondary / Danger button
    │   ├── ChatBubble.js           #   WhatsApp-style message bubble
    │   ├── EmptyState.js           #   Empty list placeholder
    │   ├── Input.js                #   Labeled text input
    │   ├── JobCard.js              #   Job summary card
    │   ├── JobStatusStepper.js     #   Visual status progress bar
    │   ├── LoadingSpinner.js       #   Activity indicator wrapper
    │   ├── NotificationBadge.js    #   Unread count badge
    │   ├── OnlineIndicator.js      #   Green / grey online dot
    │   ├── ProviderCard.js         #   Quote card with Accept/Chat actions
    │   ├── StarRating.js           #   Tappable 5-star rating
    │   ├── StatusBar.js            #   Custom status bar
    │   └── TypingIndicator.js      #   Animated "typing…" dots
    │
    ├── constants/
    │   ├── colors.js               #   App color palette (primary, accent, etc.)
    │   └── typography.js           #   Font sizes and weights
    │
    ├── context/
    │   └── AuthContext.js          #   Auth state, login/signup/logout, profile
    │
    ├── hooks/
    │   └── useRealtime.js          #   Generic Firestore onSnapshot hook
    │
    ├── navigation/
    │   ├── AuthNavigator.js        #   Onboarding → Login → Signup → ForgotPass
    │   ├── CustomerNavigator.js    #   Bottom tabs: Home, Jobs, Chats, Profile
    │   ├── ProviderNavigator.js    #   Bottom tabs: Home, Jobs, Earnings, Profile
    │   └── RootNavigator.js        #   Splash → Auth or Customer/Provider stack
    │
    ├── screens/
    │   ├── auth/
    │   │   ├── SplashScreen.js     #   Loading spinner while auth state resolves
    │   │   ├── OnboardingScreen.js #   Three-slide intro carousel
    │   │   ├── LoginScreen.js      #   Email/password login + demo accounts
    │   │   ├── SignupScreen.js     #   Full registration with role picker
    │   │   └── ForgotPasswordScreen.js
    │   │
    │   ├── customer/
    │   │   ├── CustomerHomeScreen.js      # Welcome header, Post Job CTA, active jobs
    │   │   ├── PostJobScreen.js           # Category chips, budget slider, image attach
    │   │   ├── CustomerBookingsScreen.js  # Tabbed: Active / Completed / Cancelled
    │   │   ├── JobResponsesScreen.js      # List of provider quotes with Accept action
    │   │   └── CustomerProfileScreen.js   # Edit profile, avatar, logout
    │   │
    │   ├── provider/
    │   │   ├── ProviderHomeScreen.js       # Online toggle, live job feed, earnings
    │   │   ├── ProviderJobsScreen.js       # Segmented: Active / Completed
    │   │   ├── SendQuoteScreen.js          # Quote form (price, message, ETA)
    │   │   ├── ProviderChatScreen.js       # Chat with customer
    │   │   ├── ProviderEarningsScreen.js   # Bar chart, weekly/monthly totals
    │   │   └── ProviderProfileScreen.js    # Skills, bio, availability, logout
    │   │
    │   └── shared/
    │       ├── ChatScreen.js              # Full chat: text, images, location, stepper
    │       ├── ChatsListScreen.js         # All chat threads with unread badges
    │       ├── RatingScreen.js            # Star rating + review submission
    │       └── ProviderProfileViewScreen.js
    │
    ├── services/
    │   ├── firebase.js             #   Firebase app init, auth with AsyncStorage
    │   ├── firebaseService.js      #   All Firestore CRUD (jobs, quotes, chats, etc.)
    │   └── notificationService.js  #   Push token registration + tap handler
    │
    └── utils/
        └── helpers.js              #   formatTimeAgo, toKm, validateEmail
```

---

## Screens & User Flows

### Authentication Flow
```
Onboarding (3 slides) → Login / Signup → Role Detection → Dashboard
```
- **Splash Screen** — Shows loading spinner while Firebase auth state resolves.
- **Onboarding** — Three swipeable intro slides explaining the app.
- **Login** — Email/password authentication with one-tap demo account shortcuts.
- **Signup** — Full form with profile image picker and Customer/Provider role selector chip.
- **Forgot Password** — Sends Firebase password-reset email.

### Customer Flow
```
Home → Post Job → View Quotes → Accept Quote → Chat → Complete → Rate
```
1. **Home** — Personalized greeting, unread badge, "Post a Job" CTA, list of active requests.
2. **Post Job** — Pick category (6 types), set title/description, adjust budget slider ($50–$2000), choose urgency, attach image, auto-detect GPS location.
3. **Job Responses** — Real-time list of incoming provider quotes with price, message, and "Accept" action.
4. **Chat** — WhatsApp-style bubbles with job status stepper, image sharing, GPS location sharing, and "Mark Complete" action.
5. **Bookings** — Filter jobs by Active / Completed / Cancelled tabs.
6. **Rating** — Star rating (1–5) with written review, auto-updates provider's average rating.
7. **Profile** — Edit name, phone, profile photo; logout.

### Provider Flow
```
Dashboard → View Job → Send Quote → Chat → Complete → Receive Rating
```
1. **Dashboard** — Online/offline toggle, daily earnings, real-time feed of jobs matching the provider's skills.
2. **Send Quote** — View job details, submit price + message + estimated time.
3. **My Jobs** — Segmented Active / Completed with quick navigation to chat.
4. **Earnings** — Bar chart (Mon–Fri) + weekly/monthly summaries + withdraw button (UI).
5. **Chat** — Full messaging with customer including image and location sharing.
6. **Profile** — Edit name, phone, bio, toggle service category skills, set availability.

---

## Firebase Data Model

### Firestore Collections

#### `users`
```
users/{userId}
├── name: string
├── email: string
├── phone: string
├── role: "customer" | "provider"
├── photoURL: string
├── rating: number
├── totalReviews: number
├── isOnline: boolean
├── location: { lat, lng } | null
├── skills: string[]               // providers only
├── bio: string                    // providers only
├── expoPushToken: string | null
├── createdAt: Timestamp
└── updatedAt: Timestamp
```

#### `jobs`
```
jobs/{jobId}
├── customerId: string
├── title: string
├── description: string
├── category: string               // "Plumber", "Electrician", etc.
├── budgetMin: number
├── budgetMax: number
├── urgency: "Urgent" | "Today" | "This Week"
├── imageURL: string
├── location: { lat, lng }
├── status: "pending" | "accepted" | "in_progress" | "completed" | "cancelled"
├── providerId: string | null      // set when quote accepted
├── chatId: string | null          // set when quote accepted
├── createdAt: Timestamp
└── updatedAt: Timestamp
```

#### `quotes`
```
quotes/{quoteId}
├── jobId: string
├── providerId: string
├── price: number
├── message: string
├── estimatedTime: string
├── status: "pending" | "accepted" | "rejected"
└── createdAt: Timestamp
```

#### `chats`
```
chats/{chatId}                      // chatId = "{jobId}_{customerId}_{providerId}"
├── jobId: string
├── customerId: string
├── providerId: string
├── status: string
├── lastMessage: string
├── lastMessageTime: Timestamp
├── unreadCountCustomer: number
└── unreadCountProvider: number
```

#### `messages`
```
messages/{chatId}/messages/{messageId}
├── senderId: string
├── text: string
├── type: "text" | "image" | "location"
├── imageURL: string
├── location: { latitude, longitude } | null
├── isRead: boolean
└── timestamp: Timestamp
```

#### `reviews`
```
reviews/{reviewId}
├── jobId: string
├── reviewerId: string
├── revieweeId: string
├── rating: number (1-5)
├── comment: string
└── createdAt: Timestamp
```

### Required Firestore Indexes

Create the following composite indexes in the Firebase Console:

| Collection | Fields | Order |
|---|---|---|
| `jobs` | `category` (ASC), `status` (ASC), `createdAt` (DESC) | — |
| `jobs` | `customerId` (ASC) | — |
| `jobs` | `providerId` (ASC) | — |
| `quotes` | `jobId` (ASC) | — |
| `chats` | `customerId` (ASC) | — |
| `chats` | `providerId` (ASC) | — |
| `reviews` | `revieweeId` (ASC) | — |
| `messages/{chatId}/messages` | `timestamp` (ASC) | — |

### Firebase Storage

```
jobs/{timestamp}-{filename}         # Job attachment images
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** or **yarn**
- **Expo CLI** — `npm install -g expo-cli` (or use `npx expo`)
- **Firebase Project** — [Create one here](https://console.firebase.google.com/)
- **Expo Go** app on your iOS/Android device (for development)

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/quickserve-chat.git
cd quickserve-chat
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Firebase

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable the following services:
   - **Authentication** → Email/Password sign-in method
   - **Cloud Firestore** → Start in test mode (or set up security rules)
   - **Storage** → Start in test mode
4. Go to **Project Settings → General → Your Apps** → Add a **Web app**
5. Copy the Firebase config values

### 4. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your Firebase config:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_FIREBASE_API_KEY` | Firebase Web API key |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket URL |
| `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase Cloud Messaging sender ID |
| `EXPO_PUBLIC_FIREBASE_APP_ID` | Firebase app ID |

---

## Running the App

### Development (Expo Go)

```bash
# Start the Expo dev server
npx expo start

# Or with specific platform
npx expo start --ios
npx expo start --android
npx expo start --web
```

Scan the QR code with the **Expo Go** app on your device.

### Development Build (Native)

```bash
# iOS (requires macOS + Xcode)
npx expo run:ios

# Android (requires Android Studio)
npx expo run:android
```

---

## Demo Accounts

The app includes built-in demo accounts for quick testing. On the **Login Screen**, tap either demo button:

| Role | Email | Password |
|---|---|---|
| **Customer** | `customer.demo@quickserve.app` | `Demo1234` |
| **Provider** | `provider.demo@quickserve.app` | `Demo1234` |

> **Note:** Demo accounts are auto-created in Firebase Auth and Firestore on first use. No manual setup required.

---

## Building for Production

This project uses **EAS Build** for production builds.

### Configure EAS

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build

```bash
# iOS
eas build --platform ios --profile production

# Android
eas build --platform android --profile production

# Both
eas build --platform all --profile production
```

### Build Profiles (eas.json)

| Profile | Description |
|---|---|
| `development` | Internal distribution with dev client |
| `preview` | Internal distribution for testing |
| `production` | Production build with auto-incrementing version |

---

## Firestore Security Rules (Recommended)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    match /jobs/{jobId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }

    match /quotes/{quoteId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }

    match /chats/{chatId} {
      allow read, write: if request.auth != null;
    }

    match /messages/{chatId}/messages/{messageId} {
      allow read, write: if request.auth != null;
    }

    match /reviews/{reviewId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
    }
  }
}
```

---

## App Permissions

| Permission | Platform | Purpose |
|---|---|---|
| `ACCESS_FINE_LOCATION` | Android | Match nearby providers, share location in chat |
| `ACCESS_COARSE_LOCATION` | Android | Approximate location fallback |
| `POST_NOTIFICATIONS` | Android | Push notification delivery |
| `CAMERA` | Android | Profile & job photos |
| `NSLocationWhenInUseUsageDescription` | iOS | Location for provider matching |
| `NSCameraUsageDescription` | iOS | Camera for profile and job photos |
| `NSPhotoLibraryUsageDescription` | iOS | Photo library for profile and job images |

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ using React Native & Firebase
</p>
