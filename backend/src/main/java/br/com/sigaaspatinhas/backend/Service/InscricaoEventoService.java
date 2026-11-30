package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.Model.EventoModel;
import br.com.sigaaspatinhas.backend.Model.InscricaoEventoModel;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.EventoRepository;
import br.com.sigaaspatinhas.backend.Repository.InscricaoEventoRepository;
import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;
import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class InscricaoEventoService {

    private final InscricaoEventoRepository inscricaoRepository;
    private final EventoRepository eventoRepository;
    private final UsuarioRepository usuarioRepository;

    public InscricaoEventoService(
            InscricaoEventoRepository inscricaoRepository,
            EventoRepository eventoRepository,
            UsuarioRepository usuarioRepository
    ) {
        this.inscricaoRepository = inscricaoRepository;
        this.eventoRepository = eventoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    // Inscreve um usuário num evento
    public InscricaoEventoModel inscrever(UUID eventoId, UUID usuarioId) {

        EventoModel evento = buscarEvento(eventoId);
        UsuarioModel usuario = buscarUsuario(usuarioId);

        if (!usuario.isAtivo()) {
            throw new IllegalStateException(
                    "Somente usuários ativos podem se inscrever em eventos."
            );
        }

        // Regra: não pode se inscrever num evento que já terminou
        if (jaTerminou(evento)) {
            throw new IllegalStateException(
                    "Este evento já foi encerrado."
            );
        }

        // Regra: o mesmo usuário não pode se inscrever duas vezes no mesmo evento
        boolean jaInscrito = listarPorEvento(eventoId).stream()
                .anyMatch(i -> i.getUsuario().getId().equals(usuarioId));

        if (jaInscrito) {
            throw new IllegalStateException(
                    "Você já está inscrito neste evento."
            );
        }

        // Regra: precisa ter vaga
        if (evento.getVagasTotais() > 0 && vagasRestantes(eventoId) <= 0) {
            throw new IllegalStateException(
                    "Não há mais vagas para este evento."
            );
        }

        return inscricaoRepository.salvar(new InscricaoEventoModel(evento, usuario));
    }

    // Cancela uma inscrição
    public void cancelar(UUID inscricaoId, UUID usuarioId) {

        InscricaoEventoModel inscricao = inscricaoRepository.buscarPorId(inscricaoId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Inscrição não encontrada."
                ));

        // Regra: só quem se inscreveu pode cancelar a própria inscrição
        if (!inscricao.getUsuario().getId().equals(usuarioId)) {
            throw new IllegalStateException(
                    "Você só pode cancelar a sua própria inscrição."
            );
        }

        // Regra: não dá para cancelar depois que o evento começou
        if (inscricao.getEvento().getInicio().isBefore(LocalDateTime.now())) {
            throw new IllegalStateException(
                    "Não é possível cancelar a inscrição de um evento que já começou."
            );
        }

        inscricaoRepository.remover(inscricaoId);
    }

    public List<InscricaoEventoModel> listarPorEvento(UUID eventoId) {
        buscarEvento(eventoId);
        return inscricaoRepository.listarTodos().stream()
                .filter(i -> i.getEvento().getId().equals(eventoId))
                .toList();
    }

    public List<InscricaoEventoModel> listarPorUsuario(UUID usuarioId) {
        buscarUsuario(usuarioId);
        return inscricaoRepository.listarTodos().stream()
                .filter(i -> i.getUsuario().getId().equals(usuarioId))
                .toList();
    }

    public int vagasRestantes(UUID eventoId) {
        EventoModel evento = buscarEvento(eventoId);
        long inscritos = inscricaoRepository.listarTodos().stream()
                .filter(i -> i.getEvento().getId().equals(eventoId))
                .count();
        return Math.max(0, evento.getVagasTotais() - (int) inscritos);
    }

    private boolean jaTerminou(EventoModel evento) {
        LocalDateTime termino = evento.getFim() != null ? evento.getFim() : evento.getInicio();
        return termino.isBefore(LocalDateTime.now());
    }

    private EventoModel buscarEvento(UUID eventoId) {
        return eventoRepository.buscarPorId(eventoId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Evento não encontrado."
                ));
    }

    private UsuarioModel buscarUsuario(UUID usuarioId) {
        return usuarioRepository.buscarPorId(usuarioId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));
    }
}