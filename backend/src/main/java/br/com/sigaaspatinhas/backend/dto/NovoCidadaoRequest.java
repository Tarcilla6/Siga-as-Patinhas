
package br.com.sigaaspatinhas.backend.dto;

import java.time.LocalDate;

// DTO utilizado para representar os dados do cadastro de cidadão.
public record NovoCidadaoRequest(
        String nome,
        String email,
        String senha,
        String confirmarSenha,
        String cpf,
        LocalDate dataNascimento,
        String telefone,
        String cidade
) {
}
