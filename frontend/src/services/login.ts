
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

export async function fazerLogin(
    email: string,
    senha: string
): Promise<UsuarioResponse> {
    return apiRequest<UsuarioResponse>("/api/usuarios/login", {
        method: "POST",
        body: JSON.stringify({
            email,
            senha,
        }),
    });
}
