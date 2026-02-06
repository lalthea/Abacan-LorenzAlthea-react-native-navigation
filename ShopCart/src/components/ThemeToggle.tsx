import { View, Text, Switch } from "react-native";
import { useTheme } from "../contexts/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ color: theme.colors.text }}>Dark Mode</Text>
      <Switch value={theme.isDark} onValueChange={toggleTheme} />
    </View>
  );
};

export default ThemeToggle;
