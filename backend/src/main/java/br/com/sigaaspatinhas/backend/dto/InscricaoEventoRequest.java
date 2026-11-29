package br.com.sigaaspatinhas.backend.dto;

import java.util.UUID;

public record InscricaoEventoRequest(
        UUID usuarioId
) {
}