import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { User, Lock } from 'lucide-react';
import loginBg from '@/assets/map-bg.png';

const Login = () => {
  const navigate = useNavigate();
  const { state, setPlayerName } = useGame();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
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
            type="password"
            placeholder="contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="flex-1 text-lg font-medium outline-none text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <button type="submit" className="w-full py-3 rounded-lg text-xl font-bold text-accent-foreground transition-all hover:opacity-90"
          style={{ background: 'hsl(var(--accent))' }}>
          ENTRAR
        </button>
      </form>
    </div>
  );
};

export default Login;
