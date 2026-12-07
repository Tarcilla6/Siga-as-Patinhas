import React, {useState, useEffect} from "react";
import {useParams, useNavigate} from "react-router-dom";
import {
    ArrowLeft,
    Menu,
    Heart,
    MapPin,
    Check,
    HomeSimple,
    NavArrowRight,
} from "iconoir-react";

import {Sidebar} from "../components/Sidebar";
import {
    buscarAnimalPorId,
    type AnimalResponse,
} from "../services/animalService";

const formatarIdade = (meses: number) => {
    if (meses < 12) {
        return `${meses} ${meses === 1 ? "mês" : "meses"}`;
    }

    const anos = Math.floor(meses / 12);
    const mesesRestantes = meses % 12;

    if (mesesRestantes > 0) {
        return `${anos} ${anos === 1 ? "ano" : "anos"} e ${mesesRestantes} meses`;
    }

    return `${anos} ${anos === 1 ? "ano" : "anos"}`;
};

const formatarStatus = (status: string) => {
    if (status === "DISPONIVEL") return "DISPONÍVEL";
    if (status === "EM_PROCESSO") return "EM PROCESSO";

    return status;
};

const Toast = ({
                   message,
                   onClose,
               }: {
    message: string;
    onClose: () => void;
}) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-sm text-center">
            {message}
        </div>
    );
};

export const PerfilAnimal: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [animal, setAnimal] = useState<AnimalResponse | null>(null);
    const [mainPhoto, setMainPhoto] = useState("");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isFavorited, setIsFavorited] = useState(false);
    const [toast, setToast] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    // Busca os dados do animal pelo UUID recebido na URL.
    useEffect(() => {
        let ativo = true;

        async function carregarAnimal() {
            if (!id) {
                setErro("Identificador do animal não encontrado.");
                setCarregando(false);
                return;
            }

            try {
                setCarregando(true);
                setErro(null);
                setAnimal(null);

                const dados = await buscarAnimalPorId(id);

                if (ativo) {
                    setAnimal(dados);
                    setMainPhoto(dados.fotos?.[0] || "");
                }
            } catch (error) {
                console.error("Erro ao carregar perfil do animal:", error);

                if (ativo) {
                    setErro(
                        error instanceof Error
                            ? error.message
                            : "Não foi possível carregar o perfil do animal."
                    );
                }
            } finally {
                if (ativo) {
                    setCarregando(false);
                }
            }
        }

        carregarAnimal();

        return () => {
            ativo = false;
        };
    }, [id]);

    const handleFavorite = () => {
        const nextState = !isFavorited;

        setIsFavorited(nextState);
        setToast(
            nextState
                ? "Adicionado aos favoritos!"
                : "Removido dos favoritos!"
        );
    };

    const handleInterest = () => {
        if (!animal) return;

        setIsModalOpen(false);
        setToast(
            `Interesse em ${animal.nome} registrado! A ONG entrará em contato 🐾`
        );
    };

    if (carregando) {
        return (
            <div className="min-h-screen bg-[#FFFDF2] flex items-center justify-center">
                <p className="text-[#571A00] font-bold">
                    Carregando perfil do animal...
                </p>
            </div>
        );
    }

    if (erro || !animal) {
        return (
            <div className="min-h-screen bg-[#FFFDF2] flex flex-col items-center justify-center px-6 text-center">
                <p className="text-[#571A00] font-bold mb-4">
                    {erro || "Animal não encontrado."}
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/adocao")}
                    className="bg-[#571A00] text-[#FFFDDD] px-6 py-3 rounded-full font-bold"
                >
                    Voltar para adoção
                </button>
            </div>
        );
    }

    const status = formatarStatus(animal.status);

    return (
        <div className="min-h-screen bg-[#FFFDF2] font-sans">
            <header className="bg-[#571A00] px-6 py-4 flex items-center justify-between sticky top-0 z-40">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="bg-[#FEE08A] p-2 rounded-full cursor-pointer transition-transform hover:scale-105 active:scale-95"
                >
                    <ArrowLeft className="text-[#571A00]"/>
                </button>

                <div className="text-center leading-tight">
          <span className="block text-[10px] text-[#FEE08A] uppercase tracking-wider font-bold">
            Siga as Patinhas
          </span>

                    <h1 className="text-white font-serif font-bold text-lg">
                        Perfil do animal
                    </h1>
                </div>

                <button
                    type="button"
                    onClick={() => setIsSidebarOpen(true)}
                    className="bg-[#FEE08A] p-2 rounded-full cursor-pointer transition-transform hover:scale-105 active:scale-95"
                >
                    <Menu className="text-[#571A00]"/>
                </button>
            </header>

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <main className="max-w-5xl mx-auto px-6 py-8 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Galeria de fotos */}
                <div className="lg:col-span-6 space-y-4">

                    {/* Foto principal */}
                    <div
                        className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-[#571A00]/20 bg-[#FEE08A]/20 flex items-center justify-center">
                        {mainPhoto ? (
                            <img
                                src={mainPhoto}
                                alt={`Foto de ${animal.nome}`}
                                className="w-full h-full object-contain object-center"
                                onError={() => setMainPhoto("")}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#571A00] font-medium">
                                Sem foto disponível
                            </div>
                        )}

                        {/* Status do animal */}
                        <span
                            className={`absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-[#571A00] ${
                                status === "DISPONÍVEL"
                                    ? "bg-[#FEE08A]"
                                    : "bg-[#AFCFFE]"
                            }`}
                        >
              {status}
            </span>

                        {/* Favoritos */}
                        <button
                            type="button"
                            onClick={handleFavorite}
                            className="absolute bottom-4 right-4 bg-white/95 p-3 rounded-full shadow-md active:scale-125 transition cursor-pointer"
                        >
                            <Heart
                                className={`w-5 h-5 ${
                                    isFavorited
                                        ? "fill-[#571A00] text-[#571A00]"
                                        : "text-[#571A00]"
                                }`}
                            />
                        </button>
                    </div>

                    {/* Fotos adicionais */}
                    {animal.fotos && animal.fotos.length > 1 && (
                        <div className="grid grid-cols-3 gap-3">
                            {animal.fotos.slice(1, 4).map((foto, index) => (
                                <button
                                    type="button"
                                    key={`${foto}-${index}`}
                                    onClick={() => setMainPhoto(foto)}
                                    className={`aspect-square rounded-2xl overflow-hidden bg-[#FEE08A]/20 border transition-all ${
                                        mainPhoto === foto
                                            ? "border-2 border-[#571A00]"
                                            : "border-[#571A00]/20 hover:border-[#571A00]"
                                    }`}
                                >
                                    <img
                                        src={foto}
                                        alt={`${animal.nome} foto ${index + 2}`}
                                        className="w-full h-full object-contain object-center"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Informações do animal */}
                <div className="lg:col-span-6 space-y-5">
                    <div className="flex justify-between items-start gap-4">
                        <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#571A00]">
                            {animal.nome}
                        </h2>

                        <div className="flex items-center gap-1 text-[#571A00] text-sm font-medium shrink-0 mt-2">
                            <MapPin className="w-4 h-4"/>
                            {animal.bairro}
                        </div>
                    </div>

                    <p className="text-[#571A00] text-sm font-medium">
                        {animal.especie} · {animal.sexo} ·{" "}
                        {formatarIdade(animal.idadeMeses)} · Porte {animal.porte}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {animal.temperamentos?.map((trait, index) => (
                            <span
                                key={trait}
                                className={`px-3 py-1 rounded-full text-xs font-bold text-[#571A00] ${
                                    index === 0
                                        ? "bg-[#FEE08A]"
                                        : index === 1
                                            ? "bg-[#AFCFFE]"
                                            : "bg-white border border-[#571A00]"
                                }`}
                            >
                {trait.toUpperCase()}
              </span>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-4 text-[#571A00] text-sm font-medium">
                        <div className="flex items-center gap-1">
                            <Check className="w-4 h-4"/>
                            {animal.vacinado ? "Vacinas em dia" : "Não vacinado"}
                        </div>

                        <div className="flex items-center gap-1">
                            <Check className="w-4 h-4"/>
                            {animal.castrado ? "Castrado" : "Não castrado"}
                        </div>

                        <div className="flex items-center gap-1">
                            <Check className="w-4 h-4"/>
                            {animal.conviveBemComCaes
                                ? "Convive bem com cães"
                                : "Convivência com cães não informada"}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-serif font-bold text-lg text-[#571A00] mb-1">
                            História & cuidados
                        </h3>

                        <p className="text-sm text-[#571A00]">
                            {animal.historia}
                        </p>
                    </div>

                    <div className="bg-white border border-[#571A00]/20 rounded-2xl p-4 flex items-center gap-3">
                        <div className="bg-[#FEE08A] p-2 rounded-full">
                            <HomeSimple className="w-5 h-5 text-[#571A00]"/>
                        </div>

                        <div>
              <span className="block text-[10px] font-bold uppercase text-[#571A00]/60">
                Responsável
              </span>

                            <p className="font-bold text-[#571A00]">
                                {animal.responsavel.nome}
                            </p>

                            <p className="text-xs text-[#571A00]/80">
                                {animal.responsavel.verificado
                                    ? "Responsável verificado"
                                    : "Responsável não verificado"}
                                {" · "}
                                Responde em até {animal.responsavel.respondeEmHoras} horas
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            if (animal.status === "EM_PROCESSO") {
                                setToast(
                                    "Função em desenvolvimento nesta versão MVP. Contate os desenvolvedores para mais detalhes. 🚧"
                                );
                            } else {
                                setIsModalOpen(true);
                            }
                        }}
                        className="w-full bg-[#571A00] text-[#FFFDDD] py-4 rounded-full font-bold flex items-center justify-center gap-2 transition hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                    >
                        <Heart className="w-5 h-5"/>

                        {animal.status === "EM_PROCESSO"
                            ? `Acompanhar processo do ${animal.nome}`
                            : `Tenho interesse no ${animal.nome}`}

                        <NavArrowRight className="w-5 h-5"/>
                    </button>

                    <p className="text-xs text-[#571A00]/70 text-center">
                        Demonstrar interesse não garante a adoção. A equipe fará uma
                        conversa responsável.
                    </p>
                </div>
            </main>

            {/* Modal de confirmação */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div
                        className="bg-[#FFFDF2] border-2 border-[#571A00] p-6 rounded-3xl max-w-sm w-full text-center shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="font-serif font-bold text-xl text-[#571A00] mb-2">
                            Confirmar interesse?
                        </h3>

                        <p className="text-sm text-[#571A00] mb-6">
                            Você está prestes a manifestar interesse na adoção de{" "}
                            {animal.nome}.
                        </p>

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 py-3 border border-[#571A00] rounded-full font-bold text-sm text-[#571A00] cursor-pointer"
                            >
                                Cancelar
                            </button>

                            <button
                                type="button"
                                onClick={handleInterest}
                                className="flex-1 py-3 bg-[#571A00] text-[#FFFDDD] rounded-full font-bold text-sm cursor-pointer"
                            >
                                Confirmar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {toast && (
                <Toast
                    message={toast}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
};

export default PerfilAnimal;
