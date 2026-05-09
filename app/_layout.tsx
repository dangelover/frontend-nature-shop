import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { Text, View } from "react-native";
import "../global.css";

export default function RootLayout() {
  const [loaded] = useFonts({
    ...Ionicons.font,
  });
  if (!loaded) {
    return (
      <View>
        <Text>Cargando...</Text>
      </View>
    );
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}
