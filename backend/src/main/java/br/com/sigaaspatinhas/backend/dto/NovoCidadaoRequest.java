package br.com.sigaaspatinhas.backend.dto;

import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

public record NovoCidadaoRequest(
        String nome,
        String email,
        String senha,
        String confirmarSenha,
        String cpf,
        LocalDate dataNascimento,
        String telefone,
        String cidade,
        MultipartFile foto
) {
}