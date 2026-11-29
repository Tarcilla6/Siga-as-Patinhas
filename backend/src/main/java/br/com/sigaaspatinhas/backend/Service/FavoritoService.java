package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.FavoritoModel;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.AnimalRepository;
import br.com.sigaaspatinhas.backend.Repository.FavoritoRepository;
import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;
import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class FavoritoService {

    private final FavoritoRepository favoritoRepository;
    private final UsuarioRepository usuarioRepository;
    private final AnimalRepository animalRepository;

    public FavoritoService(
            FavoritoRepository favoritoRepository,
            UsuarioRepository usuarioRepository,
            AnimalRepository animalRepository
    ) {
        this.favoritoRepository = favoritoRepository;
        this.usuarioRepository = usuarioRepository;
        this.animalRepository = animalRepository;
    }

    public FavoritoModel favoritar(UUID usuarioId, UUID animalId) {

        UsuarioModel usuario = buscarUsuario(usuarioId);

        if (!usuario.isAtivo()) {
            throw new IllegalStateException(
                    "Somente usuários ativos podem favoritar animais."
            );
        }

        AnimalModel animal = animalRepository.buscarPorId(animalId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Animal não encontrado."
                ));

        if (!animal.isPublicadoParaAdocao()) {
            throw new IllegalStateException(
                    "Só é possível favoritar animais publicados para adoção."
            );
        }

        if (favoritoRepository.existe(usuarioId, animalId)) {
            throw new IllegalStateException(
                    "Este animal já está nos seus favoritos."
            );
        }

        return favoritoRepository.salvar(new FavoritoModel(usuario, animal));
    }

    public List<FavoritoModel> listarDoUsuario(UUID usuarioId) {
        buscarUsuario(usuarioId);
        return favoritoRepository.listarPorUsuario(usuarioId);
    }

    public void limparFavoritos(UUID usuarioId) {
        buscarUsuario(usuarioId);
        favoritoRepository.remover(usuarioId);
    }

    private UsuarioModel buscarUsuario(UUID usuarioId) {
        return usuarioRepository.buscarPorId(usuarioId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));
    }
}