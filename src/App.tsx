import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GameProvider } from "@/context/GameContext";
import SplashScreen from "./pages/SplashScreen";
import RoleSelect from "./pages/RoleSelect";
import Login from "./pages/Login";
import RegisterAccount from "./pages/RegisterAccount";
import GameMap from "./pages/GameMap";
import RecyclingIntro from "./pages/RecyclingIntro";
import RecyclingGame from "./pages/RecyclingGame";
import CultivationIntro from "./pages/CultivationIntro";
import CultivationGame from "./pages/CultivationGame";
import EmpathyIntro from "./pages/EmpathyIntro";
import EmpathyGame from "./pages/EmpathyGame";
import ManualidadesIntro from "./pages/ManualidadesIntro";
import ManualidadesGame from "./pages/ManualidadesGame";
import Prizes from "./pages/Prizes";
import StarPrizes from "./pages/StarPrizes";
import ProfessorDashboard from "./pages/ProfessorDashboard";
import ProfessorCertificates from "./pages/ProfessorCertificates";
import ProfessorStarExchange from "./pages/ProfessorStarExchange";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <GameProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/role-select" element={<RoleSelect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register-account" element={<RegisterAccount />} />
            <Route path="/map" element={<GameMap />} />
            <Route path="/game/reciclaje/intro" element={<RecyclingIntro />} />
            <Route path="/game/reciclaje/play" element={<RecyclingGame />} />
            <Route path="/game/cultivo/intro" element={<CultivationIntro />} />
            <Route path="/game/cultivo/play" element={<CultivationGame />} />
            <Route path="/game/empatia/intro" element={<EmpathyIntro />} />
            <Route path="/game/empatia/play" element={<EmpathyGame />} />
            <Route path="/game/manualidades/intro" element={<ManualidadesIntro />} />
            <Route path="/game/manualidades/play" element={<ManualidadesGame />} />
            <Route path="/game/manualidades/play/*" element={<ManualidadesGame />} />
            <Route path="/prizes" element={<Prizes />} />
            <Route path="/prizes/estrellas" element={<StarPrizes />} />
            <Route path="/professor" element={<ProfessorDashboard />} />
            <Route path="/professor/certificates" element={<ProfessorCertificates />} />
            <Route path="/professor/stars" element={<ProfessorStarExchange />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </GameProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
