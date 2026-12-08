
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Home, Heart } from "iconoir-react";

const paginas: Record<string, string> = {
    "/perfil": "Perfil pessoal",
    "/editar-perfil": "Editar meu perfil",
    "/configuracoes": "Configurações",
    "/acessibilidade": "Acessibilidade",
    "/privacidade": "Privacidade",
    "/faq": "Perguntas frequentes",
    "/suporte": "Suporte",
};

export const PaginaEmDesenvolvimento: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const nomePagina =
        paginas[location.pathname] || "Nova funcionalidade";

    return (
        <main className="min-h-screen bg-[#FFFDDD] flex items-center justify-center px-5 py-12">

            <div className="w-full max-w-2xl text-center">

                {/* Ilustração */}
                <div className="relative mx-auto mb-8 w-64 h-56 flex items-center justify-center">

                    <div className="absolute w-52 h-52 rounded-full bg-[#FEE08A]/60" />

                    <div className="absolute top-3 right-7 text-4xl animate-bounce">
                        🐾
                    </div>

                    <div className="absolute bottom-3 left-5 text-3xl">
                        🐾
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="text-8xl mb-2">
                            🐶
                        </div>

                        <div className="bg-[#571A00] text-[#FFFDDD] px-5 py-2 rounded-full text-sm font-bold shadow-md">
                            AU! Estamos preparando novidades!
                        </div>
                    </div>
                </div>

                {/* Conteúdo */}
                <div className="space-y-5">

                    <span className="inline-block bg-[#AFCFFE] text-[#571A00] px-5 py-2 rounded-full text-sm font-bold">
                        {nomePagina}
                    </span>

                    <h1 className="font-destaque text-4xl sm:text-5xl font-bold text-[#571A00] leading-tight">
                        Ops! Essa patinha ainda está a caminho!
                    </h1>

                    <p className="text-[#683117] text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
                        Essa página ainda não foi criada porque estamos
                        em desenvolvimento. Nossa equipe está trabalhando
                        para trazer essa novidade para você!
                    </p>

                    <div className="flex items-center justify-center gap-2 text-[#683117] font-medium">
                        <Heart className="w-5 h-5 text-[#C65B52]" />
                        <span>Obrigado por fazer parte dessa rede de cuidado!</span>
                    </div>

                    {/* Botões */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-5">

                        <button
                            onClick={() => navigate(-1)}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-full border-2 border-[#571A00] text-[#571A00] font-bold hover:bg-[#571A00]/5 transition-all"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Voltar
                        </button>

                        <button
                            onClick={() => navigate("/")}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#571A00] text-[#FFFDDD] font-bold hover:bg-[#683117] transition-all shadow-md"
                        >
                            <Home className="w-5 h-5" />
                            Página inicial
                        </button>

                    </div>
                </div>

                {/* Rodapé */}
                <footer className="mt-14 text-sm text-[#683117]/70">
                    <p className="font-bold">
                        Siga as Patinhas 🐾
                    </p>
                    <p>Rastrear para cuidar. Uma rede que protege!</p>
                </footer>

            </div>
        </main>
    );
};

export default PaginaEmDesenvolvimento;
