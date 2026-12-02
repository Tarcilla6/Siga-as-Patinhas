package br.com.sigaaspatinhas.backend.dto;

// Corpo do POST /api/usuarios: recebe os dados para cadastro de usuário cidadão.

// Usado em UsuarioService.cadastrar(nome, email, senha, confirmarSenha, cpf).


public record NovoCidadaoRequest(
        String nome,
        String email,
        String senha,
        String confirmarSenha,
        String cpf
) {
}