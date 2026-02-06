import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useTheme } from "../contexts/ThemeContext";

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  };
  onInc: () => void;
  onDec: () => void;
  onRemove: () => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onInc, onDec, onRemove }) => {
  const { theme } = useTheme();
  const itemTotal = item.price * item.quantity;

  return (
    <View style={{ backgroundColor: theme.colors.card, padding: 16, marginVertical: 8, borderRadius: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: theme.bold, flex: 1 }}>{item.name}</Text>
        <TouchableOpacity onPress={onRemove} style={{ padding: 4 }}>
          <Text style={{ fontSize: 18, color: 'red' }}>🗑️</Text>
        </TouchableOpacity>
      </View>
      <Text style={{ color: theme.colors.text, fontSize: 16 }}>₱{item.price.toFixed(2)} each</Text>
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: 'center', marginVertical: 8 }}>
        <TouchableOpacity onPress={onDec} style={{ padding: 8 }}>
          <Text style={{ fontSize: 22, color: theme.colors.text }}>-</Text>
        </TouchableOpacity>
        <Text style={{ marginHorizontal: 12, fontSize: 18, color: theme.colors.text }}>{item.quantity}</Text>
        <TouchableOpacity onPress={onInc} style={{ padding: 8 }}>
          <Text style={{ fontSize: 22, color: theme.colors.text }}>+</Text>
        </TouchableOpacity>
      </View>
      <Text style={{ color: theme.colors.text, fontSize: 16, textAlign: 'center' }}>Total: ₱{itemTotal.toFixed(2)}</Text>
    </View>
  );
};

export default CartItem;
