package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.InscricaoEventoModel;
import br.com.sigaaspatinhas.backend.Service.InscricaoEventoService;
import br.com.sigaaspatinhas.backend.dto.InscricaoEventoRequest;
import br.com.sigaaspatinhas.backend.dto.InscricaoEventoResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.UUID;

// Rotas da inscrição em eventos ("Confirmar presença").
// Sem @RequestMapping na classe porque as rotas usam dois prefixos:
// /api/eventos/{eventoId}/... (o que o front já chama) e /api/inscricoes/...
@RestController
public class InscricaoEventoController {

    private final InscricaoEventoService inscricaoService;

    public InscricaoEventoController(InscricaoEventoService inscricaoService) {
        this.inscricaoService = inscricaoService;
    }

    // POST /api/eventos/{eventoId}/inscricao -> confirma presença no evento
    @PostMapping("/api/eventos/{eventoId}/inscricao")
    public ResponseEntity<InscricaoEventoResponse> inscrever(
            @PathVariable UUID eventoId,
            @RequestBody InscricaoEventoRequest request
    ) {
        InscricaoEventoModel inscricao = inscricaoService.inscrever(eventoId, request.usuarioId());
        return ResponseEntity.status(HttpStatus.CREATED).body(InscricaoEventoResponse.de(inscricao));
    }

    // GET /api/eventos/{eventoId}/inscricoes -> quem está inscrito no evento
    @GetMapping("/api/eventos/{eventoId}/inscricoes")
    public ResponseEntity<List<InscricaoEventoResponse>> listarDoEvento(@PathVariable UUID eventoId) {
        List<InscricaoEventoResponse> lista = inscricaoService.listarPorEvento(eventoId).stream()
                .map(InscricaoEventoResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }

    // GET /api/eventos/{eventoId}/vagas -> quantas vagas ainda restam
    @GetMapping("/api/eventos/{eventoId}/vagas")
    public ResponseEntity<Map<String, Integer>> vagasRestantes(@PathVariable UUID eventoId) {
        int vagas = inscricaoService.vagasRestantes(eventoId);
        return ResponseEntity.ok(Map.of("vagasRestantes", vagas));
    }

    // GET /api/inscricoes?usuarioId=... -> eventos em que o usuário se inscreveu
    @GetMapping("/api/inscricoes")
    public ResponseEntity<List<InscricaoEventoResponse>> listarDoUsuario(@RequestParam UUID usuarioId) {
        List<InscricaoEventoResponse> lista = inscricaoService.listarPorUsuario(usuarioId).stream()
                .map(InscricaoEventoResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }
    
    @DeleteMapping("/api/inscricoes/{id}")
    public ResponseEntity<Void> cancelar(
            @PathVariable UUID id,
            @RequestParam UUID usuarioId
    ) {
        inscricaoService.cancelar(id, usuarioId);
        return ResponseEntity.noContent().build();
    }
}