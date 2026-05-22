import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";
import { RESTAURANTS } from "../../../../data/restaurants";
import { useTheme } from "../../../../context/ThemeContext";

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.text }]}
      onPress={() => {
        router.push({
          pathname: "/(app)/(tabs)/home/restaurant/[id]",
          params: { id: item.id, name: item.name, price: item.price }
        });
      }}
    >
      <View style={[styles.imagePlaceholder, { backgroundColor: colors.border }]}>
        <Text style={styles.emoji}>🍽️</Text>
      </View>
      <View style={styles.cardInfo}>
        <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
        <Text style={[styles.price, { color: colors.textSecondary }]}>{item.price} • Delivery: 30 min</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={RESTAURANTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imagePlaceholder: {
    height: 150,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 50,
  },
  cardInfo: {
    padding: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  price: {
    fontSize: 14,
  },
});
