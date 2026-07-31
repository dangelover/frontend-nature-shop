import { ProductImage } from "@/app/auth/interfaces/ProductImage.interface";
import colors from "@/theme/colors.json";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";

interface Props {
  item: ProductImage;
}
export const ProductAdminItem = ({ item }: Props) => {
  return (
    <View className="bg-white rounded-2xl p-3 mb-3 mt-3 shadow flex-row items-center">
      {item.imagenes[0] ? (
        <Image
          source={{ uri: item.imagenes[0] }}
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />
      ) : (
        <View className="w-20 h-20 rounded-xl bg-zinc-100 items-center justify-center">
          <Ionicons name="image-outline" size={24} color="#a1a1aa" />
        </View>
      )}
      <View className="flex-1 ml-3 justify-between">
        <View>
          <Text className="font-bold text-zinc-800">{item.nombre}</Text>
          <Text className="text-primary-500 mt-1">
            S/. {item.precio.toFixed(2)}
          </Text>
        </View>
        <View className="flex-row justify-end mt-2 space-x-4">
          <Pressable className="me-4">
            <Ionicons
              name="pencil-outline"
              size={18}
              color={colors.primary[500]}
            />
          </Pressable>

          <Pressable className="me-4">
            <Ionicons name="eye-outline" size={18} color="#555" />
          </Pressable>

          <Pressable className="me-4">
            <Ionicons name="trash-outline" size={18} color="red" />
          </Pressable>
        </View>
      </View>
    </View>
  );
};
