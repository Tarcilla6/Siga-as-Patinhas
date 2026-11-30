package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.InteresseModel;
import br.com.sigaaspatinhas.backend.Service.AdocaoService;
import br.com.sigaaspatinhas.backend.dto.AnimalPerfilResponse;
import br.com.sigaaspatinhas.backend.dto.AvaliacaoInteresseRequest;
import br.com.sigaaspatinhas.backend.dto.InteresseRequest;
import br.com.sigaaspatinhas.backend.dto.InteresseResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/adocoes")
public class AdocaoController {

    private final AdocaoService adocaoService;

    public AdocaoController(AdocaoService adocaoService) {
        this.adocaoService = adocaoService;
    }

    @PostMapping("/interesse")
    public ResponseEntity<InteresseResponse> solicitar(@RequestBody InteresseRequest request) {
        InteresseModel interesse = adocaoService.solicitarAdocao(
                request.animalId(),
                request.usuarioId(),
                request.mensagem()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(InteresseResponse.de(interesse));
    }

    @GetMapping
    public ResponseEntity<List<InteresseResponse>> minhasSolicitacoes(@RequestParam UUID usuarioId) {
        List<InteresseResponse> lista = adocaoService.listarMinhasSolicitacoes(usuarioId).stream()
                .map(InteresseResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }

    @GetMapping("/animal/{animalId}")
    public ResponseEntity<List<InteresseResponse>> interessados(
            @PathVariable UUID animalId,
            @RequestParam UUID responsavelId
    ) {
        List<InteresseResponse> lista = adocaoService.listarInteressados(animalId, responsavelId).stream()
                .map(InteresseResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }

    @PostMapping("/{id}/triagem")
    public ResponseEntity<AnimalPerfilResponse> iniciarTriagem(
            @PathVariable UUID id,
            @RequestParam UUID responsavelId
    ) {
        AnimalModel animal = adocaoService.iniciarTriagem(id, responsavelId);
        return ResponseEntity.ok(AnimalPerfilResponse.de(animal));
    }

    @PostMapping("/{id}/avaliacao")
    public ResponseEntity<InteresseResponse> avaliar(
            @PathVariable UUID id,
            @RequestBody AvaliacaoInteresseRequest request
    ) {
        InteresseModel interesse = adocaoService.avaliarSolicitacao(
                id,
                request.responsavelId(),
                request.resultado()
        );
        return ResponseEntity.ok(InteresseResponse.de(interesse));
    }

    @PostMapping("/animais/{animalId}/publicacao")
    public ResponseEntity<AnimalPerfilResponse> publicar(
            @PathVariable UUID animalId,
            @RequestParam UUID responsavelId
    ) {
        AnimalModel animal = adocaoService.publicarParaAdocao(animalId, responsavelId);
        return ResponseEntity.ok(AnimalPerfilResponse.de(animal));
    }

    @PostMapping("/animais/{animalId}/disponibilidade")
    public ResponseEntity<AnimalPerfilResponse> voltarParaDisponivel(
            @PathVariable UUID animalId,
            @RequestParam UUID responsavelId
    ) {
        AnimalModel animal = adocaoService.voltarParaDisponivel(animalId, responsavelId);
        return ResponseEntity.ok(AnimalPerfilResponse.de(animal));
    }
}