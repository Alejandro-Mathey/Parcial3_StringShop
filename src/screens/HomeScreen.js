import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Modal,
} from "react-native";

export default function HomeScreen({ navigation, cart, setCart, favorites, setFavorites, darkMode }) {
  const [showToast, setShowToast] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const toastAnim = useRef(new Animated.Value(0)).current;
  const featuredProducts = [
    {
      id: "1",
      name: "Guitarra Eléctrica",
      price: 499,
      image: "https://ss631.liverpool.com.mx/xl/1129409661.jpg",
      description: "Guitarra eléctrica de alta calidad con cuerpo de aliso, mástil de arce y pastillas humbucker para un sonido potente y versátil. Ideal para rock, blues y metal.",
    },
    {
      id: "2",
      name: "Batería Electrónica",
      price: 799,
      image: "https://i5.walmartimages.com/asr/c57069be-6faf-45bd-b1a6-1591a2a2e44d.4e300ebfd5081c4066ba403fc1ec6113.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
      description: "Batería electrónica compacta con pads sensibles al tacto, sonidos realistas y conectividad USB para grabación. Perfecta para practicar sin molestar a los vecinos.",
    },
    {
      id: "3",
      name: "Amplificador Fender",
      price: 1200,
      image: "https://ss631.liverpool.com.mx/xl/1022666068.jpg",
      description: "Potencializa con el amplificador para Guitarra Fender Frontman 10G extraordinarios sonidos con la calidad, nitidez y definición que solo un diseño de Fender te puede brindar, además, déjate sorprender por el conjunto de características que es capaz de reunir.",
    },
   
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f5f5f5",
    },
    topBar: {
      backgroundColor: "#121212",
      height: 60,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 5,
    },
    logo: {
      width: 180,
      height: 180,
      borderRadius: 22,
      resizeMode: "contain",
    },
    appTitle: {
      fontSize: 34,
      fontWeight: "900",
      color: "#FFB84D",
      alignSelf: "center",
      marginTop: 20,
    },
    heroCard: {
      backgroundColor: "#1f1f1f",
      marginHorizontal: 20,
      marginTop: 18,
      borderRadius: 20,
      padding: 18,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.18,
      shadowRadius: 10,
      elevation: 4,
    },
    heroTitle: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
    },
    heroText: {
      color: "#d1d1d1",
      fontSize: 14,
      lineHeight: 20,
    },
    banner: {
      width: "100%",
      height: 320,
      alignSelf: "center",
      marginTop: 20,
      borderRadius: 24,
      overflow: "hidden",
    },
    sectionTitle: {
      fontSize: 22,
      fontWeight: "bold",
      marginTop: 30,
      marginLeft: 20,
      color: "#111",
    },
    productsPreview: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 20,
      paddingHorizontal: 16,
    },
    productCard: {
      width: 110,
      height: 160,
      backgroundColor: "#fff",
      borderRadius: 18,
      justifyContent: "center",
      alignItems: "center",
      elevation: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      padding: 10,
    },
    productImage: {
      width: 80,
      height: 80,
      resizeMode: "contain",
      borderRadius: 12,
    },
    productName: {
      fontSize: 12,
      fontWeight: "bold",
      textAlign: "center",
      marginTop: 10,
      color: "#111",
    },
    featuredContainer: {
      marginTop: 20,
      paddingHorizontal: 16,
    },
    featuredCard: {
      backgroundColor: "#fff",
      borderRadius: 16,
      marginBottom: 16,
      elevation: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      overflow: "hidden",
    },
    featuredImage: {
      width: "100%",
      height: 180,
      resizeMode: "contain",
    },
    featuredInfo: {
      padding: 14,
    },
    featuredName: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#111",
    },
    featuredPrice: {
      fontSize: 16,
      fontWeight: "600",
      color: "#666",
      marginTop: 4,
    },
    featuredDescription: {
      fontSize: 14,
      color: "#555",
      marginTop: 8,
      lineHeight: 20,
    },
    addToCartButton: {
      backgroundColor: "#111",
      padding: 12,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 12,
    },
    addToCartText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
    button: {
      backgroundColor: "#111",
      marginHorizontal: 20,
      marginTop: 16,
      padding: 16,
      borderRadius: 14,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.18,
      shadowRadius: 8,
      elevation: 4,
    },
    buttonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
    },
    toast: {
      backgroundColor: "#4CAF50",
      padding: 12,
      borderRadius: 8,
      marginHorizontal: 20,
      marginTop: 16,
      alignItems: "center",
    },
    toastText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      backgroundColor: "#fff",
      borderRadius: 16,
      padding: 20,
      width: "90%",
      maxHeight: "80%",
    },
    modalImage: {
      width: "100%",
      height: 200,
      resizeMode: "contain",
      borderRadius: 8,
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
    modalName: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#111",
      marginTop: 10,
    },
    modalPrice: {
      fontSize: 18,
      fontWeight: "600",
      color: "#666",
      marginTop: 4,
    },
    modalDescription: {
      fontSize: 14,
      color: "#555",
      marginTop: 10,
      lineHeight: 20,
    },
    closeButton: {
      backgroundColor: "#ccc",
      padding: 10,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 20,
    },
    closeButtonText: {
      color: "#111",
      fontSize: 16,
      fontWeight: "bold",
    },
    darkButton: {
      backgroundColor: "#dfa829",
    },
  });

  return (
    <ScrollView style={[styles.container, darkMode && { backgroundColor: "#121212" }]}>
      <View style={styles.topBar}>
        <Image source={require("../../assets/logo.png")} style={styles.logo} />
      </View>
      <Text style={[styles.appTitle, darkMode && { color: "#FFD369" }]}>GuitarStar</Text>

      <View style={[styles.heroCard, darkMode && { backgroundColor: "#1f1f1f" }]}>
        <Text style={[styles.heroTitle, darkMode && { color: "#fff" }]}>Instrumentos con estilo.</Text>
        <Text style={[styles.heroText, darkMode && { color: "#d1d1d1" }]}>Selecciona tu equipo ideal, agrega al carrito y disfruta un diseño moderno en cada pantalla.</Text>
      </View>

      <Image
        source={{
          uri: "https://images.pexels.com/photos/1202130/pexels-photo-1202130.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
        }}
        style={styles.banner}
      />

      <Text style={styles.sectionTitle}>Productos Destacados</Text>

      <View style={styles.productsPreview}>
        {featuredProducts.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productCard}
            onPress={() => {
              setSelectedProduct(product);
              setModalVisible(true);
            }}
          >
            <Image source={{ uri: product.image }} style={styles.productImage} />
            <Text style={styles.productName}>{product.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.button, darkMode && styles.darkButton]}
        onPress={() => navigation.navigate("ProductList", { darkMode })}
      >
        <Text style={styles.buttonText}>Ver todos los productos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, darkMode && styles.darkButton]}
        onPress={() => navigation.navigate("Cart")}
      >
        <Text style={styles.buttonText}>Ir al carrito</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, darkMode && { backgroundColor: "#1f1f1f" }]}>
            {selectedProduct && (
              <>
                <Image source={{ uri: selectedProduct.image }} style={styles.modalImage} />
                <TouchableOpacity
                  style={styles.favoriteButton}
                  onPress={() => {
                    if (favorites.some(fav => fav.id === selectedProduct.id)) {
                      setFavorites(favorites.filter(fav => fav.id !== selectedProduct.id));
                    } else {
                      setFavorites([...favorites, selectedProduct]);
                    }
                  }}
                >
                  <Text style={styles.favoriteIcon}>
                    {favorites.some(fav => fav.id === selectedProduct.id) ? "❤️" : "🤍"}
                  </Text>
                </TouchableOpacity>
                <Text style={[styles.modalName, darkMode && { color: "#fff" }]}>{selectedProduct.name}</Text>
                <Text style={[styles.modalPrice, darkMode && { color: "#FFD369" }]}>${selectedProduct.price}</Text>
                <Text style={[styles.modalDescription, darkMode && { color: "#d1d1d1" }]}>{selectedProduct.description}</Text>
                <TouchableOpacity
                  style={[styles.addToCartButton, darkMode && { backgroundColor: "#FFD369" }]}
                  onPress={() => {
                    const isInCart = cart.some((item) => item.name === selectedProduct.name);
                    if (isInCart) {
                      alert("Este producto ya está en el carrito");
                      return;
                    }
                    const newProduct = { name: selectedProduct.name, price: selectedProduct.price, image: selectedProduct.image, description: selectedProduct.description };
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
                    setModalVisible(false);
                  }}
                >
                  <Text style={[styles.addToCartText, darkMode && { color: "#111" }]}>Agregar al carrito</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.closeButton, darkMode && { backgroundColor: "#333" }]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={[styles.closeButtonText, darkMode && { color: "#fff" }]}>Cerrar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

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
    </ScrollView>
  );
}
