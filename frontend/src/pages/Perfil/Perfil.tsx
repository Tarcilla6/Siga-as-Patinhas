import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  EditPencil, 
  ReportColumns as FlagIcon, 
  Heart, 
  Search, 
  Bell, 
  ShieldCheck, 
  Lock, 
  Key,
  HomeSimple as DogIcon 
} from "iconoir-react";
import { Header } from "../../components/Header";
const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/$/, "");


import { Sidebar } from "../../components/Sidebar";
import { BottomNav } from "../../components/BottomNav";
import { ActivityCard } from "../../components/ActivityCard";
import { MenuOption } from "../../components/MenuOption";
import { apiRequest } from "../../services/api";

interface Usuario {
  id: string;
  nome: string;
  email: string;
  telefone: string | null;
  cidade: string | null;
  perfil: string | null;
  fotoUrl?: string | null;
}

export const Perfil: React.FC = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setUsuario(user);
        if (user.id) {
          apiRequest<Usuario>(`/api/usuarios/${user.id}`)
            .then((data) => setUsuario((prev) => ({ ...prev, ...data })))
            .catch(console.error);
        }
      } catch (e) {
        console.error("Erro ao carregar dados do usuário", e);
      }
    }
  }, []);

  const handleEmDesenvolvimento = () => {
    setToastMessage("Tela em desenvolvimento nesta versão MVP. 🚧");
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const inicialNome = usuario?.nome ? usuario.nome.trim().charAt(0).toUpperCase() : "U";

  return (
    <div className="min-h-screen bg-[#FFFDF2] flex flex-col font-sans text-[#571A00]">
      <Header 
        showBack={true} 
        title="Meu perfil" 
        onOpenSidebar={() => setIsSidebarOpen(true)} 
      />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-sm text-center animate-fade-in-out transition-all duration-300 ease-out max-w-[90vw]">
          {toastMessage}
        </div>
      )}

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:pb-8 pb-28 sm:pb-32">
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#571A00]">Meu perfil</h2>
          <p className="text-sm sm:text-base text-[#571A00]/80 mt-2">Gerencie suas informações e preferências do sistema</p>
        </div>

        <div className="bg-[#571A00] text-[#FFFDDD] p-6 sm:p-8 lg:p-10 rounded-3xl mb-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 lg:gap-10 shadow-xl relative overflow-hidden">
          {/* Decorative element */}
          <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-white/5 rounded-full pointer-events-none" />
          
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#FEE08A] text-[#571A00] flex items-center justify-center font-serif font-bold text-3xl sm:text-5xl border-4 border-[#FFFDDD] shrink-0 overflow-hidden shadow-lg z-10">
            {usuario?.fotoUrl ? (
              <img 
                src={usuario.fotoUrl.startsWith('http') ? usuario.fotoUrl : `${API_URL}${usuario.fotoUrl}`} 
                alt={usuario.nome} 
                className="w-full h-full object-cover" 
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              inicialNome
            )}
          </div>
          <div className="flex-1 text-center sm:text-left min-w-0 z-10">
            <h2 className="font-serif font-bold text-2xl sm:text-4xl lg:text-5xl truncate leading-tight">{usuario?.nome || "Carregando..."}</h2>
            <p className="text-base sm:text-lg text-[#FFFDDD]/80 truncate mt-1">{usuario?.email || "Email não informado"}</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
              <span className="bg-[#FEE08A] text-[#571A00] text-sm font-bold px-4 py-1.5 rounded-full shadow-sm">
                {usuario?.perfil || "Cidadão"}
              </span>
              <span className="bg-white/10 text-white text-sm font-medium px-4 py-1.5 rounded-full backdrop-blur-sm">
                Ativo desde 2026
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <section className="flex flex-col">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#571A00] mb-6">Informações pessoais</h3>
            <div className="bg-white border border-[#571A00]/20 p-6 sm:p-8 rounded-3xl text-sm text-[#571A00] space-y-6 shadow-sm flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="font-bold text-xs uppercase tracking-wider text-[#571A00]/50">Nome completo</span>
                  <p className="font-medium text-lg text-[#571A00] mt-1">{usuario?.nome || "Não informado"}</p>
                </div>
                <div className="pt-4 border-t border-[#571A00]/10">
                  <span className="font-bold text-xs uppercase tracking-wider text-[#571A00]/50">E-mail</span>
                  <p className="font-medium text-lg text-[#571A00] break-all mt-1">{usuario?.email || "Não informado"}</p>
                </div>
                <div className="pt-4 border-t border-[#571A00]/10">
                  <span className="font-bold text-xs uppercase tracking-wider text-[#571A00]/50">Telefone</span>
                  <p className="font-medium text-lg text-[#571A00] mt-1">{usuario?.telefone || "Não informado"}</p>
                </div>
                <div className="pt-4 border-t border-[#571A00]/10">
                  <span className="font-bold text-xs uppercase tracking-wider text-[#571A00]/50">Cidade</span>
                  <p className="font-medium text-lg text-[#571A00] mt-1">{usuario?.cidade || "Não informado"}</p>
                </div>
              </div>
              <button 
                type="button"
                onClick={handleEmDesenvolvimento} 
                className="mt-8 w-full sm:w-auto self-start bg-[#FEE08A] hover:bg-[#fee08a]/90 text-[#571A00] px-8 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all hover:shadow-md active:scale-95 shadow-sm"
              >
                <EditPencil className="w-4 h-4" /> Editar perfil
              </button>
            </div>
          </section>

          <section className="flex flex-col">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#571A00] mb-6">Minhas atividades</h3>
            <div className="bg-[#AFCFFE] p-6 sm:p-8 rounded-3xl grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 flex-1 shadow-sm">
              <ActivityCard icon={DogIcon} label="Minhas adoções" onClick={handleEmDesenvolvimento} />
              <ActivityCard icon={FlagIcon} label="Minhas solicitações" onClick={handleEmDesenvolvimento} />
              <ActivityCard icon={Heart} label="Animais favoritos" onClick={() => navigate("/adocao")} />
              <ActivityCard icon={Search} label="Animais acompanhados" onClick={handleEmDesenvolvimento} />
            </div>
          </section>
        </div>

        <section className="mt-8 sm:mt-10">
          <h3 className="font-serif font-bold text-lg sm:text-xl text-[#571A00] mb-3">Configurações</h3>
          <div className="bg-white border border-[#571A00]/15 rounded-2xl overflow-hidden shadow-sm">
            <MenuOption icon={Bell} label="Notificações" onClick={handleEmDesenvolvimento} />
            <MenuOption icon={ShieldCheck} label="Privacidade" onClick={handleEmDesenvolvimento} />
            <MenuOption icon={Lock} label="Segurança da conta" onClick={handleEmDesenvolvimento} />
          </div>
        </section>
        
        <section className="mt-6 sm:mt-8">
          <h3 className="font-serif font-bold text-lg sm:text-xl text-[#571A00] mb-3">Conta</h3>
          <div className="bg-white border border-[#571A00]/15 rounded-2xl overflow-hidden shadow-sm">
            <MenuOption icon={Key} label="Alterar senha" onClick={handleEmDesenvolvimento} />
          </div>
        </section>
      </main>

      <BottomNav />

      <style>{`
        @keyframes fade-in-out {
          0% { opacity: 0; transform: translate(-50%, 20px); }
          15% { opacity: 1; transform: translate(-50%, 0); }
          85% { opacity: 1; transform: translate(-50%, 0); }
          100% { opacity: 0; transform: translate(-50%, 20px); }
        }
        .animate-fade-in-out {
          animation: fade-in-out 4s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};
