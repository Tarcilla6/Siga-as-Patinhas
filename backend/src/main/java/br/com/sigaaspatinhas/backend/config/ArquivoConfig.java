package br.com.sigaaspatinhas.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class ArquivoConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {

        String caminho = Paths.get("uploads", "usuarios")
                .toAbsolutePath()
                .toUri()
                .toString();

        registry.addResourceHandler("/uploads/usuarios/**")
                .addResourceLocations(caminho);
    }
}