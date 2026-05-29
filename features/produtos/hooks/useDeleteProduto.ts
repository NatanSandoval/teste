import api from "@/services/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { Alert } from "react-native";

export function useDeleteProduto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/produtos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
      Alert.alert("Sucesso", "Produto excluído com sucesso!");
      router.push("/produtos");
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || "Erro ao excluir produto";
      Alert.alert("Erro", message);
    },
  });
}
