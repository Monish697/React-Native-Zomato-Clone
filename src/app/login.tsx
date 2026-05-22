import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "expo-router";
import { useTheme } from "../context/ThemeContext";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={styles.title}>ChatPatar</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.subtitle, { color: colors.text }]}>India's #1 Spicy Food App</Text>
        
        <TouchableOpacity style={styles.button} onPress={() => signIn()}>
          <Text style={styles.buttonText}>Log in or Sign up</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.onboardingButton} 
          onPress={() => router.push("/onboarding")}
        >
          <Text style={[styles.onboardingText, { color: colors.primary }]}>View Onboarding First</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flex: 0.4,
    backgroundColor: "#E23744",
    alignItems: "center",
    justifyContent: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 50,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#fff",
  },
  content: {
    flex: 0.6,
    padding: 20,
    justifyContent: "center",
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#E23744",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  onboardingButton: {
    marginTop: 20,
    alignItems: "center",
  },
  onboardingText: {
    fontSize: 16,
    textDecorationLine: "underline",
  }
});
