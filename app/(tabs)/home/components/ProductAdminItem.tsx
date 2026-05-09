import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";
interface Props {
  item: {
    id: number;
    nombre: string;
    precio: number;
    imagen: string;
  };
}
export const ProductAdminItem = ({ item }: Props) => {
  return (
    <View className="bg-white rounded-2xl p-3 mb-3 mt-3 shadow flex-row items-center">
      <Image
        source={{ uri: item.imagen }}
        className="w-20 h-20 rounded-xl"
        resizeMode="cover"
      />
      <View className="flex-1 ml-3 justify-between">
        <View>
          <Text className="font-bold text-zinc-800">{item.nombre}</Text>
          <Text className="text-zinc-500 mt-1">
            S/. {item.precio.toFixed(2)}
          </Text>
        </View>
        <View className="flex-row justify-end mt-2 space-x-4">
          <Pressable className="me-4">
            <Ionicons name="pencil-outline" size={18} color="#555" />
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
