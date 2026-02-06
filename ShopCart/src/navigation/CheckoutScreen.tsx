import { View, FlatList, Text, TouchableOpacity, Alert, TextInput } from "react-native";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useTheme } from "../contexts/ThemeContext";
import { StackNavigationProp } from "@react-navigation/stack";

type CheckoutStackParamList = {
  CheckoutMain: undefined;
  PaymentMethod: { onSelect: (method: 'cash' | 'card', code?: string) => void };
};

type CheckoutScreenNavigationProp = StackNavigationProp<CheckoutStackParamList, 'CheckoutMain'>;

interface CheckoutScreenProps {
  navigation: CheckoutScreenNavigationProp;
}

function CheckoutScreen({ navigation }: CheckoutScreenProps) {
  const { cart, total, clearCart } = useCart();
  const { theme } = useTheme();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | null>(null);
  const [cardCode, setCardCode] = useState('');

  const handleSelectPaymentMethod = (method: 'cash' | 'card', code?: string) => {
    setPaymentMethod(method);
    if (code) setCardCode(code);
  };

  const handleCheckout = () => {
    if (!paymentMethod) {
      Alert.alert("Error", "Please select a payment method.");
      return;
    }

    if (paymentMethod === 'card') {
      if (cardCode.length !== 6 || !/^\d{6}$/.test(cardCode)) {
        Alert.alert("Error", "Please enter a valid 6-digit card code.");
        return;
      }
      Alert.alert("Success", "Payment successful with Card", [
        {
          text: "OK",
          onPress: () => {
            clearCart();
            setPaymentMethod(null);
            setCardCode('');
            navigation.reset({
              index: 0,
              routes: [{ name: 'Home' as any }],
            });
          },
        },
      ]);
    } else {
      Alert.alert("Success", "Payment successful", [
        {
          text: "OK",
          onPress: () => {
            clearCart();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Home' as any }],
            });
          },
        },
      ]);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background,
      }}
    >
      {cart.length > 0 && (
        <>
          <TouchableOpacity
            style={{
              backgroundColor: paymentMethod ? theme.colors.button : theme.colors.card,
              padding: 15,
              borderRadius: 8,
              alignItems: 'center',
              marginVertical: 10,
            }}
            onPress={() => navigation.navigate('PaymentMethod', { onSelect: handleSelectPaymentMethod })}
          >
            <Text style={{ color: paymentMethod ? theme.colors.buttonText : theme.colors.text, fontSize: 16, fontWeight: 'bold' }}>
              {paymentMethod ? `Selected: ${paymentMethod === 'cash' ? '💵 Cash' : '💳 Card'}` : 'Select Payment Method'}
            </Text>
          </TouchableOpacity>
        </>
      )}

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text
            style={{
              color: theme.colors.text,
              marginVertical: 6,
              fontSize: 16,
            }}
          >
            {item.name} × {item.quantity} = ₱
            {(item.price * item.quantity).toFixed(2)}
          </Text>
        )}
      />

      <Text
        style={{
          color: theme.colors.text,
          fontSize: 20,
          fontWeight: theme.bold,
          textAlign: "center",
          marginVertical: 20,
        }}
      >
        Total: ₱{total.toFixed(2)}
      </Text>

      {cart.length > 0 && (
        <TouchableOpacity
          style={{
            backgroundColor: theme.colors.button,
            padding: 12,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 20,
          }}
          onPress={handleCheckout}
        >
          <Text style={{ color: theme.colors.buttonText, fontSize: 16, fontWeight: 'bold' }}>
            Confirm Checkout
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CheckoutScreen;
