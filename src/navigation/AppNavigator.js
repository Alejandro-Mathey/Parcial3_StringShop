import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useState, useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";

import HomeScreen from "../screens/HomeScreen";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import OffersScreen from "../screens/OffersScreen";
import SettingsScreen from "../screens/SettingsScreen";
import CategoriesScreen from "../screens/CategoriesScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStackScreen({ cart, setCart, favorites, setFavorites, darkMode }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home">
        {(props) => (
          <HomeScreen
            {...props}
            cart={cart}
            setCart={setCart}
            favorites={favorites}
            setFavorites={setFavorites}
            darkMode={darkMode}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="ProductList">
        {(props) => (
          <ProductListScreen
            {...props}
            favorites={favorites}
            setFavorites={setFavorites}
            darkMode={darkMode}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="ProductDetail">
        {(props) => (
          <ProductDetailScreen
            {...props}
            cart={cart}
            setCart={setCart}
            favorites={favorites}
            setFavorites={setFavorites}
            darkMode={darkMode}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const logged = await AsyncStorage.getItem("logged");
    if (logged === "true") {
      setIsLogged(true);
    }
  };

  // 🔐 LOGIN FLOW
  if (!isLogged) {
    return (
      <Stack.Navigator>
        <Stack.Screen name="Login">
          {(props) => <LoginScreen {...props} setIsLogged={setIsLogged} />}
        </Stack.Screen>
        <Stack.Screen name="Register" component={RegisterScreen} />
      </Stack.Navigator>
    );
  }

  // 🔓 APP NORMAL
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color }) => {
          let icon = "🔹";
          if (route.name === "HomeTab") icon = "🏠";
          if (route.name === "Cart") icon = "🛒";
          if (route.name === "Profile") icon = "👤";
          if (route.name === "Favorites") icon = "❤️";
          if (route.name === "Offers") icon = "🏷️";
          if (route.name === "Categories") icon = "📂";
          if (route.name === "Settings") icon = "⚙️";
          return <Text style={{ color, fontSize: 18 }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen name="HomeTab">
        {(props) => (
          <HomeStackScreen
            {...props}
            cart={cart}
            setCart={setCart}
            favorites={favorites}
            setFavorites={setFavorites}
            darkMode={darkMode}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Cart">
        {(props) => <CartScreen {...props} cart={cart} setCart={setCart} />}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {(props) => <ProfileScreen {...props} setIsLogged={setIsLogged} />}
      </Tab.Screen>

      <Tab.Screen name="Favorites">
        {(props) => (
          <FavoritesScreen
            {...props}
            favorites={favorites}
            setFavorites={setFavorites}
            darkMode={darkMode}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Offers">
        {(props) => <OffersScreen {...props} darkMode={darkMode} />}
      </Tab.Screen>

      <Tab.Screen name="Categories">
        {(props) => (
          <CategoriesScreen
            {...props}
            favorites={favorites}
            setFavorites={setFavorites}
            cart={cart}
            setCart={setCart}
            darkMode={darkMode}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Settings">
        {(props) => (
          <SettingsScreen
            {...props}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
