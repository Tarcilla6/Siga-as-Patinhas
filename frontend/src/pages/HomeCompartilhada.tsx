
import React, { useCallback, useEffect, useState } from "react";
import {
    Heart,
    WarningTriangle,
    ShieldAlert,
    User,
    NavArrowRight,
} from "iconoir-react";
import { useNavigate } from "react-router-dom";

import {Sidebar} from "../components/Sidebar";
import {BottomNav} from "../components/BottomNav";
import {Header} from "../components/Header";
import ErrorAlert from "../components/ErrorAlert";

import {
    listarAnimaisDisponiveis,
    type AnimalResponse,
} from "../services/animalService";

const MSG_EM_DESENVOLVIMENTO =
    "Tela em desenvolvimento nesta versão MVP. 🚧";

const STATUS_LABEL: Record<string, string> = {
    DISPONIVEL: "Disponível",
    EM_PROCESSO: "Em processo",
    ADOTADO: "Adotado",
};

type ToastState = {
    message: string;
    key: number;
};

const Toast = ({
                   message,
                   onClose,
               }: {
    message: string;
    onClose: () => void;
}) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 4000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-sm text-center animate-fade-in-out">
            {message}
        </div>
    );
};

const saudacao = () => {
    const hora = new Date().getHours();

    if (hora < 12) return "Bom dia";
    if (hora < 18) return "Boa tarde";

    return "Boa noite";
};

const pluralizar = (
    quantidade: number,
    singular: string,
    plural: string
) => `${quantidade} ${quantidade === 1 ? singular : plural}`;

const formatarIdade = (meses: number) => {
    if (meses < 12) {
        return pluralizar(meses, "mês", "meses");
    }

    const anos = Math.floor(meses / 12);
    const mesesRestantes = meses % 12;
    const textoAnos = pluralizar(anos, "ano", "anos");

    return mesesRestantes > 0
        ? `${textoAnos} e ${pluralizar(mesesRestantes, "mês", "meses")}`
        : textoAnos;
};

interface UsuarioLogado {
    id: string;
    nome: string;
    email: string;
    perfil: string | null;
}

const HomeCompartilhada: React.FC = () => {
    const navigate = useNavigate();

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState<ToastState | null>(null);
    const [favorites, setFavorites] = useState<Record<string, boolean>>({});
    const [animais, setAnimais] = useState<AnimalResponse[]>([]);
    const [erroAnimais, setErroAnimais] = useState("");

    const [usuario] = useState<UsuarioLogado | null>(() => {
        const usuarioSalvo = localStorage.getItem("user");

        if (!usuarioSalvo) return null;

        try {
            return JSON.parse(usuarioSalvo) as UsuarioLogado;
        } catch {
            return null;
        }
    });

    const primeiroNome =
        usuario?.nome?.trim().split(/\s+/)[0] || "Visitante";

    const perfilFormatado = (() => {
        const perfil = usuario?.perfil?.toUpperCase();

        if (perfil === "CIDADAO" || perfil === "CIDADÃO") {
            return "Cidadão";
        }

        if (perfil === "ONG") return "ONG";
        if (perfil === "GOVERNO") return "Governo";

        return "Cidadão";
    })();

    // Exibe mensagens temporárias.
    const mostrarToast = (message: string) => {
        setToast({ message, key: Date.now() });
    };

    // Função estável para fechar o Toast.
    const fecharToast = useCallback(() => {
        setToast(null);
    }, []);

    // Busca os animais disponíveis no backend.
    useEffect(() => {
        let ativo = true;

        async function carregarAnimais() {
            try {
                setLoading(true);
                setErroAnimais("");

                const dados = await listarAnimaisDisponiveis();

                if (ativo) {
                    setAnimais(dados);
                }
            } catch (error) {
                console.error(
                    "Erro ao carregar animais em destaque:",
                    error
                );

                if (ativo) {
                    setErroAnimais(
                        error instanceof Error
                            ? error.message
                            : "Não foi possível carregar os animais."
                    );

                    setAnimais([]);
                }
            } finally {
                if (ativo) {
                    setLoading(false);
                }
            }
        }

        carregarAnimais();

        return () => {
            ativo = false;
        };
    }, []);

    // Adiciona ou remove um animal dos favoritos.
    const toggleFavorite = (id: string) => {
        const isFav = !!favorites[id];

        setFavorites((prev) => ({
            ...prev,
            [id]: !isFav,
        }));

        mostrarToast(
            isFav
                ? "Removido dos favoritos!"
                : "Adicionado aos favoritos!"
        );
    };

    const acoes = [
        {
            label: "Adotar",
            icon: Heart,
            action: () => navigate("/adocao"),
        },
        {
            label: "Denunciar",
            icon: WarningTriangle,
            action: () => mostrarToast(MSG_EM_DESENVOLVIMENTO),
        },
        {
            label: "Minhas denúncias",
            icon: ShieldAlert,
            action: () => mostrarToast(MSG_EM_DESENVOLVIMENTO),
        },
    ];

    return (
        <div className="min-h-screen bg-[#FFFDDD] flex flex-col font-sans">

            {toast && (
                <Toast
                    key={toast.key}
                    message={toast.message}
                    onClose={fecharToast}
                />
            )}

            <Header
                onOpenSidebar={() => setIsSidebarOpen(true)}
            />

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Conteúdo */}
            <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:pb-8 pb-28 transition-all">

                {/* Saudação */}
                <section className="mb-8">

                    <p className="text-sm sm:text-base font-medium text-[#571A00]/80">
                        {saudacao()}, {primeiroNome}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-1 gap-4">

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#571A00] font-serif leading-tight">
                            Vamos cuidar juntos?
                        </h1>

                        <div className="flex items-center gap-2 bg-[#AFCFFE] self-start px-4 py-2 rounded-full border border-[#571A00]/10 shadow-sm">
                            <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#571A00]" />

                            <span className="text-xs sm:text-sm font-bold text-[#571A00]">
                                {perfilFormatado}
                            </span>
                        </div>

                    </div>

                    <div
                        className="bg-[#FEE08A] p-4 sm:p-5 rounded-2xl mt-6 flex items-center justify-between border border-[#571A00] shadow-sm">

                        <p className="text-[#571A00] font-medium text-xs sm:text-sm max-w-[70%]">
                            A base é compartilhada por Cidadão, ONG e Governo.
                        </p>

                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="bg-[#571A00] text-[#FFFDDD] px-6 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer hover:bg-[#683117] transition-colors"
                        >
                            TROCAR
                        </button>

                    </div>

                </section>

                {/* Cards de ação */}
                <section className="grid grid-cols-3 gap-2 sm:gap-4 mb-10">

                    {acoes.map(({label, icon: Icon, action}) => (
                        <button
                            key={label}
                            onClick={action}
                            className="bg-[#FEE08A] border border-[#571A00] py-2.5 px-1.5 sm:p-4 rounded-2xl text-[#571A00] font-bold text-center flex flex-col items-center justify-center gap-1.5 sm:gap-2 min-h-[96px] sm:min-h-[110px] transition-all hover:-translate-y-1 hover:shadow-md active:scale-95 cursor-pointer leading-tight group"
                        >
                            <Icon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[#571A00] transition-transform group-hover:scale-105" />
                            <span className="w-full text-center text-[10px] sm:text-xs md:text-sm font-bold tracking-tight line-clamp-2 px-0.5">
                                {label}
                            </span>
                        </button>
                    ))}

                </section>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

                    {/* Animais em destaque */}
                    <section className="flex flex-col h-full bg-white/40 p-4 sm:p-5 rounded-3xl border border-[#571A00]/10 shadow-sm">

                        <div className="flex justify-between items-center mb-4">

                            <div>
                                <p className="text-sm font-bold text-[#571A00]/60 uppercase">
                                    Novos começos
                                </p>

                                <h2 className="text-2xl font-serif text-[#571A00]">
                                    Animais em destaque
                                </h2>
                            </div>

                            <button
                                onClick={() => navigate("/adocao")}
                                className="text-[#571A00] font-bold underline text-sm cursor-pointer"
                            >
                                Ver todos
                            </button>

                        </div>

                        {loading ? (
                            <p className="text-sm text-[#571A00]">
                                Carregando animais...
                            </p>
                        ) : erroAnimais ? (
                            <ErrorAlert
                                message={erroAnimais}
                                onClose={() => setErroAnimais("")}
                            />
                        ) : animais.length === 0 ? (
                            <p className="text-sm text-[#571A00]">
                                Nenhum animal disponível no momento.
                            </p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                {animais.slice(0, 2).map((animal) => {
                                    const detalhes = [
                                        typeof animal.idadeMeses === "number"
                                            ? formatarIdade(animal.idadeMeses)
                                            : null,
                                        animal.bairro,
                                    ]
                                        .filter(Boolean)
                                        .join(" · ");

                                    const favoritado = !!favorites[animal.id];

                                    return (
                                        <div
                                            key={animal.id}
                                            className="bg-white p-3 rounded-2xl border border-[#571A00] flex gap-3 cursor-pointer"
                                            onClick={() =>
                                                navigate(`/animal/${animal.id}`)
                                            }
                                        >

                                            {animal.fotos?.[0] ? (
                                                <img
                                                    src={animal.fotos[0]}
                                                    alt={animal.nome}
                                                    className="w-16 h-16 object-cover object-center rounded-xl"
                                                />
                                            ) : (
                                                <div className="w-16 h-16 rounded-xl bg-[#FEE08A] flex items-center justify-center text-[#571A00] text-xs">
                                                    Sem foto
                                                </div>
                                            )}

                                            <div className="flex flex-col gap-1 w-full min-w-0">

                                                <div className="flex justify-between items-center">

                                                    <h3 className="font-bold text-[#571A00] truncate">
                                                        {animal.nome}
                                                    </h3>

                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            toggleFavorite(animal.id);
                                                        }}
                                                        className="transition-transform active:scale-125 cursor-pointer"
                                                        aria-label={
                                                            favoritado
                                                                ? "Remover dos favoritos"
                                                                : "Adicionar aos favoritos"
                                                        }
                                                        aria-pressed={favoritado}
                                                    >
                                                        <Heart
                                                            className={`w-4 h-4 text-[#571A00] ${
                                                                favoritado
                                                                    ? "fill-[#571A00]"
                                                                    : ""
                                                            }`}
                                                        />
                                                    </button>

                                                </div>

                                                {detalhes && (
                                                    <p className="text-[10px] text-[#571A00]/80">
                                                        {detalhes}
                                                    </p>
                                                )}

                                                <span
                                                    className="bg-[#FEE08A] text-[#571A00] text-[9px] px-2 py-0.5 rounded-full w-fit font-bold uppercase">
                                                    {STATUS_LABEL[animal.status] ?? animal.status}
                                                </span>

                                            </div>

                                        </div>
                                    );
                                })}

                            </div>
                        )}

                    </section>

                    {/* Próximo evento */}
                    <section className="flex flex-col h-full bg-white/40 p-4 sm:p-5 rounded-3xl border border-[#571A00]/10 shadow-sm">

                        <div className="flex justify-between items-center mb-4">

                            <div>
                                <p className="text-sm font-bold text-[#571A00]/60 uppercase">
                                    Agenda
                                </p>

                                <h2 className="text-2xl font-serif text-[#571A00]">
                                    Próximo evento
                                </h2>
                            </div>

                            <button
                                onClick={() => navigate("/eventos")}
                                className="text-[#571A00] font-bold underline text-sm cursor-pointer"
                            >
                                Agenda
                            </button>

                        </div>

                        <div
                            onClick={() => navigate("/eventos")}
                            className="bg-[#FEE08A] p-3 rounded-2xl flex justify-between items-center border border-[#571A00] cursor-pointer"
                        >

                            <div className="flex items-center gap-3">

                                <div className="bg-[#571A00] text-[#FFFDDD] rounded-xl p-3 text-center">
                                    <div className="text-xl font-bold">
                                        12
                                    </div>

                                    <div className="text-[10px] font-bold">
                                        OUT
                                    </div>
                                </div>

                                <div className="flex flex-col">
                                    <p className="font-bold text-[#571A00]">
                                        Feira de adoção
                                    </p>

                                    <p className="text-[10px] text-[#571A00]/80">
                                        Parque das Flores · 10h · 24 vagas
                                    </p>
                                </div>

                            </div>

                            <NavArrowRight className="text-[#571A00] w-6 h-6"/>

                        </div>

                    </section>

                </div>

                {/* Alerta e métricas */}
                <section className="mt-8">

                    <div
                        onClick={() => mostrarToast(MSG_EM_DESENVOLVIMENTO)}
                        className="bg-[#AFCFFE] p-4 sm:p-5 rounded-3xl mb-5 flex items-center gap-4 cursor-pointer border border-[#571A00]/20 shadow-sm transition-colors hover:border-[#571A00]/40"
                    >

                        <div className="bg-[#571A00] p-2.5 rounded-2xl text-[#FFFDDD] shrink-0">
                            <WarningTriangle className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>

                        <div className="flex-grow min-w-0">
                            <p className="font-bold text-[#571A00]/80 text-[11px] sm:text-xs uppercase tracking-wider">
                                #SP-2481 · EM ANÁLISE
                            </p>

                            <p className="text-sm sm:text-base font-bold text-[#571A00] truncate mt-0.5">
                                Animal sem abrigo adequado
                            </p>
                        </div>

                        <NavArrowRight className="text-[#571A00] w-6 h-6 shrink-0"/>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="bg-[#FEE08A] p-4 sm:p-5 rounded-3xl text-center border border-[#571A00]/20 shadow-sm flex flex-col justify-center items-center">
                            <p className="text-2xl sm:text-3xl font-bold text-[#571A00]">
                                18
                            </p>

                            <p className="text-xs sm:text-sm font-medium text-[#571A00] mt-1">
                                animais protegidos esta semana
                            </p>
                        </div>

                        <div className="bg-white p-4 sm:p-5 rounded-3xl text-center border border-[#571A00]/20 shadow-sm flex flex-col justify-center items-center">
                            <p className="text-2xl sm:text-3xl font-bold text-[#571A00]">
                                7
                            </p>

                            <p className="text-xs sm:text-sm font-medium text-[#571A00] mt-1">
                                casos com equipes mobilizadas
                            </p>
                        </div>

                    </div>

                </section>

            </main>

            {/* Navbar inferior */}
            <BottomNav />

            <style>{`
                @keyframes fade-in-out {
                    0% {
                        opacity: 0;
                        transform: translate(-50%, -20px);
                    }
                    15% {
                        opacity: 1;
                        transform: translate(-50%, 0);
                    }
                    85% {
                        opacity: 1;
                        transform: translate(-50%, 0);
                    }
                    100% {
                        opacity: 0;
                        transform: translate(-50%, -20px);
                    }
                }

                .animate-fade-in-out {
                    animation: fade-in-out 4s ease-in-out forwards;
                }
            `}</style>

        </div>
    );
};

export default HomeCompartilhada;
