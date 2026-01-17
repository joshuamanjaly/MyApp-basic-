import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen() {
  const { logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logout(); // DO NOT navigate manually
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ProTrader!</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f14", justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, color: "#fff", marginBottom: 30 },
  button: { backgroundColor: "#d32f2f", padding: 14, borderRadius: 8 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
