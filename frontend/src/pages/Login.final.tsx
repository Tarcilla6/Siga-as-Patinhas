import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Eye,
  EyeClosed,
  ShieldCheck,
  Building,
  User,
  City,
} from "iconoir-react";

const Toast = ({ message, onClose }: { message: string; onClose: () => void }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-sm text-center">
      {message}
    </div>
  );
};

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<"CIDADAO" | "ONG" | "GOVERNO">(
    "CIDADAO",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim() || !profile) {
      setError("Por favor, preencha todos os campos obrigatÃ³rios.");
      return;
    }

    if (profile !== "CIDADAO") {
      setToastMessage("FunÃ§Ã£o em desenvolvimento nesta versÃ£o MVP. Por enquanto, acesse como CidadÃ£o. ðŸš§");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      navigate("/inicio");
    } catch (err: any) {
      setError(err.message || "Ocorreu um erro ao entrar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

