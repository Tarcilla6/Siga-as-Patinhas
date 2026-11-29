package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.OngModel;
import br.com.sigaaspatinhas.backend.Service.UsuarioService;
import br.com.sigaaspatinhas.backend.dto.OngResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/ongs")
public class OngController {

    private final UsuarioService usuarioService;

    public OngController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<OngResponse> buscar(@PathVariable UUID id) {
        OngModel ong = usuarioService.consultarOng(id);
        return ResponseEntity.ok(OngResponse.de(ong));
    }
}