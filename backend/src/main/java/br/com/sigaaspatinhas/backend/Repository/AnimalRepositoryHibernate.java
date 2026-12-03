package br.com.sigaaspatinhas.backend.Repository;

import br.com.sigaaspatinhas.backend.Model.AnimalModel;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
@Profile("!memoria")
public class AnimalRepositoryHibernate implements AnimalRepository {

    private final SessionFactory sessionFactory;

    public AnimalRepositoryHibernate(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    @Override
    public AnimalModel salvar(AnimalModel animal) {
        try (Session sessao = sessionFactory.openSession()) {
            Transaction transacao = sessao.beginTransaction();

            try {
                if (animal.getId() == null) {
                    sessao.persist(animal);
                } else {
                    animal = sessao.merge(animal);
                }

                transacao.commit();
                return animal;

            } catch (RuntimeException erro) {
                transacao.rollback();
                throw erro;
            }
        }
    }

    @Override
    public AnimalModel atualizar(AnimalModel animal) {

        if (animal == null || animal.getId() == null) {
            throw new IllegalArgumentException(
                    "O animal e seu ID devem ser informados para atualização."
            );
        }

        try (Session sessao = sessionFactory.openSession()) {
            Transaction transacao = sessao.beginTransaction();

            try {
                AnimalModel animalExistente =
                        sessao.find(AnimalModel.class, animal.getId());

                if (animalExistente == null) {
                    throw new IllegalStateException(
                            "Não é possível atualizar: animal não encontrado."
                    );
                }

                AnimalModel animalAtualizado = sessao.merge(animal);

                transacao.commit();

                return animalAtualizado;

            } catch (RuntimeException erro) {
                transacao.rollback();
                throw erro;
            }
        }
    }

    @Override
    public Optional<AnimalModel> buscarPorId(UUID id) {
        try (Session sessao = sessionFactory.openSession()) {
            return Optional.ofNullable(
                    sessao.find(AnimalModel.class, id)
            );
        }
    }

    @Override
    public List<AnimalModel> listarTodos() {
        try (Session sessao = sessionFactory.openSession()) {
            return sessao.createQuery(
                    "from AnimalModel",
                    AnimalModel.class
            ).list();
        }
    }

    @Override
    public void remover(UUID id) {
        try (Session sessao = sessionFactory.openSession()) {
            Transaction transacao = sessao.beginTransaction();

            try {
                AnimalModel animal = sessao.find(AnimalModel.class, id);

                if (animal != null) {
                    sessao.remove(animal);
                }

                transacao.commit();

            } catch (RuntimeException erro) {
                transacao.rollback();
                throw erro;
            }
        }
    }
}
