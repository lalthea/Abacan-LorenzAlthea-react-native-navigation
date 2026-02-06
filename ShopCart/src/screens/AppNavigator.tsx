import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { useTheme } from "../contexts/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";
import HomeScreen from "../navigation/HomeScreen";
import CartScreen from "../navigation/CartScreen";
import CheckoutScreen from "../navigation/CheckoutScreen";
import PaymentMethodScreen from "../navigation/PaymentMethodScreen";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator<CheckoutStackParamList>();

type CheckoutStackParamList = {
  CheckoutMain: undefined;
  PaymentMethod: { onSelect: (method: 'cash' | 'card', code?: string) => void };
};

function CheckoutStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CheckoutMain" component={CheckoutScreen} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { theme } = useTheme();

  const navigationTheme = {
    dark: theme.isDark,
    colors: {
      primary: theme.colors.button,
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: theme.colors.card,
      notification: theme.colors.button,
    },
    fonts: {
      regular: {
        fontFamily: 'System',
        fontWeight: '400' as const,
      },
      medium: {
        fontFamily: 'System',
        fontWeight: '500' as const,
      },
      heavy: {
        fontFamily: 'System',
        fontWeight: '700' as const,
      },
      bold: {
        fontFamily: 'System',
        fontWeight: '700' as const,
      },
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: {
            backgroundColor: theme.colors.card,
          },
          headerTintColor: theme.colors.text,
          headerTitleStyle: {
            fontWeight: 'bold' as const,
          },
          headerRight: () => <ThemeToggle />,
          tabBarStyle: {
            backgroundColor: theme.colors.card,
          },
          tabBarActiveTintColor: theme.colors.button,
          tabBarInactiveTintColor: theme.colors.text,

          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === "Home") {
              iconName = focused ? "home" : "home-outline";
            } else if (route.name === "Cart") {
              iconName = focused ? "cart" : "cart-outline";
            } else if (route.name === "Checkout") {
              iconName = focused ? "card" : "card-outline";
            } else {
              iconName = "home";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Cart" component={CartScreen} />
        <Tab.Screen name="Checkout" component={CheckoutStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
