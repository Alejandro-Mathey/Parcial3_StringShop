import React from "react";
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from "react-native";

export default function SettingsScreen({ darkMode, setDarkMode }) {
  const handleTranslate = () => {
    Alert.alert("Traducir", "Función de traducción próximamente disponible.");
  };

  const handleHelp = () => {
    Alert.alert("Ayuda", "Para soporte, contacta a soporte@stringshop.com");
  };

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.title, darkMode && styles.darkText]}>Configuración</Text>

      <View style={[styles.option, darkMode && styles.darkOption]}>
        <Text style={[styles.optionText, darkMode && styles.darkText]}>Modo Oscuro</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: "#767577", true: "#FFD369" }}
          thumbColor={darkMode ? "#FFD369" : "#f4f3f4"}
        />
      </View>

      <TouchableOpacity style={[styles.button, darkMode && styles.darkButton]} onPress={handleTranslate}>
        <Text style={[styles.buttonText, darkMode && styles.darkButtonText]}>Traducir App</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, darkMode && styles.darkButton]} onPress={handleHelp}>
        <Text style={[styles.buttonText, darkMode && styles.darkButtonText]}>Ayuda</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, darkMode && styles.darkButton]} onPress={() => Alert.alert("Acerca de", "StringShop v1.0")}>
        <Text style={[styles.buttonText, darkMode && styles.darkButtonText]}>Acerca de</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 30,
  },
  darkText: {
    color: "#fff",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
  },
  optionText: {
    fontSize: 18,
    color: "#111",
  },
  button: {
    backgroundColor: "#111",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  darkOption: {
    backgroundColor: "#1f1f1f",
  },
  darkButton: {
    backgroundColor: "#dfa829",
  },
  darkButtonText: {
    color: "#fff",
  },
});