import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase';

export function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password) {
      setErrorMessage('Preencha o e-mail e a senha.');
      return;
    }

    try {
      setIsLoading(true);

      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      onLogin?.(credential.user);
    } catch (error) {
      if (error.code === 'auth/too-many-requests') {
        setErrorMessage('Muitas tentativas. Aguarde alguns minutos.');
      } else if (error.code === 'auth/network-request-failed') {
        setErrorMessage('Erro de conexão. Verifique sua internet.');
      } else {
        setErrorMessage('E-mail ou senha incorretos.');
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-brandDark text-white flex items-center justify-center px-4">
      <section className="w-full max-w-md bg-brandCard border border-gray-800 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-brandGold text-brandDark flex items-center justify-center text-xl font-black">
            MC
          </div>

          <p className="text-brandGold text-xs font-bold uppercase tracking-widest mt-4">
            Área restrita
          </p>

          <h1 className="text-3xl font-black uppercase mt-2">
            Login administrativo
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Entre com a conta criada no Firebase.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="admin-email" className="block font-bold mb-2">
              E-mail
            </label>

            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              disabled={isLoading}
              className="w-full bg-brandDark border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-brandGold"
              placeholder="E-mail do administrador"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block font-bold mb-2">
              Senha
            </label>

            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              disabled={isLoading}
              className="w-full bg-brandDark border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-brandGold"
              placeholder="Senha do administrador"
            />
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="bg-red-950/50 border border-red-700/50 text-red-300 rounded-xl px-4 py-3 text-sm"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-brandGold hover:bg-brandGoldHover text-brandDark font-black py-3.5 rounded-xl uppercase disabled:opacity-60"
          >
            {isLoading ? 'Entrando...' : 'Entrar no painel'}
          </button>
        </form>

        <a
          href="/"
          className="block text-center text-gray-400 hover:text-brandGold mt-6"
        >
          Voltar para o site
        </a>
      </section>
    </main>
  );
}