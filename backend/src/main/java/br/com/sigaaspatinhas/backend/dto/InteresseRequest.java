package br.com.sigaaspatinhas.backend.dto;

import java.util.UUID;

// Corpo do POST /api/adocoes: alguém demonstra interesse em adotar um animal.
// Usado em AdocaoService.solicitarAdocao(animalId, usuarioId, mensagem).
public record InteresseRequest(
        UUID animalId,
        UUID usuarioId,
        String mensagem
) {
}