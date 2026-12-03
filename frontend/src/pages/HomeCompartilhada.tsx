
import React, { useState, useEffect } from "react";
import {
  Heart,
  WarningTriangle,
  ShieldAlert,
  User,
  NavArrowRight,
} from "iconoir-react";

import { useNavigate } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { Header } from "../components/Header";

import {
  listarAnimaisDisponiveis,
  type AnimalResponse,
} from "../services/animalService";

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

const HomeCompartilhada: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [animais, setAnimais] = useState<AnimalResponse[]>([]);
  const [erroAnimais, setErroAnimais] = useState(false);

  const navigate = useNavigate();

  const triggerToast = (message: string) => {
    setToast(message);
  };

  // Busca os animais disponíveis no backend.
  useEffect(() => {
    let ativo = true;

    async function carregarAnimais() {
      try {
        setLoading(true);
        setErroAnimais(false);

        const dados = await listarAnimaisDisponiveis();

        if (ativo) {
          setAnimais(dados);
        }
      } catch (error) {
        console.error("Erro ao carregar animais em destaque:", error);

        if (ativo) {
          setErroAnimais(true);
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

  const toggleFavorite = (id: string) => {
    const isFav = !!favorites[id];

    setFavorites((prev) => ({
      ...prev,
      [id]: !isFav,
    }));

    setToast(
        isFav
            ? "Removido dos favoritos!"
            : "Adicionado aos favoritos!"
    );
  };

  return (
      <div className="min-h-screen bg-[#FFFDDD] flex flex-col font-sans">
        {toast && (
            <Toast
                message={toast}
                onClose={() => setToast(null)}
            />
        )}

        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />

        <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
        />

        {/* Conteúdo */}
        <main className="flex-grow max-w-5xl mx-auto px-6 py-8 pb-28">

          {/* Saudação */}
          <section className="mb-6">
            <p className="text-sm font-medium text-[#571A00]/80">
              Bom dia, Marina
            </p>

            <div className="flex items-center justify-between mt-1">
              <h1 className="text-3xl font-bold text-[#571A00] font-serif">
                Vamos cuidar juntos?
              </h1>

              <div className="flex items-center gap-2 bg-[#AFCFFE] px-3 py-1.5 rounded-full">
                <User className="w-4 h-4 text-[#571A00]" />
                <span className="text-xs font-bold text-[#571A00]">
                Cidadão
              </span>
              </div>
            </div>

            <div className="bg-[#FEE08A] p-4 rounded-2xl mt-4 flex items-center justify-between border border-[#571A00]">
              <p className="text-[#571A00] font-medium text-xs max-w-[70%]">
                A base é compartilhada por Cidadão, ONG e Governo.
              </p>

              <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="bg-[#571A00] text-[#FFFDDD] px-4 py-1.5 rounded-full text-xs font-bold"
              >
                TROCAR
              </button>
            </div>
          </section>

          {/* Cards de Ação */}
          <section className="grid grid-cols-3 gap-3 mb-8">
            {[
              {
                label: "Adotar",
                icon: Heart,
                action: () => navigate("/adocao"),
              },
              {
                label: "Denunciar",
                icon: WarningTriangle,
                action: () =>
                    triggerToast(
                        "Tela em desenvolvimento nesta versão MVP. 🚧"
                    ),
              },
              {
                label: "Minhas denúncias",
                icon: ShieldAlert,
                action: () =>
                    triggerToast(
                        "Tela em desenvolvimento nesta versão MVP. 🚧"
                    ),
              },
            ].map(({ label, icon: Icon, action }) => (
                <button
                    key={label}
                    onClick={action}
                    className="bg-[#FEE08A] border border-[#571A00] p-4 rounded-2xl text-[#571A00] font-bold text-sm text-center flex flex-col items-center gap-2 transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  <Icon className="w-6 h-6" />
                  {label}
                </button>
            ))}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Animais em destaque */}
            <section className="mb-0">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-bold text-[#571A00]/60 uppercase">
                  Novos começos

                  <div className="text-2xl font-serif text-[#571A00] normal-case">
                    Animais em destaque
                  </div>
                </h2>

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
                  <p className="text-sm text-[#571A00]">
                    Não foi possível carregar os animais.
                  </p>
              ) : animais.length === 0 ? (
                  <p className="text-sm text-[#571A00]">
                    Nenhum animal disponível no momento.
                  </p>
              ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {animais.slice(0, 2).map((animal) => (
                        <div
                            key={animal.id}
                            className="bg-white p-3 rounded-2xl border border-[#571A00] flex gap-3 cursor-pointer"
                            onClick={() =>
                                navigate(`/animal/${animal.id}`)
                            }
                        >
                          {animal.fotos?.[0] ? (
                              <img
                                  src={animal.fotos?.[0]}
                                  alt={animal.nome}
                                  className="w-16 h-16 aspect-square object-cover object-center rounded-xl"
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
                                  className="transition-transform active:scale-125"
                                  aria-label="Adicionar aos favoritos"
                              >
                                <Heart
                                    className={`w-4 h-4 ${
                                        favorites[animal.id]
                                            ? "fill-[#571A00] text-[#571A00]"
                                            : "text-[#571A00]"
                                    }`}
                                />
                              </button>
                            </div>

                            <p className="text-[10px] text-[#571A00]/80">
                              {formatarIdade(animal.idadeMeses)} · {animal.bairro}
                            </p>

                            <span className="bg-[#FEE08A] text-[#571A00] text-[9px] px-2 py-0.5 rounded-full w-fit font-bold uppercase">
                        {animal.status === "DISPONIVEL"
                            ? "Disponível"
                            : animal.status}
                      </span>
                          </div>
                        </div>
                    ))}
                  </div>
              )}
            </section>

            {/* Próximo evento */}
            <section className="mb-0">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-bold text-[#571A00]/60 uppercase">
                  Agenda

                  <div className="text-2xl font-serif text-[#571A00] normal-case">
                    Próximo evento
                  </div>
                </h2>

                <button
                    onClick={() => navigate("/eventos")}
                    className="text-[#571A00] font-bold underline text-sm"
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
                    <div className="text-xl font-bold">12</div>
                    <div className="text-[10px] font-bold">OUT</div>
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

                <NavArrowRight className="text-[#571A00] w-6 h-6" />
              </div>
            </section>
          </div>

          {/* Alerta e Métricas */}
          <section className="mt-8">
            <div
                onClick={() =>
                    triggerToast(
                        "Tela em desenvolvimento nesta versão MVP. 🚧"
                    )
                }
                className="bg-[#AFCFFE] p-4 rounded-2xl mb-4 flex items-center gap-4 cursor-pointer"
            >
              <div className="bg-[#571A00] p-2 rounded-xl text-[#FFFDDD]">
                <WarningTriangle className="w-5 h-5" />
              </div>

              <div className="flex-grow">
                <p className="font-bold text-[#571A00] text-xs">
                  #SP-2481 · EM ANÁLISE
                </p>

                <p className="text-sm font-bold text-[#571A00]">
                  Animal sem abrigo adequado
                </p>
              </div>

              <NavArrowRight className="text-[#571A00]" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FEE08A] p-4 rounded-2xl text-center border border-[#571A00]">
                <p className="text-2xl font-bold text-[#571A00]">
                  18
                </p>

                <p className="text-[10px] text-[#571A00]">
                  animais protegidos esta semana
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl text-center border border-[#571A00]">
                <p className="text-2xl font-bold text-[#571A00]">
                  7
                </p>

                <p className="text-[10px] text-[#571A00]">
                  casos com equipes mobilizadas
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* Navbar Inferior */}
        <BottomNav />

        <style>{`
        @keyframes fade-in-out {
          0% { opacity: 0; transform: translate(-50%, -20px); }
          15% { opacity: 1; transform: translate(-50%, 0); }
          85% { opacity: 1; transform: translate(-50%, 0); }
          100% { opacity: 0; transform: translate(-50%, -20px); }
        }

        .animate-fade-in-out {
          animation: fade-in-out 4s ease-in-out forwards;
        }
      `}</style>
      </div>
  );
};

export default HomeCompartilhada;
