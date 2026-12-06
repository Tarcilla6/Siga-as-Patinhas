
package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.TipoEvento;

import java.time.LocalDateTime;
import java.util.UUID;

public record NovoEventoRequest(
        UUID usuarioId,
        UUID ongId,
        String titulo,
        String descricao,
        TipoEvento tipo,
        LocalDateTime inicio,
        LocalDateTime fim,
        String local,
        int vagasTotais,
        boolean gratuito,
        boolean destaque,
        String imagemUrl
) {
}
