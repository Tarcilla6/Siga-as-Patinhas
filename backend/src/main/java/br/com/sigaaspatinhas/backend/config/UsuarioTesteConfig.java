
package br.com.sigaaspatinhas.backend.config;

import br.com.sigaaspatinhas.backend.Model.Perfil;
import br.com.sigaaspatinhas.backend.Model.UsuarioModel;
import br.com.sigaaspatinhas.backend.Repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@Profile("!memoria")
public class UsuarioTesteConfig {

    @Bean
    public CommandLineRunner criarUsuarioGoverno(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {
            String email = "governo@sigaaspatinhas.com";

            if (!usuarioRepository.existePorEmail(email)) {

                UsuarioModel usuario = new UsuarioModel(
                        "Governo - Demonstração",
                        email,
                        passwordEncoder.encode("Governo@123"),
                        Perfil.GOVERNO
                );

                usuarioRepository.salvar(usuario);

                System.out.println("Usuário de demonstração criado!");
                System.out.println(">>> Usuário: " + usuario.getId());
            }
        };
    }
}
