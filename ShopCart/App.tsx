import React from "react";
import { ThemeProvider } from "./src/contexts/ThemeContext";
import { CartProvider } from "./src/contexts/CartContext";
import AppNavigator from "./src/screens/AppNavigator";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppNavigator />
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
