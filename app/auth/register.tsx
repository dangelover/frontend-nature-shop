import { Picker } from "@react-native-picker/picker";
import colors from "@/theme/colors.json";
import { router } from "expo-router";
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
import { registerRequest } from "../core/services/auth.service";
import { RegisterDTO } from "../DTO/registroDto";

export default function RegisterScreen() {
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [rol, setRol] = useState<number>(1);

  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  const onRegister = async () => {
    if (password !== password2) {
      Alert.alert("Error", "Las contraseñas no coinciden");
      return;
    }
    if (dni.length !== 8) {
      Alert.alert("Error", "El dni debe ser de 8 caracteres");
      return;
    }

    if (rol === 2 && !direccion) {
      Alert.alert("Error", "La dirección es obligatoria para vendedor");
      return;
    }

    try {
      setLoading(true);
      const registro: RegisterDTO = {
        email: email,
        password: password,
        id_rol: rol,
        nombre: nombre,
        apellido: apellido,
        dni: Number(dni),
        telefono: Number(telefono),
        direccion: rol === 2 ? direccion : null,
      };
      await registerRequest(registro);

      Alert.alert("Éxito", "Usuario creado correctamente");
      router.push("/auth/login");
    } catch (error: any) {
      const msg =
        error?.response?.data?.mensaje || "No se pudo crear el usuario";
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 bg-white px-8 justify-center">
          <View className="flex-row items-center justify-center mb-8">
            <View className="flex-1 h-px bg-primary-500" />

            <View className="mx-4 w-24 h-24 rounded-full border border-primary-500 items-center justify-center">
              <Sprout size={40} color={colors.primary[500]} />
            </View>

            <View className="flex-1 h-px bg-primary-500" />
          </View>
          <Input label="Nombre" value={nombre} onChangeText={setNombre} />
          <View className="flex-row mb-6 items-end">
            {/* DNI */}
            <View className="flex-1 border-b border-zinc-300 mr-4">
              <Text className="text-zinc-500 text-sm mb-1">DNI</Text>
              <TextInput
                value={dni}
                onChangeText={setDni}
                className="py-2 text-zinc-800"
                keyboardType="numeric"
              />
            </View>

            {/* Rol */}
            <View className="flex-1 border-b border-zinc-300">
              <Text className="text-zinc-500 text-sm mb-1">Perfil</Text>
              <Picker
                selectedValue={rol}
                onValueChange={(value) => setRol(Number(value))}
                style={{ marginBottom: -6 }} // 🔥 ajusta altura visual
              >
                <Picker.Item label="Comprador" value={1} />
                <Picker.Item label="Vendedor" value={2} />
              </Picker>
            </View>
          </View>
          <Input label="Apellido" value={apellido} onChangeText={setApellido} />
          <View className="border-b border-zinc-300">
            <Text className="text-zinc-500 text-sm mb-1">Telefono</Text>
            <TextInput
              value={telefono}
              onChangeText={setTelefono}
              className="py-2 text-zinc-800"
              keyboardType="numeric"
            />
          </View>
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <PasswordInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            show={showPass}
            setShow={setShowPass}
          />

          <PasswordInput
            label="Confirmar Contraseña"
            value={password2}
            onChangeText={setPassword2}
            show={showPass2}
            setShow={setShowPass2}
          />
          {rol === 2 && (
            <Input
              label="Dirección"
              value={direccion}
              onChangeText={setDireccion}
            />
          )}

          <Pressable
            onPress={onRegister}
            disabled={loading}
            className="bg-primary-500 py-4 rounded-lg items-center shadow-md"
          >
            <Text className="text-white font-semibold text-lg">
              {loading ? "Registrando..." : "Registrarse"}
            </Text>
          </Pressable>
          <View className="mt-6 flex-row justify-center">
            <Text className="text-zinc-500">Ya tienes una cuenta? </Text>
            <Pressable onPress={() => router.push("/auth/login")}>
              <Text className="font-semibold text-primary-500">INGRESAR</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* COMPONENTES REUTILIZABLES */

function Input({ label, ...props }: any) {
  return (
    <View className="border-b border-zinc-300 mb-6">
      <Text className="text-zinc-500 text-sm mb-1">{label}</Text>
      <TextInput {...props} className="py-2 text-zinc-800" />
    </View>
  );
}

function PasswordInput({ label, value, onChangeText, show, setShow }: any) {
  return (
    <View className="border-b border-zinc-300 mb-6 flex-row items-center">
      <View className="flex-1">
        <Text className="text-zinc-500 text-sm mb-1">{label}</Text>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!show}
          className="py-2 text-zinc-800"
        />
      </View>

      <Pressable onPress={() => setShow(!show)}>
        {show ? (
          <EyeOff size={20} color="#555" />
        ) : (
          <Eye size={20} color="#555" />
        )}
      </Pressable>
    </View>
  );
}
