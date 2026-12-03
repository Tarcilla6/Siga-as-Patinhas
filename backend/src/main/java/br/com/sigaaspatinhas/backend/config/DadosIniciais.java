
package br.com.sigaaspatinhas.backend.config;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.Perfil;
import br.com.sigaaspatinhas.backend.Model.Porte;
import br.com.sigaaspatinhas.backend.Model.ResponsavelModel;
import br.com.sigaaspatinhas.backend.Model.Sexo;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.AnimalRepository;
import br.com.sigaaspatinhas.backend.Repository.ResponsavelRepository;
import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Component
public class DadosIniciais implements CommandLineRunner {

    private static final String EMAIL_CUIDADOR = "cuidador@sigaaspatinhas.com";
    private static final String EMAIL_CIDADAO = "cidadao@sigaaspatinhas.com";
    private static final String NOME_ANIMAL = "Thor";

    private final UsuarioRepository usuarioRepository;
    private final ResponsavelRepository responsavelRepository;
    private final AnimalRepository animalRepository;
    private final PasswordEncoder passwordEncoder;

    public DadosIniciais(
            UsuarioRepository usuarioRepository,
            ResponsavelRepository responsavelRepository,
            AnimalRepository animalRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.usuarioRepository = usuarioRepository;
        this.responsavelRepository = responsavelRepository;
        this.animalRepository = animalRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        ResponsavelModel responsavel = garantirCuidador();
        UsuarioModel cidadao = garantirCidadao();
        AnimalModel animal = garantirAnimal(responsavel);

        System.out.println();
        System.out.println(">>> Dados para teste:");
        System.out.println(">>> responsavelId = " + responsavel.getId());
        System.out.println(">>> usuarioId     = " + cidadao.getId());
        System.out.println(">>> animalId      = " + animal.getId());
        System.out.println();
    }

    private ResponsavelModel garantirCuidador() {
        UsuarioModel usuario = usuarioRepository.buscarPorEmail(EMAIL_CUIDADOR)
                .orElseGet(() -> usuarioRepository.salvar(new UsuarioModel(
                        "Cuidador de Exemplo",
                        EMAIL_CUIDADOR,
                        passwordEncoder.encode("senha12345"),
                        Perfil.CUIDADOR
                )));

        return responsavelRepository.listarTodos().stream()
                .filter(r -> r.getUsuario() != null
                        && r.getUsuario().getId().equals(usuario.getId()))
                .findFirst()
                .orElseGet(() -> {
                    ResponsavelModel novo = new ResponsavelModel(
                            "Cuidador de Exemplo", true, 24
                    );
                    novo.setUsuario(usuario);
                    return responsavelRepository.salvar(novo);
                });
    }

    private UsuarioModel garantirCidadao() {
        return usuarioRepository.buscarPorEmail(EMAIL_CIDADAO)
                .orElseGet(() -> usuarioRepository.salvar(new UsuarioModel(
                        "Cidadão de Exemplo",
                        EMAIL_CIDADAO,
                        passwordEncoder.encode("senha12345"),
                        Perfil.CIDADAO
                )));
    }

    private AnimalModel garantirAnimal(ResponsavelModel responsavel) {

        return animalRepository.listarTodos().stream()
                .filter(a -> NOME_ANIMAL.equals(a.getNome())
                        && a.getResponsavel() != null
                        && a.getResponsavel().getId().equals(responsavel.getId()))
                .findFirst()
                .map(animalExistente -> {
                    animalExistente.setPublicadoParaAdocao(true);

                    animalExistente.setFotos(new ArrayList<>(
                            List.of("/images/thor.webp")
                    ));

                    return animalRepository.atualizar(animalExistente);
                })
                .orElseGet(() -> {
                    AnimalModel animal = new AnimalModel();

                    animal.setNome(NOME_ANIMAL);
                    animal.setEspecie("Cachorro");
                    animal.setSexo(Sexo.MACHO);
                    animal.setPorte(Porte.MEDIO);
                    animal.setIdadeMeses(24);
                    animal.setBairro("Boa Viagem");
                    animal.setCastrado(true);
                    animal.setVacinado(true);
                    animal.setConviveBem(true);
                    animal.setPublicadoParaAdocao(true);
                    animal.setHistorico("Resgatado na praia, muito dócil.");

                    animal.setTemperamentos(new LinkedHashSet<>(
                            Set.of("Brincalhão", "Carinhoso")
                    ));

                    animal.setFotos(new ArrayList<>(
                            List.of("/images/thor.webp")
                    ));

                    animal.setResponsavel(responsavel);

                    return animalRepository.salvar(animal);
                });
    }
}
