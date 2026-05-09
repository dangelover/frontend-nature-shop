import { Ionicons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";
interface Props {
  name: string;
  price: number;
  image: string;
}

export const ProductCard = ({ name, price, image }: Props) => {
  return (
    <View className="w-[48%] mb-4">
      <View className="bg-zinc-100 rounded-2xl p-1 h-40">
        <Image
          source={{ uri: image }}
          className="w-full h-full rounded-xl"
          resizeMode="cover"
        />

        <View className="absolute bottom-2 right-2 bg-white p-2 rounded-lg shadow">
          <Ionicons name="bag-handle-outline" size={16} color="#555" />
        </View>
      </View>

      <Text className="mt-2 text-zinc-700">{name}</Text>
      <Text className="font-semibold">S/. {price.toFixed(2)}</Text>
    </View>
  );
};
