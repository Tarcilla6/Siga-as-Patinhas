package br.com.sigaaspatinhas.backend.dto;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import br.com.sigaaspatinhas.backend.Model.Porte;
import br.com.sigaaspatinhas.backend.Model.Sexo;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.UUID;

public record NovoAnimalRequest(
        String nome,
        String especie,
        Sexo sexo,
        Porte porte,
        int idadeMeses,
        String bairro,
        boolean castrado,
        boolean vacinado,
        boolean conviveBem,
        String historico,
        List<String> temperamentos,
        List<String> fotos,
        UUID responsavelId
) {

    public AnimalModel paraModel() {
        AnimalModel animal = new AnimalModel();
        animal.setNome(nome);
        animal.setEspecie(especie);
        animal.setSexo(sexo);
        animal.setPorte(porte);
        animal.setIdadeMeses(idadeMeses);
        animal.setBairro(bairro);
        animal.setCastrado(castrado);
        animal.setVacinado(vacinado);
        animal.setConviveBem(conviveBem);
        animal.setHistorico(historico);
        animal.setTemperamentos(temperamentos != null ? new LinkedHashSet<>(temperamentos) : new LinkedHashSet<>());
        animal.setFotos(fotos != null ? new ArrayList<>(fotos) : new ArrayList<>());
        return animal;
    }
}