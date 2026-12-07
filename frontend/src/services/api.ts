
const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<T> {

    const headers = new Headers(options.headers);

    // FormData precisa que o navegador defina o Content-Type
    // com o boundary correto.
    const isFormData = options.body instanceof FormData;

    if (!isFormData && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const resposta = await response.text();

        let mensagem =
            `Não foi possível realizar a operação. Erro ${response.status}.`;

        if (resposta) {
            try {
                const dados = JSON.parse(resposta);

                mensagem =
                    dados.erro ||
                    dados.mensagem ||
                    dados.message ||
                    mensagem;
            } catch {
                mensagem = resposta;
            }
        }

        throw new Error(mensagem);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}
