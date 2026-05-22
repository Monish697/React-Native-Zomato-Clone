import { Stack, useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const MenuButton = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity 
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      style={{ paddingLeft: 10, paddingRight: 10 }}
    >
      <Ionicons name="menu" size={28} color="#E23744" />
    </TouchableOpacity>
  );
};

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "ChatPatar", 
          headerTintColor: "#E23744",
          headerLeft: () => <MenuButton />
        }} 
      />
      <Stack.Screen 
        name="restaurant/[id]" 
        options={{
          title: "Restaurant",
        }} 
      />
      <Stack.Screen 
        name="cart" 
        options={{ title: "Your Cart", headerTintColor: "#E23744" }} 
      />
    </Stack>
  );
}
