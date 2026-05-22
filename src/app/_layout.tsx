import { Slot, useRouter, useSegments } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

function RootLayoutNav() {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === "(app)";
    const isOnboarding = segments[0] === "onboarding";

    if (!session && !isOnboarding) {
      // If not logged in, go to login. 
      // But if we are in onboarding, let the user stay.
      if (segments[0] !== "login" && !isOnboarding) {
        router.replace("/login");
      }
    } else if (session) {
      // If logged in and in login screen, go to app
      if (segments[0] === "login" || segments[0] === "onboarding") {
        router.replace("/(app)/(tabs)/home");
      } else if (!inAuthGroup) {
        // Just as a fallback
        router.replace("/(app)/(tabs)/home");
      }
    }
  }, [session, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#E23744" />
      </View>
    );
  }

  return <Slot />;
}

import { CartProvider } from "../context/CartContext";
import { ThemeProvider } from "../context/ThemeContext";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <RootLayoutNav />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
