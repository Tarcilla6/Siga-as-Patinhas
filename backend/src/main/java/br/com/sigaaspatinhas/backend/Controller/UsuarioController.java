package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Service.UsuarioService;
import br.com.sigaaspatinhas.backend.dto.NovoCidadaoRequest;
import br.com.sigaaspatinhas.backend.dto.UsuarioResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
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