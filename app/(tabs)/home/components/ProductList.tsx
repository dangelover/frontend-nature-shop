import { ProductImage } from "@/app/auth/interfaces/ProductImage.interface";
import { ProductCard } from "@/app/components/ProductCard";
import colors from "@/theme/colors.json";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Text, View } from "react-native";

interface Props {
  products: ProductImage[];
  onProductPress: (productId: number) => void;
}

export const ProductList = ({ products, onProductPress }: Props) => {
  if (products.length === 0) {
    return (
      <View className="mt-10 items-center rounded-2xl bg-zinc-50 px-6 py-10">
        <View className="h-14 w-14 items-center justify-center rounded-full bg-primary-50">
          <Ionicons name="leaf-outline" size={26} color={colors.primary[500]} />
        </View>
        <Text className="mt-3 font-semibold text-zinc-700">
          No hay productos disponibles
        </Text>
        <Text className="mt-1 text-center text-sm text-zinc-500">
          Prueba seleccionando otra categoría.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-row flex-wrap justify-between mt-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.nombre}
          price={product.precio}
          images={product.imagenes}
          onPress={() => onProductPress(product.id)}
        />
      ))}
    </View>
  );
};

export const ProductListLoading = () => {
  return (
    <View className="mt-4 flex-row flex-wrap justify-between">
      <View className="mb-4 w-full flex-row items-center justify-center">
        <ActivityIndicator size="small" color={colors.primary[500]} />
        <Text className="ml-2 text-sm font-medium text-zinc-500">
          Cargando productos...
        </Text>
      </View>

      {[0, 1, 2, 3].map((item) => (
        <View key={item} className="mb-5 w-[48%]">
          <View className="h-40 rounded-2xl bg-zinc-100" />
          <View className="mt-3 h-3 w-4/5 rounded-full bg-zinc-100" />
          <View className="mt-2 h-3 w-2/5 rounded-full bg-zinc-100" />
        </View>
      ))}
    </View>
  );
};
