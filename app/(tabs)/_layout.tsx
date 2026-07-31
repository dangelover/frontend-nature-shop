import { Ionicons } from "@expo/vector-icons";
import colors from "@/theme/colors.json";
import { Tabs } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";

export default function TabsLayout() {
  const [rol, setRol] = useState<number | null>(null);
  useEffect(() => {
    const loadRol = async () => {
      const r = await SecureStore.getItemAsync("rol");
      console.log(r);
      setRol(Number(r));
    };
    loadRol();
  }, []);
  if (rol === null) return null;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary[500],
        tabBarInactiveTintColor: "gray",
        tabBarShowLabel: true,
      }}
    >
      <Tabs.Screen
        name="home/index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart/index"
        options={{
          title: "Carrito",
          href: rol === 1 ? "/cart" : null, // SI NO ES ROL 1, DESAPARECE
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" size={size} color={color} />
          ),
        }}
      />

      {/* BUSCAR: Se oculta si el rol no es 1 */}
      <Tabs.Screen
        name="search/index"
        options={{
          title: "Buscar",
          href: rol === 1 ? "/search" : null, // SI NO ES ROL 1, DESAPARECE
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile/index"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
