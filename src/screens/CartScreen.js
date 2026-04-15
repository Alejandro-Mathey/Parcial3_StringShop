import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

export default function CartScreen({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (name) => {
    setCart(cart.filter((item) => item.name !== name));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mi Carrito</Text>
        <Text style={styles.subtitle}>Tus productos seleccionados</Text>
      </View>

      <FlatList
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Tu carrito está vacío</Text>
            <Text style={styles.emptySubtext}>Agrega productos desde la pantalla de inicio o la lista.</Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
        data={cart}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeItem(item.name)}
              >
                <Text style={styles.removeText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Total</Text>
        <Text style={styles.summaryValue}>${total}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => setCart([])}>
        <Text style={styles.buttonText}>Vaciar carrito</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#111",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 14,
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
  },
  price: {
    fontSize: 16,
    color: "#2ecc71",
    marginTop: 8,
    fontWeight: "700",
  },
  removeButton: {
    alignSelf: "flex-start",
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderColor: "#ff5a5f",
    borderWidth: 1,
  },
  removeText: {
    color: "#ff5a5f",
    fontWeight: "700",
  },
  emptyContainer: {
    marginTop: 48,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#444",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    maxWidth: 280,
  },
  listContainer: {
    paddingBottom: 20,
  },
  summaryCard: {
    backgroundColor: "#111",
    borderRadius: 18,
    padding: 18,
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  summaryLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  summaryValue: {
    color: "#FFD369",
    fontSize: 22,
    fontWeight: "900",
  },
  button: {
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
