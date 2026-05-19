import { useNavigate } from 'react-router-dom';
import splashBg from '@/assets/map-bg.png';

const SplashScreen = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${splashBg})` }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Mountains */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 320" className="w-full opacity-30">
          <path fill="hsl(145, 40%, 30%)" d="M0,224L60,213.3C120,203,240,181,360,186.7C480,192,600,224,720,218.7C840,213,960,171,1080,160C1200,149,1320,171,1380,181.3L1440,192L1440,320L0,320Z" />
        </svg>
      </div>

      <div className="relative z-10 text-center">
        {/* Game title */}
        <div className="mb-4">
          <span className="text-7xl">🌍</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg" style={{ color: 'white', textShadow: '3px 4px 0 hsl(145,50%,25%), 0 0 20px rgba(0,0,0,0.2)' }}>
          Eco Guardianes
        </h1>
        <p className="text-xl md:text-2xl font-medium mb-12 drop-shadow" style={{ color: 'hsl(80,80%,90%)' }}>
          ¡Protege el medio ambiente jugando!
        </p>

        <button onClick={() => navigate('/role-select')} className="game-button text-2xl px-16 py-5">
          PLAY
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;
