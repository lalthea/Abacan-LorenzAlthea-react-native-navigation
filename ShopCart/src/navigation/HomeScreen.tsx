import { View, FlatList, TextInput, Alert } from "react-native";
import { useCart } from "../contexts/CartContext";
import { useTheme } from "../contexts/ThemeContext";
import ProductCard from "../components/ProductCard";
import { useState } from "react";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

type TabParamList = {
  Home: undefined;
  Cart: undefined;
  Checkout: undefined;
};

type HomeScreenNavigationProp = BottomTabNavigationProp<TabParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

function HomeScreen({ navigation }: HomeScreenProps) {
  const { products, cart, addToCart } = useCart();
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const showProductDetails = (item: any) => {
    Alert.alert(
      item.name,
      `${item.description}\n\nSpecifications: ${item.specifications.join(", ")}`,
      [{ text: "OK" }]
    );
  };

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: theme.colors.background }}>
      <TextInput
        style={{
          height: 40,
          borderColor: theme.colors.text,
          borderWidth: 1,
          borderRadius: 8,
          paddingHorizontal: 10,
          marginBottom: 16,
          color: theme.colors.text,
          backgroundColor: theme.colors.card,
        }}
        placeholder="Search products..."
        placeholderTextColor={theme.colors.text}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <FlatList
        data={filteredProducts}
        keyExtractor={(i) => i.id}
        extraData={cart}
        key={filteredProducts.length}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => {
          const found = cart.find((c) => c.id === item.id);
          return (
            <View style={{ flex: 0.48 }}>
              <ProductCard
                item={item}
                quantity={found?.quantity || 0}
                onAdd={() => addToCart(item)}
                onViewDetails={() => showProductDetails(item)}
              />
            </View>
          );
        }}
      />
    </View>
  );
};

export default HomeScreen;
