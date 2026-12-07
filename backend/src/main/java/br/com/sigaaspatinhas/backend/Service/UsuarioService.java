
package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Model.Perfil;
import br.com.sigaaspatinhas.backend.Model.OngModel;
import br.com.sigaaspatinhas.backend.Model.ResponsavelModel;

import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;
import br.com.sigaaspatinhas.backend.Repository.OngRepository;
import br.com.sigaaspatinhas.backend.Repository.ResponsavelRepository;
import br.com.sigaaspatinhas.backend.Repository.InteresseRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.regex.Pattern;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final OngRepository ongRepository;
    private final ResponsavelRepository responsavelRepository;
    private final InteresseRepository interesseRepository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(
            UsuarioRepository usuarioRepository,
            OngRepository ongRepository,
            ResponsavelRepository responsavelRepository,
            InteresseRepository interesseRepository,
            PasswordEncoder passwordEncoder) {

        this.usuarioRepository = usuarioRepository;
        this.ongRepository = ongRepository;
        this.responsavelRepository = responsavelRepository;
        this.interesseRepository = interesseRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Listar usuários
    public List<UsuarioModel> listar() {
        return usuarioRepository.listarTodos();
    }

    // Buscar usuário por ID
    public UsuarioModel buscarPorId(UUID id) {
        return usuarioRepository.buscarPorId(id)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));
    }

    // Remover usuário
    public void remover(UUID id) {
        buscarPorId(id);

        if (!interesseRepository.listarPorUsuario(id).isEmpty()) {
            throw new IllegalStateException(
                    "Este usuário possui solicitações de adoção e não pode ser removido."
            );
        }

        boolean ehResponsavel = responsavelRepository.listarTodos().stream()
                .anyMatch(r -> r.getUsuario() != null
                        && r.getUsuario().getId().equals(id));

        if (ehResponsavel) {
            throw new IllegalStateException(
                    "Este usuário é responsável por animais e não pode ser removido."
            );
        }

        usuarioRepository.remover(id);
    }

    // RN001, RN002, RN003, RN005, RN006 e RN008
    // Cadastro de cidadão com foto
    public UsuarioModel cadastrar(
            String nome,
            String email,
            String senha,
            String confirmarSenha,
            String cpf,
            LocalDate dataNascimento,
            String telefone,
            String cidade,
            MultipartFile foto) {

        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("O nome é obrigatório.");
        }

        if (email == null || email.isBlank()) {
            throw new IllegalArgumentException("O e-mail é obrigatório.");
        }

        if (senha == null || senha.isBlank()) {
            throw new IllegalArgumentException("A senha é obrigatória.");
        }

        if (confirmarSenha == null || confirmarSenha.isBlank()) {
            throw new IllegalArgumentException("Confirme sua senha.");
        }

        email = email.trim().toLowerCase();

        if (!emailValido(email)) {
            throw new IllegalArgumentException("E-mail inválido.");
        }

        if (usuarioRepository.existePorEmail(email)) {
            throw new IllegalStateException("Este e-mail já está cadastrado.");
        }

        if (!senha.equals(confirmarSenha)) {
            throw new IllegalArgumentException("As senhas não coincidem.");
        }

        if (senha.length() < 8) {
            throw new IllegalArgumentException(
                    "A senha deve possuir pelo menos 8 caracteres."
            );
        }

        if (cpf == null || cpf.isBlank()) {
            throw new IllegalArgumentException("O CPF é obrigatório.");
        }

        cpf = cpf.replaceAll("[^0-9]", "");

        if (!cpfValido(cpf)) {
            throw new IllegalArgumentException("CPF inválido.");
        }

        if (dataNascimento != null && dataNascimento.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "A data de nascimento não pode ser futura."
            );
        }

        UsuarioModel usuario = new UsuarioModel(
                nome.trim(),
                email,
                passwordEncoder.encode(senha),
                Perfil.CIDADAO
        );

        usuario.setCpf(cpf);
        usuario.setDataNascimento(dataNascimento);
        usuario.setTelefone(telefone);
        usuario.setCidade(cidade);

        // Salva a foto, caso tenha sido enviada
        if (foto != null && !foto.isEmpty()) {
            String fotoUrl = salvarFoto(foto);
            usuario.setFotoUrl(fotoUrl);
        }

        return usuarioRepository.salvar(usuario);
    }

    // Salvar foto no armazenamento local
    private String salvarFoto(MultipartFile foto) {

        if (foto.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException(
                    "A imagem deve possuir no máximo 5 MB."
            );
        }

        String tipo = foto.getContentType();

        String extensao;

        if ("image/jpeg".equals(tipo)) {
            extensao = ".jpg";
        } else if ("image/png".equals(tipo)) {
            extensao = ".png";
        } else if ("image/webp".equals(tipo)) {
            extensao = ".webp";
        } else {
            throw new IllegalArgumentException(
                    "Formato de imagem inválido. Envie JPG, PNG ou WEBP."
            );
        }

        try {
            Path diretorio = Path.of("uploads", "usuarios");

            Files.createDirectories(diretorio);

            String nomeArquivo = UUID.randomUUID() + extensao;

            Path caminhoArquivo = diretorio.resolve(nomeArquivo);

            Files.copy(
                    foto.getInputStream(),
                    caminhoArquivo,
                    StandardCopyOption.REPLACE_EXISTING
            );

            return "/uploads/usuarios/" + nomeArquivo;

        } catch (IOException e) {
            throw new IllegalStateException(
                    "Não foi possível salvar a foto do usuário.",
                    e
            );
        }
    }

    // RN003 - Validação do CPF
    private boolean cpfValido(String cpf) {

        if (cpf == null || !cpf.matches("\\d{11}")) {
            return false;
        }

        if (cpf.matches("(\\d)\\1{10}")) {
            return false;
        }

        int soma = 0;

        for (int i = 0; i < 9; i++) {
            soma += Character.getNumericValue(cpf.charAt(i)) * (10 - i);
        }

        int primeiroDigito = (soma * 10) % 11;

        if (primeiroDigito == 10) {
            primeiroDigito = 0;
        }

        if (primeiroDigito != Character.getNumericValue(cpf.charAt(9))) {
            return false;
        }

        soma = 0;

        for (int i = 0; i < 10; i++) {
            soma += Character.getNumericValue(cpf.charAt(i)) * (11 - i);
        }

        int segundoDigito = (soma * 10) % 11;

        if (segundoDigito == 10) {
            segundoDigito = 0;
        }

        return segundoDigito == Character.getNumericValue(cpf.charAt(10));
    }

    // Validação básica do e-mail
    private boolean emailValido(String email) {

        return Pattern.matches(
                "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$",
                email
        );
    }

    // RN009 - Atualização dos dados pessoais
    public UsuarioModel atualizarDados(
            UUID id,
            String nome,
            String email,
            String telefone,
            String cpf) {

        UsuarioModel usuario = usuarioRepository.buscarPorId(id)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));

        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("O nome é obrigatório.");
        }

        if (email == null || email.isBlank()) {
            throw new IllegalArgumentException("O e-mail é obrigatório.");
        }

        email = email.trim().toLowerCase();

        if (!emailValido(email)) {
            throw new IllegalArgumentException("E-mail inválido.");
        }

        UsuarioModel usuarioComEmail = usuarioRepository.buscarPorEmail(email)
                .orElse(null);

        if (usuarioComEmail != null && !usuarioComEmail.getId().equals(id)) {
            throw new IllegalStateException("Este e-mail já está em uso.");
        }

        if (cpf != null && !cpf.isBlank()) {

            cpf = cpf.replaceAll("[^0-9]", "");

            if (!cpfValido(cpf)) {
                throw new IllegalArgumentException("CPF inválido.");
            }
        }

        usuario.setNome(nome.trim());
        usuario.setEmail(email);
        usuario.setTelefone(telefone);
        usuario.setCpf(cpf);

        return usuarioRepository.atualizar(usuario);
    }

    // RN006 - Alteração protegida de senha
    public UsuarioModel alterarSenha(
            UUID id,
            String senhaAtual,
            String novaSenha,
            String confirmarSenha) {

        UsuarioModel usuario = usuarioRepository.buscarPorId(id)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));

        if (!passwordEncoder.matches(senhaAtual, usuario.getSenhaHash())) {
            throw new IllegalArgumentException("Senha atual incorreta.");
        }

        if (novaSenha == null || novaSenha.length() < 8) {
            throw new IllegalArgumentException(
                    "A nova senha deve possuir pelo menos 8 caracteres."
            );
        }

        if (!novaSenha.equals(confirmarSenha)) {
            throw new IllegalArgumentException("As senhas não coincidem.");
        }

        usuario.setSenhaHash(passwordEncoder.encode(novaSenha));

        return usuarioRepository.atualizar(usuario);
    }

    // RN007 - Verificação das credenciais para login
    public UsuarioModel autenticar(String email, String senha) {

        if (email == null || senha == null) {
            throw new IllegalArgumentException("Informe e-mail e senha.");
        }

        UsuarioModel usuario = usuarioRepository
                .buscarPorEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Usuário ou senha inválidos."
                ));

        if (!usuario.isAtivo()) {
            throw new IllegalStateException("Esta conta está desativada.");
        }

        if (!passwordEncoder.matches(senha, usuario.getSenhaHash())) {
            throw new IllegalArgumentException("Usuário ou senha inválidos.");
        }

        return usuario;
    }

    // RN010 - Verificação de autorização de responsável
    public ResponsavelModel verificarResponsavel(UUID id) {

        ResponsavelModel responsavel = responsavelRepository.buscarPorId(id)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Responsável não encontrado."
                ));

        if (!responsavel.isVerificado()) {
            throw new IllegalStateException(
                    "Responsável ainda não foi autorizado."
            );
        }

        return responsavel;
    }

    // RN010 - Consulta de autorização da ONG
    public OngModel consultarOng(UUID id) {

        return ongRepository.buscarPorId(id)
                .orElseThrow(() -> new NaoEncontradoException(
                        "ONG não encontrada."
                ));
    }
}
