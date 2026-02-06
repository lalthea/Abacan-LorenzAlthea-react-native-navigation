import { View, FlatList, Text, TouchableOpacity } from "react-native";
import { useCart } from "../contexts/CartContext";
import { useTheme } from "../contexts/ThemeContext";
import CartItem from "../components/CartItem";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

type TabParamList = {
  Home: undefined;
  Cart: undefined;
  Checkout: undefined;
};

type CartScreenNavigationProp = BottomTabNavigationProp<TabParamList, 'Cart'>;

interface CartScreenProps {
  navigation: CartScreenNavigationProp;
}

function CartScreen({ navigation }: CartScreenProps) {
  const { cart, increment, decrement, remove, total } = useCart();
  const { theme } = useTheme();

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background,
      }}
    >
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text
            style={{
              color: theme.colors.text,
              textAlign: "center",
              marginTop: 40,
            }}
          >
            Your cart is empty
          </Text>
        }
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onInc={() => increment(item.id)}
            onDec={() => decrement(item.id)}
            onRemove={() => remove(item.id)}
          />
        )}
      />

      {cart.length > 0 && (
        <View style={{ marginTop: 16 }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: 18,
              fontWeight: theme.bold,
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            Total: ₱{total.toFixed(2)}
          </Text>

          <TouchableOpacity
            style={{
              backgroundColor: theme.colors.button,
              padding: 12,
              borderRadius: 8,
              alignItems: 'center',
            }}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={{ color: theme.colors.buttonText, fontSize: 16, fontWeight: 'bold' }}>
              Proceed to Checkout
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default CartScreen;
