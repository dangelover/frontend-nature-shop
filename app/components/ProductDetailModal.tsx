import { ProductDetail } from "@/app/auth/interfaces/ProductDetail.interface";
import { getProductDetail } from "@/app/core/services/product.service";
import colors from "@/theme/colors.json";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  initialWindowMetrics,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

interface Props {
  productId: number;
  onClose: () => void;
  onAddToCart: (product: ProductDetail, quantity: number) => void;
}

export const ProductDetailModal = ({
  productId,
  onClose,
  onAddToCart,
}: Props) => {
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const insets = useSafeAreaInsets();

  const safeTop =
    insets.top || initialWindowMetrics?.insets.top || 0;
  const safeBottom =
    insets.bottom || initialWindowMetrics?.insets.bottom || 0;

  useEffect(() => {
    let ignoreResult = false;

    const loadDetail = async () => {
      setLoading(true);
      setError(false);

      try {
        const response = await getProductDetail(productId);
        if (ignoreResult) return;

        if (!response.data) {
          setError(true);
          return;
        }

        setProduct(response.data);
        setQuantity(
          response.data.disponible && response.data.stock > 0 ? 1 : 0,
        );
      } catch (requestError) {
        if (!ignoreResult) {
          console.log("Error al obtener el detalle del producto", requestError);
          setError(true);
        }
      } finally {
        if (!ignoreResult) setLoading(false);
      }
    };

    loadDetail();

    return () => {
      ignoreResult = true;
    };
  }, [productId, reloadKey]);

  const galleryImages = useMemo(() => {
    if (!product) return [];

    const orderedImages = [...(product.imagenes ?? [])]
      .sort((first, second) => first.orden - second.orden)
      .map((image) => image.url);

    return Array.from(
      new Set(
        [product.imagenPrincipalUrl, ...orderedImages].filter(
          (image): image is string => Boolean(image),
        ),
      ),
    );
  }, [product]);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!carouselWidth) return;

    setActiveImage(
      Math.round(event.nativeEvent.contentOffset.x / carouselWidth),
    );
  };

  const maxQuantity = Math.max(0, Math.floor(product?.stock ?? 0));
  const canAddToCart = Boolean(
    product &&
      product.disponible &&
      maxQuantity > 0 &&
      quantity >= 1 &&
      quantity <= maxQuantity,
  );
  const totalAmount = product ? product.precio * quantity : 0;
  const canDecreaseQuantity = canAddToCart && quantity > 1;
  const canIncreaseQuantity = canAddToCart && quantity < maxQuantity;

  return (
    <Modal
      visible
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          paddingTop: safeTop,
          backgroundColor: "#ffffff",
        }}
      >
        <View
          className="border-b border-zinc-100"
          style={{
            height: 56,
            paddingHorizontal: 16,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cerrar detalle"
            hitSlop={8}
            style={({ pressed }) => ({
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#f4f4f5",
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Ionicons name="close" size={24} color="#27272a" />
          </Pressable>

          <Text className="text-base font-semibold text-zinc-800">
            Detalle del producto
          </Text>

          <View className="h-10 w-10" />
        </View>

        {loading ? (
          <View
            className="items-center justify-center px-6"
            style={{ flex: 1 }}
          >
            <ActivityIndicator size="large" color={colors.primary[500]} />
            <Text className="mt-4 font-medium text-zinc-600">
              Cargando producto...
            </Text>
            <Text className="mt-1 text-center text-sm text-zinc-400">
              Estamos preparando todos sus detalles.
            </Text>
          </View>
        ) : error || !product ? (
          <View
            className="items-center justify-center px-8"
            style={{ flex: 1 }}
          >
            <View className="h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <Ionicons
                name="cloud-offline-outline"
                size={30}
                color="#dc2626"
              />
            </View>
            <Text className="mt-4 text-lg font-semibold text-zinc-800">
              No pudimos cargar el producto
            </Text>
            <Text className="mt-2 text-center text-sm leading-5 text-zinc-500">
              Revisa tu conexión e inténtalo nuevamente.
            </Text>
            <Pressable
              onPress={() => setReloadKey((current) => current + 1)}
              className="mt-5 rounded-xl bg-primary-500 px-6 py-3"
              accessibilityRole="button"
            >
              <Text className="font-semibold text-white">Reintentar</Text>
            </Pressable>
          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <ScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
            >
              <View
                className="h-80 overflow-hidden bg-zinc-100"
                onLayout={(event) =>
                  setCarouselWidth(event.nativeEvent.layout.width)
                }
              >
                {galleryImages.length === 0 ? (
                  <View className="flex-1 items-center justify-center">
                    <Ionicons name="image-outline" size={48} color="#a1a1aa" />
                  </View>
                ) : galleryImages.length === 1 ? (
                  <Image
                    source={{ uri: galleryImages[0] }}
                    className="h-full w-full"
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
                  >
                    {galleryImages.map((image, index) => (
                      <Image
                        key={`${image}-${index}`}
                        source={{ uri: image }}
                        style={{ width: carouselWidth, height: "100%" }}
                        resizeMode="cover"
                      />
                    ))}
                  </ScrollView>
                ) : null}

                {galleryImages.length > 1 && (
                  <View
                    className="absolute bottom-4 left-0 right-0 flex-row justify-center"
                    pointerEvents="none"
                  >
                    {galleryImages.map((_, index) => (
                      <View
                        key={index}
                        className="mx-1 h-2 rounded-full"
                        style={{
                          width: index === activeImage ? 22 : 8,
                          backgroundColor:
                            index === activeImage
                              ? "#ffffff"
                              : "rgba(255, 255, 255, 0.65)",
                        }}
                      />
                    ))}
                  </View>
                )}
              </View>

              <View className="px-5 pt-5">
                <Text className="text-xs font-semibold uppercase tracking-wider text-primary-500">
                  {product.categoriaNombre}
                </Text>

                <View className="mt-1 flex-row items-start justify-between">
                  <Text className="mr-4 flex-1 text-2xl font-bold leading-8 text-zinc-900">
                    {product.nombre}
                  </Text>
                  <Text className="text-2xl font-bold text-primary-500">
                    S/. {product.precio.toFixed(2)}
                  </Text>
                </View>

                <View className="mt-4 flex-row">
                  <View
                    className="mr-3 flex-row items-center rounded-full px-3 py-2"
                    style={{
                      backgroundColor: canAddToCart
                        ? colors.primary[50]
                        : "#fee2e2",
                    }}
                  >
                    <View
                      className="mr-2 h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: canAddToCart
                          ? colors.primary[500]
                          : "#dc2626",
                      }}
                    />
                    <Text
                      className="text-xs font-semibold"
                      style={{
                        color: canAddToCart ? colors.primary[700] : "#991b1b",
                      }}
                    >
                      {canAddToCart ? "Disponible" : "No disponible"}
                    </Text>
                  </View>

                  <View className="flex-row items-center rounded-full bg-zinc-100 px-3 py-2">
                    <Ionicons name="cube-outline" size={15} color="#52525b" />
                    <Text className="ml-2 text-xs font-semibold text-zinc-600">
                      {product.stock} en stock
                    </Text>
                  </View>
                </View>

                <View className="mt-6 rounded-2xl border border-primary-100 bg-primary-50 p-4">
                  <View className="flex-row items-center justify-between">
                    <View className="mr-3 flex-1">
                      <Text className="text-base font-bold text-zinc-800">
                        Cantidad
                      </Text>
                      <Text className="mt-1 text-xs text-zinc-500">
                        Máximo {maxQuantity} unidades disponibles
                      </Text>
                    </View>

                    <View className="h-12 flex-row items-center overflow-hidden rounded-xl border border-primary-200 bg-white">
                      <Pressable
                        onPress={() =>
                          setQuantity((current) => Math.max(1, current - 1))
                        }
                        disabled={!canDecreaseQuantity}
                        accessibilityRole="button"
                        accessibilityLabel="Disminuir cantidad"
                        accessibilityState={{
                          disabled: !canDecreaseQuantity,
                        }}
                        className="h-full w-11 items-center justify-center"
                        style={({ pressed }) => ({
                          backgroundColor: pressed
                            ? colors.primary[100]
                            : "#ffffff",
                          opacity: canDecreaseQuantity ? 1 : 0.35,
                        })}
                      >
                        <Ionicons
                          name="remove"
                          size={21}
                          color={colors.primary[700]}
                        />
                      </Pressable>

                      <View className="h-full w-12 items-center justify-center border-x border-primary-100 bg-primary-50">
                        <Text className="text-lg font-bold text-primary-700">
                          {quantity}
                        </Text>
                      </View>

                      <Pressable
                        onPress={() =>
                          setQuantity((current) =>
                            Math.min(maxQuantity, current + 1),
                          )
                        }
                        disabled={!canIncreaseQuantity}
                        accessibilityRole="button"
                        accessibilityLabel="Aumentar cantidad"
                        accessibilityState={{
                          disabled: !canIncreaseQuantity,
                        }}
                        className="h-full w-11 items-center justify-center"
                        style={({ pressed }) => ({
                          backgroundColor: pressed
                            ? colors.primary[100]
                            : "#ffffff",
                          opacity: canIncreaseQuantity ? 1 : 0.35,
                        })}
                      >
                        <Ionicons
                          name="add"
                          size={21}
                          color={colors.primary[700]}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>

                <View className="mt-7">
                  <Text className="text-lg font-bold text-zinc-800">
                    Descripción
                  </Text>
                  <Text className="mt-2 text-base leading-6 text-zinc-600">
                    {product.descripcion ||
                      "Este producto no tiene descripción."}
                  </Text>
                </View>

                <View className="mt-7">
                  <Text className="text-lg font-bold text-zinc-800">
                    Vendedor
                  </Text>
                  <View className="mt-3 flex-row items-center rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                    <View className="h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                      <Ionicons
                        name="person-outline"
                        size={24}
                        color={colors.primary[700]}
                      />
                    </View>
                    <View className="ml-3 flex-1">
                      <Text
                        className="font-semibold text-zinc-800"
                        numberOfLines={2}
                      >
                        {product.vendedorNombre}
                      </Text>
                      <Text
                        className="mt-1 text-sm text-zinc-500"
                        numberOfLines={1}
                      >
                        {product.vendedorEmail}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>

            <View
              className="border-t border-zinc-200"
              style={{
                flexShrink: 0,
                paddingHorizontal: 20,
                paddingTop: 14,
                paddingBottom: Math.max(14, safeBottom),
                backgroundColor: "#ffffff",
              }}
            >
              <View className="mb-3 flex-row items-end justify-between">
                <View>
                  <Text className="text-xs font-medium text-zinc-500">
                    Seleccionaste
                  </Text>
                  <Text className="mt-0.5 text-sm font-semibold text-zinc-800">
                    {quantity} {quantity === 1 ? "unidad" : "unidades"}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-xs font-medium text-zinc-500">
                    Total
                  </Text>
                  <Text className="mt-0.5 text-xl font-bold text-primary-700">
                    S/. {totalAmount.toFixed(2)}
                  </Text>
                </View>
              </View>

              <View
                style={{
                  height: 58,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: canAddToCart
                    ? colors.primary[900]
                    : "#d4d4d8",
                  backgroundColor: canAddToCart
                    ? colors.primary[700]
                    : "#e4e4e7",
                  shadowColor: colors.primary[900],
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: canAddToCart ? 0.24 : 0,
                  shadowRadius: 7,
                  elevation: canAddToCart ? 5 : 0,
                }}
              >
                <Pressable
                  onPress={() => onAddToCart(product, quantity)}
                  disabled={!canAddToCart}
                  accessibilityRole="button"
                  accessibilityLabel={
                    canAddToCart
                      ? `Agregar ${quantity} ${
                          quantity === 1 ? "unidad" : "unidades"
                        } de ${product.nombre} al carrito por S/. ${totalAmount.toFixed(2)}`
                      : `${product.nombre} está agotado`
                  }
                  accessibilityState={{ disabled: !canAddToCart }}
                  android_ripple={{
                    color: canAddToCart
                      ? "rgba(255, 255, 255, 0.18)"
                      : "rgba(113, 113, 122, 0.08)",
                  }}
                  style={{
                    flex: 1,
                    borderRadius: 16,
                  }}
                >
                  <View
                    pointerEvents="none"
                    style={{
                      flex: 1,
                      paddingHorizontal: 20,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <View
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: canAddToCart
                          ? "rgba(255, 255, 255, 0.16)"
                          : "#d4d4d8",
                      }}
                    >
                      <Ionicons
                        name={canAddToCart ? "cart-outline" : "ban-outline"}
                        size={20}
                        color={canAddToCart ? "#ffffff" : "#71717a"}
                      />
                    </View>
                    <Text
                      numberOfLines={1}
                      style={{
                        marginLeft: 11,
                        color: canAddToCart ? "#ffffff" : "#71717a",
                        fontSize: 17,
                        lineHeight: 22,
                        fontWeight: "700",
                        letterSpacing: 0.2,
                      }}
                    >
                      {canAddToCart
                        ? "Agregar al carrito"
                        : "Producto agotado"}
                    </Text>
                  </View>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
};
