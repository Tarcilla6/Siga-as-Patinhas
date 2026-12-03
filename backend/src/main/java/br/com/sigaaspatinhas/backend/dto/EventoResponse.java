package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.EventoModel;

import java.time.LocalDateTime;
import java.util.UUID;

public record EventoResponse(
        UUID id,
        String titulo,
        String descricao,
        String tipo,
        LocalDateTime inicio,
        LocalDateTime fim,
        String local,
        int vagasTotais,
        int vagasRestantes,
        boolean gratuito,
        boolean destaque,
        String imagemUrl,
        UUID ongId,
        String ongNome
) {

    public static EventoResponse de(EventoModel e, int vagasRestantes) {
        return new EventoResponse(
                e.getId(),
                e.getTitulo(),
                e.getDescricao(),
                e.getTipo() != null ? e.getTipo().name() : null,
                e.getInicio(),
                e.getFim(),
                e.getLocal(),
                e.getVagasTotais(),
                vagasRestantes,
                e.isGratuito(),
                e.isDestaque(),
                e.getImagemUrl(),
                e.getOng() != null ? e.getOng().getId() : null,
                e.getOng() != null ? e.getOng().getNome() : null
        );
    }
}
