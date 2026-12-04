package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.Porte;
import br.com.sigaaspatinhas.backend.Model.ResponsavelModel;
import br.com.sigaaspatinhas.backend.Model.Sexo;
import br.com.sigaaspatinhas.backend.Model.StatusAnimal;
import br.com.sigaaspatinhas.backend.Repository.AnimalRepository;
import br.com.sigaaspatinhas.backend.Repository.ResponsavelRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class BuscaAnimalService {

    private final AnimalRepository animalRepository;
    private final ResponsavelRepository responsavelRepository;

    public BuscaAnimalService(
            AnimalRepository animalRepository,
            ResponsavelRepository responsavelRepository
    ) {
        this.animalRepository = animalRepository;
        this.responsavelRepository = responsavelRepository;
    }

    // RN039 e RN040: busca com filtros
    public List<AnimalModel> buscarAnimais(
            String especie,
            Sexo sexo,
            Porte porte,
            Integer idadeMinima,
            Integer idadeMaxima,
            String bairro
    ) {
        if (idadeMinima != null && idadeMinima < 0) {
            throw new IllegalArgumentException(
                    "A idade mínima não pode ser negativa."
            );
        }

        if (idadeMaxima != null && idadeMaxima < 0) {
            throw new IllegalArgumentException(
                    "A idade máxima não pode ser negativa."
            );
        }

        if (idadeMinima != null && idadeMaxima != null
                && idadeMinima > idadeMaxima) {
            throw new IllegalArgumentException(
                    "A idade mínima não pode ser maior que a idade máxima."
            );
        }

        return animalRepository.listarTodos()
                .stream()
                .filter(animal ->
                        especie == null || especie.isBlank()
                                || (animal.getEspecie() != null
                                && animal.getEspecie().equalsIgnoreCase(especie))
                )
                .filter(animal ->
                        sexo == null || animal.getSexo() == sexo
                )
                .filter(animal ->
                        porte == null || animal.getPorte() == porte
                )
                .filter(animal ->
                        idadeMinima == null
                                || animal.getIdadeMeses() >= idadeMinima
                )
                .filter(animal ->
                        idadeMaxima == null
                                || animal.getIdadeMeses() <= idadeMaxima
                )
                .filter(animal ->
                        bairro == null || bairro.isBlank()
                                || (animal.getBairro() != null
                                && animal.getBairro().equalsIgnoreCase(bairro))
                )
                .toList();
    }

    // RN041 e RN042: consulta pública de animais disponíveis
    public List<AnimalModel> listarDisponiveisParaAdocao() {

        List<AnimalModel> animais = animalRepository.listarTodos();

        animais.forEach(animal -> System.out.println(
                "[DEBUG ADOÇÃO] " +
                        animal.getNome() +
                        " | Status: " + animal.getStatus() +
                        " | Vacinado: " + animal.isVacinado() +
                        " | Publicado: " + animal.isPublicadoParaAdocao()
        ));

        return animais.stream()
                .filter(animal ->
                        animal.getStatus() == StatusAnimal.DISPONIVEL
                )
                .filter(AnimalModel::isVacinado)
                .filter(AnimalModel::isPublicadoParaAdocao)
                .toList();
    }

    // RN043: a busca utiliza somente o bairro, sem expor endereço exato.
    public List<AnimalModel> buscarPorBairro(String bairro) {

        if (bairro == null || bairro.isBlank()) {
            throw new IllegalArgumentException(
                    "Informe o bairro para realizar a busca."
            );
        }

        return animalRepository.listarTodos()
                .stream()
                .filter(animal ->
                        animal.getBairro() != null
                                && animal.getBairro().equalsIgnoreCase(bairro)
                )
                .toList();
    }

    // RN044: consulta ao histórico somente pelo responsável do animal.
    public String consultarHistorico(
            UUID animalId,
            UUID responsavelId
    ) {
        AnimalModel animal = animalRepository.buscarPorId(animalId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Animal não encontrado."
                ));

        ResponsavelModel responsavel = responsavelRepository
                .buscarPorId(responsavelId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Responsável não encontrado."
                ));

        if (animal.getResponsavel() == null
                || !animal.getResponsavel().getId().equals(responsavel.getId())) {
            throw new IllegalStateException(
                    "Você não possui autorização para consultar o histórico deste animal."
            );
        }

        if (animal.getHistorico() == null || animal.getHistorico().isBlank()) {
            return "Este animal ainda não possui registros no histórico.";
        }

        return animal.getHistorico();
    }
}