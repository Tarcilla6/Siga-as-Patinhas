
package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.EventoModel;
import br.com.sigaaspatinhas.backend.Service.EventoService;
import br.com.sigaaspatinhas.backend.Service.InscricaoEventoService;
import br.com.sigaaspatinhas.backend.dto.EventoResponse;
import br.com.sigaaspatinhas.backend.dto.NovoEventoRequest;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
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

    // LISTAR TODOS OS EVENTOS
    @GetMapping
    public ResponseEntity<List<EventoResponse>> listar() {

        List<EventoResponse> lista = eventoService.listarEventos().stream()
                .map(e -> EventoResponse.de(
                        e,
                        inscricaoService.vagasRestantes(e.getId())
                ))
                .toList();

        return ResponseEntity.ok(lista);
    }

    // BUSCAR EVENTO POR ID
    @GetMapping("/{id}")
    public ResponseEntity<EventoResponse> buscar(@PathVariable UUID id) {

        EventoModel evento = eventoService.buscarPorId(id);

        return ResponseEntity.ok(
                EventoResponse.de(
                        evento,
                        inscricaoService.vagasRestantes(id)
                )
        );
    }

    // CADASTRAR NOVO EVENTO
    @PostMapping
    public ResponseEntity<EventoResponse> cadastrar(
            @RequestBody NovoEventoRequest request
    ) {

        EventoModel evento = eventoService.cadastrarEvento(
                request.usuarioId(),
                request.ongId(),
                request.titulo(),
                request.descricao(),
                request.tipo(),
                request.inicio(),
                request.fim(),
                request.local(),
                request.vagasTotais(),
                request.gratuito(),
                request.destaque(),
                request.imagemUrl()
        );

        EventoResponse resposta = EventoResponse.de(
                evento,
                inscricaoService.vagasRestantes(evento.getId())
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(resposta);
    }
}
