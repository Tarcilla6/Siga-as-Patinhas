package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.OngModel;

import java.util.UUID;

public record NovaOngRequest(
        String nome,
        String cnpj,
        String registro,
        String responsavelLegal,
        String email,
        String telefone,
        String endereco,
        String descricao,
        String documentoUrl,
        UUID representanteId   // usuário que está cadastrando a ONG
) {

    public OngModel paraModel() {
        OngModel ong = new OngModel(nome, cnpj, responsavelLegal, email);
        ong.setRegistro(registro);
        ong.setTelefone(telefone);
        ong.setEndereco(endereco);
        ong.setDescricao(descricao);
        ong.setDocumentoUrl(documentoUrl);
        return ong;
    }
}