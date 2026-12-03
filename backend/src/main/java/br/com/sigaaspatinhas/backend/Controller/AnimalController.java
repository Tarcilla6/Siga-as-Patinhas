package br.com.sigaaspatinhas.backend.Controller;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.Porte;
import br.com.sigaaspatinhas.backend.Model.Sexo;
import br.com.sigaaspatinhas.backend.Service.AnimalService;
import br.com.sigaaspatinhas.backend.Service.BuscaAnimalService;
import br.com.sigaaspatinhas.backend.dto.AnimalPerfilResponse;
import br.com.sigaaspatinhas.backend.dto.NovoAnimalRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PatchMapping;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/animais")
public class AnimalController {

    private final AnimalService animalService;
    private final BuscaAnimalService buscaAnimalService;

    public AnimalController(
            AnimalService animalService,
            BuscaAnimalService buscaAnimalService
    ) {
        this.animalService = animalService;
        this.buscaAnimalService = buscaAnimalService;
    }

    @GetMapping
    public ResponseEntity<List<AnimalPerfilResponse>> listar(
            @RequestParam(required = false) String especie,
            @RequestParam(required = false) Sexo sexo,
            @RequestParam(required = false) Porte porte,
            @RequestParam(required = false) Integer idadeMinima,
            @RequestParam(required = false) Integer idadeMaxima,
            @RequestParam(required = false) String bairro
    ) {
        List<AnimalPerfilResponse> lista = buscaAnimalService
                .buscarAnimais(especie, sexo, porte, idadeMinima, idadeMaxima, bairro)
                .stream()
                .map(AnimalPerfilResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }

    @GetMapping("/disponiveis")
    public ResponseEntity<List<AnimalPerfilResponse>> disponiveis() {
        List<AnimalPerfilResponse> lista = buscaAnimalService.listarDisponiveisParaAdocao()
                .stream()
                .map(AnimalPerfilResponse::de)
                .toList();
        return ResponseEntity.ok(lista);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AnimalPerfilResponse> buscar(@PathVariable UUID id) {
        AnimalModel animal = animalService.buscarPorId(id);
        return ResponseEntity.ok(AnimalPerfilResponse.de(animal));
    }

    @PostMapping
    public ResponseEntity<AnimalPerfilResponse> cadastrar(@RequestBody NovoAnimalRequest request) {
        AnimalModel animal = animalService.cadastrarAnimal(
                request.paraModel(),
                request.responsavelId()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(AnimalPerfilResponse.de(animal));
    }

    @PatchMapping("/{id}/publicar")
    public ResponseEntity<AnimalPerfilResponse> publicar(
            @PathVariable UUID id,
            @RequestParam UUID responsavelId
    ) {
        AnimalModel animal = animalService.publicarParaAdocao(
                id,
                responsavelId
        );

        return ResponseEntity.ok(AnimalPerfilResponse.de(animal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable UUID id) {
        animalService.remover(id);
        return ResponseEntity.noContent().build();
    }
}