import React, {useState, useEffect} from "react";
import ErrorAlert from "../components/ErrorAlert";
import {
    Calendar,
    NavArrowRight,
    Xmark,
    MapPin,
    Clock,
} from "iconoir-react";
import {useNavigate} from "react-router-dom";
import {Sidebar} from "../components/Sidebar";
import {BottomNav} from "../components/BottomNav";
import {Header} from "../components/Header";

import {
    listarEventos,
    type EventoResponse,
} from "../services/eventoService";

import {inscreverEmEvento} from "../services/inscricaoEventoService";

export interface EventoDTO {
    id: string;
    titulo: string;
    data: string;
    hora: string;
    local: string;
    vagas: number;
    tipo: "CASTRAÇÃO" | "VACINAÇÃO" | "ADOÇÃO" | "OUTRAS";
    corFundo: string;
}

const coresPorTipo: Record<string, string> = {
    CASTRACAO: "#FEE08A",
    VACINACAO: "#AFCFFE",
    ADOCAO: "#FFFDDD",
    OUTRAS: "#FEE08A",
};

const formatarData = (data: string) => {
    const dataEvento = new Date(data);

    return dataEvento
        .toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
        })
        .replace(".", "")
        .toUpperCase();
};

const formatarHora = (inicio: string, fim?: string) => {
    const horaInicio = new Date(inicio).toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    if (!fim) return horaInicio;

    const horaFim = new Date(fim).toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return `${horaInicio} — ${horaFim}`;
};

const converterEvento = (evento: EventoResponse): EventoDTO => ({
    id: evento.id,
    titulo: evento.titulo,
    data: formatarData(evento.inicio),
    hora: formatarHora(evento.inicio, evento.fim),
    local: evento.local,
    vagas: evento.vagasRestantes,
    tipo:
        evento.tipo === "CASTRACAO"
            ? "CASTRAÇÃO"
            : evento.tipo === "ADOCAO"
                ? "ADOÇÃO"
                : evento.tipo === "VACINACAO"
                    ? "VACINAÇÃO"
                    : "OUTRAS",
    corFundo: coresPorTipo[evento.tipo] || "#FEE08A",
});

const IMAGEM_DESTAQUE =
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=300&q=80";

const Toast = ({
                   message,
                   onClose,
               }: {
    message: string;
    onClose: () => void;
}) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 2000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] px-6 py-3 rounded-full shadow-lg font-bold text-sm">
            {message}
        </div>
    );
};

const buscarEventosOrganizados = async () => {
    const resposta = await listarEventos();

    const eventoDestaque = resposta.find((evento) => evento.destaque);

    const eventos = resposta
        .filter((evento) => evento.id !== eventoDestaque?.id)
        .map(converterEvento);

    return {
        destaque: eventoDestaque
            ? converterEvento(eventoDestaque)
            : null,
        eventos,
    };
};

export const Eventos: React.FC = () => {
    const navigate = useNavigate();

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("TODOS");
    const [toast, setToast] = useState<string | null>(null);
    const [selectedEvent, setSelectedEvent] = useState<EventoDTO | null>(null);

    const [destaque, setDestaque] = useState<EventoDTO | null>(null);
    const [eventos, setEventos] = useState<EventoDTO[]>([]);
    const [erroEventos, setErroEventos] = useState("");
    const [erroInscricao, setErroInscricao] = useState("");

    const filters = [
        "TODOS",
        "CASTRAÇÃO",
        "VACINAÇÃO",
        "PALESTRA",
        "ADOÇÃO",
        "OUTRAS",
    ];

    // Carrega os eventos do backend.
    const carregarEventos = async () => {
        try {
            setLoading(true);
            setErroEventos("");

            const resultado = await buscarEventosOrganizados();

            setDestaque(resultado.destaque);
            setEventos(resultado.eventos);
        } catch (error) {
            console.error("Erro ao carregar eventos:", error);

            setErroEventos(
                error instanceof Error
                    ? error.message
                    : "Não foi possível carregar os eventos."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        carregarEventos();
    }, []);

    // Filtra os eventos pela categoria selecionada.
    const eventosFiltrados = eventos.filter(
        (ev) => activeFilter === "TODOS" || ev.tipo === activeFilter
    );

    // Realiza a inscrição do usuário no evento.
    const handleConfirmarPresenca = async () => {
        if (!selectedEvent || selectedEvent.vagas <= 0) return;

        const usuarioSalvo = localStorage.getItem("user");

        if (!usuarioSalvo) {
            setToast("Faça login para participar de um evento.");
            navigate("/login");
            return;
        }

        try {
            setErroInscricao("");

            const usuario = JSON.parse(usuarioSalvo);

            if (!usuario.id) {
                setToast("Não foi possível identificar seu usuário.");
                return;
            }

            await inscreverEmEvento(selectedEvent.id, usuario.id);

            setToast("Presença confirmada! Te esperamos lá 🐾");
            setSelectedEvent(null);

            await carregarEventos();
        } catch (error) {
            console.error("Erro ao realizar inscrição:", error);

            setErroInscricao(
                error instanceof Error
                    ? error.message
                    : "Não foi possível confirmar sua presença."
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#FFFDDD] flex flex-col font-sans text-[#571A00]">

            {toast && (
                <Toast
                    message={toast}
                    onClose={() => setToast(null)}
                />
            )}

            <ErrorAlert
                message={erroInscricao}
                onClose={() => setErroInscricao("")}
            />

            <Header onOpenSidebar={() => setIsSidebarOpen(true)}/>

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <main className="flex-grow w-full max-w-5xl mx-auto px-6 py-8 pb-28">

                <div className="bg-[#FEE08A] text-[#571A00] px-3 py-1 rounded-full text-[10px] font-bold w-fit mb-3">
                    AGENDA DA COMUNIDADE
                </div>

                <h1 className="text-3xl font-bold font-serif mb-2">
                    Ações perto de você
                </h1>

                <p className="text-sm mb-6">
                    Encontre cuidado, vacinação, adoção e mobilização cidadã.
                </p>

                {/* Filtros */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {filters.map((f) => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                                activeFilter === f
                                    ? "bg-[#571A00] text-[#FFFDDD]"
                                    : "bg-[#FEE08A] text-[#571A00]"
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Carregamento */}
                {loading ? (
                    <div className="h-40 bg-[#571A00]/10 animate-pulse rounded-2xl mb-8"/>
                ) : erroEventos ? (
                    <ErrorAlert
                        message={erroEventos}
                        onClose={() => setErroEventos("")}
                    />
                ) : (
                    <>
                        {/* Evento em destaque */}
                        {destaque && (
                            <div className="bg-[#AFCFFE] rounded-2xl p-4 flex gap-4 mb-8 border border-[#571A00]/20">

                                <img
                                    src={IMAGEM_DESTAQUE}
                                    alt="Evento em destaque"
                                    className="w-24 h-24 rounded-xl object-cover shrink-0"
                                />

                                <div className="flex-1">

                                    <div className="flex gap-2 mb-2">
                                        <span
                                            className="bg-[#571A00] text-[#FFFDDD] text-[8px] font-bold px-2 py-0.5 rounded">
                                            DESTAQUE
                                        </span>

                                        <span
                                            className="bg-white text-[#571A00] text-[8px] font-bold px-2 py-0.5 rounded">
                                            GRATUITO
                                        </span>
                                    </div>

                                    <h3 className="font-bold font-serif text-lg leading-tight mb-1">
                                        {destaque.titulo}
                                    </h3>

                                    <p className="text-[10px] mb-2">
                                        {destaque.data} · {destaque.hora} · {destaque.local} ·{" "}
                                        {destaque.vagas > 0
                                            ? `${destaque.vagas} vagas`
                                            : "Esgotado"}
                                    </p>

                                    <button
                                        onClick={() => setSelectedEvent(destaque)}
                                        className="bg-[#571A00] text-[#FFFDDD] px-4 py-1.5 rounded-full text-xs font-bold transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                                    >
                                        Ver detalhes
                                    </button>

                                </div>
                            </div>
                        )}

                        {/* Programação */}
                        {eventosFiltrados.length > 0 ? (
                            <>
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="font-serif font-bold text-lg">
                                        PRÓXIMAS DATAS / Programação
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                    {eventosFiltrados.map((ev) => {
                                        const [dia, mes] = ev.data.split(" ");

                                        return (
                                            <div
                                                key={ev.id}
                                                onClick={() => setSelectedEvent(ev)}
                                                style={{backgroundColor: ev.corFundo}}
                                                className="flex items-center p-4 rounded-2xl border border-[#571A00] transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                                            >

                                                <div
                                                    className="bg-[#571A00] text-[#FFFDDD] text-center p-2 rounded-xl mr-4 min-w-[50px]">
                                                    <div className="font-bold text-lg">
                                                        {dia}
                                                    </div>

                                                    <div className="text-[10px] font-bold">
                                                        {mes}
                                                    </div>
                                                </div>

                                                <div className="flex-1">
                                                    <span
                                                        className="text-[8px] font-bold uppercase bg-white px-2 py-0.5 rounded-full border border-[#571A00]">
                                                        {ev.tipo}
                                                    </span>

                                                    <h4 className="font-bold font-serif mt-1">
                                                        {ev.titulo}
                                                    </h4>

                                                    <p className="text-[10px]">
                                                        {ev.local} · {ev.hora}
                                                    </p>
                                                </div>

                                                <div className="text-right">
                                                    <span className="text-[10px] font-bold block">
                                                        {ev.vagas > 0
                                                            ? `${ev.vagas} vagas`
                                                            : "Esgotado"}
                                                    </span>

                                                    <NavArrowRight className="w-5 h-5 ml-auto"/>
                                                </div>

                                            </div>
                                        );
                                    })}

                                </div>
                            </>
                        ) : !destaque ? (
                            <div className="bg-[#FEE08A]/50 border border-[#571A00]/20 rounded-2xl p-8 text-center">

                                <Calendar className="w-10 h-10 mx-auto mb-3"/>

                                <h2 className="font-serif font-bold text-lg mb-2">
                                    Nenhum evento disponível no momento
                                </h2>

                                <p className="text-sm">
                                    Atualmente não há eventos cadastrados.
                                    Volte em breve para conferir as próximas ações da comunidade!
                                </p>

                            </div>
                        ) : null}
                    </>
                )}

            </main>

            <BottomNav/>

            {/* Modal de detalhes do evento */}
            {selectedEvent && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-5"
                    onClick={() => setSelectedEvent(null)}
                >

                    <div
                        className="bg-[#FFFDDD] border-2 border-[#571A00] p-6 rounded-3xl w-full max-w-sm relative shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            onClick={() => setSelectedEvent(null)}
                            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FEE08A] flex items-center justify-center cursor-pointer"
                        >
                            <Xmark className="w-5 h-5"/>
                        </button>

                        <span
                            className="text-[10px] font-bold uppercase bg-[#FEE08A] px-2 py-0.5 rounded-full border border-[#571A00]">
                            {selectedEvent.tipo}
                        </span>

                        <h2 className="text-xl font-bold font-serif mt-2 mb-4">
                            {selectedEvent.titulo}
                        </h2>

                        <div className="space-y-2 mb-6">

                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4"/>
                                <span className="text-sm">
                                    {selectedEvent.local}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4"/>
                                <span className="text-sm">
                                    {selectedEvent.data} às {selectedEvent.hora}
                                </span>
                            </div>

                        </div>

                        <button
                            onClick={handleConfirmarPresenca}
                            disabled={selectedEvent.vagas <= 0}
                            className="w-full bg-[#571A00] text-[#FFFDDD] font-bold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            {selectedEvent.vagas > 0
                                ? "Confirmar presença"
                                : "Vagas esgotadas"}
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
};

export default Eventos;
