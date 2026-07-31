import { ProductImage } from "@/app/auth/interfaces/ProductImage.interface";
import { listProductsByCategory } from "@/app/core/services/product.service";
import * as SecureStore from "expo-secure-store";
import { Menu, ShoppingCart } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import CategoriesList from "../../components/Categories";
import { ProductDetailModal } from "../../components/ProductDetailModal";
import { AdminList } from "./components/AdminList";
import { ProductList, ProductListLoading } from "./components/ProductList";

export default function HomeScreen() {
  const [products, setProducts] = useState<ProductImage[]>([]);
  const [categorySelected, setCategorySelected] = useState(1);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );
  const [rol, setRol] = useState<number | null>(null);

  useEffect(() => {
    let ignoreResult = false;

    const loadProducts = async () => {
      setIsLoadingProducts(true);

      try {
        const res = await listProductsByCategory(categorySelected);
        if (ignoreResult) return;

        const productList: ProductImage[] = (res.data ?? []).map((prod) => ({
          id: prod.id,
          nombre: prod.nombre,
          precio: prod.precio,
          imagenes: prod.url ?? [],
        }));
        setProducts(productList);
      } catch (error) {
        if (!ignoreResult) {
          setProducts([]);
          console.log("Error al obtener productos", error);
        }
      } finally {
        if (!ignoreResult) setIsLoadingProducts(false);
      }
    };

    loadProducts();

    return () => {
      ignoreResult = true;
    };
  }, [categorySelected]);

  useEffect(() => {
    const loadRol = async () => {
      const r = await SecureStore.getItemAsync("rol");
      if (!r) return;
      setRol(Number(r));
    };

    loadRol();
  }, []);

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-12 pb-3 border-b border-zinc-200">
        <Menu size={24} color="#333" />

        <View className="left-0 right-0 items-center">
          <Text className="text-zinc-500 text-xs">
            {rol === 1 ? "Haz tu hogar" : "Edita"}
          </Text>
          <Text className="text-lg font-bold text-primary-500">
            {rol === 1 ? "HERMOSO" : "Tus productos"}
          </Text>
        </View>
        {rol === 1 && <ShoppingCart size={24} color="#333" />}
      </View>

      {rol === 1 && (
        <ScrollView
          className="px-4"
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          <CategoriesList
            selectedId={categorySelected}
            loading={isLoadingProducts}
            onSelect={setCategorySelected}
          />
          {isLoadingProducts ? (
            <ProductListLoading />
          ) : (
            <ProductList
              products={products}
              onProductPress={setSelectedProductId}
            />
          )}
        </ScrollView>
      )}
      {rol === 2 && <AdminList products={products} />}
      {rol === 2 && (
        <Pressable className="absolute bottom-6 right-6 bg-primary-500 p-4 rounded-full shadow-lg">
          <Text className="text-white text-xl font-bold">+</Text>
        </Pressable>
      )}

      {selectedProductId !== null && (
        <ProductDetailModal
          productId={selectedProductId}
          onClose={() => setSelectedProductId(null)}
          onAddToCart={(product, quantity) => {
            const total = product.precio * quantity;
            Alert.alert(
              "Boton de agregar al carrito",
              "Producto agregado al carrito, falta servicio.",
            );
          }}
        />
      )}
    </View>
  );
}
