import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import roleSelectBg from '@/assets/map-bg.png';

const RoleSelect = () => {
  const navigate = useNavigate();
  const { setRole } = useGame();

  const handleSelect = (role: 'estudiante' | 'profesor') => {
    setRole(role);
    navigate('/login');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${roleSelectBg})` }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
        <button onClick={() => handleSelect('estudiante')} className="game-button text-2xl px-12 py-5 min-w-[240px]">
          ESTUDIANTE
        </button>
        <button onClick={() => handleSelect('profesor')} className="game-button text-2xl px-12 py-5 min-w-[240px]">
          PROFESOR
        </button>
      </div>
    </div>
  );
};

export default RoleSelect;
