
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Heart } from "iconoir-react";

import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import {
  listarAnimaisDisponiveis,
  type AnimalResponse,
} from "../services/animalService";

const normalizar = (texto: string) =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

const formatarIdade = (meses: number) => {
  if (meses < 12) {
    return `${meses} ${meses === 1 ? "mês" : "meses"}`;
  }

  const anos = Math.floor(meses / 12);
  const mesesRestantes = meses % 12;

  return mesesRestantes > 0
      ? `${anos} ${anos === 1 ? "ano" : "anos"} e ${mesesRestantes} meses`
      : `${anos} ${anos === 1 ? "ano" : "anos"}`;
};

const formatarEspecie = (especie: string) => {
  const valor = normalizar(especie);

  if (valor.includes("CAO") || valor.includes("CACHORRO")) {
    return "Cachorro";
  }

  if (valor.includes("GATO")) {
    return "Gato";
  }

  return especie;
};

const formatarPorte = (porte: string) => {
  const valor = normalizar(porte);

  if (valor === "PEQUENO") return "Pequeno";
  if (valor === "MEDIO") return "Médio";
  if (valor === "GRANDE") return "Grande";

  return porte;
};

const formatarStatus = (status: string) => {
  const valor = normalizar(status);

  if (valor === "DISPONIVEL") return "DISPONÍVEL";
  if (valor === "EM_PROCESSO") return "EM PROCESSO";

  return status;
};

export const Adocao: React.FC = () => {
  const navigate = useNavigate();

  const [animais, setAnimais] = useState<AnimalResponse[]>([]);
  const [filtro, setFiltro] = useState("TODOS");
  const [showFavoritos, setShowFavoritos] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregarAnimais() {
      try {
        setCarregando(true);
        setErro(null);

        const dados = await listarAnimaisDisponiveis();

        setAnimais(dados);
      } catch (error) {
        console.error("Erro ao carregar animais:", error);

        setErro(
            error instanceof Error
                ? error.message
                : "Não foi possível carregar os animais.",
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarAnimais();
  }, []);

  const toggleFavorito = (id: string) => {
    setFavoritos((prev) =>
        prev.includes(id)
            ? prev.filter((favorito) => favorito !== id)
            : [...prev, id],
    );
  };

  const animaisFiltrados = useMemo(() => {
    let filtrados = animais;

    if (showFavoritos) {
      filtrados = filtrados.filter((animal) =>
          favoritos.includes(animal.id),
      );
    }

    if (filtro !== "TODOS") {
      filtrados = filtrados.filter((animal) => {
        const especie = normalizar(animal.especie);
        const porte = normalizar(animal.porte);
        const status = normalizar(animal.status);

        if (filtro === "CÃES") {
          return especie.includes("CAO") || especie.includes("CACHORRO");
        }

        if (filtro === "GATOS") {
          return especie.includes("GATO");
        }

        if (["PEQUENO", "MÉDIO", "GRANDE"].includes(filtro)) {
          return porte === normalizar(filtro);
        }

        if (filtro === "DISPONÍVEIS") {
          return status === "DISPONIVEL";
        }

        return true;
      });
    }

    return filtrados.filter((animal) =>
        normalizar(animal.nome + animal.especie).includes(
            normalizar(searchTerm),
        ),
    );
  }, [animais, favoritos, filtro, searchTerm, showFavoritos]);

  return (
      <div className="min-h-screen bg-[#FFFDF2] flex flex-col">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />

        <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-6 pb-28">
          <div className="flex justify-between items-center mb-6">
            <div className="relative flex-1 mr-4">
              <input
                  type="text"
                  placeholder="Buscar amigo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-[#571A00] rounded-full py-3 px-12 outline-none text-[#571A00]"
              />

              <Search className="absolute left-4 top-3.5 text-[#571A00]" />
            </div>

            <button
                onClick={() => setShowFavoritos(!showFavoritos)}
                className={`px-4 py-2 rounded-full font-bold text-sm border border-[#571A00] ${
                    showFavoritos
                        ? "bg-[#571A00] text-[#FFFDDD]"
                        : "bg-white text-[#571A00]"
                }`}
            >
              FAVORITOS ({favoritos.length})
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
            {[
              "TODOS",
              "CÃES",
              "GATOS",
              "PEQUENO",
              "MÉDIO",
              "GRANDE",
              "DISPONÍVEIS",
            ].map((f) => (
                <button
                    key={f}
                    onClick={() => setFiltro(f)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${
                        filtro === f
                            ? "bg-[#571A00] text-[#FFFDDD]"
                            : "bg-white text-[#571A00] border-[#571A00]"
                    }`}
                >
                  {f}
                </button>
            ))}
          </div>

          {carregando && (
              <p className="text-center text-[#571A00] py-12">
                Carregando animais...
              </p>
          )}

          {!carregando && erro && (
              <div className="text-center py-12">
                <p className="text-[#571A00] mb-4">
                  Não foi possível carregar os animais.
                </p>

                <p className="text-sm text-red-700">{erro}</p>

                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 bg-[#571A00] text-white px-5 py-2 rounded-full"
                >
                  Tentar novamente
                </button>
              </div>
          )}

          {!carregando && !erro && animaisFiltrados.length === 0 && (
              <p className="text-center text-[#571A00] py-12">
                Nenhum animal encontrado.
              </p>
          )}

          {!carregando && !erro && animaisFiltrados.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {animaisFiltrados.map((animal) => {
                  const status = formatarStatus(animal.status);
                  const foto = animal.fotos?.[0];

                  return (
                      <div
                          key={animal.id}
                          onClick={() => navigate(`/animal/${animal.id}`)}
                          className="bg-[#FFFDF2] border border-[#571A00] rounded-2xl p-4 flex gap-4 items-center cursor-pointer"
                      >
                        <div className="relative w-28 h-28 shrink-0">
                          {foto ? (
                              <img
                                  src={foto}
                                  alt={animal.nome}
                                  className="w-full h-full object-cover rounded-xl"
                              />
                          ) : (
                              <div className="w-full h-full rounded-xl bg-[#FEE08A] flex items-center justify-center text-[#571A00] text-xs text-center">
                                Sem foto
                              </div>
                          )}

                          <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorito(animal.id);
                              }}
                              className="absolute top-1 right-1 bg-[#FFFDF2] p-1.5 rounded-full border border-[#571A00]"
                          >
                            <Heart
                                className={`w-4 h-4 ${
                                    favoritos.includes(animal.id)
                                        ? "fill-[#571A00]"
                                        : ""
                                }`}
                            />
                          </button>
                        </div>

                        <div className="flex flex-col gap-1 flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-serif font-bold text-[#571A00] text-xl">
                              {animal.nome}
                            </h3>

                            <span
                                className="text-[10px] px-2 py-0.5 rounded-full font-bold"
                                style={{
                                  backgroundColor:
                                      status === "DISPONÍVEL"
                                          ? "#FEE08A"
                                          : "#AFCFFE",
                                }}
                            >
                        {status}
                      </span>
                          </div>

                          <p className="text-[#571A00] text-xs">
                            {formatarEspecie(animal.especie)} •{" "}
                            {formatarIdade(animal.idadeMeses)} •{" "}
                            {formatarPorte(animal.porte)} • {animal.bairro}
                          </p>

                          <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/animal/${animal.id}`);
                              }}
                              className="mt-2 py-2 px-5 rounded-full text-xs font-bold w-fit bg-[#571A00] text-[#FFFDDD]"
                          >
                            Conhecer &gt;
                          </button>
                        </div>
                      </div>
                  );
                })}
              </div>
          )}
        </main>

        <BottomNav />
      </div>
  );
};
