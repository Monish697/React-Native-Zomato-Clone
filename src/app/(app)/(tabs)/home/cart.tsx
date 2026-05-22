import React, { useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useCart } from "../../../../context/CartContext";
import { useRouter, useNavigation, useFocusEffect, Stack } from "expo-router";
import { useTheme } from "../../../../context/ThemeContext";

export default function CartScreen() {
  const { items, cartCount, clearCart } = useCart();
  const router = useRouter();
  const navigation = useNavigation();
  const { colors } = useTheme();

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();
      if (parent) {
        parent.setOptions({ tabBarStyle: { display: "none" } });
      }
      return () => {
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
          headerStyle: { backgroundColor: colors.headerBackground },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontWeight: "bold" },
        }} 
      />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.primary }]}>Your ChatPatar Cart</Text>
        <Text style={[styles.count, { color: colors.textSecondary }]}>Items in cart: {cartCount}</Text>
        
        {cartCount > 0 ? (
          <>
            <FlatList
              data={items}
              keyExtractor={(item) => item.id}
              style={{ width: "100%", marginBottom: 20 }}
              renderItem={({ item }) => (
                <View style={[styles.itemRow, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.itemName, { color: colors.text }]}>{item.quantity}x {item.name}</Text>
                  <Text style={[styles.itemPrice, { color: colors.primary }]}>{item.price}</Text>
                </View>
              )}
            />
            <TouchableOpacity 
              style={[styles.checkoutButton, { backgroundColor: colors.primary }]} 
              onPress={() => {
                clearCart();
                router.dismissAll();
              }}
            >
              <Text style={styles.buttonText}>Checkout & Return Home</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emoji}>🥺</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Your cart is feeling empty!</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    alignItems: "center",
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  count: {
    fontSize: 16,
    marginBottom: 20,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "500",
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "500",
  },
  checkoutButton: {
    padding: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: "auto",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
