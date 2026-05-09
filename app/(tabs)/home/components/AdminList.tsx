import { ProductImage } from "@/app/auth/interfaces/ProductImage.interface";
import { FlatList } from "react-native";
import { ProductAdminItem } from "./ProductAdminItem";
interface Props {
  products: ProductImage[];
}
export const AdminList = ({ products }: Props) => {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      scrollEnabled={true}
      renderItem={({ item }) => <ProductAdminItem item={item} />}
      contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    />
  );
};
