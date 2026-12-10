import React, { useState } from 'react';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import { ArrowLeft, Menu } from 'iconoir-react';

interface HeaderProps {
  showBack?: boolean;
  title?: string;
  onOpenSidebar: () => void;
}

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/$/, "");

export const Header: React.FC<HeaderProps> = ({ showBack = false, title, onOpenSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Início", path: "/inicio" },
    { name: "Adoção", path: "/adocao" },
    { name: "Eventos", path: "/eventos" },
    { name: "Denúncias", path: "/denuncias", mvp: true },
    { name: "Dashboard", path: "/dashboard" },
  ];

  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  };

  const getUserInfo = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr) return { name: "Usuário", initial: "U", fotoUrl: null };
      const user = JSON.parse(userStr);
      const name = user.nome || "Usuário";
      const initial = name.charAt(0).toUpperCase();
      const fotoUrl = user.fotoUrl || null;
      return { name, initial, fotoUrl };
    } catch {
      return { name: "Usuário", initial: "U", fotoUrl: null };
    }
  };

  const userInfo = getUserInfo();
  const fotoCompleta = userInfo.fotoUrl
    ? (userInfo.fotoUrl.startsWith('http') ? userInfo.fotoUrl : `${API_URL}${userInfo.fotoUrl}`)
    : null;

  const [erroFoto, setErroFoto] = useState(false);

  return (
    <header className="w-full bg-[#571A00] px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
      <div className="flex items-center gap-2 sm:gap-4 min-w-0 shrink-0">
        {showBack && (
          <button 
            type="button"
            onClick={() => navigate(-1)} 
            className="w-10 h-10 rounded-full bg-[#FEE08A] text-[#571A00] flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            aria-label="Voltar"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        <div 
          onClick={() => navigate('/inicio')}
          className="flex items-center gap-2.5 sm:gap-3.5 cursor-pointer select-none group"
        >
          <div className="w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 rounded-full bg-[#FFFDF2] flex items-center justify-center shadow-md overflow-hidden transition-transform group-hover:scale-105 shrink-0 p-1">
            <img
              src="/logo.svg"
              alt="Siga as Patinhas"
              className="w-full h-full object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          {title && (
            <span className="text-[#FFFDDD] font-serif text-lg font-bold hidden sm:inline">
              {title}
            </span>
          )}
        </div>
      </div>

      {/* Desktop Horizontal Navigation */}
      <nav className="hidden lg:flex items-center gap-1 bg-[#421300] px-3 py-1.5 rounded-full border border-white/10 shadow-inner">
        {navLinks.map((item) => {
          if (item.mvp) {
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => triggerToast("Tela em desenvolvimento nesta versão MVP. 🚧")}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors text-[#FFFDDD] hover:text-[#FEE08A] hover:bg-white/5 cursor-pointer"
              >
                {item.name}
              </button>
            );
          }
          const isActive = location.pathname === item.path || (item.path === '/adocao' && location.pathname.startsWith('/animal/'));
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                isActive
                  ? "bg-[#FEE08A] text-[#571A00] shadow-sm"
                  : "text-[#FFFDDD] hover:text-[#FEE08A] hover:bg-white/5"
              }`}
            >
              {item.name}
            </NavLink>
          );
        })}
      </nav>
      
      <div className="flex items-center gap-3">
        {/* User Profile Pill for Desktop */}
        <div 
          onClick={() => navigate('/perfil')}
          className="hidden lg:flex items-center gap-2 bg-[#AFCFFE] text-[#571A00] px-4 py-1.5 rounded-full border border-[#571A00]/20 shadow-sm font-bold text-xs cursor-pointer hover:scale-105 transition-transform"
        >
          <div className="w-6 h-6 rounded-full bg-[#571A00] text-[#AFCFFE] flex items-center justify-center font-bold text-xs overflow-hidden shrink-0">
            {fotoCompleta && !erroFoto ? (
              <img
                src={fotoCompleta}
                alt={userInfo.name}
                className="w-full h-full object-cover"
                onError={() => setErroFoto(true)}
              />
            ) : (
              userInfo.initial
            )}
          </div>
          <span className="max-w-[100px] truncate">{userInfo.name}</span>
        </div>

        <button 
          type="button"
          onClick={onOpenSidebar} 
          className="w-10 h-10 rounded-full bg-[#FEE08A] text-[#571A00] flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          aria-label="Abrir menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};
