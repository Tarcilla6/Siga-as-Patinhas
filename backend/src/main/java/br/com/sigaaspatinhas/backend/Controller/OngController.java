package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.OngModel;
import br.com.sigaaspatinhas.backend.Service.OngService;
import br.com.sigaaspatinhas.backend.dto.NovaOngRequest;
import br.com.sigaaspatinhas.backend.dto.OngResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/ongs")
public class OngController {

    private final OngService ongService;

    public OngController(OngService ongService) {
        this.ongService = ongService;
    }

    @PostMapping
    public ResponseEntity<OngResponse> cadastrar(@RequestBody NovaOngRequest request) {
        OngModel ong = ongService.cadastrar(request.paraModel(), request.representanteId());
        return ResponseEntity.status(HttpStatus.CREATED).body(OngResponse.de(ong));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OngResponse> buscar(@PathVariable UUID id) {
        OngModel ong = ongService.buscarPorId(id);
        return ResponseEntity.ok(OngResponse.de(ong));
    }
}