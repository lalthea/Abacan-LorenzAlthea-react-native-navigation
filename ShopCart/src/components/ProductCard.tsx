import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useTheme } from "../contexts/ThemeContext";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  specifications: string[];
  category: string;
}

interface ProductCardProps {
  item: Product;
  quantity: number;
  onAdd: () => void;
  onViewDetails: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ item, quantity, onAdd, onViewDetails }) => {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.colors.card, padding: 16, marginVertical: 8, borderRadius: 12, alignItems: 'center', height: 320 }}>
      <TouchableOpacity onPress={onViewDetails}>
        <Image source={{ uri: item.image }} style={{ width: 150, height: 150, borderRadius: 12, marginBottom: 12 }} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onViewDetails}>
        <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: 'bold', textAlign: 'center' }}>
          {item.name}
        </Text>
      </TouchableOpacity>
      <Text style={{ color: theme.colors.text, fontSize: 18, marginVertical: 4 }}>
        ₱{item.price.toFixed(2)}
      </Text>
      {quantity > 0 && (
        <Text style={{ color: theme.colors.text, fontSize: 16 }}>In cart: {quantity}</Text>
      )}
      <TouchableOpacity
        style={{
          backgroundColor: theme.colors.button,
          padding: 10,
          borderRadius: 8,
          alignItems: 'center',
          marginTop: 8,
        }}
        onPress={onAdd}
      >
        <Text style={{ color: theme.colors.buttonText, fontSize: 16, fontWeight: 'bold' }}>
          Add to Cart
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProductCard;
