package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.FavoritoModel;

import java.time.LocalDateTime;
import java.util.UUID;

public record FavoritoResponse(
        UUID id,
        UUID usuarioId,
        UUID animalId,
        String animalNome,
        String animalEspecie,
        String animalFoto,
        String animalStatus,
        LocalDateTime criadoEm
) {

    public static FavoritoResponse de(FavoritoModel f) {
        AnimalModel a = f.getAnimal();
        return new FavoritoResponse(
                f.getId(),
                f.getUsuario().getId(),
                a.getId(),
                a.getNome(),
                a.getEspecie(),
                a.getFotos().isEmpty() ? null : a.getFotos().get(0),
                a.getStatus() != null ? a.getStatus().name() : null,
                f.getCriadoEm()
        );
    }
}