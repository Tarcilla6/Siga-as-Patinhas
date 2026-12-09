import React from "react";
import { NavArrowRight } from "iconoir-react";

interface MenuOptionProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}

export const MenuOption: React.FC<MenuOptionProps> = ({ icon: Icon, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full flex items-center justify-between py-3.5 px-4 sm:px-6 border-b border-[#571A00]/10 last:border-b-0 text-[#571A00] hover:bg-[#571A00]/5 active:bg-[#571A00]/10 transition-colors group cursor-pointer"
  >
    <div className="flex items-center gap-3 sm:gap-4">
      <Icon className="w-5 h-5 text-[#571A00] shrink-0" />
      <span className="font-bold text-sm sm:text-base text-left">{label}</span>
    </div>
    <NavArrowRight className="w-5 h-5 text-[#571A00]/60 group-hover:translate-x-1 transition-transform shrink-0" />
  </button>
);
