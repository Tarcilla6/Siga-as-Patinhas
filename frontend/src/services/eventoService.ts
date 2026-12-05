
import { apiRequest } from "./api";

export interface EventoResponse {
    id: string;
    titulo: string;
    descricao: string;
    tipo: string;
    inicio: string;
    fim: string;
    local: string;
    vagasTotais: number;
    vagasRestantes: number;
    gratuito: boolean;
    destaque: boolean;
    imagemUrl: string;
    ongId: string;
    ongNome: string;
}

export async function listarEventos(): Promise<EventoResponse[]> {
    return apiRequest<EventoResponse[]>("/api/eventos");
}

export async function buscarEventoPorId(id: string): Promise<EventoResponse> {
    return apiRequest<EventoResponse>(`/api/eventos/${id}`);
}
