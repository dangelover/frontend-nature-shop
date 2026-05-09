import { ApiResponse } from "@/app/auth/interfaces/api-response.interface";
import { Categories } from "@/app/auth/interfaces/categories.interface";
import { listCategories } from "@/app/core/services/categories.service";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
interface Props {
  onSelect: (id: number) => void;
}
export default function CategoriesList({ onSelect }: Props) {
  const [categories, setCategories] = useState<Categories[]>([]);
  useEffect(() => {
    obtenerCategorias();
  }, []);
  const obtenerCategorias = async () => {
    try {
      const res: ApiResponse<Categories[]> = await listCategories();
      if (res.data && res.data.length > 0) {
        setCategories(res.data);
      }
    } catch (error) {
      console.log("Error al obtener categorías", error);
    }
  };
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-4"
    >
      {categories.map((cat) => (
        <View
          key={cat.id}
          className="items-center mr-2"
          onTouchEnd={() => onSelect(cat.id)}
        >
          <View className="w-24 h-20 rounded-2xl bg-zinc-100 items-center justify-center shadow-sm">
            <Image
              source={{ uri: cat.url_image }}
              className="w-10 h-10"
              resizeMode="contain"
            />
            <Text className="text-center text-sm mt-1 text-zinc-600">
              {cat.nombre}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
