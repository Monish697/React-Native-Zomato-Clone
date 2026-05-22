import React, { useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, Stack, useRouter, useNavigation, useFocusEffect } from "expo-router";
import { useCart } from "../../../../../context/CartContext";
import { useTheme } from "../../../../../context/ThemeContext";

export default function RestaurantDetailScreen() {
  const { id, name, price } = useLocalSearchParams();
  const { addToCart } = useCart();
  const router = useRouter();
  const navigation = useNavigation();
  const { colors } = useTheme();

  useFocusEffect(
    useCallback(() => {
      // Hide the bottom tab bar
      const parent = navigation.getParent();
      if (parent) {
        parent.setOptions({ tabBarStyle: { display: "none" } });
      }
      return () => {
        // Show the bottom tab bar
        if (parent) {
          parent.setOptions({ 
            tabBarStyle: { 
              display: "flex", 
              backgroundColor: colors.headerBackground,
              borderTopColor: colors.border
            } 
          });
        }
      };
    }, [navigation, colors])
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen 
        options={{
          title: (name as string) || "Restaurant",
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
          headerBackTitle: "Back",
        }} 
      />
      
      <View style={[styles.imagePlaceholder, { backgroundColor: colors.border }]}>
        <Text style={styles.emoji}>🏪</Text>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{name}</Text>
        <Text style={[styles.price, { color: colors.textSecondary }]}>{price} • High Quality Food</Text>

        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]} 
          onPress={() => {
            addToCart({
              id: id as string,
              name: name as string || "Restaurant",
              price: price as string || "$",
            });
            router.push("/(app)/(tabs)/home/cart");
          }}
        >
          <Text style={styles.addButtonText}>Add to Cart & View Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imagePlaceholder: {
    height: 200,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 80,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
  },
  price: {
    fontSize: 18,
    marginBottom: 30,
  },
  addButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
