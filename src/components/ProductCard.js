import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({
  name,
  price,
  image,
  navigation,
  description,
  isFavorite,
  onToggleFavorite,
  darkMode,
}) {
  return (
    <TouchableOpacity
      style={[styles.card, darkMode && { backgroundColor: "#1f1f1f" }]}
      onPress={() =>
        navigation.navigate("ProductDetail", {
          name: name,
          price: price,
          image: image,
          description: description,
        })
      }
    >
      <Image source={{ uri: image }} style={styles.image} />
      <TouchableOpacity
        style={[styles.favoriteButton, darkMode && { backgroundColor: "rgba(31, 31, 31, 0.8)" }]}
        onPress={onToggleFavorite}
      >
        <Text style={styles.favoriteIcon}>{isFavorite ? "❤️" : "🤍"}</Text>
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <Text style={[styles.productName, darkMode && { color: "#fff" }]}>{name}</Text>
        <Text style={[styles.productPrice, darkMode && { color: "#d1d1d1" }]}>${price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  image: {
    width: "100%",
    height: 180,
  },
  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    borderRadius: 20,
    padding: 5,
  },
  favoriteIcon: {
    fontSize: 20,
  },
  infoContainer: {
    padding: 14,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
    marginTop: 4,
  },
});
