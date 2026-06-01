import { useState } from 'react';
import { Bus, LogIn, UserPlus } from 'lucide-react';
import api from '../services/api';

function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const { data } = await api.post(endpoint, form);
      onAuth(data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-black px-4 py-10">
      <section className="panel w-full max-w-md p-7">
        <div className="mb-7 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Bus size={26} />
          </span>
          <div>
            <h1 className="text-xl font-bold text-blue-50">Kigali Express Bus Company</h1>
            <p className="text-sm text-blue-200/70">Booking management system</p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-900 p-1">
          <button
            className={`rounded-md px-3 py-2 text-sm font-semibold transition ${mode === 'login' ? 'bg-blue-600 text-white shadow-sm' : 'text-blue-200/70'}`}
            onClick={() => setMode('login')}
            type="button"
          >
            Login
          </button>
          <button
            className={`rounded-md px-3 py-2 text-sm font-semibold transition ${mode === 'register' ? 'bg-blue-600 text-white shadow-sm' : 'text-blue-200/70'}`}
            onClick={() => setMode('register')}
            type="button"
          >
            Register
          </button>
        </div>

        {mode === 'login' && (
          <div className="mb-5 rounded-md border border-blue-500/20 bg-blue-950/50 px-3 py-2 text-sm text-blue-100">
            Login with <span className="font-semibold">admin</span> / <span className="font-semibold">admin123</span>
          </div>
        )}

        <form onSubmit={submit} className="grid gap-4">
          <label className="grid gap-1 text-sm font-semibold text-blue-100">
            Username
            <input
              className="field"
              value={form.username}
              onChange={(event) => setForm({ ...form, username: event.target.value })}
              required
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-blue-100">
            Password
            <input
              type="password"
              className="field"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              minLength={6}
              required
            />
          </label>
          {error && <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
          <button className="btn-primary w-full" disabled={loading}>
            {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AuthPage;
