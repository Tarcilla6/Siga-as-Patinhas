
import { apiRequest } from "./api";

export interface AnimalResponse {
    id: string;
    nome: string;
    especie: string;
    sexo: string;
    idadeMeses: number;
    porte: string;
    castrado: boolean;
    vacinado: boolean;
    conviveBemComCaes: boolean;
    status: string;
    bairro: string;
    historia: string;
    temperamentos: string[];
    fotos: string[];
    responsavel: {
        id: string;
        nome: string;
        verificado: boolean;
        respondeEmHoras: number;
    };
}

export async function listarAnimaisDisponiveis(): Promise<AnimalResponse[]> {
    return apiRequest<AnimalResponse[]>("/api/animais/disponiveis");
}

export async function buscarAnimalPorId(id: string): Promise<AnimalResponse> {
    return apiRequest<AnimalResponse>(`/api/animais/${id}`);
}
