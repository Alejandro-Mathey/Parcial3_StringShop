import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function OffersScreen({ darkMode }) {
  return (
    <View style={[styles.container, darkMode && { backgroundColor: "#121212" }]}>
      <Text style={[styles.title, darkMode && { color: "#fff" }]}>Ofertas</Text>
      <Text style={[styles.text, darkMode && { color: "#d1d1d1" }]}>Productos en oferta especial.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111",
  },
  text: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
  },
});