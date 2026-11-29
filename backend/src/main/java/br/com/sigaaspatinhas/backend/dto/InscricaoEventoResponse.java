package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.EventoModel;
import br.com.sigaaspatinhas.backend.Model.InscricaoEventoModel;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;

import java.time.LocalDateTime;
import java.util.UUID;

public record InscricaoEventoResponse(
        UUID id,
        UUID eventoId,
        String eventoTitulo,
        LocalDateTime eventoInicio,
        String eventoLocal,
        UUID usuarioId,
        String usuarioNome,
        LocalDateTime dataInscricao
) {

    public static InscricaoEventoResponse de(InscricaoEventoModel i) {
        EventoModel e = i.getEvento();
        UsuarioModel u = i.getUsuario();
        return new InscricaoEventoResponse(
                i.getId(),
                e.getId(),
                e.getTitulo(),
                e.getInicio(),
                e.getLocal(),
                u.getId(),
                u.getNome(),
                i.getDataInscricao()
        );
    }
}