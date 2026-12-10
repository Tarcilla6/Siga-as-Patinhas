import React from "react";

interface ActivityCardProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ icon: Icon, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="bg-white p-3.5 sm:p-4 rounded-xl flex flex-col items-center justify-center gap-2 text-center text-[#571A00] min-h-[110px] sm:min-h-[120px] hover:bg-white/90 active:scale-95 transition-all shadow-sm hover:shadow-md group cursor-pointer"
  >
    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#571A00] transition-transform group-hover:scale-110 shrink-0" />
    <span className="font-bold text-xs sm:text-sm leading-tight text-[#571A00]">{label}</span>
  </button>
);
