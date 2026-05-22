# ChatPatar 🌶️ 

**ChatPatar** is a feature-rich React Native application built with **Expo Router** (Expo 55). It is designed as a masterclass in modern React Navigation patterns, state management, and UI theming.

## Features
- **Global Drawer & Tabs**: Seamlessly combines a Root Drawer Navigator with a nested Bottom Tabs Navigator to provide a ubiquitous "Burger Menu" on every screen.
- **Dark Mode Engine**: A fully custom `ThemeContext` powered by `AsyncStorage` that dynamically toggles the entire app's color palette without requiring a reload.
- **Complex Nesting & Tab Hiding**: Uses advanced programmatic API approaches (`navigation.getParent()`) to dynamically hide the bottom tab bar when you enter deep screens (like Restaurant Details or the Cart).
- **Cart & Orders Management**: Built a global `CartContext` to hold item structures, updating Tab Badges in real time and feeding into the Pending Orders list.
- **Mock Auth Flow**: Implements an `AuthContext` to conditionally redirect unauthenticated users to a beautiful Login and Onboarding stack.


## Key Patterns Demonstrated

1. **Conditional Auth Routing**: Managed via `useSegments()` in the root layout to seamlessly transition users between the authenticated App Drawer and the unauthenticated Login/Onboarding Stack.
2. **Global Burger Menu**: By placing the `<Drawer>` navigator as the parent of the `<Tabs>` navigator, the drawer can be opened from any Tab via a custom `headerLeft` component.
3. **Dynamic Tab Bar Visibility**: React Navigation specifically recommends placing screens *outside* of tab navigators if they shouldn't display the tab bar. However, to demonstrate advanced programmatic control, this app *nests* the Restaurant and Cart screens deep inside the Home Tab Stack, but dynamically uses `useFocusEffect` and `navigation.getParent()?.setOptions({ tabBarStyle: { display: 'none' } })` to hide the tabs.
4. **Parameter Passing & Routing**: Heavily utilizes Expo Router's `router.push`, `router.replace`, and `router.dismissAll` while securely passing item details as URL parameters.
5. **Deep Linking**: The app is configured with the `chatpatar://` scheme. An explicit root redirect automatically shuttles incoming `chatpatar://restaurant/[id]` links into the deeply nested `/(app)/(tabs)/home/restaurant/[id]` structure.

## Running the App Locally

Ensure you have Node and `pnpm` installed.

```bash
# 1. Install dependencies
pnpm install

# 2. Start the Expo Server
pnpm start

# 3. Press 'a' to open on Android emulator, 'i' for iOS simulator, or scan the QR code with the Expo Go app.
```

