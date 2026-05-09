import {
  Control,
  Controller,
  FieldErrors,
  RegisterOptions,
} from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import { Person } from "../interfaces/Person.interface";

interface Props {
  label: string;
  name: keyof Person;
  control: Control<Person>;
  rules?: RegisterOptions<Person, keyof Person>;
  errors: FieldErrors<Person>;
  editable: boolean;
}

export const FormItem: React.FC<Props> = ({
  label,
  name,
  control,
  rules,
  errors,
  editable,
}) => {
  return (
    <View className="mb-4">
      <Text className="text-zinc-500 text-sm">{label}</Text>

      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value ? String(value) : ""}
            onChangeText={onChange}
            editable={editable}
            className={`text-zinc-800 border-b ${
              errors[name] ? "border-red-500" : "border-zinc-300"
            }`}
          />
        )}
      />

      {errors[name] && (
        <Text className="text-red-500 text-xs mt-1">
          {errors[name]?.message as string}
        </Text>
      )}
    </View>
  );
};
