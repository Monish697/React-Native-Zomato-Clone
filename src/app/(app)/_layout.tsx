import { Drawer } from "expo-router/drawer";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

function CustomDrawerContent(props: any) {
  const { signOut } = useAuth();
  const { colors } = useTheme();

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1, backgroundColor: colors.drawerBackground }}>
      <View style={[styles.header, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={styles.avatarText}>M</Text>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>Monish</Text>
        <Text style={[styles.email, { color: colors.textSecondary }]}>monish@example.com</Text>
      </View>
      
      <View style={{ flex: 1, paddingTop: 10 }}>
        <DrawerItemList {...props} />
      </View>

      <TouchableOpacity style={[styles.logoutButton, { borderTopColor: colors.border }]} onPress={signOut}>
        <Text style={[styles.logoutText, { color: colors.primary }]}>Logout</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

export default function AppLayout() {
  const { colors } = useTheme();

  return (
    <Drawer 
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.text,
        drawerStyle: {
          backgroundColor: colors.drawerBackground,
        }
      }}
    >
      <Drawer.Screen 
        name="(tabs)" 
        options={{ 
          drawerLabel: "Home", 
          title: "ChatPatar",
        }} 
      />
      <Drawer.Screen 
        name="my-orders" 
        options={{ 
          drawerLabel: "My Orders", 
          title: "My Orders",
          headerShown: true,
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.headerBackground },
        }} 
      />
      <Drawer.Screen 
        name="settings" 
        options={{ 
          drawerLabel: "Settings", 
          title: "Settings",
          headerShown: true,
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.headerBackground },
        }} 
      />
      <Drawer.Screen 
        name="help" 
        options={{ 
          drawerLabel: "Help & Support", 
          title: "Help & Support",
          headerShown: true,
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.headerBackground },
        }} 
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    borderBottomWidth: 1,
    alignItems: "center",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarText: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  email: {
    fontSize: 14,
  },
  logoutButton: {
    padding: 20,
    borderTopWidth: 1,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
