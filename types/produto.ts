export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  quantidade: number;
  dataFabricacao: string;
  dataValidade: string;
  foto?: string;
  latitude?: number;
  longitude?: number;
}
