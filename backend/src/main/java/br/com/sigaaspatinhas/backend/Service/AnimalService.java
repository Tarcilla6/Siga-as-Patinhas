package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.Perfil;
import br.com.sigaaspatinhas.backend.Model.ResponsavelModel;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.AnimalRepository;
import br.com.sigaaspatinhas.backend.Repository.InteresseRepository;
import br.com.sigaaspatinhas.backend.Repository.ResponsavelRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
public class AnimalService {

        private final AnimalRepository animalRepository;
    private final ResponsavelRepository responsavelRepository;
    private final InteresseRepository interesseRepository;

    public AnimalService(
            AnimalRepository animalRepository,
            ResponsavelRepository responsavelRepository,
            InteresseRepository interesseRepository
    ) {
        this.animalRepository = animalRepository;
        this.responsavelRepository = responsavelRepository;
        this.interesseRepository = interesseRepository;
    }
    
    // Consulta de um animal pelo ID (GET /api/animais/{id})
    public AnimalModel buscarPorId(UUID animalId) {
        return animalRepository.buscarPorId(animalId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Animal não encontrado."
                ));
    }
    public void remover(UUID animalId) {
        buscarPorId(animalId);

        if (!interesseRepository.listarPorAnimal(animalId).isEmpty()) {
            throw new IllegalStateException(
                    "Este animal possui solicitações de adoção e não pode ser removido."
            );
        }

        animalRepository.remover(animalId);
    }

    // RN012, RN013, RN014, RN015 e RN017
    public AnimalModel cadastrarAnimal(AnimalModel animal, UUID responsavelId) {

        ResponsavelModel responsavel = buscarResponsavelAutorizado(responsavelId);

        validarCamposObrigatorios(animal);
        verificarDuplicidade(animal);

        animal.setResponsavel(responsavel);

        registrarHistorico(
                animal,
                "Cadastro do animal realizado por " + responsavel.getNome()
        );

        return animalRepository.salvar(animal);
    }

    // RN016 e RN019
    public AnimalModel atualizarAnimal(
            UUID animalId,
            UUID responsavelId,
            AnimalModel dadosAtualizados
    ) {
        ResponsavelModel responsavel = buscarResponsavelAutorizado(responsavelId);

        AnimalModel animal = animalRepository.buscarPorId(animalId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Animal não encontrado."
                ));

        validarResponsavelDoAnimal(animal, responsavel);

        validarCamposObrigatorios(dadosAtualizados);

        animal.setNome(dadosAtualizados.getNome());
        animal.setEspecie(dadosAtualizados.getEspecie());
        animal.setIdadeMeses(dadosAtualizados.getIdadeMeses());
        animal.setSexo(dadosAtualizados.getSexo());
        animal.setPorte(dadosAtualizados.getPorte());
        animal.setBairro(dadosAtualizados.getBairro());
        animal.setCastrado(dadosAtualizados.isCastrado());
        animal.setVacinado(dadosAtualizados.isVacinado());
        animal.setConviveBem(dadosAtualizados.isConviveBem());
        animal.setTemperamentos(dadosAtualizados.getTemperamentos());
        animal.setFotos(dadosAtualizados.getFotos());

        registrarHistorico(
                animal,
                "Informações atualizadas por " + responsavel.getNome()
        );

        return animalRepository.atualizar(animal);
    }

    public AnimalModel publicarParaAdocao(
            UUID animalId,
            UUID responsavelId
    ) {
        ResponsavelModel responsavel =
                buscarResponsavelAutorizado(responsavelId);

        AnimalModel animal = animalRepository.buscarPorId(animalId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Animal não encontrado."
                ));

        validarResponsavelDoAnimal(animal, responsavel);

        animal.setPublicadoParaAdocao(true);

        return animalRepository.atualizar(animal);
    }

    // RN020: atualização manual da localização
    public AnimalModel atualizarLocalizacao(
            UUID animalId,
            UUID responsavelId,
            String novoBairro
    ) {
        ResponsavelModel responsavel = buscarResponsavelAutorizado(responsavelId);

        AnimalModel animal = animalRepository.buscarPorId(animalId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Animal não encontrado."
                ));

        validarResponsavelDoAnimal(animal, responsavel);

        if (novoBairro == null || novoBairro.isBlank()) {
            throw new IllegalArgumentException(
                    "O bairro deve ser informado."
            );
        }

        animal.setBairro(novoBairro);

        registrarHistorico(
                animal,
                "Localização atualizada manualmente para " + novoBairro
                        + " por " + responsavel.getNome()
        );

        return animalRepository.atualizar(animal);
    }

    // RN018 e RN019
    private void registrarHistorico(AnimalModel animal, String descricao) {

        String data = LocalDateTime.now().format(
                DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss")
        );

        String registro = "[" + data + "] " + descricao;

        if (animal.getHistorico() == null || animal.getHistorico().isBlank()) {
            animal.setHistorico(registro);
        } else {
            animal.setHistorico(
                    animal.getHistorico() + "\n" + registro
            );
        }
    }

    private void validarCamposObrigatorios(AnimalModel animal) {

        if (animal.getNome() == null || animal.getNome().isBlank()) {
            throw new IllegalArgumentException("O nome do animal é obrigatório.");
        }

        if (animal.getEspecie() == null || animal.getEspecie().isBlank()) {
            throw new IllegalArgumentException("A espécie é obrigatória.");
        }

        if (animal.getSexo() == null) {
            throw new IllegalArgumentException("O sexo é obrigatório.");
        }

        if (animal.getPorte() == null) {
            throw new IllegalArgumentException("O porte é obrigatório.");
        }

        if (animal.getBairro() == null || animal.getBairro().isBlank()) {
            throw new IllegalArgumentException("O bairro é obrigatório.");
        }

        if (animal.getIdadeMeses() < 0) {
            throw new IllegalArgumentException(
                    "A idade não pode ser negativa."
            );
        }

        if (animal.getFotos() == null || animal.getFotos().isEmpty()) {
            throw new IllegalArgumentException(
                    "É necessário cadastrar pelo menos uma fotografia."
            );
        }
    }

    // RN017: identifica possíveis cadastros duplicados
    private void verificarDuplicidade(AnimalModel novoAnimal) {

        List<AnimalModel> animais = animalRepository.listarTodos();

        boolean duplicado = animais.stream().anyMatch(animal ->
                animal.getEspecie() != null
                        && animal.getBairro() != null
                        && animal.getSexo() != null
                        && animal.getEspecie().equalsIgnoreCase(
                        novoAnimal.getEspecie()
                )
                        && animal.getBairro().equalsIgnoreCase(
                        novoAnimal.getBairro()
                )
                        && animal.getSexo() == novoAnimal.getSexo()
                        && Math.abs(
                        animal.getIdadeMeses()
                                - novoAnimal.getIdadeMeses()
                ) <= 2
        );

        if (duplicado) {
            throw new IllegalStateException(
                    "Foi encontrado um possível animal duplicado. "
                            + "É necessário analisar o cadastro antes de continuar."
            );
        }
    }

    private ResponsavelModel buscarResponsavelAutorizado(UUID responsavelId) {

        ResponsavelModel responsavel = responsavelRepository
                .buscarPorId(responsavelId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Responsável não encontrado."
                ));

        UsuarioModel usuario = responsavel.getUsuario();

        if (usuario == null || !usuario.isAtivo()) {
            throw new IllegalStateException(
                    "O responsável não possui um usuário ativo."
            );
        }

        boolean cuidadorAutorizado =
                usuario.getPerfil() == Perfil.CUIDADOR
                        && responsavel.isVerificado();

        boolean ongAutorizada =
                usuario.getPerfil() == Perfil.ONG
                        && responsavel.getOng() != null
                        && responsavel.getOng().isAtiva()
                        && responsavel.getOng().getStatusValidacao()
                        == br.com.sigaaspatinhas.backend.Model.StatusValidacao.APROVADA;

        if (!cuidadorAutorizado && !ongAutorizada) {
            throw new IllegalStateException(
                    "O responsável não possui autorização para gerenciar animais."
            );
        }

        return responsavel;
    }

    private void validarResponsavelDoAnimal(
            AnimalModel animal,
            ResponsavelModel responsavel
    ) {
        if (animal.getResponsavel() == null
                || !animal.getResponsavel().getId().equals(responsavel.getId())) {
            throw new IllegalStateException(
                    "Você não possui autorização para alterar este animal."
            );
        }
    }
}