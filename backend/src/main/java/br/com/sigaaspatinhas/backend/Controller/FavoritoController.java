package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.FavoritoModel;
import br.com.sigaaspatinhas.backend.Service.FavoritoService;
import br.com.sigaaspatinhas.backend.dto.FavoritoRequest;
import br.com.sigaaspatinhas.backend.dto.FavoritoResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/favoritos")
public class FavoritoController {

    private final FavoritoService favoritoService;

    public FavoritoController(FavoritoService favoritoService) {
        this.favoritoService = favoritoService;
    }

    @PostMapping
    public ResponseEntity<FavoritoResponse> favoritar(@RequestBody FavoritoRequest request) {
        FavoritoModel favorito = favoritoService.favoritar(
                request.usuarioId(),
                request.animalId()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(FavoritoResponse.de(favorito));
    }

    @GetMapping
    public ResponseEntity<List<FavoritoResponse>> listar(@RequestParam UUID usuarioId) {
        List<FavoritoResponse> lista = favoritoService.listarDoUsuario(usuarioId).stream()
                .map(FavoritoResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }

    //remove todos os favoritos do usuário
    @DeleteMapping
    public ResponseEntity<Void> limpar(@RequestParam UUID usuarioId) {
        favoritoService.limparFavoritos(usuarioId);
        return ResponseEntity.noContent().build();
    }
}