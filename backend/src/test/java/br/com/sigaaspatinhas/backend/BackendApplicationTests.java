
package br.com.sigaaspatinhas.backend;

import br.com.sigaaspatinhas.backend.Model.*;
import br.com.sigaaspatinhas.backend.Repository.*;
import br.com.sigaaspatinhas.backend.Service.*;
import br.com.sigaaspatinhas.backend.Service.InscricaoEventoService;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("memoria")
class BackendApplicationTests {

	@Autowired
	private AdocaoService adocaoService;

	@Autowired
	private UsuarioService usuarioService;

	@Autowired
	private EventoService eventoService;

	@Autowired
	private UsuarioRepository usuarioRepository;

	@Autowired
	private AnimalRepository animalRepository;

	@Autowired
	private ResponsavelRepository responsavelRepository;

	@Autowired
	private EventoRepository eventoRepository;

	@Autowired
	private InscricaoEventoService inscricaoEventoService;


	@Test
	void contextLoads() {
		assertNotNull(adocaoService);
		assertNotNull(usuarioService);
		assertNotNull(eventoService);
	}

	@Test
	void naoPermitirInteresseDuplo() {

		UsuarioModel cidadao = new UsuarioModel(
				"Ana Souza",
				UUID.randomUUID() + "@email.com",
				"senhaHash",
				Perfil.CIDADAO
		);

		usuarioRepository.salvar(cidadao);

		ResponsavelModel responsavel = new ResponsavelModel(
				"Responsável Teste", true, 2
		);

		responsavelRepository.salvar(responsavel);

		AnimalModel animal = new AnimalModel();
		animal.setNome("Rex");
		animal.setEspecie("Cachorro");
		animal.setSexo(Sexo.MACHO);
		animal.setPorte(Porte.MEDIO);
		animal.setBairro("Boa Viagem");
		animal.setVacinado(true);
		animal.setPublicadoParaAdocao(true);
		animal.setFotos(List.of("/images/rex.webp"));
		animal.setResponsavel(responsavel);

		animalRepository.salvar(animal);

		adocaoService.solicitarAdocao(
				animal.getId(),
				cidadao.getId(),
				"Primeira solicitação."
		);

		assertThrows(
				IllegalStateException.class,
				() -> adocaoService.solicitarAdocao(
						animal.getId(),
						cidadao.getId(),
						"Segunda solicitação."
				)
		);
	}

	@Test
	void naoPermitirInscricaoDuplaNoEvento() {

		UsuarioModel usuario = new UsuarioModel(
				"Ana Souza",
				UUID.randomUUID() + "@email.com",
				"senhaHash",
				Perfil.CIDADAO
		);

		usuarioRepository.salvar(usuario);

		EventoModel evento = new EventoModel(
				"Feira de Adoção",
				TipoEvento.ADOCAO,
				LocalDateTime.now().plusDays(2),
				"Recife",
				20
		);

		eventoRepository.salvar(evento);

		inscricaoEventoService.inscrever(
				evento.getId(),
				usuario.getId()
		);

		assertThrows(
				IllegalStateException.class,
				() -> inscricaoEventoService.inscrever(
						evento.getId(),
						usuario.getId()
				)
		);
	}

	@Test
	void naoAceitarCPFinvalido() {

		assertThrows(
				IllegalArgumentException.class,
				() -> usuarioService.cadastrar(
						"Ana Souza",
						UUID.randomUUID() + "@email.com",
						"senha12345",
						"senha12345",
						"12345678900",
						LocalDate.of(2000, 1, 1),
						"81999999999",
						"Recife",
						null
				)
		);
	}

	@Test
	void naoPermitirInteresseEmAnimalJaAdotado() {

		UsuarioModel cidadao = new UsuarioModel(
				"Carlos Souza",
				UUID.randomUUID() + "@email.com",
				"senhaHash",
				Perfil.CIDADAO
		);

		usuarioRepository.salvar(cidadao);

		ResponsavelModel responsavel = new ResponsavelModel(
				"Responsável Teste", true, 2
		);

		responsavelRepository.salvar(responsavel);

		AnimalModel animal = new AnimalModel();
		animal.setNome("Rex");
		animal.setEspecie("Cachorro");
		animal.setSexo(Sexo.MACHO);
		animal.setPorte(Porte.MEDIO);
		animal.setBairro("Boa Viagem");
		animal.setVacinado(true);
		animal.setPublicadoParaAdocao(false);
		animal.setStatus(StatusAnimal.ADOTADO);
		animal.setFotos(List.of("/images/rex.webp"));
		animal.setResponsavel(responsavel);

		animalRepository.salvar(animal);

		assertThrows(
				IllegalStateException.class,
				() -> adocaoService.solicitarAdocao(
						animal.getId(),
						cidadao.getId(),
						"Tenho interesse na adoção."
				)
		);
	}


	@Test
	void naoPermitirExcluirEventoQueComecou() {

		UsuarioModel governo = new UsuarioModel(
				"Gestor Público",
				UUID.randomUUID() + "@email.com",
				"senhaHash",
				Perfil.GOVERNO
		);

		usuarioRepository.salvar(governo);

		EventoModel evento = new EventoModel(
				"Evento em andamento",
				TipoEvento.OUTRAS,
				LocalDateTime.now().minusHours(2),
				"Recife",
				20
		);

		eventoRepository.salvar(evento);

		assertThrows(
				IllegalStateException.class,
				() -> eventoService.excluirEvento(
						evento.getId(),
						governo.getId()
				)
		);
	}
}
