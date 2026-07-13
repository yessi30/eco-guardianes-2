import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Lock } from 'lucide-react';
import loginBg from '@/assets/map-bg.png';
import { registerStudentAccount } from '@/lib/studentAccounts';

const RegisterAccount = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleRegister = (event: React.FormEvent) => {
    event.preventDefault();

    if (password.trim() !== confirmPassword.trim()) {
      setFeedback('Las contraseñas no coinciden.');
      return;
    }

    const result = registerStudentAccount(name, password);
    setFeedback(result.message);

    if (result.ok) {
      window.setTimeout(() => {
        navigate('/login');
      }, 700);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <form
        onSubmit={handleRegister}
        className="relative z-10 rounded-2xl p-8 w-full max-w-md mx-4"
        style={{ background: 'hsla(15,30%,55%,0.85)', boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}
      >
        <h1 className="text-3xl font-extrabold text-white text-center mb-6">Crear cuenta</h1>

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

        <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 mb-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--accent))' }}>
            <Lock className="w-5 h-5 text-accent-foreground" />
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Contraseña"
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

        <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 mb-5">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--accent))' }}>
            <Lock className="w-5 h-5 text-accent-foreground" />
          </div>
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirmar contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="flex-1 text-lg font-medium outline-none text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((current) => !current)}
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
            style={{ background: 'transparent', color: 'hsl(145,35%,25%)' }}
            aria-label={showConfirmPassword ? 'Ocultar contraseña confirmada' : 'Mostrar contraseña confirmada'}
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {feedback && (
          <div className="mb-4 rounded-lg bg-white/95 px-4 py-3 text-center font-bold" style={{ color: 'hsl(145,50%,25%)' }}>
            {feedback}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded-lg text-xl font-bold text-accent-foreground transition-all hover:opacity-90"
          style={{ background: 'hsl(var(--accent))' }}
        >
          CREAR CUENTA
        </button>

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="w-full mt-3 py-3 rounded-lg text-lg font-bold text-white transition-all hover:opacity-90"
          style={{ background: 'rgba(255,255,255,0.18)' }}
        >
          VOLVER AL LOGIN
        </button>
      </form>
    </div>
  );
};

export default RegisterAccount;
