import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen({ setIsLogged }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const email = await AsyncStorage.getItem("currentUser");
    const data = await AsyncStorage.getItem(email);
    setUser(JSON.parse(data));
  };

  const logout = async () => {
    await AsyncStorage.removeItem("logged");
    setIsLogged(false);
  };

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <TouchableOpacity style={styles.button} onPress={logout}>
        <Text style={styles.buttonText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
  name: { color: "#FFD369", fontSize: 22 },
  email: { color: "#aaa", marginBottom: 20 },
  button: { backgroundColor: "#FFD369", padding: 14, borderRadius: 12 },
  buttonText: { color: "#111", fontWeight: "bold" },
});
