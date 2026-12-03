package br.com.sigaaspatinhas.backend.Service;

import br.com.sigaaspatinhas.backend.Model.OngModel;
import br.com.sigaaspatinhas.backend.Model.StatusValidacao;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.OngRepository;
import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;
import br.com.sigaaspatinhas.backend.exception.NaoEncontradoException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class OngService {

    private final OngRepository ongRepository;
    private final UsuarioRepository usuarioRepository;

    public OngService(
            OngRepository ongRepository,
            UsuarioRepository usuarioRepository
    ) {
        this.ongRepository = ongRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public OngModel cadastrar(OngModel ong, UUID representanteId) {

        validarCamposObrigatorios(ong);

        String cnpj = ong.getCnpj().replaceAll("\\D", "");

        // Regra: CNPJ precisa ter 14 dígitos
        if (cnpj.length() != 14) {
            throw new IllegalArgumentException(
                    "O CNPJ deve ter 14 dígitos."
            );
        }

        boolean cnpjJaCadastrado = ongRepository.listarTudo().stream()
                .anyMatch(o -> cnpj.equals(o.getCnpj()));

        if (cnpjJaCadastrado) {
            throw new IllegalStateException(
                    "Já existe uma ONG cadastrada com este CNPJ."
            );
        }

        UsuarioModel representante = usuarioRepository.buscarPorId(representanteId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "Usuário não encontrado."
                ));

        if (!representante.isAtivo()) {
            throw new IllegalStateException(
                    "Somente usuários ativos podem cadastrar uma ONG."
            );
        }

        ong.setCnpj(cnpj);
        ong.setRepresentante(representante);

        ong.setStatusValidacao(StatusValidacao.PENDENTE);

        return ongRepository.salvar(ong);
    }

    public List<OngModel> listar() {
        return ongRepository.listarTudo();
    }

    public OngModel buscarPorId(UUID ongId) {
        return ongRepository.buscarPorId(ongId)
                .orElseThrow(() -> new NaoEncontradoException(
                        "ONG não encontrada."
                ));
    }

    public OngModel avaliar(UUID ongId, StatusValidacao resultado) {

        OngModel ong = buscarPorId(ongId);


        if (resultado != StatusValidacao.APROVADA && resultado != StatusValidacao.REJEITADA) {
            throw new IllegalArgumentException(
                    "A avaliação deve ser APROVADA ou REJEITADA."
            );
        }

        if (ong.getStatusValidacao() == StatusValidacao.APROVADA
                || ong.getStatusValidacao() == StatusValidacao.REJEITADA) {
            throw new IllegalStateException(
                    "Esta ONG já foi avaliada."
            );
        }

        ong.setStatusValidacao(resultado);

        return ongRepository.atualizar(ong);
    }

    private void validarCamposObrigatorios(OngModel ong) {
        if (ong.getNome() == null || ong.getNome().isBlank()) {
            throw new IllegalArgumentException("O nome da ONG é obrigatório.");
        }
        if (ong.getCnpj() == null || ong.getCnpj().isBlank()) {
            throw new IllegalArgumentException("O CNPJ é obrigatório.");
        }
        if (ong.getResponsavelLegal() == null || ong.getResponsavelLegal().isBlank()) {
            throw new IllegalArgumentException("O responsável legal é obrigatório.");
        }
        if (ong.getEmail() == null || !ong.getEmail().contains("@")) {
            throw new IllegalArgumentException("Informe um e-mail institucional válido.");
        }
    }
}