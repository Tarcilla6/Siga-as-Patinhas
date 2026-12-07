import React from 'react';
import {useNavigate} from 'react-router-dom';

const Dashboard: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div
            className="min-h-screen bg-[#FFFDDD] text-[#571A00] flex flex-col items-center justify-center p-6 text-center">
            <div className="max-w-md w-full bg-[#FEE08A] p-8 rounded-3xl shadow-xl border border-[#571A00]/20">
                <h1 className="text-3xl font-destaque font-bold mb-4">Painel em Desenvolvimento (MVP)</h1>
                <p className="font-corpo mb-8 text-[#571A00]/80">
                    Esta funcionalidade ainda não está disponível. Por favor, retorne ao início ou acesse como Cidadão.
                </p>
                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => navigate('/inicio')}
                        className="w-full py-3.5 rounded-full bg-[#571A00] text-white font-bold hover:bg-[#683117] transition-all"
                    >
                        Ir para Início
                    </button>
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full py-3.5 rounded-full border border-[#571A00] font-bold hover:bg-[#571A00]/10 transition-all"
                    >
                        Ir para Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
