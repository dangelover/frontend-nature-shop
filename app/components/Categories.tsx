import { ApiResponse } from "@/app/auth/interfaces/api-response.interface";
import { Categories } from "@/app/auth/interfaces/categories.interface";
import { listCategories } from "@/app/core/services/categories.service";
import colors from "@/theme/colors.json";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

interface Props {
  selectedId: number;
  loading?: boolean;
  onSelect: (id: number) => void;
}

export default function CategoriesList({
  selectedId,
  loading = false,
  onSelect,
}: Props) {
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
    <View className="mt-5">
      <View className="mb-3 flex-row items-end justify-between">
        <View>
          <Text className="text-lg font-bold text-zinc-800">Categorías</Text>
          <Text className="text-xs text-zinc-500">Encuentra lo que buscas</Text>
        </View>
        <Text className="text-xs text-zinc-400">
          {categories.length} opciones
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 8, paddingBottom: 4 }}
      >
        {categories.map((cat) => {
          const isSelected = cat.id === selectedId;

          return (
            <Pressable
              key={cat.id}
              onPress={() => {
                if (!isSelected) onSelect(cat.id);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Categoría ${cat.nombre}`}
              accessibilityState={{
                selected: isSelected,
                busy: isSelected && loading,
              }}
              className="mr-3"
              style={({ pressed }) => ({
                width: 110,
                height: 112,
                borderRadius: 20,
                borderWidth: isSelected ? 2 : 1,
                borderColor: isSelected ? colors.primary[500] : "#e4e4e7",
                backgroundColor: isSelected ? colors.primary[50] : "#fafafa",
                alignItems: "center",
                justifyContent: "flex-start",
                paddingTop: 12,
                opacity: pressed ? 0.78 : 1,
                transform: [{ scale: pressed ? 0.97 : 1 }],
                shadowColor: isSelected ? colors.primary[700] : "#000000",
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: isSelected ? 0.18 : 0.04,
                shadowRadius: isSelected ? 6 : 3,
                elevation: isSelected ? 3 : 1,
              })}
            >
              <View
                className="h-11 w-11 items-center justify-center rounded-full mx-auto"
                style={{
                  backgroundColor: isSelected ? colors.primary[100] : "#f4f4f5",
                }}
              >
                {isSelected && loading ? (
                  <ActivityIndicator size="small" color={colors.primary[700]} />
                ) : (
                  <Image
                    source={{ uri: cat.url_image }}
                    className="h-8 w-8"
                    resizeMode="contain"
                  />
                )}
              </View>

              <View className="mt-1 h-9 w-full items-center justify-center px-2">
                <Text
                  className="text-center text-xs"
                  numberOfLines={2}
                  style={{
                    color: isSelected ? colors.primary[700] : "#52525b",
                    fontWeight: isSelected ? "700" : "500",
                    lineHeight: 15,
                  }}
                >
                  {cat.nombre}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
