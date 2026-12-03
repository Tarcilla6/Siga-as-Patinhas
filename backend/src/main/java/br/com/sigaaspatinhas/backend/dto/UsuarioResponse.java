package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.UsuarioModel;

import java.time.LocalDateTime;
import java.util.UUID;

public record UsuarioResponse(
        UUID id,
        String nome,
        String email,
        String perfil,
        String telefone,
        String cidade,
        String fotoUrl,
        boolean ativo,
        LocalDateTime dataCadastro
) {

    public static UsuarioResponse de(UsuarioModel u) {
        return new UsuarioResponse(
                u.getId(),
                u.getNome(),
                u.getEmail(),
                u.getPerfil() != null ? u.getPerfil().name() : null,
                u.getTelefone(),
                u.getCidade(),
                u.getFotoUrl(),
                u.isAtivo(),
                u.getDataCadastro()
        );
    }
}