import { ProductImage } from "@/app/auth/interfaces/ProductImage.interface";
import { listProductsByCategory } from "@/app/core/services/product.service";
import * as SecureStore from "expo-secure-store";
import { Menu, ShoppingCart } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import CategoriesList from "../../components/Categories";
import { AdminList } from "./components/AdminList";
import { ProductList } from "./components/ProductList";
export default function HomeScreen() {
  const [products, setProducts] = useState<ProductImage[]>([]);
  const [categorySelected, setCategorySelected] = useState(1);
  const [rol, setRol] = useState<number | null>(null);
  useEffect(() => {
    loadProducts();
  }, [categorySelected]);
  useEffect(() => {
    loadRol();
  }, []);
  useEffect(() => {
    if (rol === 1) {
      loadProducts();
    }
  }, [categorySelected, rol]);
  const loadRol = async () => {
    const r = await SecureStore.getItemAsync("rol");
    if (!r) return;
    setRol(Number(r));
  };

  const loadProducts = async () => {
    const res = await listProductsByCategory(categorySelected);
    if (res.data && res.data.length > 0) {
      const productList: ProductImage[] = res.data.map((prod) => {
        const producto: ProductImage = {
          id: prod.id,
          nombre: prod.nombre,
          precio: prod.precio,
          imagen: prod.url[0],
        };
        return producto;
      });
      setProducts(productList);
    }
  };
  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-12 pb-3 border-b border-zinc-200">
        <Menu size={24} color="#333" />

        <View className="left-0 right-0 items-center">
          <Text className="text-zinc-500 text-xs">
            {rol === 1 ? "Haz tu hogar" : "Edita"}
          </Text>
          <Text className="text-lg font-bold text-zinc-800">
            {rol === 1 ? "HERMOSO" : "Tus productos"}
          </Text>
        </View>
        {rol === 1 && <ShoppingCart size={24} color="#333" />}
      </View>

      {rol === 1 && (
        <ScrollView className="px-4">
          <CategoriesList onSelect={setCategorySelected} />
          <ProductList products={products} />
        </ScrollView>
      )}
      {rol === 2 && <AdminList products={products} />}
      {rol === 2 && (
        <Pressable className="absolute bottom-6 right-6 bg-green-600 p-4 rounded-full shadow-lg">
          <Text className="text-white text-xl font-bold">+</Text>
        </Pressable>
      )}
    </View>
  );
}
