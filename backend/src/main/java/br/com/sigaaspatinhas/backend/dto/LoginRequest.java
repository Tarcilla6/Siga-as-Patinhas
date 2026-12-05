package br.com.sigaaspatinhas.backend.dto;

public record LoginRequest(
        String email,
        String senha
) {
}