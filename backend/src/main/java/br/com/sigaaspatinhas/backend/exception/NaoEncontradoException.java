package br.com.sigaaspatinhas.backend.exception;

// Lançada quando um registro buscado pelo ID não existe.
// O tratador de erros transforma essa exceção em resposta 404.
public class NaoEncontradoException extends RuntimeException {

    public NaoEncontradoException(String mensagem) {
        super(mensagem);
    }
}