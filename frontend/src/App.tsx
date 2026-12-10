import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import HomeCompartilhada from "./pages/HomeCompartilhada";
import Eventos from "./pages/Eventos";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import LoginOngCuidador from "./pages/LoginOngCuidador";

import { CadastroCidadao } from "./pages/CadastroCidadao";
import CadastroOng from "./pages/CadastroOng";
import CadastroGoverno from "./pages/CadastroGoverno";
import { CadastroEscolha } from "./pages/CadastroEscolha";
import { Adocao } from "./pages/Adocao";
import { CadastroCuidador } from "./pages/CadastroCuidador";
import { PerfilAnimal } from "./pages/PerfilAnimal";

import PaginaEmDesenvolvimento from "./pages/PaginaEmDesenvolvimento";
import { Perfil } from "./pages/Perfil/Perfil";

import { FavoritosProvider } from "./contexts/FavoritosContext";

interface RotaProtegidaProps {
  children: React.ReactNode;
}

const RotaProtegida: React.FC<RotaProtegidaProps> = ({ children }) => {
  const usuarioSalvo = localStorage.getItem("user");

  if (!usuarioSalvo) {
    return <Navigate to="/login" replace />;
  }

  try {
    const usuario = JSON.parse(usuarioSalvo);

    if (!usuario || !usuario.id) {
      localStorage.removeItem("user");
      return <Navigate to="/login" replace />;
    }
  } catch {
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <FavoritosProvider>
      <Router>
        <Routes>
          {/* Página inicial */}
          <Route path="/" element={<Home />} />

          <Route
            path="/inicio"
            element={
              <RotaProtegida>
                <HomeCompartilhada />
              </RotaProtegida>
            }
          />

          {/* Adoção e animais */}
          <Route path="/adocao" element={<Adocao />} />
          <Route path="/animal/:id" element={<PerfilAnimal />} />

          {/* Eventos */}
          <Route path="/eventos" element={<Eventos />} />

          {/* Login */}
          <Route path="/login" element={<Login />} />
          <Route path="/login/cuidado" element={<LoginOngCuidador />} />

          {/* Cadastro */}
          <Route path="/cadastro" element={<CadastroEscolha />} />
          <Route path="/cadastro/cidadao" element={<CadastroCidadao />} />
          <Route path="/cadastro/cuidador" element={<CadastroCuidador />} />
          <Route path="/cadastro/ong" element={<CadastroOng />} />
          <Route path="/cadastro/governo" element={<CadastroGoverno />} />

          {/* Perfil pessoal */}
          <Route
            path="/perfil"
            element={
              <RotaProtegida>
                <Perfil />
              </RotaProtegida>
            }
          />

          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Funcionalidades em desenvolvimento */}
          <Route path="/editar-perfil" element={<PaginaEmDesenvolvimento />} />
          <Route path="/configuracoes" element={<PaginaEmDesenvolvimento />} />
          <Route path="/acessibilidade" element={<PaginaEmDesenvolvimento />} />
          <Route path="/privacidade" element={<PaginaEmDesenvolvimento />} />
          <Route path="/faq" element={<PaginaEmDesenvolvimento />} />
          <Route path="/suporte" element={<PaginaEmDesenvolvimento />} />
        </Routes>
      </Router>
    </FavoritosProvider>
  );
};

export default App;
