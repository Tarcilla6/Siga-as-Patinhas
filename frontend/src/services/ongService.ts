import { apiRequest } from "./api";

export interface OngResponse {
  id: string;
  nome: string;
  cnpj: string;
  registro: string;
  responsavelLegal: string;
  email: string;
  telefone: string;
  endereco: string;
  descricao: string;
  documentoUrl: string;
  statusValidacao: string | null;
  ativa: boolean;
  representanteId: string | null;
  dataCadastro: string;
}

export interface NovaOngRequest {
  nome: string;
  cnpj: string;
  registro: string;
  responsavelLegal: string;
  email: string;
  telefone: string;
  endereco: string;
  descricao: string;
  documentoUrl: string;
  representanteId: string;
}

export async function cadastrarOng(
  dados: NovaOngRequest,
): Promise<OngResponse> {
  return apiRequest<OngResponse>("/api/ongs", {
    method: "POST",
    body: JSON.stringify(dados),
  });
}

export async function buscarOngPorId(id: string): Promise<OngResponse> {
  return apiRequest<OngResponse>(`/api/ongs/${id}`);
}
