package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Service.UsuarioService;
import br.com.sigaaspatinhas.backend.dto.NovoCidadaoRequest;
import br.com.sigaaspatinhas.backend.dto.UsuarioResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import br.com.sigaaspatinhas.backend.dto.LoginRequest;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    public ResponseEntity<List<UsuarioResponse>> listar() {
        List<UsuarioResponse> lista = usuarioService.listar().stream()
                .map(UsuarioResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponse> buscar(@PathVariable UUID id) {
        UsuarioModel usuario = usuarioService.buscarPorId(id);
        return ResponseEntity.ok(UsuarioResponse.de(usuario));
    }

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<UsuarioResponse> cadastrar(
            @org.springframework.web.bind.annotation.ModelAttribute
            NovoCidadaoRequest request
    ) {
        UsuarioModel usuario = usuarioService.cadastrar(
                request.nome(),
                request.email(),
                request.senha(),
                request.confirmarSenha(),
                request.cpf(),
                request.dataNascimento(),
                request.telefone(),
                request.cidade(),
                request.foto()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(UsuarioResponse.de(usuario));
    }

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

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable UUID id) {
        usuarioService.remover(id);
        return ResponseEntity.noContent().build();
    }
}