package br.com.sigaaspatinhas.backend.Repository;

import br.com.sigaaspatinhas.backend.Model.ResponsavelModel;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ResponsavelRepository {

    ResponsavelModel salvar(ResponsavelModel responsavel);

    ResponsavelModel atualizar(ResponsavelModel responsavel);

    List<ResponsavelModel> listarTodos();

    Optional<ResponsavelModel> buscarPorId(UUID id);

    List<ResponsavelModel> buscarPorNome(String nome);

    void remover(UUID id);
}
