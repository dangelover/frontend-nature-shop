import { person, updatePerson } from "@/app/core/services/person.service";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";
// import { ProfileItem } from "./components/FormItem";
import { updatePersondto } from "@/app/DTO/updatePersonDto";
import { SafeAreaView } from "react-native-safe-area-context";
import { FormItem } from "./components/FormItem";
import { Person } from "./interfaces/Person.interface";

export default function ProfileScreen() {
  const [profile, setProfile] = useState<Person | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<Person>({
    shouldUnregister: true,
  });

  const loadProfile = async () => {
    const userId = await SecureStore.getItemAsync("userId");
    console.log(userId);

    if (!userId) return;

    const res = await person(Number(userId));
    if (res.data) {
      setProfile(res.data);
      reset(res.data);
    }
  };
  useEffect(() => {
    loadProfile();
  }, []);
  const onSubmit = async (data: Person) => {
    console.log("Guardar:", data);
    const userId = await SecureStore.getItemAsync("userId");
    if (!userId) return;
    setProfile(data);
    if (!profile) return;
    try {
      setLoading(true);
      const personUpdate: updatePersondto = {
        idUsuario: Number(userId),
        email: data.email,
        nombre: data.nombre,
        apellido: data.apellido,
        dni: +data.dni,
        telefono: +data.telefono,
        direccion: data.direccion,
      };
      const res = await updatePerson(personUpdate);
      await loadProfile();
      Alert.alert("Éxito", "Usuario actualizado correctamente");
    } catch (error: any) {
      const msg =
        error?.response?.data?.mensaje || "No se pudo crear el usuario";
      Alert.alert("Error", msg);
    }
    setLoading(false);
    setIsEditing(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* 🔹 CONTENIDO SCROLL */}
      <ScrollView
        className="flex-1 px-4 pt-6"
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* TITULO */}
        <Text className="text-center text-4xl font-bold text-primary-500">
          {profile?.rol ?? "Usuario"}
        </Text>

        {/* AVATAR */}
        <View className="items-center mt-4">
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
            }}
            className="w-24 h-24"
          />
        </View>

        {/* BIENVENIDA */}
        <Text className="text-center text-zinc-600 mt-2">
          ¡BIENVENIDO A TU PERFIL QUERIDO {profile?.nombre?.toUpperCase() ?? ""}
          !
        </Text>

        {/* FORM */}
        <View className="bg-zinc-100 rounded-2xl p-4 mt-6">
          <FormItem
            label="Nombre"
            name="nombre"
            control={control}
            editable={isEditing}
            errors={errors}
            rules={{ required: "El nombre es obligatorio" }}
          />

          <FormItem
            label="Apellido"
            name="apellido"
            control={control}
            editable={isEditing}
            errors={errors}
            rules={{ required: "El apellido es obligatorio" }}
          />

          <FormItem
            label="DNI"
            name="dni"
            control={control}
            editable={isEditing}
            errors={errors}
            rules={{
              required: "El DNI es obligatorio",
              minLength: { value: 8, message: "Debe tener 8 dígitos" },
            }}
          />
          {profile?.rol === "VENDEDOR" && (
            <FormItem
              label="Dirección"
              name="direccion"
              control={control}
              editable={isEditing}
              errors={errors}
              rules={{
                validate: (value) => {
                  if (profile?.rol === "VENDEDOR" && !value) {
                    return "La dirección es obligatoria";
                  }
                  return true;
                },
              }}
            />
          )}
          <FormItem
            label="Teléfono"
            name="telefono"
            control={control}
            editable={isEditing}
            errors={errors}
            rules={{
              required: "El teléfono es obligatorio",
              minLength: { value: 9, message: "Debe tener 9 dígitos" },
            }}
          />

          <FormItem
            label="Email"
            name="email"
            control={control}
            editable={isEditing}
            errors={errors}
            rules={{
              required: "El email es obligatorio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Email inválido",
              },
            }}
          />
        </View>
      </ScrollView>

      {/* 🔹 BOTONES FIJOS */}
      <View className="px-4  pt-3 bg-white border-t border-zinc-200">
        <Pressable
          onPress={
            isEditing ? handleSubmit(onSubmit) : () => setIsEditing(true)
          }
          disabled={isEditing && !isDirty}
          className={`py-4 rounded-xl items-center ${
            isEditing && !isDirty ? "bg-zinc-400" : "bg-primary-500"
          }`}
        >
          <Text className="text-white font-bold">
            {isEditing ? "Guardar" : "Editar"}
          </Text>
        </Pressable>

        {isEditing && (
          <Pressable
            onPress={() => {
              reset(profile!);
              setIsEditing(false);
            }}
            className="mt-3 items-center rounded-xl bg-red-500 py-4 "
          >
            <Text className="text-white font-semibold ">Cancelar</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}
