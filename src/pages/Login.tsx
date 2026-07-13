import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { ArrowLeft, Eye, EyeOff, User, Lock } from 'lucide-react';
import loginBg from '@/assets/map-bg.png';
import { authenticateStudentAccount } from '@/lib/studentAccounts';

const Login = () => {
  const navigate = useNavigate();
  const { state, setPlayerName } = useGame();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      if (state.role === 'estudiante' && !authenticateStudentAccount(name, password)) {
        setFeedback('Cuenta o contraseña incorrecta. Si aun no tienes cuenta, crea una primero.');
        return;
      }

      setFeedback(null);
      setPlayerName(name.trim());
      if (state.role === 'profesor') {
        navigate('/professor');
      } else {
        navigate('/map');
      }
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <button
        type="button"
        onClick={() => navigate('/role-select')}
        className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:opacity-90"
        style={{ background: 'rgba(0,0,0,0.25)', color: 'white', backdropFilter: 'blur(2px)' }}
        aria-label="Volver a selección de rol"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <form onSubmit={handleLogin} className="relative z-10 rounded-2xl p-8 w-full max-w-md mx-4"
        style={{ background: 'hsla(15,30%,55%,0.85)', boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}>

        <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 mb-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--accent))' }}>
            <User className="w-5 h-5 text-accent-foreground" />
          </div>
          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 text-lg font-medium outline-none text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 mb-6">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--accent))' }}>
            <Lock className="w-5 h-5 text-accent-foreground" />
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="flex-1 text-lg font-medium outline-none text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
            style={{ background: 'transparent', color: 'hsl(145,35%,25%)' }}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {feedback && (
          <div className="mb-4 rounded-lg bg-white/95 px-4 py-3 text-center font-bold" style={{ color: 'hsl(145,50%,25%)' }}>
            {feedback}
          </div>
        )}

        <button type="submit" className="w-full py-3 rounded-lg text-xl font-bold text-accent-foreground transition-all hover:opacity-90"
          style={{ background: 'hsl(var(--accent))' }}>
          ENTRAR
        </button>

        {state.role === 'estudiante' && (
          <button
            type="button"
            onClick={() => navigate('/register-account')}
            className="w-full mt-4 text-center text-white font-normal underline underline-offset-4"
            style={{ textShadow: '0 1px 2px rgba(0,0,0,0.45)' }}
          >
            Crear cuenta
          </button>
        )}

      </form>
    </div>
  );
};

export default Login;
