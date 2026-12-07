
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
    dataNascimento?: string;
    telefone?: string;
    cidade?: string;
    foto?: File | null;
}

export async function listarUsuarios(): Promise<UsuarioResponse[]> {
    return apiRequest<UsuarioResponse[]>("/api/usuarios");
}

export async function buscarUsuarioPorId(
    id: string
): Promise<UsuarioResponse> {
    return apiRequest<UsuarioResponse>(`/api/usuarios/${id}`);
}

// Cadastro de cidadão com envio de foto
export async function cadastrarCidadao(
    dados: NovoCidadaoRequest
): Promise<UsuarioResponse> {
    const formulario = new FormData();

    formulario.append("nome", dados.nome);
    formulario.append("email", dados.email);
    formulario.append("senha", dados.senha);
    formulario.append("confirmarSenha", dados.confirmarSenha);
    formulario.append("cpf", dados.cpf);

    if (dados.dataNascimento) {
        formulario.append("dataNascimento", dados.dataNascimento);
    }

    if (dados.telefone) {
        formulario.append("telefone", dados.telefone);
    }

    if (dados.cidade) {
        formulario.append("cidade", dados.cidade);
    }

    if (dados.foto) {
        formulario.append("foto", dados.foto);
    }

    return apiRequest<UsuarioResponse>("/api/usuarios", {
        method: "POST",
        body: formulario,
    });
}

// Mantém compatibilidade com possíveis outros arquivos
export const cadastrarUsuario = cadastrarCidadao;

export async function removerUsuario(id: string): Promise<void> {
    return apiRequest<void>(`/api/usuarios/${id}`, {
        method: "DELETE",
    });
}

