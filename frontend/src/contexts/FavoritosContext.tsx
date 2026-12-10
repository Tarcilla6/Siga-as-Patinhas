import React, { createContext, useContext, useState, useEffect } from 'react';

interface FavoritosContextType {
    favoritos: string[];
    toggleFavorito: (animalId: string) => void;
    isFavorito: (animalId: string) => boolean;
}

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

export const FavoritosProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [favoritos, setFavoritos] = useState<string[]>([]);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        const userStr = localStorage.getItem("user");
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setUserId(user.id);
                const stored = localStorage.getItem(`favoritos_${user.id}`);
                setFavoritos(stored ? JSON.parse(stored) : []);
            } catch (e) {
                console.error("Erro ao carregar favoritos:", e);
            }
        }
    }, []);

    const toggleFavorito = (animalId: string) => {
        if (!userId) return;

        setFavoritos((prev) => {
            const next = prev.includes(animalId)
                ? prev.filter((id) => id !== animalId)
                : [...prev, animalId];
            
            localStorage.setItem(`favoritos_${userId}`, JSON.stringify(next));
            return next;
        });
    };

    const isFavorito = (animalId: string) => favoritos.includes(animalId);

    return (
        <FavoritosContext.Provider value={{ favoritos, toggleFavorito, isFavorito }}>
            {children}
        </FavoritosContext.Provider>
    );
};

export const useFavoritos = () => {
    const context = useContext(FavoritosContext);
    if (!context) throw new Error("useFavoritos deve ser usado dentro de um FavoritosProvider");
    return context;
};
