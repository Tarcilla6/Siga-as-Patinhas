import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Heart,
  Calendar,
  HelpCircle,
  ShieldAlert,
  User,
} from "iconoir-react";

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Início", icon: Home, path: "/inicio" },
    { name: "Adoção", icon: Heart, path: "/adocao" },
    { name: "Eventos", icon: Calendar, path: "/eventos" },
    { name: "Suporte", icon: HelpCircle, path: "/suporte", mvp: true },
    { name: "Denúncias", icon: ShieldAlert, path: "/denuncias", mvp: true },
    { name: "Perfil", icon: User, path: "/perfil", mvp: false },
  ];

  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-xs sm:text-sm text-center animate-fade-in-out max-w-[90vw]">
          {toast}
        </div>
      )}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 w-full bg-[#571A00] z-40 shadow-lg border-t border-white/10">
        <nav className="max-w-2xl mx-auto w-full h-[72px] flex items-center justify-around px-2 sm:px-4 py-0 pb-[env(safe-area-inset-bottom)] text-white">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/adocao' && location.pathname.startsWith('/animal/'));
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  if (item.mvp) {
                    triggerToast("Tela em desenvolvimento nesta versão MVP. 🚧");
                  } else {
                    navigate(item.path);
                  }
                }}
                className={`relative z-10 flex-1 min-w-0 h-[56px] px-1 rounded-2xl flex flex-col items-center justify-center gap-1 cursor-pointer select-none ${
                  isActive
                    ? "text-[#571A00] font-bold"
                    : "text-white hover:text-[#FEE08A]"
                }`}
              >
                {isActive && (
                  <span 
                    className="absolute inset-x-1 inset-y-1 bg-[#FEE08A] rounded-2xl -z-10 shadow-sm"
                  />
                )}
                <item.icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                <span className="text-[10px] sm:text-[11px] truncate w-full text-center leading-none font-medium">
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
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
    </>
  );
};
