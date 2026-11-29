package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.StatusValidacao;

import java.util.UUID;

// Corpo do POST /api/adocoes/{id}/avaliacao: o responsável aprova ou rejeita.
// Usado em AdocaoService.avaliarSolicitacao(interesseId, responsavelId, resultado).
// O resultado deve ser APROVADA ou REJEITADA
public record AvaliacaoInteresseRequest(
        UUID responsavelId,
        StatusValidacao resultado
) {
}