import { Ionicons } from "@expo/vector-icons";
import colors from "@/theme/colors.json";
import { useEffect, useState } from "react";
import {
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

interface Props {
  name: string;
  price: number;
  images: string[];
  onPress: () => void;
  onBagPress?: () => void;
}

export const ProductCard = ({
  name,
  price,
  images,
  onPress,
  onBagPress,
}: Props) => {
  const [activeImage, setActiveImage] = useState(0);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const availableImages = images.filter(Boolean);

  useEffect(() => {
    setActiveImage(0);
  }, [images]);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!carouselWidth) return;

    const nextImage = Math.round(
      event.nativeEvent.contentOffset.x / carouselWidth,
    );
    setActiveImage(nextImage);
  };

  return (
    <Pressable
      className="mb-4 w-[48%]"
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Ver detalle de ${name}`}
      style={({ pressed }) => ({
        opacity: pressed ? 0.88 : 1,
        transform: [{ scale: pressed ? 0.985 : 1 }],
      })}
    >
      <View
        className="bg-zinc-100 rounded-2xl h-40 overflow-hidden"
        onLayout={(event) => setCarouselWidth(event.nativeEvent.layout.width)}
      >
        {availableImages.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Ionicons name="image-outline" size={32} color="#a1a1aa" />
          </View>
        ) : availableImages.length === 1 ? (
          <Image
            source={{ uri: availableImages[0] }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : carouselWidth > 0 ? (
          <ScrollView
            horizontal
            pagingEnabled
            nestedScrollEnabled
            directionalLockEnabled
            style={{ flex: 1 }}
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleScrollEnd}
            scrollEventThrottle={16}
          >
            {availableImages.map((image, index) => (
              <Image
                key={`${image}-${index}`}
                source={{ uri: image }}
                style={{ width: carouselWidth, height: "100%" }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>
        ) : null}

        {availableImages.length > 1 && (
          <View
            className="absolute bottom-3 left-0 right-0 flex-row justify-center"
            pointerEvents="none"
          >
            {availableImages.map((_, index) => (
              <View
                key={index}
                className="mx-0.5 h-1.5 rounded-full"
                style={{
                  width: index === activeImage ? 16 : 6,
                  backgroundColor:
                    index === activeImage
                      ? "#ffffff"
                      : "rgba(255, 255, 255, 0.6)",
                }}
              />
            ))}
          </View>
        )}

        <Pressable
          className="absolute bottom-2 right-2 bg-white p-2 rounded-lg shadow"
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Agregar ${name} al carrito`}
          onPress={(event) => {
            event.stopPropagation();
            onBagPress?.();
          }}
        >
          <Ionicons
            name="bag-handle-outline"
            size={16}
            color={colors.primary[500]}
          />
        </Pressable>
      </View>

      <Text className="mt-2 text-zinc-700">{name}</Text>
      <Text className="font-semibold text-primary-500">
        S/. {price.toFixed(2)}
      </Text>
    </Pressable>
  );
};
