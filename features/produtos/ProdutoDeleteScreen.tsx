import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet } from "react-native";
import { useDeleteProduto } from "./hooks/useDeleteProduto";

export default function Delete({ id }: { id: string | string[] }) {
  const router = useRouter();
  const produtoId = Array.isArray(id) ? id[0] : id;
  const { mutate, isPending } = useDeleteProduto();

  return (
    <ThemedView style={{ flex: 1, marginTop: 20, alignItems: "center" }}>
      <ThemedText>Excluir Produto - ID: {produtoId}</ThemedText>
      <Pressable
        onPress={() => produtoId && mutate(produtoId)}
        style={styles.botaoExcluir}
      >
        <ThemedText>Confirmar exclusão</ThemedText>
      </Pressable>
      <Pressable onPress={() => router.back()} style={styles.botaoVoltar}>
        <ThemedText>Voltar</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  botaoExcluir: {
    color: "white",
    marginTop: 20,
    backgroundColor: "#FF6666",
    padding: 8,
    borderRadius: 5,
    width: 160,
    alignItems: "center",
  },
  botaoVoltar: {
    color: "white",
    marginTop: 20,
    backgroundColor: "#9999FF",
    padding: 8,
    borderRadius: 5,
    width: 120,
    alignItems: "center",
  },
});
