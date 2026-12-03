package br.com.sigaaspatinhas.backend.Repository;

import br.com.sigaaspatinhas.backend.Model.OngModel;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface OngRepository {

    OngModel salvar(OngModel ong);

    OngModel atualizar(OngModel ong);

    List<OngModel> listarTudo();

    Optional<OngModel> buscarPorId(UUID id);

    List<OngModel> buscarPorNome(String nome);

    void remover(UUID id);
}
