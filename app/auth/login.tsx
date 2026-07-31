import colors from "@/theme/colors.json";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { Eye, EyeOff, Sprout } from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { loginRequest } from "../core/services/login.service";
import { ApiResponse } from "./interfaces/api-response.interface";
import { LoginData } from "./interfaces/auth.interface";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const onLogin = async () => {
    try {
      setLoading(true);
      console.log(email, password);

      const data: ApiResponse<LoginData> = await loginRequest({
        email: email,
        password: password,
      });
      console.log("Login response:", data);
      if (!data.condicion || !data.data?.token) {
        Alert.alert("Error", data.mensaje);
        return;
      }
      await SecureStore.setItemAsync("token", data.data.token);
      await SecureStore.setItemAsync("userId", data.data.id.toString());
      await SecureStore.setItemAsync("rol", data.data.id_rol.toString());
      Alert.alert("Success", "Sesión iniciada correctamente");
      router.push("/(tabs)/home");
    } catch (error: any) {
      Alert.alert("Error", "No se pudo iniciar sesión");
    } finally {
      setLoading(false);
    }
  };
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 px-6 justify-center">
          {/* LOGO */}
          <View className="items-center mb-8">
            <View
              style={{
                width: 78,
                height: 78,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: colors.primary[200],
                backgroundColor: colors.primary[50],
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sprout size={34} color={colors.primary[500]} />
            </View>

            <View className="flex-row items-center mt-5">
              <View className="h-[1px] flex-1 bg-primary-200" />
              <View className="w-4" />
              <View className="h-[1px] flex-1 bg-primary-200" />
            </View>
          </View>

          {/* TITULO */}
          <Text className="text-3xl font-bold text-primary-500">
            Hola !
          </Text>

          <Text
            style={{ color: "#1B1B1B" }}
            className="text-3xl font-extrabold mb-8"
          >
            BIENVENIDO
          </Text>

          {/* CARD */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 28,
              paddingHorizontal: 22,
              paddingVertical: 26,
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 6 },
              elevation: 3,
              borderWidth: 1,
              borderColor: "#F3F4F6",
            }}
          >
            {/* EMAIL */}
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              className="py-3 text-zinc-900"
              style={{
                borderBottomWidth: 1,
                borderBottomColor: "#D1D5DB",
              }}
            />

            {/* PASSWORD */}
            <View
              className="flex-row items-center mt-6"
              style={{
                borderBottomWidth: 1,
                borderBottomColor: "#D1D5DB",
              }}
            >
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Contraseña"
                placeholderTextColor="#9CA3AF"
                secureTextEntry={!showPass}
                className="flex-1 py-3 text-zinc-900"
              />

              <Pressable onPress={() => setShowPass(!showPass)}>
                {showPass ? (
                  <EyeOff size={20} color="#374151" />
                ) : (
                  <Eye size={20} color="#374151" />
                )}
              </Pressable>
            </View>

            {/* OLVIDASTE */}
            <Pressable className="mt-6 items-center">
              <Text style={{ color: "#6B7280" }}>Olvidaste la contraseña?</Text>
            </Pressable>

            {/* BOTON */}
            <Pressable
              onPress={onLogin}
              disabled={loading}
              className="mt-8 py-4 rounded-2xl items-center"
              style={{
                backgroundColor: loading ? "#9CA3AF" : colors.primary[500],
              }}
            >
              <Text className="text-white font-bold text-lg">
                {loading ? "Ingresando..." : "Ingresar"}
              </Text>
            </Pressable>

            {/* REGISTRARSE */}
            <Pressable
              onPress={() => router.push("/auth/register")}
              className="mt-6 items-center"
            >
              <Text
                className="font-semibold tracking-widest"
                style={{ color: "#1B1B1B" }}
              >
                REGISTRARSE
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
