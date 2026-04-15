import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";

export default function CategoriesScreen({ navigation, favorites, setFavorites, cart, setCart, darkMode }) {
  const categories = [
    { id: "1", name: "Guitarras", icon: "🎸" },
    { id: "2", name: "Bajos", icon: "🎸" },
    { id: "3", name: "Pianos", icon: "🎹" },
    { id: "4", name: "Baterías", icon: "🥁" },
    { id: "5", name: "Amplificadores", icon: "🔊" },
    { id: "6", name: "Accesorios", icon: "🎧" },
    { id: "7", name: "Sintetizadores", icon: "🎛️" },
    { id: "8", name: "Teclados", icon: "🎹" },
    { id: "9", name: "Efectos", icon: "🎚️" },
  ];

  const products = [
    {
      id: "1",
      name: "Guitarra Eléctrica",
      price: 499,
      image: "https://ss631.liverpool.com.mx/xl/1129409661.jpg",
      description: "Guitarra eléctrica de alta calidad con cuerpo de aliso, mástil de arce y pastillas humbucker para un sonido potente y versátil. Ideal para rock, blues y metal.",
      category: "Guitarras",
    },
    {
      id: "2",
      name: "Guitarra Eléctrica Epiphone Les Paul",
      price: 549,
      image: "https://www.mrcdinstrumentos.com.mx/shared/productos/21401/EILCEBGH1.jpg",
      description: "Guitarra eléctrica premium Epiphone Les Paul con cuerpo de múltiples capas, mástil de arce de una pieza y pastillas clásicas. Sonido profundo y sustain excepcional, perfecta para rock y blues profesionales.",
      category: "Guitarras",
    },
    {
      id: "3",
      name: "Guitarra Acústica",
      price: 899,
      image: "https://gamamusic.com/cdn/shop/files/0970113021-2.webp?v=1719599634&width=1000",
      description: "Guitarra acústica con tapa de abeto, fondo y aros de palisandro, y cuerdas de nylon para un tono cálido y resonante. Perfecta para principiantes y profesionales.",
      category: "Guitarras",
    },
    {
      id: "4",
      name: "Bajo Eléctrico",
      price: 799,
      image: "https://www.jpmusical.com/cdn/shop/files/0140472565PRECISIONBASS_PLAYERII_01_800x.png?v=1722714768",
      description: "Bajo eléctrico de 4 cuerdas con cuerpo de fresno, mástil de arce y pastillas activas para un sonido profundo y definido. Excelente para jazz, funk y rock.",
      category: "Bajos",
    },
    {
      id: "5",
      name: "Amplificador de Guitarra",
      price: 1200,
      image: "https://ss631.liverpool.com.mx/xl/1022666068.jpg",
      description: "Potencializa con el amplificador para Guitarra Fender Frontman 10G extraordinarios sonidos con la calidad, nitidez y definición que solo un diseño de Fender te puede brindar, además, déjate sorprender por el conjunto de características que es capaz de reunir.",
      category: "Amplificadores",
    },
    {
      id: "6",
      name: "Piano Digital",
      price: 1500,
      image: "https://www.mrcdinstrumentos.com.mx/shared/productos/34654/GO88PX-02.jpg",
      description: "Piano digital con 88 teclas ponderadas, sonidos realistas y conectividad USB. Ideal para estudiantes y profesionales.",
      category: "Pianos",
    },
    {
      id: "7",
      name: "Batería Electrónica",
      price: 1200,
      image: "https://i5.walmartimages.com/asr/c57069be-6faf-45bd-b1a6-1591a2a2e44d.4e300ebfd5081c4066ba403fc1ec6113.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
      description: "Batería electrónica con pads sensibles, sonidos variados y metrónomo integrado. Perfecta para practicar sin ruido.",
      category: "Baterías",
    },
    {
      id: "8",
      name: "Micrófono Profesional Shure SM7B",
      price: 350,
      image: "https://gamamusic.com/cdn/shop/files/SM7B-1.webp?v=1747756215&width=2048",
      description: "Micrófono dinámico profesional con patrón cardioide, ideal para voz, instrumentos y broadcasting. Conocido por su claridad y reducción de ruido ambiente.",
      category: "Accesorios",
    },
    {
      id: "9",
      name: "Sintetizador Roland Juno-DS",
      price: 800,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKl2QaQMNUQCNWmcj0WP1c61SueG0N9SdLcw&s",
      description: "Sintetizador analógico/digital con 61 teclas, sonidos vintage y modernos, efectos integrados y conectividad USB. Perfecto para producción musical.",
      category: "Sintetizadores",
    },
    {
      id: "10",
      name: "Teclado MIDI Akai MPK Mini",
      price: 150,
      image: "https://http2.mlstatic.com/D_Q_NP_871227-MLA99428858056_112025-O.webp",
      description: "Teclado MIDI compacto con 25 teclas sensibles al velocity, pads, knobs y faders. Ideal para control de DAWs y producción en movimiento.",
      category: "Teclados",
    },
    {
      id: "11",
      name: "Cables de Audio Mogami",
      price: 80,
      image: "https://m.media-amazon.com/images/I/61NTA5Jl4qL.jpg",
      description: "Cables de audio balanceados de alta calidad con conectores XLR, recubiertos para minimizar interferencias. Esenciales para conexiones profesionales de audio.",
      category: "Accesorios",
    },
    {
      id: "12",
      name: "Pedal de Efectos Boss DS-1",
      price: 100,
      image: "https://musicageneral.com.mx/651-large_default/pedal-boss-ds-1-efecto-distorsion-edicion-40th-aniversario.jpg",
      description: "Pedal de distorsión icónico con controles de tono, level y drive. Proporciona un sonido de overdrive clásico usado en innumerables grabaciones.",
      category: "Efectos",
    },
    {
      id: "13",
      name: "Auriculares de Estudio Sony MDR-7506",
      price: 120,
      image: "https://r2.gear4music.com/media/71/715444/600/preview.jpg",
      description: "Auriculares de estudio cerrados con respuesta plana, ideales para monitoreo, mezcla y mastering. Confortables para sesiones largas.",
      category: "Accesorios",
    },
  ];

  const [selectedCategory, setSelectedCategory] = React.useState(null);

  const filteredProducts = selectedCategory ? products.filter(p => p.category === selectedCategory) : products;

  return (
    <View style={[styles.container, darkMode && { backgroundColor: "#121212" }]}>
      <Text style={[styles.title, darkMode && { color: "#fff" }]}>Categorías</Text>
      <View style={styles.categoryBar}>
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === item.name && styles.selectedCategory,
                darkMode && { backgroundColor: selectedCategory === item.name ? "#FFD369" : "#333" }
              ]}
              onPress={() => setSelectedCategory(selectedCategory === item.name ? null : item.name)}
            >
              <Text style={[styles.categoryText, darkMode && { color: selectedCategory === item.name ? "#111" : "#fff" }]}>{item.name}</Text>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            name={item.name}
            price={item.price}
            image={item.image}
            navigation={navigation}
            description={item.description}
            isFavorite={favorites.some(fav => fav.id === item.id)}
            onToggleFavorite={() => {
              if (favorites.some(fav => fav.id === item.id)) {
                setFavorites(favorites.filter(fav => fav.id !== item.id));
              } else {
                setFavorites([...favorites, item]);
              }
            }}
            darkMode={darkMode}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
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
  categoryBar: {
    marginBottom: 20,
  },
  categoryButton: {
    backgroundColor: "#777777",
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 5,
    borderRadius: 20,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  selectedCategory: {
    backgroundColor: "#FFD369",
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});