import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";

export default function FavoritesScreen({ navigation, favorites, setFavorites, darkMode }) {
  return (
    <View style={[styles.container, darkMode && { backgroundColor: "#121212" }]}>
      <Text style={[styles.title, darkMode && { color: "#fff" }]}>Favoritos</Text>
      {favorites.length === 0 ? (
        <Text style={[styles.text, darkMode && { color: "#d1d1d1" }]}>No tienes productos favoritos aún.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard
              name={item.name}
              price={item.price}
              image={item.image}
              navigation={navigation}
              description={item.description}
              isFavorite={true}
              onToggleFavorite={() => setFavorites(favorites.filter(fav => fav.id !== item.id))}
              darkMode={darkMode}
            />
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111",
    textAlign: "center",
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 50,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});