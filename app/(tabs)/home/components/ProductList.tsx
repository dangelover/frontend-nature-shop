import { ProductImage } from "@/app/auth/interfaces/ProductImage.interface";
import { ProductCard } from "@/app/components/ProductCard";
import { View } from "react-native";

interface Props {
  products: ProductImage[];
}

export const ProductList = ({ products }: Props) => {
  return (
    <View className="flex-row flex-wrap justify-between mt-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.nombre}
          price={product.precio}
          image={product.imagen}
        />
      ))}
    </View>
  );
};
