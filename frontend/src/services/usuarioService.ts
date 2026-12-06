import { apiRequest} from "./api.ts";

export interface UsuarioResponse{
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

export interface NovoCidadaoRequest{
    nome: string;
    email: string;
    senha: string;
    confirmarSenha: string;
    cpf: string;
}

export async function cadastrarCidadao(
    dados: NovoCidadaoRequest
): Promise<UsuarioResponse>{
    return apiRequest<UsuarioResponse>("/api/usuarios", {
        method: "POST",
        body: JSON.stringify(dados),
    });
}