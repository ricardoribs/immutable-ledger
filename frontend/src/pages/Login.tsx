import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import { useAuthStore } from '../store/authStore';
import { ShieldCheck, Lock, ArrowRight, AlertTriangle, BadgeCheck, CreditCard, Landmark } from 'lucide-react';

export default function Login() {
  const [step, setStep] = useState<'CREDENTIALS' | 'MFA'>('CREDENTIALS');
  const [tempCreds, setTempCreds] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register, handleSubmit, reset } = useForm();
  const setLogin = useAuthStore((s) => s.setLogin);
  const setUser = useAuthStore((s) => s.setUser);

  const onSubmit = async (data: any) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const formData = new FormData();
      formData.append('username', step === 'CREDENTIALS' ? data.username : tempCreds.username);
      formData.append('password', step === 'CREDENTIALS' ? data.password : tempCreds.password);
      const params = step === 'MFA' ? { otp: data.otp } : {};
      const res = await api.post('/ledger/auth/login', formData, { params });
      setLogin(res.data.access_token, res.data.refresh_token);
      const me = await api.get('/ledger/accounts/me');
      setUser(me.data);
      window.location.href = '/app/dashboard';
    } catch (error: any) {
      if (error.response) {
        const status = error.response.status;
        const detail = error.response.data?.detail || '';
        if (status === 401 && (detail.includes('MFA_REQUIRED') || detail.includes('MFA'))) {
          setTempCreds({ username: data.username, password: data.password });
          setStep('MFA');
          reset({ otp: '' });
        } else if (status === 429) {
          setErrorMsg('Muitas tentativas. Aguarde 1 minuto.');
        } else if (status === 400) {
          setErrorMsg(detail || 'Credenciais inválidas.');
        } else if (status === 401) {
          setErrorMsg('Credenciais inválidas ou código incorreto.');
        } else {
          setErrorMsg('Erro no servidor. Tente novamente.');
        }
      } else {
        setErrorMsg('Sem conexão com o servidor (verifique se o Docker está rodando).');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lb-auth-page min-h-screen">
      <header className="lb-auth-header">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link to="/" className="shrink-0" aria-label="LuisBank, início">
            <img src="/luisbank-logo.svg" alt="LuisBank" className="h-11 w-[140px] object-contain object-left" />
          </Link>
          <Link to="/" className="text-sm font-semibold text-gray-700 hover:text-black">Voltar ao início</Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1040px] grid-cols-1 items-start gap-8 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-[0.75fr_1fr] lg:items-center lg:gap-8 lg:py-6">
        <section className="space-y-8">
          <div className="space-y-4">
            <div className="lb-auth-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"><BadgeCheck size={16} />Acesso seguro LuisBank</div>
            <h1 className="max-w-xl text-4xl leading-tight md:text-5xl">Tudo da sua conta, em um só lugar.</h1>
            <p className="max-w-xl text-base leading-7 text-gray-700">Acesse saldos, pagamentos, Pix, investimentos e outras ferramentas da sua conta em um só painel.</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { title: 'Conta digital', text: 'Consulte seus dados e movimentações.', Icon: Landmark },
              { title: 'Pagamentos', text: 'Acesse Pix e pagamentos da conta.', Icon: BadgeCheck },
              { title: 'Cartões', text: 'Consulte cartões e informações.', Icon: CreditCard },
            ].map(({ title, text, Icon }) => (
              <div key={title} className="lb-auth-feature rounded-2xl p-4">
                <span className="lb-product-icon"><Icon size={19} /></span>
                <div className="mt-3 text-sm font-semibold">{title}</div>
                <div className="mt-1 text-xs leading-5 text-gray-600">{text}</div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 text-sm text-gray-600"><ShieldCheck className="mt-0.5 shrink-0 text-emerald-800" size={19} /><p>Ative a autenticação em duas etapas para acrescentar uma camada de proteção ao acesso.</p></div>
        </section>

        <section className="w-full max-w-lg justify-self-center lg:justify-self-start">
          <div className="lb-auth-card p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold"><Lock size={16} />Conexão segura</div>

            {errorMsg && <div role="alert" className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"><AlertTriangle size={16} />{errorMsg}</div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {step === 'CREDENTIALS' && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="username" className="mb-1 block text-sm font-medium text-gray-700">Email ou CPF</label>
                    <input id="username" {...register('username')} required autoComplete="username" placeholder="seu@email.com" className="w-full p-3" />
                  </div>
                  <div>
                    <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">Senha</label>
                    <input id="password" type="password" {...register('password')} required autoComplete="current-password" placeholder="Sua senha" className="w-full p-3" />
                  </div>
                </div>
              )}

              {step === 'MFA' && (
                <div className="space-y-4">
                  <div className="flex gap-3 rounded-xl bg-emerald-50 p-4"><ShieldCheck className="shrink-0 text-emerald-700" size={22} /><p className="text-sm leading-snug text-emerald-900">Conta protegida. Digite o código do Google Authenticator ou seu código de backup.</p></div>
                  <div>
                    <label htmlFor="otp" className="mb-1 block text-sm font-medium text-gray-700">Código de segurança</label>
                    <input id="otp" {...register('otp')} autoFocus placeholder="000000" maxLength={6} inputMode="numeric" className="w-full p-3 text-center font-mono text-2xl uppercase tracking-[0.4em]" />
                  </div>
                </div>
              )}

              <button type="submit" disabled={loading} className="lb-button-primary w-full p-3 disabled:opacity-70">
                {loading ? 'Processando...' : (step === 'CREDENTIALS' ? 'Entrar' : 'Validar acesso')}
                {!loading && <ArrowRight size={18} />}
              </button>
              {step === 'MFA' && <button type="button" onClick={() => { setStep('CREDENTIALS'); setErrorMsg(''); }} className="w-full text-sm text-gray-600 hover:text-black">Voltar para senha</button>}
            </form>
          </div>

        </section>
      </main>
    </div>
  );
}
