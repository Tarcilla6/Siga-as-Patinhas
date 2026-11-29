package br.com.sigaaspatinhas.backend.dto;

import java.util.UUID;

// Corpo do POST /api/favoritos: o usuário favorita um animal.
public record FavoritoRequest(
        UUID usuarioId,
        UUID animalId
) {
}