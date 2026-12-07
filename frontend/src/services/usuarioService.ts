
import { apiRequest } from "./api";

export interface UsuarioResponse {
    id: string;
    nome: string;
    email: string;
    perfil: string | null;
    telefone: string | null;
    cidade: string | null;
    fotoUrl: string | null;
    ativo: boolean;
    dataCadastro: string;
}

export interface NovoCidadaoRequest {
    nome: string;
    email: string;
    senha: string;
    confirmarSenha: string;
    cpf: string;
}

export async function listarUsuarios(): Promise<UsuarioResponse[]> {
    return apiRequest<UsuarioResponse[]>("/api/usuarios");
}

export async function buscarUsuarioPorId(
    id: string
): Promise<UsuarioResponse> {
    return apiRequest<UsuarioResponse>(`/api/usuarios/${id}`);
}

// Cadastro de cidadão
export async function cadastrarCidadao(
    dados: NovoCidadaoRequest
): Promise<UsuarioResponse> {
    return apiRequest<UsuarioResponse>("/api/usuarios", {
        method: "POST",
        body: JSON.stringify(dados),
    });
}

// Mantém compatibilidade com possíveis outros arquivos
export const cadastrarUsuario = cadastrarCidadao;

export async function removerUsuario(id: string): Promise<void> {
    return apiRequest<void>(`/api/usuarios/${id}`, {
        method: "DELETE",
    });
}
