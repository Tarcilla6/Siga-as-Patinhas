package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.InteresseModel;
import br.com.sigaaspatinhas.backend.Model.Perfil;
import br.com.sigaaspatinhas.backend.Model.ResponsavelModel;
import br.com.sigaaspatinhas.backend.Model.StatusAnimal;
import br.com.sigaaspatinhas.backend.Model.StatusValidacao;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.AnimalRepository;
import br.com.sigaaspatinhas.backend.Repository.InteresseRepository;
import br.com.sigaaspatinhas.backend.Repository.ResponsavelRepository;
import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class AdocaoService {

    private final AnimalRepository animalRepository;
    private final InteresseRepository interesseRepository;
    private final ResponsavelRepository responsavelRepository;
    private final UsuarioRepository usuarioRepository;

    public AdocaoService(
            AnimalRepository animalRepository,
            InteresseRepository interesseRepository,
            ResponsavelRepository responsavelRepository,
            UsuarioRepository usuarioRepository
    ) {
        this.animalRepository = animalRepository;
        this.interesseRepository = interesseRepository;
        this.responsavelRepository = responsavelRepository;
        this.usuarioRepository = usuarioRepository;
    }

    // RN028, RN029 e RN030
    public AnimalModel publicarParaAdocao(
            UUID animalId,
            UUID responsavelId
    ) {
        ResponsavelModel responsavel =
                buscarResponsavelAutorizado(responsavelId);

        AnimalModel animal = buscarAnimal(animalId);

        validarResponsavelDoAnimal(animal, responsavel);
        validarInformacoesParaAdocao(animal);

        if (!animal.isVacinado()) {
            throw new IllegalStateException(
                    "O animal só pode ser disponibilizado para adoção "
                            + "quando a vacinação estiver registrada e confirmada."
            );
        }

        animal.setStatus(StatusAnimal.DISPONIVEL);
        animal.setPublicadoParaAdocao(true);

        return animalRepository.atualizar(animal);
    }

    // RN032 e RN037
    public InteresseModel solicitarAdocao(
            UUID animalId,
            UUID usuarioId,
            String mensagem
    ) {
        AnimalModel animal = buscarAnimal(animalId);

        UsuarioModel usuario = usuarioRepository.buscarPorId(usuarioId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));

        if (!usuario.isAtivo() || usuario.getPerfil() != Perfil.CIDADAO) {
            throw new IllegalStateException(
                    "Somente cidadãos cadastrados e ativos podem solicitar adoção."
            );
        }

        if (animal.getStatus() != StatusAnimal.DISPONIVEL) {
            throw new IllegalStateException(
                    "Este animal não está disponível para receber solicitações."
            );
        }

        if (!animal.isVacinado()) {
            throw new IllegalStateException(
                    "Este animal ainda não possui vacinação confirmada."
            );
        }

        if (mensagem == null || mensagem.isBlank()) {
            throw new IllegalArgumentException(
                    "Preencha o formulário de interesse na adoção."
            );
        }

        if (interesseRepository.existe(usuarioId, animalId)) {
            throw new IllegalStateException(
                    "Você já demonstrou interesse neste animal."
            );
        }

        if (!animal.isPublicadoParaAdocao()) {
            throw new IllegalStateException(
                    "Este animal ainda não foi publicado para adoção."
            );
        }

        InteresseModel interesse =
                new InteresseModel(usuario, animal, mensagem);

        return interesseRepository.salvar(interesse);
    }

    // RN033: inicia o processo de triagem
    public AnimalModel iniciarTriagem(
            UUID interesseId,
            UUID responsavelId
    ) {
        ResponsavelModel responsavel =
                buscarResponsavelAutorizado(responsavelId);

        InteresseModel interesse = buscarInteresse(interesseId);
        AnimalModel animal = interesse.getAnimal();

        validarResponsavelDoAnimal(animal, responsavel);

        if (animal.getStatus() != StatusAnimal.DISPONIVEL) {
            throw new IllegalStateException(
                    "Somente animais disponíveis podem iniciar uma triagem."
            );
        }

        animal.setStatus(StatusAnimal.EM_PROCESSO);

        return animalRepository.atualizar(animal);
    }

    // RN034 e RN035: aprova ou rejeita a solicitação
    public InteresseModel avaliarSolicitacao(
            UUID interesseId,
            UUID responsavelId,
            StatusValidacao resultado
    ) {
        ResponsavelModel responsavel =
                buscarResponsavelAutorizado(responsavelId);

        InteresseModel interesse = buscarInteresse(interesseId);
        AnimalModel animal = interesse.getAnimal();

        validarResponsavelDoAnimal(animal, responsavel);

        if (animal.getStatus() != StatusAnimal.EM_PROCESSO) {
            throw new IllegalStateException(
                    "O animal precisa estar em processo de triagem."
            );
        }

        if (resultado != StatusValidacao.APROVADA
                && resultado != StatusValidacao.REJEITADA) {
            throw new IllegalArgumentException(
                    "A avaliação deve ser APROVADA ou REJEITADA."
            );
        }

        interesse.setStatus(resultado);

        if (resultado == StatusValidacao.APROVADA) {
            animal.setStatus(StatusAnimal.ADOTADO);
            animal.setPublicadoParaAdocao(false);
        } else {
            // Triagem não aprovada: animal volta a ficar disponível.
            animal.setStatus(StatusAnimal.DISPONIVEL);
            animal.setPublicadoParaAdocao(true);
        }

        animalRepository.atualizar(animal);

        return interesseRepository.atualizar(interesse);
    }

    // RN036: responsável pode atualizar o estado de adoção
    public AnimalModel voltarParaDisponivel(
            UUID animalId,
            UUID responsavelId
    ) {
        ResponsavelModel responsavel =
                buscarResponsavelAutorizado(responsavelId);

        AnimalModel animal = buscarAnimal(animalId);

        validarResponsavelDoAnimal(animal, responsavel);

        if (animal.getStatus() == StatusAnimal.ADOTADO) {
            throw new IllegalStateException(
                    "Um animal adotado não pode voltar a ficar disponível."
            );
        }
        if (!animal.isVacinado()) {
            throw new IllegalStateException(
                    "O animal precisa ter vacinação confirmada."
            );
        }

        animal.setStatus(StatusAnimal.DISPONIVEL);
        animal.setPublicadoParaAdocao(true);

        return animalRepository.atualizar(animal);
    }

    // RN038: o interessado consulta somente as próprias solicitações
    public List<InteresseModel> listarMinhasSolicitacoes(UUID usuarioId) {

        UsuarioModel usuario = usuarioRepository.buscarPorId(usuarioId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));

        if (!usuario.isAtivo()) {
            throw new IllegalStateException("Usuário inativo.");
        }

        return interesseRepository.listarPorUsuario(usuarioId);
    }

    // RN038: somente o responsável autorizado consulta interessados do animal
    public List<InteresseModel> listarInteressados(
            UUID animalId,
            UUID responsavelId
    ) {
        ResponsavelModel responsavel =
                buscarResponsavelAutorizado(responsavelId);

        AnimalModel animal = buscarAnimal(animalId);

        validarResponsavelDoAnimal(animal, responsavel);

        return interesseRepository.listarPorAnimal(animalId);
    }

    private AnimalModel buscarAnimal(UUID animalId) {
        return animalRepository.buscarPorId(animalId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Animal não encontrado."
                ));
    }

    private InteresseModel buscarInteresse(UUID interesseId) {
        return interesseRepository.buscarPorId(interesseId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Solicitação de adoção não encontrada."
                ));
    }

    private void validarInformacoesParaAdocao(AnimalModel animal) {

        if (animal.getNome() == null || animal.getNome().isBlank()
                || animal.getEspecie() == null || animal.getEspecie().isBlank()
                || animal.getSexo() == null
                || animal.getPorte() == null
                || animal.getBairro() == null || animal.getBairro().isBlank()
                || animal.getFotos() == null || animal.getFotos().isEmpty()) {

            throw new IllegalStateException(
                    "Preencha as informações obrigatórias e adicione "
                            + "pelo menos uma fotografia antes de publicar."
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
                        == StatusValidacao.APROVADA;

        if (!cuidadorAutorizado && !ongAutorizada) {
            throw new IllegalStateException(
                    "O responsável não possui autorização para gerenciar adoções."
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
                    "Você não possui autorização para gerenciar este animal."
            );
        }
    }
}