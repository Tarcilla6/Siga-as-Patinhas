package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import br.com.sigaaspatinhas.backend.Model.EventoModel;
import br.com.sigaaspatinhas.backend.Model.OngModel;
import br.com.sigaaspatinhas.backend.Model.Perfil;
import br.com.sigaaspatinhas.backend.Model.StatusValidacao;
import br.com.sigaaspatinhas.backend.Model.TipoEvento;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.EventoRepository;
import br.com.sigaaspatinhas.backend.Repository.OngRepository;
import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class EventoService {

    private final EventoRepository eventoRepository;
    private final OngRepository ongRepository;
    private final UsuarioRepository usuarioRepository;

    public EventoService(
            EventoRepository eventoRepository,
            OngRepository ongRepository,
            UsuarioRepository usuarioRepository
    ) {
        this.eventoRepository = eventoRepository;
        this.ongRepository = ongRepository;
        this.usuarioRepository = usuarioRepository;
    }

    // RN055, RN056 e RN057: criação de eventos
    public EventoModel cadastrarEvento(
            UUID usuarioId,
            UUID ongId,
            String titulo,
            String descricao,
            TipoEvento tipo,
            LocalDateTime inicio,
            LocalDateTime fim,
            String local,
            int vagasTotais,
            boolean gratuito,
            boolean destaque,
            String imagemUrl
    ) {
        UsuarioModel usuario = buscarUsuarioAtivo(usuarioId);

        validarPermissaoPublicacao(usuario);

        validarDadosEvento(
                titulo, tipo, inicio, fim, local, vagasTotais
        );

        EventoModel evento = new EventoModel();

        evento.setTitulo(titulo);
        evento.setDescricao(descricao);
        evento.setTipo(tipo);
        evento.setInicio(inicio);
        evento.setFim(fim);
        evento.setLocal(local);
        evento.setVagasTotais(vagasTotais);
        evento.setGratuito(gratuito);
        evento.setDestaque(destaque);
        evento.setImagemUrl(imagemUrl);

        if (usuario.getPerfil() == Perfil.ONG) {
            OngModel ong = buscarOngAutorizada(ongId, usuarioId);
            evento.setOng(ong);
        }

        return eventoRepository.salvar(evento);
    }

    // RN055: edição de eventos
    public EventoModel atualizarEvento(
            UUID eventoId,
            UUID usuarioId,
            String titulo,
            String descricao,
            TipoEvento tipo,
            LocalDateTime inicio,
            LocalDateTime fim,
            String local,
            int vagasTotais,
            boolean gratuito,
            boolean destaque,
            String imagemUrl
    ) {
        UsuarioModel usuario = buscarUsuarioAtivo(usuarioId);

        EventoModel evento = buscarEvento(eventoId);

        validarPermissaoEvento(evento, usuario);

        validarDadosEvento(
                titulo, tipo, inicio, fim, local, vagasTotais
        );

        evento.setTitulo(titulo);
        evento.setDescricao(descricao);
        evento.setTipo(tipo);
        evento.setInicio(inicio);
        evento.setFim(fim);
        evento.setLocal(local);
        evento.setVagasTotais(vagasTotais);
        evento.setGratuito(gratuito);
        evento.setDestaque(destaque);
        evento.setImagemUrl(imagemUrl);

        return eventoRepository.atualizar(evento);
    }

    // RN055: exclusão de eventos
    public void excluirEvento(UUID eventoId, UUID usuarioId) {

        UsuarioModel usuario = buscarUsuarioAtivo(usuarioId);

        EventoModel evento = buscarEvento(eventoId);

        validarPermissaoEvento(evento, usuario);

        if (evento.getInicio().isBefore(LocalDateTime.now())) {
            throw new IllegalStateException(
                    "Não é possível excluir um evento que já começou."
            );
        }

        eventoRepository.remover(eventoId);
    }

    // RN059: consulta pública, sem necessidade de login
    public List<EventoModel> listarEventos() {

        return eventoRepository.listarTodos();
    }

    // RN060: busca de eventos pelo título
    public List<EventoModel> buscarEventosPorNome(String titulo) {

        if (titulo == null || titulo.isBlank()) {
            return eventoRepository.listarTodos();
        }

        return eventoRepository.listarPorNome(titulo);
    }

    // Consulta de evento individual
    public EventoModel buscarPorId(UUID eventoId) {

        return buscarEvento(eventoId);
    }

    private UsuarioModel buscarUsuarioAtivo(UUID usuarioId) {

        UsuarioModel usuario = usuarioRepository.buscarPorId(usuarioId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));

        if (!usuario.isAtivo()) {
            throw new IllegalStateException(
                    "Usuário inativo."
            );
        }

        return usuario;
    }

    private void validarPermissaoPublicacao(UsuarioModel usuario) {

        if (usuario.getPerfil() != Perfil.ONG
                && usuario.getPerfil() != Perfil.GOVERNO) {
            throw new IllegalStateException(
                    "Somente ONGs e gestores públicos podem publicar eventos."
            );
        }
    }

    private OngModel buscarOngAutorizada(
            UUID ongId,
            UUID usuarioId
    ) {
        if (ongId == null) {
            throw new IllegalArgumentException(
                    "Informe a ONG responsável pelo evento."
            );
        }

        OngModel ong = ongRepository.buscarPorId(ongId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "ONG não encontrada."
                ));

        if (!ong.isAtiva()
                || ong.getStatusValidacao() != StatusValidacao.APROVADA) {
            throw new IllegalStateException(
                    "A ONG precisa estar ativa e aprovada para publicar eventos."
            );
        }

        if (ong.getRepresentante() == null
                || !ong.getRepresentante().getId().equals(usuarioId)) {
            throw new IllegalStateException(
                    "Você não é o representante autorizado desta ONG."
            );
        }

        return ong;
    }

    private void validarPermissaoEvento(
            EventoModel evento,
            UsuarioModel usuario
    ) {
        // O gestor público pode gerenciar qualquer evento.
        if (usuario.getPerfil() == Perfil.GOVERNO) {
            return;
        }

        // Uma ONG só pode gerenciar eventos vinculados a ela.
        if (usuario.getPerfil() == Perfil.ONG
                && evento.getOng() != null
                && evento.getOng().getRepresentante() != null
                && evento.getOng().getRepresentante().getId()
                .equals(usuario.getId())) {
            return;
        }

        throw new IllegalStateException(
                "Você não possui autorização para alterar este evento."
        );
    }

    private EventoModel buscarEvento(UUID eventoId) {

        return eventoRepository.buscarPorId(eventoId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Evento não encontrado."
                ));
    }

    private void validarDadosEvento(
            String titulo,
            TipoEvento tipo,
            LocalDateTime inicio,
            LocalDateTime fim,
            String local,
            int vagasTotais
    ) {
        if (titulo == null || titulo.isBlank()) {
            throw new IllegalArgumentException(
                    "O título do evento é obrigatório."
            );
        }

        if (tipo == null) {
            throw new IllegalArgumentException(
                    "A categoria do evento é obrigatória."
            );
        }

        if (inicio == null) {
            throw new IllegalArgumentException(
                    "A data e o horário do evento são obrigatórios."
            );
        }

        if (fim != null && fim.isBefore(inicio)) {
            throw new IllegalArgumentException(
                    "O término do evento não pode ser anterior ao início."
            );
        }

        if (local == null || local.isBlank()) {
            throw new IllegalArgumentException(
                    "O local do evento é obrigatório."
            );
        }

        if (vagasTotais < 0) {
            throw new IllegalArgumentException(
                    "A quantidade de vagas não pode ser negativa."
            );
        }
    }
}