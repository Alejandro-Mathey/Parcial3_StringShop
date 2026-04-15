import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    const user = { name, email, password };

    await AsyncStorage.setItem(email, JSON.stringify(user));
    Alert.alert("Registrado");
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear cuenta</Text>

      <TextInput
        placeholder="Nombre"
        style={styles.input}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Correo"
        style={styles.input}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={register}>
        <Text style={styles.buttonText}>Registrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    padding: 20,
  },
  title: { fontSize: 28, color: "#FFD369", marginBottom: 20 },
  input: {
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
    alignItems: "center",
  },
  buttonText: { color: "#111", fontWeight: "bold" },
});
