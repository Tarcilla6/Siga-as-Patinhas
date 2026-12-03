package br.com.sigaaspatinhas.backend.Repository;

import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UsuarioRepository {

    UsuarioModel salvar(UsuarioModel usuario);

    UsuarioModel atualizar(UsuarioModel usuario);

    List<UsuarioModel> listarTodos();

    Optional<UsuarioModel> buscarPorId(UUID id);

    Optional<UsuarioModel> buscarPorEmail(String email);

    boolean existePorEmail(String email);

    void remover(UUID id);
}
