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
    { name: "Perfil", icon: User, path: "/perfil", mvp: true },
  ];

  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-sm text-center animate-fade-in-out transition-all duration-300 ease-out">
          {toast}
        </div>
      )}
      <nav className="fixed bottom-0 left-0 right-0 w-full h-[72px] bg-[#571A00] text-white flex items-center justify-around px-2 z-40">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.name}
              onClick={() => {
                if (item.mvp) {
                  triggerToast("Tela em desenvolvimento nesta versão MVP. 🚧");
                } else {
                  navigate(item.path);
                }
              }}
              className={`w-16 py-1.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 active:scale-90 ${
                isActive
                  ? "bg-[#FEE08A] text-[#571A00] font-bold"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] whitespace-nowrap">{item.name}</span>
            </button>
          );
        })}
      </nav>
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
