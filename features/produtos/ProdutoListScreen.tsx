import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useRouter } from "expo-router";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import { useProdutos } from "./hooks/useProdutos";

export default function ProdutoListScreen() {
  const router = useRouter();

  const {
    data: listaProduto,
    isLoading,
    error,
    refetch,
  } = useProdutos();

  if (isLoading) {
    return (
      <ThemedView>
        <ActivityIndicator size="large" color="#007bff" />
        <ThemedText>Carregando produtos...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView>
        <ThemedText>Ocorreu um erro ao buscar os produtos.</ThemedText>
        <TouchableOpacity onPress={() => refetch()}>
          <ThemedText>Tentar Novamente</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  if (!listaProduto || listaProduto.length === 0) {
    return (
      <ThemedView style={{ flex: 1, marginTop: 20, alignItems: "center" }}>
        <ThemedText style={styles.titulo}>Nenhum produto cadastrado.</ThemedText>
        <Pressable
          onPress={() => router.push("/produto/create")}
          style={styles.botaoNovo}
        >
          <ThemedText>Novo Produto</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={{ flex: 1, marginTop: 20, alignItems: "center" }}>
      <ThemedText style={styles.titulo}>Lista de Produtos</ThemedText>
      <Pressable
        onPress={() => router.push("/produto/create")}
        style={styles.botaoNovo}
      >
        <ThemedText style={styles.botaoTexto}>Novo Produto</ThemedText>
      </Pressable>
      <FlatList
        style={styles.lista}
        data={listaProduto}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listaItems}>
            <View style={styles.listaTexto}>
              {item.foto ? (
                <Image source={{ uri: item.foto }} style={styles.itemImage} />
              ) : null}
              <ThemedText style={styles.itemText}>{item.nome}</ThemedText>
              <ThemedText style={styles.itemText}>{item.descricao}</ThemedText>
              <ThemedText style={styles.itemText}>Categoria: {item.categoria}</ThemedText>
              <ThemedText style={styles.itemText}>Qtd: {item.quantidade}</ThemedText>
              <ThemedText style={styles.itemText}>R$ {item.preco.toFixed(2)}</ThemedText>
              <ThemedText style={styles.itemText}>
                Fabricado: {item.dataFabricacao} • Válido: {item.dataValidade}
              </ThemedText>
              {item.latitude != null && item.longitude != null ? (
                <ThemedText style={styles.itemText}>
                  GPS: {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
                </ThemedText>
              ) : null}
            </View>
            <View style={styles.botoesContainer}>
              <Pressable
                onPress={() => router.push(`/produto/edit/${item.id}`)}
                style={styles.botaoEditar}
              >
                <ThemedText style={styles.botaoTexto}>Editar</ThemedText>
              </Pressable>
              <Pressable
                onPress={() => router.push(`/produto/delete/${item.id}`)}
                style={styles.botaoExcluir}
              >
                <ThemedText style={styles.botaoTexto}>Excluir</ThemedText>
              </Pressable>
            </View>
          </View>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 24,
    fontWeight: "700",
  },
  botaoEditar: {
    color: "white",
    marginTop: 5,
    backgroundColor: "#9999FF",
    padding: 8,
    borderRadius: 5,
    width: 80,
    alignItems: "center",
  },
  botaoExcluir: {
    color: "white",
    marginTop: 5,
    backgroundColor: "#FF6666",
    padding: 8,
    borderRadius: 5,
    width: 80,
    alignItems: "center",
  },
  botaoNovo: {
    color: "white",
    marginTop: 20,
    backgroundColor: "#9999FF",
    padding: 10,
    borderRadius: 5,
    width: 140,
    alignItems: "center",
  },
  lista: {
    width: "100%",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  listaItems: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    padding: 16,
    backgroundColor: "#FFF",
    marginBottom: 12,
  },
  listaTexto: {
    flex: 1,
  },
  itemImage: {
    width: 100,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  nome: {
    fontWeight: "700",
    marginBottom: 4,
  },
  itemText: {
    color: "#000",
  },
  botoesContainer: {
    justifyContent: "space-between",
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "600",
  },
});
