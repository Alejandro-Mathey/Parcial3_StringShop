import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation, setIsLogged }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const user = await AsyncStorage.getItem(email);

    if (!user) {
      Alert.alert("Error", "Usuario no existe");
      return;
    }

    const parsed = JSON.parse(user);

    if (parsed.password === password) {
      await AsyncStorage.setItem("logged", "true");
      await AsyncStorage.setItem("currentUser", email);
      setIsLogged(true);
    } else {
      Alert.alert("Error", "Contraseña incorrecta");
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo.png")} style={styles.logo} />

      <Text style={styles.title}>GuitarStar</Text>
      <Text style={styles.subtitle}>Inicia sesión</Text>

      <TextInput
        placeholder="Correo"
        placeholderTextColor="#aaa"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Contraseña"
        placeholderTextColor="#aaa"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Crear cuenta</Text>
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
    padding: 20,
  },
  logo: { width: 120, height: 120 },
  title: { fontSize: 32, color: "#FFD369", fontWeight: "900" },
  subtitle: { color: "#aaa", marginBottom: 20 },
  input: {
    width: "100%",
    backgroundColor: "#1f1f1f",
    color: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#FFD369",
    padding: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  buttonText: { fontWeight: "bold", color: "#111" },
  link: { color: "#FFD369", marginTop: 15 },
});
