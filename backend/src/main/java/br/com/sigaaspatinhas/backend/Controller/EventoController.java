package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.EventoModel;
import br.com.sigaaspatinhas.backend.Service.EventoService;
import br.com.sigaaspatinhas.backend.Service.InscricaoEventoService;
import br.com.sigaaspatinhas.backend.dto.EventoResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

// As rotas de inscrição ficam no InscricaoEventoController.
@RestController
@RequestMapping("/api/eventos")
public class EventoController {

    private final EventoService eventoService;
    private final InscricaoEventoService inscricaoService;

    public EventoController(
            EventoService eventoService,
            InscricaoEventoService inscricaoService
    ) {
        this.eventoService = eventoService;
        this.inscricaoService = inscricaoService;
    }

    @GetMapping
    public ResponseEntity<List<EventoResponse>> listar() {
        List<EventoResponse> lista = eventoService.listarEventos().stream()
                .map(e -> EventoResponse.de(e, inscricaoService.vagasRestantes(e.getId())))
                .toList();
        return ResponseEntity.ok(lista);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventoResponse> buscar(@PathVariable UUID id) {
        EventoModel evento = eventoService.buscarPorId(id);
        return ResponseEntity.ok(EventoResponse.de(evento, inscricaoService.vagasRestantes(id)));
    }
}