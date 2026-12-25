import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { AuthShell } from '../components/AuthShell';

export function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await register({ username, password });
    setLoading(false);
    if (success) {
      navigate('/wallet');
    }
  };

  return (
    <AuthShell title="Créer un compte" subtitle="Rejoignez Lumina et recevez 10 000 sats offerts">
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="auth-field">
          <label className="auth-label" htmlFor="register-username">
            Nom d'utilisateur
          </label>
          <input
            id="register-username"
            type="text"
            autoComplete="username"
            placeholder="votre pseudo"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="auth-input"
          />
        </div>

        <div className="auth-field">
          <label className="auth-label" htmlFor="register-password">
            Mot de passe
          </label>
          <div className="auth-input-wrap">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="8 caractères minimum"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="auth-input"
            />
            <button
              type="button"
              className="auth-eye"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary auth-submit"
        >
          {loading ? 'Création…' : 'Créer un compte'}
        </button>
      </form>

      <p className="auth-switch">
        Déjà un compte ?{' '}
        <Link to="/login">Se connecter</Link>
      </p>
    </AuthShell>
  );
}
