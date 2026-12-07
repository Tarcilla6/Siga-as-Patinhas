
package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Service.UsuarioService;
import br.com.sigaaspatinhas.backend.dto.UsuarioResponse;
import br.com.sigaaspatinhas.backend.dto.LoginRequest;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    // Listar usuários
    @GetMapping
    public ResponseEntity<List<UsuarioResponse>> listar() {
        List<UsuarioResponse> lista = usuarioService.listar()
                .stream()
                .map(UsuarioResponse::de)
                .toList();

        return ResponseEntity.ok(lista);
    }

    // Buscar usuário por ID
    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponse> buscar(
            @PathVariable UUID id
    ) {
        UsuarioModel usuario = usuarioService.buscarPorId(id);

        return ResponseEntity.ok(UsuarioResponse.de(usuario));
    }

    // Cadastrar cidadão com foto
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<UsuarioResponse> cadastrar(
            @RequestParam("nome") String nome,
            @RequestParam("email") String email,
            @RequestParam("senha") String senha,
            @RequestParam("confirmarSenha") String confirmarSenha,
            @RequestParam("cpf") String cpf,
            @RequestParam(value = "dataNascimento", required = false)
            java.time.LocalDate dataNascimento,
            @RequestParam(value = "telefone", required = false)
            String telefone,
            @RequestParam(value = "cidade", required = false)
            String cidade,
            @RequestParam(value = "foto", required = false)
            org.springframework.web.multipart.MultipartFile foto
    ) {
        UsuarioModel usuario = usuarioService.cadastrar(
                nome,
                email,
                senha,
                confirmarSenha,
                cpf,
                dataNascimento,
                telefone,
                cidade,
                foto
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(UsuarioResponse.de(usuario));
    }

    // Login
    @PostMapping("/login")
    public ResponseEntity<UsuarioResponse> login(
            @RequestBody LoginRequest request
    ) {
        UsuarioModel usuario = usuarioService.autenticar(
                request.email(),
                request.senha()
        );

        return ResponseEntity.ok(UsuarioResponse.de(usuario));
    }

    // Remover usuário
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(
            @PathVariable UUID id
    ) {
        usuarioService.remover(id);

        return ResponseEntity.noContent().build();
    }
}
