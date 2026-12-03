
package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;

import java.util.List;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public record AnimalPerfilResponse(
        UUID id,
        String nome,
        String especie,
        String sexo,
        int idadeMeses,
        String porte,
        boolean castrado,
        boolean vacinado,
        boolean conviveBemComCaes,
        String status,
        String bairro,
        String historia,
        List<String> historicoRegistros,
        List<String> temperamentos,
        List<String> fotos,
        ResponsavelResumo responsavel
) {

    public record ResponsavelResumo(
            UUID id,
            String nome,
            boolean verificado,
            int respondeEmHoras
    ) {}

    // Identifica os registros automáticos que começam com data e hora.
    private static final Pattern PADRAO_REGISTRO = Pattern.compile(
            "(?m)^\\[\\d{2}/\\d{2}/\\d{4} \\d{2}:\\d{2}:\\d{2}\\] "
    );

    // Converte a entidade do banco no formato utilizado pela tela.
    public static AnimalPerfilResponse de(AnimalModel a) {

        var r = a.getResponsavel();

        String historicoCompleto = a.getHistorico();

        // Separa a descrição original dos registros automáticos.
        String historia = separarHistoria(historicoCompleto);

        List<String> historicoRegistros =
                separarRegistros(historicoCompleto);

        return new AnimalPerfilResponse(
                a.getId(),
                a.getNome(),
                a.getEspecie(),
                a.getSexo().name(),
                a.getIdadeMeses(),
                a.getPorte().name(),
                a.isCastrado(),
                a.isVacinado(),
                a.isConviveBem(),
                a.getStatus().name(),
                a.getBairro(),
                historia,
                historicoRegistros,
                List.copyOf(a.getTemperamentos()),
                List.copyOf(a.getFotos()),
                new ResponsavelResumo(
                        r.getId(),
                        r.getNome(),
                        r.isVerificado(),
                        r.getRespondeEmHoras()
                )
        );
    }

    // Recupera somente a descrição original.
    private static String separarHistoria(String historico) {

        if (historico == null || historico.isBlank()) {
            return "";
        }

        Matcher matcher = PADRAO_REGISTRO.matcher(historico);

        if (matcher.find()) {
            return historico.substring(0, matcher.start()).trim();
        }

        return historico.trim();
    }

    // Recupera os registros de cadastro e atualizações.
    private static List<String> separarRegistros(String historico) {

        if (historico == null || historico.isBlank()) {
            return List.of();
        }

        Matcher matcher = PADRAO_REGISTRO.matcher(historico);

        if (!matcher.find()) {
            return List.of();
        }

        int inicio = matcher.start();

        String registros = historico.substring(inicio);

        return registros.lines()
                .filter(linha -> !linha.isBlank())
                .toList();
    }
}
