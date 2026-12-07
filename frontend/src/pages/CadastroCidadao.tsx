
import React, { useEffect, useState } from "react";
import { cadastrarCidadao } from "../services/usuarioService";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    UserCircle,
    CloudUpload,
    Eye,
    EyeClosed,
} from "iconoir-react";

const SENHA_MIN = 8;

const Toast = ({
                   message,
                   show,
               }: {
    message: string;
    show: boolean;
}) => (
    <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-sm transition-all duration-300 ${
            show
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
        }`}
    >
        {message}
    </div>
);

export const CadastroCidadao: React.FC = () => {
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [nascimento, setNascimento] = useState("");
    const [email, setEmail] = useState("");
    const [celular, setCelular] = useState("");
    const [cidade, setCidade] = useState("");

    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");

    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

    const [foto, setFoto] = useState<File | null>(null);
    const [fotoPreview, setFotoPreview] = useState<string | null>(null);

    const [termos, setTermos] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [erro, setErro] = useState("");

    // Libera a URL temporária da imagem quando ela mudar
    useEffect(() => {
        if (!foto) {
            setFotoPreview(null);
            return;
        }

        const preview = URL.createObjectURL(foto);
        setFotoPreview(preview);

        return () => {
            URL.revokeObjectURL(preview);
        };
    }, [foto]);

    // Validação das senhas
    const senhaCurta =
        senha.length > 0 && senha.length < SENHA_MIN;

    const senhasDiferentes =
        confirmarSenha.length > 0 && senha !== confirmarSenha;

    const senhaValida =
        senha.length >= SENHA_MIN &&
        senha === confirmarSenha;

    // Formatação do CPF
    const formatCPF = (value: string) => {
        return value
            .replace(/\D/g, "")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})/, "$1-$2")
            .slice(0, 14);
    };

    // Formatação do celular
    const formatCelular = (value: string) => {
        return value
            .replace(/\D/g, "")
            .replace(/(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{5})(\d)/, "$1-$2")
            .slice(0, 15);
    };

    // Seleção da foto
    const handleFotoChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const formatosPermitidos = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!formatosPermitidos.includes(file.type)) {
            setErro("Selecione uma imagem JPG, PNG ou WEBP.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setErro("A imagem deve ter no máximo 5 MB.");
            e.target.value = "";
            return;
        }

        setErro("");
        setFoto(file);
    };

    // Cadastro
    const handleContinuar = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        setErro("");

        if (
            !nome.trim() ||
            !cpf.trim() ||
            !nascimento ||
            !email.trim() ||
            !celular.trim() ||
            !senha ||
            !confirmarSenha
        ) {
            setErro("Preencha todos os campos obrigatórios.");
            return;
        }

        if (!termos) {
            setErro("Você precisa aceitar os Termos de Uso.");
            return;
        }

        if (!senhaValida) {
            setErro("Verifique sua senha e a confirmação.");
            return;
        }

        const cpfSemFormatacao = cpf.replace(/\D/g, "");

        if (cpfSemFormatacao.length !== 11) {
            setErro("Informe um CPF válido.");
            return;
        }

        const dataNascimento = new Date(
            `${nascimento}T00:00:00`
        );

        if (
            Number.isNaN(dataNascimento.getTime()) ||
            dataNascimento >= new Date()
        ) {
            setErro("Informe uma data de nascimento válida.");
            return;
        }

        setLoading(true);

        try {
            await cadastrarCidadao({
                nome: nome.trim(),
                email: email.trim(),
                senha,
                confirmarSenha,
                cpf: cpfSemFormatacao,
                dataNascimento: nascimento,
                telefone: celular.replace(/\D/g, ""),
                cidade: cidade.trim(),
                foto,
            });

            setShowToast(true);

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err: unknown) {
            if (err instanceof Error) {
                setErro(err.message);
            } else {
                setErro(
                    "Não foi possível realizar o cadastro. Tente novamente."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FFFDDD] text-[#571A00] flex flex-col">
            <Toast
                message="Cadastro concluído com sucesso!"
                show={showToast}
            />

            <header className="w-full bg-[#571A00] text-[#FFFDDD]">
                <div className="w-full px-6 sm:px-8 py-4 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="w-10 h-10 rounded-full bg-[#FEE08A] flex items-center justify-center text-[#571A00] hover:scale-105 transition-transform"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </button>

                    <div className="text-center">
                        <p className="text-xs">Siga as Patinhas</p>
                        <h1 className="font-destaque text-xl">
                            Cadastro Cidadão
                        </h1>
                    </div>

                    <div className="w-10 h-10 rounded-full border border-[#FFFDDD]/30 flex items-center justify-center">
                        <UserCircle className="w-6 h-6" />
                    </div>
                </div>
            </header>

            <main className="w-full max-w-[680px] mx-auto px-4 py-8 flex flex-col items-center">
                <div className="w-full flex flex-col items-center gap-2 mb-6">
                    <div className="px-4 py-1 rounded-full bg-[#FEE08A] text-[#571A00] text-xs font-bold uppercase tracking-widest">
                        SEU CUIDADO COMEÇA AQUI
                    </div>

                    <h2 className="font-destaque text-3xl text-center">
                        Crie seu perfil cidadão
                    </h2>

                    <p className="text-sm text-center">
                        Preencha seus dados básicos para participar da rede.
                    </p>

                    <div className="w-full mt-4">
                        <div className="flex justify-between text-xs font-bold mb-1">
                            <span>Etapa 1 de 3</span>
                            <span>33%</span>
                        </div>

                        <div className="w-full h-2 bg-[#571A00]/20 rounded-full overflow-hidden">
                            <div className="h-full w-[33%] bg-[#FEE08A] rounded-full" />
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={handleContinuar}
                    className="w-full space-y-4"
                >
                    {/* Foto */}
                    <div
                        className="border-2 border-dashed border-[#571A00] rounded-2xl p-8 text-center cursor-pointer hover:bg-[#571A00]/5 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                        onClick={() =>
                            document.getElementById("foto-input")?.click()
                        }
                    >
                        <input
                            id="foto-input"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={handleFotoChange}
                        />

                        {fotoPreview ? (
                            <img
                                src={fotoPreview}
                                alt="Pré-visualização da foto"
                                className="w-20 h-20 rounded-full object-cover mx-auto mb-2"
                            />
                        ) : (
                            <CloudUpload className="mx-auto mb-2 text-[#571A00] w-8 h-8" />
                        )}

                        <span className="block font-bold">
                            {foto
                                ? "Alterar sua foto"
                                : "Adicionar sua foto"}
                        </span>

                        <span className="block text-xs mt-1">
                            JPG, PNG ou WEBP (máximo 5 MB)
                        </span>
                    </div>

                    {/* Nome */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold">
                            Nome completo*
                        </label>

                        <input
                            type="text"
                            required
                            placeholder="Como prefere ser chamado(a)"
                            className="w-full p-4 rounded-full border border-[#571A00] bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    {/* CPF e nascimento */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold">
                                CPF*
                            </label>

                            <input
                                type="text"
                                required
                                placeholder="000.000.000-00"
                                className="w-full p-4 rounded-full border border-[#571A00] bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60"
                                value={cpf}
                                onChange={(e) =>
                                    setCpf(formatCPF(e.target.value))
                                }
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold">
                                Nascimento*
                            </label>

                            <input
                                type="date"
                                required
                                className="w-full p-4 rounded-full border border-[#571A00] bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60"
                                value={nascimento}
                                onChange={(e) =>
                                    setNascimento(e.target.value)
                                }
                            />
                        </div>
                    </div>

                    {/* E-mail */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold">
                            E-mail*
                        </label>

                        <input
                            type="email"
                            required
                            placeholder="seuemail@exemplo.com"
                            className="w-full p-4 rounded-full border border-[#571A00] bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Celular e cidade */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold">
                                Celular*
                            </label>

                            <input
                                type="tel"
                                required
                                placeholder="(00) 00000-0000"
                                className="w-full p-4 rounded-full border border-[#571A00] bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60"
                                value={celular}
                                onChange={(e) =>
                                    setCelular(formatCelular(e.target.value))
                                }
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold">
                                Cidade
                            </label>

                            <input
                                type="text"
                                placeholder="São Paulo, SP"
                                className="w-full p-4 rounded-full border border-[#571A00] bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60"
                                value={cidade}
                                onChange={(e) => setCidade(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Senha e confirmação */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label
                                htmlFor="senha"
                                className="text-xs font-bold"
                            >
                                Senha*
                            </label>

                            <div className="relative">
                                <input
                                    id="senha"
                                    type={mostrarSenha ? "text" : "password"}
                                    placeholder={`Mínimo de ${SENHA_MIN} caracteres`}
                                    autoComplete="new-password"
                                    aria-invalid={senhaCurta}
                                    className={`w-full p-4 pr-12 rounded-full border bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60 ${
                                        senhaCurta
                                            ? "border-red-700"
                                            : "border-[#571A00]"
                                    }`}
                                    value={senha}
                                    onChange={(e) =>
                                        setSenha(e.target.value)
                                    }
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setMostrarSenha((v) => !v)
                                    }
                                    aria-label={
                                        mostrarSenha
                                            ? "Ocultar senha"
                                            : "Mostrar senha"
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#571A00] cursor-pointer"
                                >
                                    {mostrarSenha ? (
                                        <EyeClosed className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>

                            {senhaCurta && (
                                <p className="text-xs font-bold text-red-700 px-2">
                                    A senha precisa ter pelo menos {SENHA_MIN} caracteres.
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label
                                htmlFor="confirmar-senha"
                                className="text-xs font-bold"
                            >
                                Confirmar senha*
                            </label>

                            <div className="relative">
                                <input
                                    id="confirmar-senha"
                                    type={
                                        mostrarConfirmar
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Repita a senha"
                                    autoComplete="new-password"
                                    aria-invalid={senhasDiferentes}
                                    className={`w-full p-4 pr-12 rounded-full border bg-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEE08A]/60 ${
                                        senhasDiferentes
                                            ? "border-red-700"
                                            : "border-[#571A00]"
                                    }`}
                                    value={confirmarSenha}
                                    onChange={(e) =>
                                        setConfirmarSenha(e.target.value)
                                    }
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setMostrarConfirmar((v) => !v)
                                    }
                                    aria-label={
                                        mostrarConfirmar
                                            ? "Ocultar confirmação"
                                            : "Mostrar confirmação"
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#571A00] cursor-pointer"
                                >
                                    {mostrarConfirmar ? (
                                        <EyeClosed className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>

                            {senhasDiferentes && (
                                <p className="text-xs font-bold text-red-700 px-2">
                                    As senhas não coincidem.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Termos e mensagens */}
                    <div className="bg-[#FEE08A] p-4 rounded-2xl space-y-4">
                        {erro && (
                            <p
                                role="alert"
                                className="text-sm font-bold text-red-700 text-center"
                            >
                                {erro}
                            </p>
                        )}

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={termos}
                                onChange={(e) =>
                                    setTermos(e.target.checked)
                                }
                                className="w-5 h-5 accent-[#571A00]"
                            />

                            <span className="text-sm text-[#571A00]">
                                Li e aceito os Termos de Uso e a Política de Privacidade.
                            </span>
                        </label>

                        <button
                            type="submit"
                            className="w-full bg-[#571A00] text-[#FFFDDD] py-4 rounded-full font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                            disabled={
                                loading ||
                                !termos ||
                                !senhaValida
                            }
                        >
                            {loading ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Enviando...
                                </>
                            ) : (
                                "Continuar"
                            )}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default CadastroCidadao;
