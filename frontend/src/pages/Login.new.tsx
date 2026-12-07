import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import {
    Mail,
    Eye,
    EyeClosed,
    ShieldCheck,
    Building,
    User,
    City,
} from "iconoir-react";

const Toast = ({message, onClose}: { message: string; onClose: () => void }) => {
    React.useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#571A00] text-[#FEE08A] border border-[#FEE08A] px-6 py-3 rounded-full shadow-xl font-bold text-sm text-center">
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

    return (
        <div className="min-h-screen bg-[#FFFDDD] text-[#571A00] flex flex-col justify-between">
            {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)}/>}

            <header className="w-full bg-[#571A00] shadow-md">
                <div className="w-full px-6 sm:px-8 py-3.5 sm:py-4 flex items-center justify-start">
                    <button
                        onClick={() => navigate("/")}
                        className="flex items-center space-x-3 cursor-pointer group text-left bg-transparent border-none p-0"
                    >
                        <div
                            className="w-10 h-10 rounded-full bg-[#FEE08A] text-[#571A00] flex items-center justify-center font-destaque font-bold text-xl shadow-inner shrink-0 group-hover:scale-105 transition-transform">
                            ðŸ¾
                        </div>
                        <div className="flex flex-col">
              <span
                  className="font-destaque font-bold text-lg tracking-tight leading-none text-white group-hover:underline">
                Siga as
              </span>
                            <span
                                className="font-destaque font-bold text-xl tracking-tight leading-none text-white group-hover:underline">
                Patinhas
              </span>
                        </div>
                    </button>
                </div>
            </header>

            <main className="w-full max-w-[520px] mx-auto px-5 sm:px-6 py-8 md:my-auto flex flex-col justify-center">
                {/* ... (rest of the form content remains mostly the same, ensuring setProfile uses the state) ... */}
                {/* Adicione a lÃ³gica do toast onde necessÃ¡rio no resto da pÃ¡gina se houver mais gatilhos */}
                {/* ... */}
            </main>
        </div>
    );
}