import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import { CampoSenha, TelaAuth } from '../components/auth/TelaAuth';

// Aberta pelo link do e-mail de recuperação: o Supabase já cria a sessão a partir da URL.
export default function RedefinirSenhaPage() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [senha, setSenha] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function salvar(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    setSalvando(true);
    const { error } = await authService.updatePassword(senha);
    setSalvando(false);
    if (error) {
      setErro('Este link expirou ou já foi usado. Peça um novo para redefinir a senha.');
      return;
    }
    await refreshUser();
    navigate('/dashboard');
  }

  return (
    <TelaAuth
      titulo="Crie uma senha nova e continue de onde parou."
      lado={<p className="text-lg text-slate-300 max-w-md">Use pelo menos 8 caracteres. Uma frase longa é mais segura e mais fácil de lembrar.</p>}
    >
      <form onSubmit={salvar}>
        <h1 className="text-[34px] font-bold text-ink">Criar nova senha</h1>
        <p className="mt-2 text-gray-600">Depois de salvar, você já entra na sua conta.</p>
        <CampoSenha id="nova-senha" rotulo="Nova senha" valor={senha} onChange={setSenha} nova />
        {erro && (
          <p role="alert" className="mt-4 p-4 rounded-xl bg-red-50 text-sm text-red-700">
            {erro} <Link to="/esqueci-senha" className="font-semibold underline">Pedir novo link</Link>
          </p>
        )}
        <button type="submit" disabled={salvando || senha.length < 8}
          className="mt-6 w-full h-[52px] rounded-xl bg-marca text-white font-semibold hover:bg-marca-escuro disabled:opacity-60">
          {salvando ? 'Salvando...' : 'Salvar nova senha'}
        </button>
      </form>
    </TelaAuth>
  );
}
