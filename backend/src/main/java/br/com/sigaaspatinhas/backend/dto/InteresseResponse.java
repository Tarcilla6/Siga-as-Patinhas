package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.InteresseModel;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;

import java.time.LocalDateTime;
import java.util.UUID;

// O que a API devolve sobre uma solicitação de adoção.
// Só um resumo do animal e do usuário: o UsuarioModel tem o hash da senha
// e não pode ir para o JSON.
public record InteresseResponse(
        UUID id,
        UUID animalId,
        String animalNome,
        String animalFoto,
        String animalStatus,
        UUID usuarioId,
        String usuarioNome,
        String mensagem,
        String status,
        LocalDateTime criadoEm
) {

    public static InteresseResponse de(InteresseModel i) {
        AnimalModel a = i.getAnimal();
        UsuarioModel u = i.getUsuario();
        return new InteresseResponse(
                i.getId(),
                a.getId(),
                a.getNome(),
                a.getFotos().isEmpty() ? null : a.getFotos().get(0),
                a.getStatus() != null ? a.getStatus().name() : null,
                u.getId(),
                u.getNome(),
                i.getMensagem(),
                i.getStatus() != null ? i.getStatus().name() : null,
                i.getCriadoEm()
        );
    }
}