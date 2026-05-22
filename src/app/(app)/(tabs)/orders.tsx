import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useCart } from "../../../context/CartContext";
import { useRouter } from "expo-router";
import { useTheme } from "../../../context/ThemeContext";

export default function OrdersScreen() {
  const { items, cartCount } = useCart();
  const router = useRouter();
  const { colors } = useTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.primary }]}>Pending Orders</Text>
      
      {cartCount > 0 ? (
        <>
          <Text style={[styles.subtext, { color: colors.textSecondary }]}>You have {cartCount} items pending in your cart.</Text>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            style={styles.list}
            renderItem={({ item }) => (
              <View style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.text }]}>
                <View>
                  <Text style={[styles.itemName, { color: colors.text }]}>{item.name}</Text>
                  <Text style={[styles.itemDetails, { color: colors.textSecondary }]}>Qty: {item.quantity}</Text>
                </View>
                <Text style={[styles.itemPrice, { color: colors.primary }]}>{item.price}</Text>
              </View>
            )}
          />
          <TouchableOpacity 
            style={[styles.checkoutButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push("/(app)/(tabs)/home/cart")}
          >
            <Text style={styles.buttonText}>Go to Cart</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emoji}>📝</Text>
          <Text style={[styles.subtext, { color: colors.textSecondary }]}>No pending orders right now.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtext: {
    fontSize: 16,
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  card: {
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  itemDetails: {
    fontSize: 14,
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  checkoutButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
