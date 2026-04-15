import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";

export default function ProductDetailScreen({ route, cart, setCart, favorites, setFavorites, darkMode }) {
  const { name, price, image, description } = route.params || {};
  const [showToast, setShowToast] = useState(false);
  const toastAnim = useRef(new Animated.Value(0)).current;

  // 🔒 Validación para evitar pantalla blanca
  if (!route.params) {
    return (
      <View style={styles.center}>
        <Text>No hay información del producto</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, darkMode && { backgroundColor: "#121212" }]}>
      <View style={[styles.imageContainer, darkMode && { backgroundColor: "#1f1f1f" }]}>
        <Image
          source={{
            uri: image || "https://picsum.photos/300",
          }}
          style={styles.image}
          resizeMode="contain"
        />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => {
            const product = { id: route.params.id || name, name, price, image, description };
            if (favorites.some(fav => fav.id === product.id)) {
              setFavorites(favorites.filter(fav => fav.id !== product.id));
            } else {
              setFavorites([...favorites, product]);
            }
          }}
        >
          <Text style={styles.favoriteIcon}>
            {favorites.some(fav => fav.id === (route.params.id || name)) ? "❤️" : "🤍"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={[styles.name, darkMode && { color: "#fff" }]}>{name}</Text>

        <Text style={[styles.price, darkMode && { color: "#FFD369" }]}>${price}</Text>

        <View style={[styles.descriptionBox, darkMode && { backgroundColor: "#1f1f1f" }]}>
          <Text style={[styles.descriptionTitle, darkMode && { color: "#FFD369" }]}>Descripción</Text>
          <Text style={[styles.description, darkMode && { color: "#d1d1d1" }]}>{description}</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, darkMode && { backgroundColor: "#FFD369" }]}
          activeOpacity={0.8}
          onPress={() => {
            const isInCart = cart.some((item) => item.name === name);
            if (isInCart) {
              alert("Este producto ya está en el carrito");
              return;
            }

            const newProduct = { name, price, image, description };
            setCart([...cart, newProduct]);
            setShowToast(true);
            Animated.sequence([
              Animated.timing(toastAnim, {
                toValue: 1,
                duration: 250,
                useNativeDriver: true,
              }),
              Animated.delay(800),
              Animated.timing(toastAnim, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
              }),
            ]).start(() => setShowToast(false));
          }}
        >
          <Text style={[styles.buttonText, darkMode && { color: "#111" }]}>Agregar al carrito</Text>
        </TouchableOpacity>

        <Animated.View
          style={[
            styles.toast,
            {
              opacity: toastAnim,
              transform: [
                {
                  scale: toastAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.95, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.toastText}>Producto agregado al carrito</Text>
        </Animated.View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  imageContainer: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
  },

  image: {
    width: "100%",
    height: "100%",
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
    padding: 20,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111",
  },

  price: {
    fontSize: 22,
    color: "#2ecc71",
    marginTop: 10,
    fontWeight: "600",
  },

  descriptionBox: {
    marginTop: 20,
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },

  descriptionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2a2a2a",
  },

  description: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  toast: {
    position: "absolute",
    bottom: 26,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.85)",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },

  toastText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
});