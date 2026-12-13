<div align="center">

<img src="docs/assets/capa.png" alt="Siga as Patinhas - Mobile Prototype Presentation" width="720"/>

<br/>

# 🐾 SIGA AS PATINHAS

### *Rastrear para cuidar: gestão pública e inclusiva de animais em situação de rua.*

<br/>

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-FFD27F?style=for-the-badge&labelColor=6B2410)
![Projeto](https://img.shields.io/badge/projeto-acad%C3%AAmico-A9C8EE?style=for-the-badge&labelColor=6B2410)
![Curso](https://img.shields.io/badge/curso-ADS-D9B99B?style=for-the-badge&labelColor=6B2410)

<p>
  <img src="https://skillicons.dev/icons?i=java,spring,hibernate,sqlite,maven,react,vite,typescript,figma,github&perline=10" alt="Tecnologias utilizadas"/>
</p>

</div>

---

## 📑 Sumário

1. [Identificação](#-1-identificação)
2. [Sobre o projeto](#-2-sobre-o-projeto)
3. [Funcionalidades](#️-3-funcionalidades)
4. [Regras de negócio](#-4-regras-de-negócio)
5. [Modelagem do sistema](#-5-modelagem-do-sistema)
6. [Arquitetura](#️-6-arquitetura)
7. [Persistência de dados](#-7-persistência-de-dados)
8. [JDBC e Hibernate](#-8-jdbc-e-hibernate)
9. [Tecnologias e ferramentas](#️-9-tecnologias-e-ferramentas)
10. [Como executar o projeto](#-10-como-executar-o-projeto)
11. [Como executar os testes](#-11-como-executar-os-testes)
12. [Estrutura do projeto](#-12-estrutura-do-projeto)
13. [Histórico de desenvolvimento](#-13-histórico-de-desenvolvimento)
14. [Participação dos integrantes](#-14-participação-dos-integrantes)
15. [Uso de Inteligência Artificial](#-15-uso-de-inteligência-artificial)
16. [Impacto esperado](#-16-impacto-esperado)

---

## 📋 1. Identificação

| Informação | Descrição |
|---|---|
| 🐾 **Projeto** | Siga as Patinhas |
| 🎓 **Curso** | Análise e Desenvolvimento de Sistemas (ADS) |
| 🏫 **Turma** | E02-B – ADS 3º Período |
| 📚 **Disciplina** | Backend, UX/UI|
| 👨‍🏫 **Professores** | Victor Moises Brayner nunes, Jeneffer Cristine Ferreira |
| 🏛️ **Instituição** | Universidade Tiradentes (UNIT) |
| 📅 **Ano** | 2026 |
| 📝 **Avaliação** | Projeto da Unidade 2: API REST, SQLite e Hibernate |

### 👥 Integrantes

| 🎨 UX / Documentação | 💻 Frontend | ⚙️ Backend |
|---|---|---|
| Tarcilla Maria | Luísa Geórgia | Kamyla Vitória |
| Bruna Francisca | Mayara Eduarda | Thamires Vitória |
| Antônio Henrique | Maria Gabriella | Thais Vitória |

---

## 📌 2. Sobre o projeto

O **Siga as Patinhas** é uma plataforma digital criada para facilitar a **identificação, o acompanhamento e a proteção** de animais em situação de vulnerabilidade.

A proposta é **conectar cidadãos, ONGs, cuidadores e órgãos públicos**, promovendo uma gestão mais organizada, transparente e eficiente das informações relacionadas aos animais. Por meio da tecnologia, o projeto busca centralizar informações importantes, facilitar o acompanhamento dos cuidados e incentivar a adoção responsável.

> 🧡 *Cada patinha registrada é um passo a mais rumo a um cuidado de verdade.*

### 🚨 2.1 O problema

Animais em situação de rua enfrentam diariamente:

- 🐶 **Abandono** e falta de um lar;
- 💉 **Ausência de cuidados veterinários**, como vacinação e castração;
- 🔎 **Dificuldade de identificação** e acompanhamento ao longo do tempo;
- 🗂️ **Informações dispersas**, que dificultam o trabalho de quem atua na proteção animal;
- 🏠 **Dificuldade de adoção**, devido à falta de informações organizadas sobre os animais.

A falta de centralização dessas informações dificulta o trabalho de pessoas e instituições que atuam na proteção animal.

### 🎯 2.2 Objetivo

Desenvolver uma plataforma que facilite o **registro, a identificação e o acompanhamento dos animais**, reunindo informações importantes em um único lugar e aproximando a população dos serviços de proteção animal.

### 👥 2.3 Público-alvo

| | Perfil | Como a plataforma ajuda |
|:-:|---|---|
| 🙋 | **Cidadãos** | Registrar animais, consultar informações e demonstrar interesse em adoção. |
| 🏠 | **ONGs e instituições** | Gerenciar animais e organizar informações. |
| 💛 | **Cuidadores e protetores independentes** | Registrar animais e acompanhar seus cuidados. |
| 🏛️ | **Órgãos públicos** | Obter dados organizados para apoiar ações de proteção animal. |

---

## ⚙️ 3. Funcionalidades

**Legenda de status:** ✅ implementada · 🔜 planejada (evolução futura)

| Funcionalidade | Descrição | Status |
|---|---|:-:|
| 🔐 **Cadastro de usuários** | Registra usuários e seus respectivos perfis. |✅|
| 🏷️ **Cadastro de ONGs** | Registra instituições responsáveis pela proteção animal. |✅|
| 🐕 **Cadastro de animais** | Armazena identificação, características e condições dos animais. |✅|
| 🔎 **Consulta de animais disponíveis** | Lista animais filtrando pelo status (consulta com filtro). |✅|
| 📋 **Gerenciamento de animais** | Organiza os animais vinculados às ONGs e responsáveis. |✅|
| ⭐ **Favoritos** | Permite que usuários salvem animais para consultá-los depois. |✅|
| 💛 **Interesse em adoção** | Registra e acompanha o interesse de usuários em animais. |✅|
| 📅 **Eventos** | Consulta e divulga eventos de proteção animal. |✅|
| 📝 **Inscrição em eventos** | Registra a participação dos usuários nos eventos. |✅|
| 💉 **Histórico de cuidados** | Acompanha informações sobre os cuidados dos animais. |🔜|


---

## 📋 4. Regras de negócio

### 🧱 4.1 Regras do domínio

Condições estruturais definidas na modelagem do sistema.

| Regra | Descrição |
|---|---|
| 🆔 **Identificação** | Cada entidade possui um identificador único (UUID). |
| 👤 **Perfis de usuário** | O sistema contempla os perfis `CIDADAO`, `CUIDADOR`, `ONG` e `GOVERNO`. |
| 🏠 **Gerenciamento por ONG** | Uma ONG pode gerenciar vários animais e organizar vários eventos. |
| 🙋 **Responsáveis** | Um responsável pode estar associado a mais de um animal. |
| ⭐ **Favoritos** | Um usuário pode favoritar vários animais. |
| 💛 **Interesse** | Um usuário pode demonstrar interesse em vários animais; o interesse passa pelos estados pendente, em conversa, aprovado ou recusado. |
| 🏡 **Status do animal** | O animal pode estar disponível, em processo ou adotado. |

### ✅ 4.2 Regras verificadas no código

Regras implementadas nos Services, que impedem operações inválidas. A API deve responder com erro (e não com sucesso) quando uma regra for violada.

| # | Regra | Onde está implementada | Resposta |
|:-:|---|---|:-:|
| 1 | Só animais vacinados podem ser publicados para adoção. | `AdocaoService.publicarParaAdocao` | 409 |
| 2 | Só cidadãos ativos podem solicitar adoção. | `AdocaoService.solicitarAdocao` | 409 |
| 3 | Só animais `DISPONIVEL` e publicados podem receber solicitação de adoção. | `AdocaoService.solicitarAdocao` | 409 |
| 4 | O mesmo usuário não pode solicitar a adoção do mesmo animal duas vezes. | `AdocaoService.solicitarAdocao` | 409 |
| 5 | Ao iniciar a triagem, o animal passa de `DISPONIVEL` para `EM_PROCESSO` (alteração gravada no banco). | `AdocaoService.iniciarTriagem` | — |
| 6 | Só é possível avaliar uma solicitação com o animal `EM_PROCESSO`; se aprovada, o animal passa para `ADOTADO` e sai da vitrine; se rejeitada, volta a `DISPONIVEL`. | `AdocaoService.avaliarSolicitacao` | 409 |

**Cadastros**

| # | Regra | Onde está implementada | Resposta |
|:-:|---|---|:-:|
| 7 | Dois usuários não podem ter o mesmo e-mail. | `UsuarioService.cadastrar` | 409 |
| 8 | Só responsáveis verificados podem cadastrar animais. | `AnimalService.cadastrarAnimal` | 409 |
| 9 | Um animal com solicitações de adoção não pode ser removido. | `AnimalService.remover` | 409 |
| 10 | Um usuário com solicitações de adoção ou responsável por animais não pode ser removido. | `UsuarioService.remover` | 409 |

As exceções são convertidas em respostas HTTP pelo `ErroHandler`: `IllegalArgumentException` → 400 (dado inválido), `NaoEncontradoException` → 404 (registro inexistente) e `IllegalStateException` → 409 (regra de negócio impediu a operação).

---

## 🧩 5. Modelagem do sistema

A modelagem representa as principais entidades do projeto, seus atributos e os relacionamentos entre elas.

### 📊 5.1 Principais entidades

| Entidade | Responsabilidade |
|---|---|
| **Usuario** | Armazena informações dos usuários e seus perfis. |
| **ONG** | Representa as organizações de proteção animal. |
| **Responsavel** | Representa os responsáveis vinculados aos animais. |
| **Animal** | Armazena identificação e características dos animais. |
| **Evento** | Representa eventos organizados pelas ONGs. |
| **Favorito** | Registra os animais favoritados pelos usuários. |
| **Interesse** | Registra o interesse dos usuários em determinados animais. |
| **InscricaoEvento** | Registra a inscrição dos usuários nos eventos. |

### 📐 5.2 Diagrama de classes

```mermaid
%%{init: {'theme':'base','themeVariables':{
  'primaryColor':'#FDF6EC',
  'primaryBorderColor':'#6B2410',
  'primaryTextColor':'#6B2410',
  'lineColor':'#C9A27E',
  'secondaryColor':'#FFD98A',
  'tertiaryColor':'#B9D4F5'
}}}%%
classDiagram
    direction TB

    class Usuario {
        -UUID id
        -String nome
        -String email
        -String senhaHash
        -String telefone
        -String cpf
        -LocalDate dataNascimento
        -String cidade
        -String fotoUrl
        -Perfil perfil
        -boolean ativo
        -LocalDateTime dataCadastro
    }

    class ONG {
        -UUID id
        -String nome
        -String registro
        -String responsavelLegal
        -String cnpj
        -String email
        -String telefone
        -String endereco
        -String descricao
        -String documentoUrl
        -StatusValidacao statusValidacao
        -boolean ativa
        -LocalDate dataCadastro
    }

    class Responsavel {
        -UUID id
        -String nome
        -boolean verificado
        -int respondeEmHoras
    }

    class Animal {
        -UUID id
        -String nome
        -String especie
        -Sexo sexo
        -Porte porte
        -Integer idadeMeses
        -boolean castrado
        -boolean vacinado
        -boolean conviveBemComCaes
        -StatusAnimal status
        -String bairro
        -String historia
        -Set~String~ temperamentos
        -List~String~ fotos
    }

    class Evento {
        -UUID id
        -String titulo
        -String descricao
        -TipoEvento tipo
        -LocalDateTime dataHora
        -String local
    }

    class Favorito {
        -UUID id
        -LocalDateTime criadoEm
    }

    class Interesse {
        -UUID id
        -LocalDateTime criadoEm
        -StatusInteresse status
        -String mensagem
    }

    class InscricaoEvento {
        -UUID id
        -LocalDateTime dataInscricao
    }

    class Perfil {
        <<enumeration>>
        CIDADAO
        CUIDADOR
        ONG
        GOVERNO
    }

    class StatusValidacao {
        <<enumeration>>
    }

    class StatusAnimal {
        <<enumeration>>
        DISPONIVEL
        EM_PROCESSO
        ADOTADO
    }

    class StatusInteresse {
        <<enumeration>>
        PENDENTE
        EM_CONVERSA
        APROVADO
        RECUSADO
    }

    class Porte {
        <<enumeration>>
        PEQUENO
        MEDIO
        GRANDE
    }

    class Sexo {
        <<enumeration>>
        MACHO
        FEMEA
    }

    class TipoEvento {
        <<enumeration>>
    }

    Usuario "1" --> "0..1" Responsavel : possui perfil
    ONG "0..1" --> "0..*" Responsavel : representa
    Usuario "1" --> "0..*" Animal : cadastra
    ONG "1" --> "0..*" Animal : gerencia
    Responsavel "0..1" --> "0..*" Animal : responsável atual
    ONG "1" --> "0..*" Evento : organiza

    Usuario "1" --> "0..*" Favorito : favorita
    Animal "1" --> "0..*" Favorito : recebe favoritos

    Usuario "1" --> "0..*" Interesse : demonstra
    Animal "1" --> "0..*" Interesse : recebe interesses

    Usuario "1" --> "0..*" InscricaoEvento : se inscreve
    Evento "1" --> "0..*" InscricaoEvento : recebe inscrições

    Usuario ..> Perfil
    ONG ..> StatusValidacao
    Animal ..> StatusAnimal
    Animal ..> Porte
    Animal ..> Sexo
    Interesse ..> StatusInteresse
    Evento ..> TipoEvento

    classDef entidade fill:#FDF6EC,stroke:#6B2410,stroke-width:2px,color:#6B2410
    classDef intermediaria fill:#FFD98A,stroke:#6B2410,stroke-width:2px,color:#6B2410
    classDef enumeracao fill:#B9D4F5,stroke:#6B2410,stroke-width:1px,color:#6B2410

    class Usuario entidade
    class ONG entidade
    class Responsavel entidade
    class Animal entidade
    class Evento entidade

    class Favorito intermediaria
    class Interesse intermediaria
    class InscricaoEvento intermediaria

    class Perfil enumeracao
    class StatusValidacao enumeracao
    class StatusAnimal enumeracao
    class StatusInteresse enumeracao
    class Porte enumeracao
    class Sexo enumeracao
    class TipoEvento enumeracao
```



### 🔗 5.3 Relacionamentos

| Relacionamento | Descrição |
|---|---|
| **Usuário ↔ Responsável** | Um usuário pode possuir um perfil de responsável. |
| **ONG ↔ Responsável** | Um responsável pode representar uma ONG. |
| **Usuário ↔ Animal** | Um usuário pode cadastrar vários animais. |
| **ONG ↔ Animal** | Uma ONG pode gerenciar vários animais. |
| **Responsável ↔ Animal** | Um responsável pode estar associado a vários animais. |
| **ONG ↔ Evento** | Uma ONG pode organizar vários eventos. |
| **Usuário ↔ Favorito ↔ Animal** | Relação N:N: um usuário favorita vários animais, e um animal pode ser favoritado por vários usuários. |
| **Usuário ↔ Interesse ↔ Animal** | Relação N:N: um usuário demonstra interesse em vários animais, e um animal recebe vários interesses. |
| **Usuário ↔ InscricaoEvento ↔ Evento** | Relação N:N: um usuário se inscreve em vários eventos, e um evento recebe várias inscrições. |

---

## 🏗️ 6. Arquitetura

O backend utiliza uma **arquitetura em camadas**, separando as responsabilidades da aplicação. Essa organização facilita a manutenção, os testes e a evolução do sistema.

### 🔄 6.1 Fluxo da arquitetura

```mermaid
flowchart TD
    A[Cliente / Frontend] -->|HTTP + JSON| B[Controller]
    B --> C[Service]
    C --> D[Repository - contrato]
    D --> E[RepositoryHibernate]
    E -->|SessionFactory / Session| F[(SQLite)]
```

### 🧱 6.2 Camadas

| Camada | Responsabilidades |
|---|---|
| 🎮 **Controller** | Recebe as requisições HTTP, captura parâmetros e corpo (DTO), aciona o Service e devolve a resposta em JSON. **Não concentra regras de negócio nem conhece a persistência.** |
| ⚙️ **Service** | Concentra as regras de negócio, valida informações, coordena as operações e utiliza os repositórios por meio do contrato. |
| 💾 **Repository** | Acessa e gerencia os dados (cadastrar, consultar, atualizar e excluir). **Não concentra regras de negócio.** |
| 🏷️ **Model** | Representa as entidades do domínio, mapeadas para as tabelas do banco. |
| 🚀 **Main** | Inicializa a aplicação Spring Boot. |

As dependências entre as camadas são fornecidas pelo Spring (**injeção de dependências**), sem uso de `new` para criar Services e Repositories.

### 🔗 6.3 Hibernate e JPA

O **JPA** (Jakarta Persistence) é uma especificação que define como classes Java são mapeadas para tabelas de um banco relacional. O **Hibernate** é uma implementação dessa especificação e o framework responsável por gravar, consultar, atualizar e remover os dados.

No projeto, os dois aparecem de formas diferentes:

- 🏷️ **Mapeamento (JPA):** as entidades usam anotações padronizadas, como `@Entity`, `@Table`, `@Id`, `@GeneratedValue`, `@Column`, `@Enumerated` e `@ManyToOne`.
- 🔌 **Acesso ao banco (Hibernate):** os repositories utilizam diretamente a API do Hibernate, seguindo o fluxo trabalhado em aula:

```text
SessionFactory → openSession() → beginTransaction() → persist / merge / find / remove / consulta (HQL) → commit() → close()
```

O `SessionFactory` é criado uma única vez na classe `HibernateConfig`, que também configura o SQLite e registra as entidades. Ele é entregue às classes `RepositoryHibernate` por injeção de dependência. Assim, o Hibernate atua **somente na camada de Repository**: o Service conhece apenas o contrato e não depende dos detalhes do armazenamento.

---

## 💾 7. Persistência de dados

A persistência armazena e recupera os dados utilizados pela aplicação, de modo que as informações cadastradas continuem disponíveis depois que o sistema é reiniciado.

### 🗂️ 7.1 Implementações do Repository

Cada entidade possui um **contrato** (interface) e duas implementações:

| Implementação | Funcionamento | Uso |
|---|---|---|
| 🗄️ `XRepositoryHibernate` | Grava no banco SQLite com Hibernate | Padrão da aplicação |
| 🧠 `XRepositoryMemoria` | Guarda os dados em uma lista na memória | Testes e protótipos (perfil `memoria`) |

A escolha é feita pelo perfil do Spring, sem alterar o Service:

```java
@Profile("memoria")    // implementação em memória
@Profile("!memoria")   // implementação com Hibernate (padrão)
```

### 🛢️ 7.2 Banco de dados

| Item | Descrição |
|---|---|
| 📄 **Banco** | SQLite, em arquivo local, sem necessidade de servidor. |
| 📁 **Arquivo** | `sigaaspatinhas.db`, criado na pasta de onde a aplicação é executada. |
| 🔗 **Acesso** | Hibernate (`SessionFactory` e `Session`), configurado em `HibernateConfig`. |
| 🔑 **Identificadores** | UUID, gerado pelo Hibernate (`@GeneratedValue(strategy = GenerationType.UUID)`). |

> 📌 O arquivo `.db` não é versionado no Git (`*.db` no `.gitignore`).

### 🔧 7.3 Criação das tabelas

As tabelas são criadas automaticamente na inicialização, a partir do mapeamento das entidades, pela propriedade `hibernate.hbm2ddl.auto=update`. Não é necessário montar o banco manualmente: na primeira execução o arquivo e as tabelas são gerados, e nas seguintes os dados existentes são mantidos.

### 📦 7.4 Entidades persistidas

`Usuario`, `Animal`, `Responsavel`, `ONG`, `Evento`, `InscricaoEvento`, `Favorito` e `Interesse` são persistidas no SQLite com Hibernate.

### 🔄 7.5 Comportamento após reinicialização

- 💾 **Hibernate/SQLite:** os registros gravados no arquivo permanecem disponíveis após reiniciar a aplicação.
- 🧠 **Memória:** os registros mantidos apenas em memória são perdidos quando a aplicação é encerrada.

---

## 🔍 8. JDBC e Hibernate

Durante o desenvolvimento, foram estudadas duas formas de acessar e persistir dados: **JDBC** e **Hibernate**. O projeto utiliza Hibernate. O JDBC continua existindo por baixo, pois o Hibernate o usa internamente por meio do driver `sqlite-jdbc`, mas o código da equipe não escreve JDBC diretamente.

### ⚖️ 8.1 Comparação

| | JDBC | Hibernate |
|---|---|---|
| **SQL** | Escrito manualmente. | Gerado pelo framework. |
| **Comandos** | Preparados com `PreparedStatement` e `?`. | Consultas HQL com parâmetros nomeados (`:nome`). |
| **Resultado** | Lido linha a linha no `ResultSet` e convertido em objeto manualmente. | Objetos Java entregues prontos. |
| **Conexão** | Aberta com `DriverManager`. | Gerenciada pelo `SessionFactory` e pela `Session`. |
| **Tabelas** | Criadas com `CREATE TABLE` escrito à mão. | Criadas a partir das entidades. |
| **Id gerado** | Recuperado manualmente após o `INSERT`. | Preenchido no objeto pelo `persist`. |

### 💡 8.2 O que muda para quem programa?

Com JDBC, o desenvolvedor abre a conexão, escreve e prepara o SQL, executa o comando e converte cada linha do `ResultSet` em objeto, preenchendo os atributos um a um.

Com Hibernate, o desenvolvedor mapeia as classes (`@Entity`, `@Id`, `@Column`) e usa operações como `persist`, `find`, `remove` e HQL. O framework cuida do SQL e da conversão entre objetos e registros, o que reduz código repetitivo.

Em contrapartida, passam a exigir atenção conceitos como transações (`beginTransaction`, `commit`, `rollback`) e o carregamento de relacionamentos (`EAGER` e `LAZY`).

**Exemplo:** buscar um usuário pelo e-mail.

```java
// JDBC: SQL, PreparedStatement e ResultSet manuais
String sql = "SELECT id, nome, email FROM usuarios WHERE email = ?";
try (Connection c = DriverManager.getConnection("jdbc:sqlite:banco.db");
     PreparedStatement ps = c.prepareStatement(sql)) {
    ps.setString(1, email);
    try (ResultSet rs = ps.executeQuery()) {
        if (rs.next()) {
            Usuario u = new Usuario();
            u.setNome(rs.getString("nome"));
            // ... demais campos
        }
    }
}
```

```java
// Hibernate: HQL com parâmetro e objeto pronto
try (Session sessao = sessionFactory.openSession()) {
    return sessao.createQuery(
                    "from UsuarioModel u where u.email = :email", UsuarioModel.class)
            .setParameter("email", email)
            .uniqueResultOptional();
}
```

---

## 🛠️ 9. Tecnologias e ferramentas

| Categoria | Tecnologia | Utilização |
|---|---|---|
| ☕ **Linguagem backend** | Java 25 (LTS) | Desenvolvimento da lógica da aplicação. |
| ⚙️ **Framework backend** | Spring Boot | API REST e injeção de dependências. |
| 📦 **Build e dependências** | Maven | Gerenciamento das dependências e execução do projeto. |
| 🔗 **Persistência** | Hibernate | Mapeamento objeto-relacional e acesso ao banco. |
| 🗄️ **Banco de dados** | SQLite (`sqlite-jdbc`) | Armazenamento dos dados em arquivo local. |
| 🧪 **Testes** | JUnit | Testes automatizados. |
| ⚛️ **Frontend** | React | Construção da interface. |
| ⚡ **Ferramenta frontend** | Vite | Inicialização e build do frontend. |
| 🟦 **Linguagem frontend** | TypeScript | Tipagem e desenvolvimento da interface. |
| 🔀 **Versionamento** | Git e GitHub | Controle de versões e colaboração. |
| 🎨 **Prototipação** | Figma | Protótipos da interface. |
| 📌 **Organização** | Trello | Organização das tarefas. |
| 💻 **IDEs** | IntelliJ IDEA · Eclipse · VS Code | Desenvolvimento. |

### 📚 Principais dependências do backend

| Dependência | Finalidade |
|---|---|
| `spring-boot-starter` / `spring-boot-starter-webmvc` | Base do Spring Boot e API REST. |
| `hibernate-core` | Hibernate (mapeamento e persistência). |
| `hibernate-community-dialects` | Dialeto que permite ao Hibernate trabalhar com SQLite. |
| `sqlite-jdbc` | Driver JDBC do SQLite. |
| `spring-boot-starter-test` | JUnit e ferramentas de teste. |

---

## 🚀 10. Como executar o projeto

### 📋 10.1 Pré-requisitos

- Java 25 (LTS)
- Maven
- Node.js e npm (para o frontend)
- Git

### 📥 10.2 Clonar o repositório

```bash
git clone https://github.com/Tarcilla6/Siga-as-Patinhas.git
cd Siga-as-Patinhas
```

### ☕ 10.3 Executar o backend

```bash
cd backend
mvn spring-boot:run
```

O banco `sigaaspatinhas.db` e as tabelas são **criados automaticamente na primeira execução**, na pasta de onde a aplicação é iniciada.

> 📌 Para evitar a criação de bancos em locais diferentes, execute sempre do mesmo diretório. Para usar a implementação em memória, ative o perfil `memoria` (`spring.profiles.active=memoria`).

### 💻 10.4 Executar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

> 📌 **[ENDEREÇOS E PORTAS]:** endereço frontend: `http://localhost:5173/`.

---

## 🧪 11. Como executar os testes

O projeto utiliza **JUnit** para testes automatizados, que verificam o comportamento das classes, das operações e das regras de negócio.

```bash
cd backend
mvn test
```

### 🔎 O que é testado

| Tipo de teste | Exemplo |
|---|---|
| ✅ Comportamento válido | Salvar uma entidade e buscá-la de volta pelo identificador. |
| 📋 Regra de negócio | [Não permitir interesse em animal que não está disponível.] |
| 📋 Regra de negócio | [Não permitir interesse duplicado do mesmo usuário no mesmo animal.] |
| ⚠️ Situação inválida | [Exceção ao violar uma regra.] |
| ➕ Teste adicional | [Remover um registro e confirmar que não existe mais.] |

> 📌 **[CONFIRMAR]:** substituir pelos testes realmente implementados (mínimo de 5) e indicar as classes de teste.

---

## 📂 12. Estrutura do projeto

```
Siga-as-Patinhas/
│
├── backend/
│   ├── .mvn/
│   │   └── wrapper/
│   │       └── maven-wrapper.properties
│   │
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/br/com/sigaaspatinhas/backend/
│   │   │   │   ├── backendApplication.java
│   │   │   │   ├── config/          (HibernateConfig)
│   │   │   │   ├── Controller/      (endpoints da API REST)
│   │   │   │   ├── dto/             (objetos de entrada e saída da API)
│   │   │   │   ├── exception/       (tratamento de erros)
│   │   │   │   ├── Model/           (entidades e enums)
│   │   │   │   ├── Repository/      (contratos, Hibernate e Memória)
│   │   │   │   └── Service/         (regras de negócio)
│   │   │   │
│   │   │   └── resources/           (application.properties)
│   │   │
│   │   └── test/                    (testes automatizados com JUnit)
│   │
│   ├── .gitattributes
│   ├── .gitignore
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   │   └── logo.svg
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── docs/
│   └── assets/                      (imagens da documentação)
│
├── .gitignore
├── README.md
└── sigaaspatinhas.db                (gerado na execução; não é versionado)

```


---

## 📅 13. Histórico de desenvolvimento

| Etapa | Descrição | Status |
|---|---|:-:|
| 1️⃣ **Planejamento** | Identificação do problema, definição do público-alvo e levantamento de requisitos. | ✅ |
| 2️⃣ **Modelagem** | Definição das entidades, atributos, relacionamentos e do diagrama de classes. | ✅ |
| 3️⃣ **Entidades e mapeamento** | Criação dos models com anotações de mapeamento. | ✅ |
| 4️⃣ **Repositories** | Contratos, implementações em memória e implementações com Hibernate. | ✅ |
| 5️⃣ **Configuração do Hibernate** | `HibernateConfig`, criação do `SessionFactory` e do banco SQLite. | ✅ |
| 6️⃣ **API REST** | DTOs, Services e Controllers. | [CONFIRMAR] |
| 7️⃣ **Frontend** | Telas e componentes em React, Vite e TypeScript. | [CONFIRMAR] |
| 8️⃣ **Integração** | Comunicação entre frontend e backend. | [CONFIRMAR] |
| 9️⃣ **Testes** | Testes automatizados com JUnit e validação das regras. | [CONFIRMAR] |
| 🔟 **Documentação e entrega** | README e apresentação. | [CONFIRMAR] |

### 🔁 Decisão técnica registrada

A primeira versão dos repositories usava **Spring Data JPA** (`JpaRepository`). Ao revisar o enunciado e o conteúdo da Unidade 2, a equipe substituiu essa abordagem por **`SessionFactory` e `Session`** do Hibernate, que é a forma de integração trabalhada em aula. Os contratos e as implementações em memória foram mantidos, e o Service não precisou mudar.

---

## 👩‍💻 14. Participação dos integrantes

| Integrante | Área | Contribuições |
|---|---|---|
| Tarcilla Maria | 🎨 UX / Documentação | Criação do repositório, teste de validação do frontend, analise das leis de nielsen |
| Bruna Francisca | 🎨 UX / Documentação | Criação e primeira versão do README |
| Antônio Henrique | 🎨 UX / Documentação | [Documentação e relatórios UX/UI|
| Luísa Geórgia | 💻 Frontend | [Detalhar tarefas realizadas] |
| Mayara Eduarda | 💻 Frontend | Desenvolveu todo o frontend, escolheu a task de tecnologias do frontend, design system, DTO de cidadão |
| Maria Gabriella | 💻 Frontend | Organização e divisão das atividades e responsabilidades de cada integrante do grupo. Apoio na organização do frontend, auxiliando na separação e classificação das telas por ordem de prioridade e importância, para orientar a sequência de desenvolvimento. Elaboração e organização de documentos ao longo das etapas do projeto. Apoio na documentação e no registro da evolução do projeto. Criação e inclusão do DTO EventoResponse no backend, com envio do código ao GitHub.|
| Kamyla Vitória | ⚙️ Backend | Criação e desenvolvimento de todos os service originais e dos testes |
| Thamires Vitória | ⚙️ Backend | Estrutura inical do projeto, Primeiros models(Animal, interesse, favoritos e ENUM), Repositories (contratos, implementações Hibernate e em memória), configuração do Hibernate e revisão do README. |
| Thais Vitória | ⚙️ Backend | Models, NaoEncontradoException ajuste de exceções nos services, DTOS de interesse, favorito, inscrição, ONG, animal, ErroHandler, Controllers e dados iniciais para teste |

> 📌 Substituir os campos entre colchetes pelas classes, funcionalidades e entregas que cada integrante desenvolveu. Todos devem ter commits com a **própria conta do GitHub**.

---

## 🤖 15. Uso de Inteligência Artificial

Foram utilizadas ferramentas de IA como apoio ao aprendizado, à programação e à documentação. O uso teve caráter auxiliar: os integrantes são responsáveis por compreender, revisar, testar e validar todo o código entregue.

### 🧠 15.1 Ferramenta e finalidade

| Informação | Descrição |
|---|---|
| **Ferramenta** | Claude (Anthropic) |
| **Finalidade** | Explicação de conceitos (Hibernate, JPA, SQLite, EAGER/LAZY, JDBC), apoio na estrutura dos repositories, análise de erros de compilação e revisão do README. |

> 📌 **[CONFIRMAR]:** se outras ferramentas foram usadas de forma relevante (por exemplo, ChatGPT), acrescentá-las nesta tabela.

### 💬 15.2 Prompts utilizados

| Prompt (resumo) | Finalidade |
|---|---|
| "Me explique como usar o Hibernate com o SQLite no Java; como configurar, fazer os contratos do repository e o repository em memória." | Compreender a persistência e a estrutura de repositories. |
| "O que é EAGER?" | Compreender o carregamento de relacionamentos. |
| "Analise o nosso README e veja o que é bom mudar." | Revisar a documentação. |
| "Pode fazer um pequeno resumo explicando o que são os services?" / "O que são os números 200, 201 etc.?" | Entender as camadas e os códigos de status HTTP. |
| "Veja se o projeto atende ao que foi pedido." / "Verifique como está o trabalho, o que está faltando." | Comparar o projeto com o enunciado e listar pendências. |

### 🔍 15.3 Revisão e adaptação do conteúdo gerado

- ✅ O código foi adaptado aos nomes, pacotes e models do projeto.
- ✅ A compilação foi verificada com `mvn clean compile` e a aplicação foi iniciada para confirmar a criação das tabelas no SQLite.
- ✅ Problemas encontrados na revisão e corrigidos pelo grupo:
- As validações do `UsuarioService` usavam `RuntimeException`, que gerava erro 500; foram trocadas por `IllegalArgumentException` (400) e `IllegalStateException` (409);
- A rota de solicitação de adoção foi ajustada para `/api/adocoes/interesse`, para ficar igual à chamada prevista no frontend;

---

## 🌱 16. Impacto esperado

O Siga as Patinhas busca contribuir para a proteção animal por meio da tecnologia. Ao centralizar informações e aproximar cidadãos, ONGs, cuidadores e órgãos públicos, a plataforma pretende facilitar o acompanhamento dos animais, incentivar a adoção responsável e apoiar iniciativas de proteção.

Mais do que uma aplicação tecnológica, o projeto representa uma proposta de utilização da tecnologia como ferramenta de transformação social.

---

<div align="center">

🐾 *Projeto acadêmico – Análise e Desenvolvimento de Sistemas* 🐾

**SIGA AS PATINHAS**

*Rastrear para cuidar.*

Feito com 🧡 por quem acredita que todo bichinho merece cuidado.

</div>
