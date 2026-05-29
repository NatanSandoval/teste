import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { yupResolver } from "@hookform/resolvers/yup";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    ActivityIndicator,
    Alert,
    Button,
    Image,
    ScrollView,
    StyleSheet,
    TextInput,
    View
} from "react-native";
import * as yup from "yup";
import { useProduto } from "./hooks/useProduto";
import { useUpdateProduto } from "./hooks/useUpdateProduto";

const schema = yup
  .object({
    nome: yup
      .string()
      .required("O nome é obrigatório")
      .matches(/^[A-Za-zÀ-ÿ\s]+$/, "O nome deve conter apenas letras e espaços"),
    descricao: yup.string().required("A descrição é obrigatória"),
    categoria: yup.string().required("A categoria é obrigatória"),
    preco: yup
      .string()
      .transform((value) => value.replace(",", "."))
      .test("is-number", "Preço inválido", (value) =>
        !isNaN(parseFloat(value as string)),
      )
      .required("O preço é obrigatório"),
    quantidade: yup
      .number()
      .typeError("Quantidade inválida")
      .integer("Quantidade deve ser um número inteiro")
      .positive("Quantidade deve ser maior que zero")
      .required("A quantidade é obrigatória"),
    dataFabricacao: yup
      .string()
      .required("A data de fabricação é obrigatória"),
    dataValidade: yup
      .string()
      .required("A data de validade é obrigatória"),
    foto: yup.string().required("A foto é obrigatória"),
    latitude: yup
      .number()
      .typeError("Latitude inválida")
      .required("Latitude é obrigatória"),
    longitude: yup
      .number()
      .typeError("Longitude inválida")
      .required("Longitude é obrigatória"),
  })
  .required();

export default function ProdutoEditScreen({ id }: { id: string }) {
  const { data: produto, isLoading } = useProduto(id);
  const { mutate } = useUpdateProduto();

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<any>({
    mode: "onChange",
    defaultValues: {
      nome: "",
      descricao: "",
      categoria: "",
      preco: "",
      quantidade: "",
      dataFabricacao: "",
      dataValidade: "",
      foto: "",
      latitude: undefined,
      longitude: undefined,
    },
    resolver: yupResolver(schema),
  });

  const foto = watch("foto");
  const latitude = watch("latitude");
  const longitude = watch("longitude");

  useEffect(() => {
    if (produto) {
      reset({
        nome: produto.nome,
        descricao: produto.descricao,
        categoria: produto.categoria,
        preco: produto.preco.toString(),
        quantidade: produto.quantidade,
        dataFabricacao: produto.dataFabricacao,
        dataValidade: produto.dataValidade,
        foto: produto.foto || "",
        latitude: produto.latitude,
        longitude: produto.longitude,
      });
    }
  }, [produto, reset]);

  const selecionarFoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.5,
      base64: true,
    });

    if (result.canceled) {
      return;
    }

    const asset = result.assets[0];
    if (asset.base64) {
      setValue("foto", `data:image/jpeg;base64,${asset.base64}`, {
        shouldValidate: true,
      });
    }
  };

  const capturarLocalizacao = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permissão negada",
          "Para capturar o GPS, permita o acesso à localização nas configurações do app."
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });

      setValue("latitude", location.coords.latitude, { shouldValidate: true });
      setValue("longitude", location.coords.longitude, { shouldValidate: true });
    } catch (error) {
      Alert.alert(
        "Erro de localização",
        "Não foi possível obter a localização. Tente novamente."
      );
    }
  };

  const onSubmit = (data: any) => {
    mutate({
      id,
      data: {
        nome: data.nome,
        descricao: data.descricao,
        categoria: data.categoria,
        preco: parseFloat(data.preco.replace(",", ".")),
        quantidade: Number(data.quantidade),
        dataFabricacao: data.dataFabricacao,
        dataValidade: data.dataValidade,
        foto: data.foto,
        latitude: data.latitude,
        longitude: data.longitude,
      },
    });
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" color="#007bff" />
        <ThemedText>Carregando produto...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Controller
        control={control}
        name="nome"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value}
            placeholder="Nome"
            placeholderTextColor="#777"
          />
        )}
      />
      {errors.nome?.message && (
        <ThemedText style={styles.errorText}>{String(errors.nome?.message)}</ThemedText>
      )}

      <Controller
        control={control}
        name="descricao"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value}
            placeholder="Descrição"
            placeholderTextColor="#777"
          />
        )}
      />
      {errors.descricao?.message && (
        <ThemedText style={styles.errorText}>{String(errors.descricao?.message)}</ThemedText>
      )}

      <Controller
        control={control}
        name="categoria"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value}
            placeholder="Categoria"
            placeholderTextColor="#777"
          />
        )}
      />
      {errors.categoria?.message && (
        <ThemedText style={styles.errorText}>{String(errors.categoria?.message)}</ThemedText>
      )}

      <Controller
        control={control}
        name="preco"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value ? value.toString() : ""}
            placeholder="Preço"
            placeholderTextColor="#777"
            keyboardType="numeric"
          />
        )}
      />
      {errors.preco?.message && (
        <ThemedText style={styles.errorText}>
          {String(errors.preco?.message)}
        </ThemedText>
      )}

      <Controller
        control={control}
        name="quantidade"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value ? value.toString() : ""}
            placeholder="Quantidade"
            placeholderTextColor="#777"
            keyboardType="numeric"
          />
        )}
      />
      {errors.quantidade?.message && (
        <ThemedText style={styles.errorText}>
          {String(errors.quantidade?.message)}
        </ThemedText>
      )}

      <Controller
        control={control}
        name="dataFabricacao"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value}
            placeholder="Data de fabricação (YYYY-MM-DD)"
            placeholderTextColor="#777"
          />
        )}
      />
      {errors.dataFabricacao && (
        <ThemedText style={styles.errorText}>
          {String(errors.dataFabricacao?.message)}
        </ThemedText>
      )}

      <Controller
        control={control}
        name="dataValidade"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value}
            placeholder="Data de validade (YYYY-MM-DD)"
            placeholderTextColor="#777"
          />
        )}
      />
      {errors.dataValidade && (
        <ThemedText style={styles.errorText}>
          {String(errors.dataValidade?.message)}
        </ThemedText>
      )}

      <View style={styles.actionsRow}>
        <Button title="Selecionar Foto" onPress={selecionarFoto} />
        <Button title="Capturar GPS" onPress={capturarLocalizacao} />
      </View>
      {foto ? (
        <Image source={{ uri: foto }} style={styles.previewImage} />
      ) : (
        <ThemedText style={styles.infoText}>Nenhuma foto selecionada ainda.</ThemedText>
      )}
      {(errors.foto || errors.latitude || errors.longitude) && (
        <View style={styles.errorGroup}>
          {errors.foto?.message && (
            <ThemedText style={styles.errorText}>{String(errors.foto?.message)}</ThemedText>
          )}
          {errors.latitude?.message && (
            <ThemedText style={styles.errorText}>{String(errors.latitude?.message)}</ThemedText>
          )}
          {errors.longitude?.message && (
            <ThemedText style={styles.errorText}>{String(errors.longitude?.message)}</ThemedText>
          )}
        </View>
      )}
      {latitude != null && longitude != null && (
        <ThemedText style={styles.coordinatesText}>
          GPS: {latitude.toFixed(6)}, {longitude.toFixed(6)}
        </ThemedText>
      )}

      <Button title="Salvar" onPress={handleSubmit(onSubmit)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "transparent",
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
    color: "#000",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 12,
  },
  previewImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
  },
  infoText: {
    color: "#555",
    marginBottom: 12,
  },
  coordinatesText: {
    color: "#333",
    marginBottom: 12,
  },
  errorGroup: {
    marginBottom: 10,
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  },
});
