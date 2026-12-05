
import { apiRequest } from "./api";

export interface InscricaoEventoRequest {
    usuarioId: string;
}

export interface InscricaoEventoResponse {
    id: string;
    eventoId: string;
    eventoTitulo: string;
    eventoInicio: string;
    eventoLocal: string;
    usuarioId: string;
    usuarioNome: string;
    dataInscricao: string;
}

export interface VagasEventoResponse {
    vagasRestantes: number;
}

export async function inscreverEmEvento(
    eventoId: string,
    usuarioId: string
): Promise<InscricaoEventoResponse> {
    return apiRequest<InscricaoEventoResponse>(
        `/api/eventos/${eventoId}/inscricao`,
        {
            method: "POST",
            body: JSON.stringify({ usuarioId }),
        }
    );
}

export async function listarInscricoesDoEvento(
    eventoId: string
): Promise<InscricaoEventoResponse[]> {
    return apiRequest<InscricaoEventoResponse[]>(
        `/api/eventos/${eventoId}/inscricoes`
    );
}

export async function consultarVagasRestantes(
    eventoId: string
): Promise<VagasEventoResponse> {
    return apiRequest<VagasEventoResponse>(
        `/api/eventos/${eventoId}/vagas`
    );
}

export async function listarInscricoesDoUsuario(
    usuarioId: string
): Promise<InscricaoEventoResponse[]> {
    return apiRequest<InscricaoEventoResponse[]>(
        `/api/inscricoes?usuarioId=${usuarioId}`
    );
}

export async function cancelarInscricao(
    id: string,
    usuarioId: string
): Promise<void> {
    return apiRequest<void>(
        `/api/inscricoes/${id}?usuarioId=${usuarioId}`,
        {
            method: "DELETE",
        }
    );
}
