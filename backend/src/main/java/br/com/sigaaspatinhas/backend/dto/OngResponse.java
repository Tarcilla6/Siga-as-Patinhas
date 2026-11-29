package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.OngModel;

import java.time.LocalDateTime;
import java.util.UUID;

public record OngResponse(
        UUID id,
        String nome,
        String cnpj,
        String registro,
        String responsavelLegal,
        String email,
        String telefone,
        String endereco,
        String descricao,
        String documentoUrl,
        String statusValidacao,
        boolean ativa,
        UUID representanteId,
        LocalDateTime dataCadastro
) {

    public static OngResponse de(OngModel o) {
        return new OngResponse(
                o.getId(),
                o.getNome(),
                o.getCnpj(),
                o.getRegistro(),
                o.getResponsavelLegal(),
                o.getEmail(),
                o.getTelefone(),
                o.getEndereco(),
                o.getDescricao(),
                o.getDocumentoUrl(),
                o.getStatusValidacao() != null ? o.getStatusValidacao().name() : null,
                o.isAtiva(),
                o.getRepresentante() != null ? o.getRepresentante().getId() : null,
                o.getDataCadastro()
        );
    }
}