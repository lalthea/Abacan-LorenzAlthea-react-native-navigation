import { View, Text, TouchableOpacity, Alert, TextInput } from "react-native";
import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

type TabParamList = {
  Home: undefined;
  Cart: undefined;
  Checkout: undefined;
  PaymentMethod: undefined;
};

type PaymentMethodScreenNavigationProp = BottomTabNavigationProp<TabParamList, 'PaymentMethod'>;

interface PaymentMethodScreenProps {
  navigation: PaymentMethodScreenNavigationProp;
  route: { params: { onSelect: (method: 'cash' | 'card', code?: string) => void } };
}

function PaymentMethodScreen({ navigation, route }: PaymentMethodScreenProps) {
  const { theme } = useTheme();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | null>(null);
  const [cardCode, setCardCode] = useState('');

  const handleConfirm = () => {
    if (!paymentMethod) {
      Alert.alert("Error", "Please select a payment method.");
      return;
    }

    if (paymentMethod === 'card') {
      if (cardCode.length !== 6 || !/^\d{6}$/.test(cardCode)) {
        Alert.alert("Error", "Please enter a valid 6-digit card code.");
        return;
      }
    }

    if (route.params?.onSelect) {
      route.params.onSelect(paymentMethod, paymentMethod === 'card' ? cardCode : undefined);
    }
    navigation.goBack();
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          color: theme.colors.text,
          fontSize: 24,
          fontWeight: theme.bold,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        Select Payment Method
      </Text>

      <View style={{ flexDirection: 'column', alignItems: 'center', marginVertical: 20 }}>
        <TouchableOpacity
          style={{
            backgroundColor: paymentMethod === 'cash' ? theme.colors.button : theme.colors.card,
            padding: 20,
            borderRadius: 12,
            marginVertical: 10,
            width: '80%',
            alignItems: 'center',
            borderWidth: 2,
            borderColor: paymentMethod === 'cash' ? theme.colors.button : theme.colors.text,
          }}
          onPress={() => setPaymentMethod('cash')}
        >
          <Text style={{ color: paymentMethod === 'cash' ? theme.colors.buttonText : theme.colors.text, fontSize: 18, fontWeight: 'bold' }}>
            💵 Cash
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: paymentMethod === 'card' ? theme.colors.button : theme.colors.card,
            padding: 20,
            borderRadius: 12,
            marginVertical: 10,
            width: '80%',
            alignItems: 'center',
            borderWidth: 2,
            borderColor: paymentMethod === 'card' ? theme.colors.button : theme.colors.text,
          }}
          onPress={() => setPaymentMethod('card')}
        >
          <Text style={{ color: paymentMethod === 'card' ? theme.colors.buttonText : theme.colors.text, fontSize: 18, fontWeight: 'bold' }}>
            💳 Card
          </Text>
        </TouchableOpacity>
      </View>

      {paymentMethod === 'card' && (
        <View style={{ marginVertical: 20, width: '100%', alignItems: 'center' }}>
          <TextInput
            style={{
              borderWidth: 2,
              borderColor: theme.colors.text,
              padding: 15,
              borderRadius: 8,
              color: theme.colors.text,
              backgroundColor: theme.colors.background,
              width: '80%',
              textAlign: 'center',
              fontSize: 16,
            }}
            placeholder="Enter 6-digit card code"
            placeholderTextColor={theme.colors.text}
            value={cardCode}
            onChangeText={setCardCode}
            keyboardType="numeric"
            maxLength={6}
          />
        </View>
      )}

      <TouchableOpacity
        style={{
          backgroundColor: theme.colors.button,
          padding: 15,
          borderRadius: 12,
          alignItems: 'center',
          marginTop: 40,
          width: '80%',
          alignSelf: 'center',
        }}
        onPress={handleConfirm}
      >
        <Text style={{ color: theme.colors.buttonText, fontSize: 18, fontWeight: 'bold' }}>
          Confirm Payment Method
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default PaymentMethodScreen;
