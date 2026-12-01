import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { Bell, CircleHelp, LogOut, Menu, X } from 'lucide-react';
import { useAuthStore } from './store/authStore';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PixPage from './pages/PixPage';
import Payments from './pages/Payments';
import Cards from './pages/Cards';
import Loans from './pages/Loans';
import Investments from './pages/Investments';
import Insurance from './pages/Insurance';
import Billing from './pages/Billing';
import PJ from './pages/PJ';
import OpenBanking from './pages/OpenBanking';
import Support from './pages/Support';
import Settings from './pages/Settings';
import Security from './pages/Security';
import Utilities from './pages/Utilities';
import Compliance from './pages/Compliance';
import Fraud from './pages/Fraud';
import Regulatory from './pages/Regulatory';
import Observability from './pages/Observability';
import Notifications from './pages/Notifications';
import Analytics from './pages/Analytics';
import FeatureFlags from './pages/FeatureFlags';

const navigationGroups = [
  { title: 'Conta', links: [['Visão geral', '/app/dashboard'], ['Configurações', '/app/settings'], ['Notificações', '/app/notifications']] },
  { title: 'Pagamentos', links: [['Pix', '/app/pix'], ['Pagamentos', '/app/payments'], ['Cobrança', '/app/billing']] },
  { title: 'Crédito', links: [['Cartões', '/app/cards'], ['Empréstimos', '/app/loans']] },
  { title: 'Investimentos', links: [['Investimentos', '/app/investments'], ['Seguros', '/app/insurance'], ['PJ', '/app/pj'], ['Open Finance', '/app/open-banking']] },
  { title: 'Compliance e segurança', links: [['Segurança', '/app/security'], ['LGPD', '/app/compliance'], ['Fraude', '/app/fraud'], ['Regulatório', '/app/regulatory']] },
  { title: 'Operações', links: [['Atendimento', '/app/support'], ['Serviços', '/app/utilities'], ['Observabilidade', '/app/observability'], ['Análises e ML', '/app/analytics'], ['Flags de funcionalidades', '/app/feature-flags']] },
];

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function AppLayout() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [navOpen, setNavOpen] = useState(false);
  const navLinkClass = ({ isActive }: { isActive: boolean }) => `lb-navlink ${isActive ? 'lb-navlink-active' : ''}`;

  const sidebar = (
    <aside className="lb-sidebar lb-card lb-card-info p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
      {navigationGroups.map((group) => (
        <div className="lb-nav-group" key={group.title}>
          <div className="lb-nav-title">{group.title}</div>
          <nav className="space-y-1" aria-label={group.title}>
            {group.links.map(([label, href]) => (
              <NavLink key={href} to={href} end={href === '/app/dashboard'} className={navLinkClass} onClick={() => setNavOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ))}
    </aside>
  );

  return (
    <div className="min-h-screen lb-app-shell text-slate-900">
      <header className="lb-app-header sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="lb-mobile-menu inline-flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
              aria-label={navOpen ? 'Fechar navegação' : 'Abrir navegação'}
              aria-expanded={navOpen}
              onClick={() => setNavOpen((open) => !open)}
            >
              {navOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
            <Link to="/app/dashboard" className="flex min-w-0 items-center gap-2.5" aria-label="LuisBank, visão geral">
              <img src="/luisbank-icon.svg" alt="" aria-hidden="true" className="h-10 w-10 rounded-full border border-gray-100 bg-white p-1" />
              <span className="hidden sm:block"><span className="block text-base font-bold leading-5">LuisBank</span><span className="block text-xs text-gray-500">Sua conta</span></span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" onClick={() => navigate('/app/notifications')} className="lb-header-icon" aria-label="Notificações"><Bell size={18} /><span className="lb-notif-dot" /></button>
            <Link to="/app/support" className="lb-header-support"><CircleHelp size={17} /><span className="hidden sm:inline">Ajuda</span></Link>
            <button type="button" onClick={() => { logout(); navigate('/login'); }} className="lb-logout-button"><LogOut size={16} /><span className="hidden sm:inline">Sair</span></button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pt-7">
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-7">
          <div className={`${navOpen ? 'block' : 'hidden'} lg:block`}>
            {sidebar}
          </div>
          <main className="min-w-0 space-y-5">
            <div className="lb-app-toolbar flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="lb-label">LuisBank · ambiente seguro</div>
                <div className="mt-1 text-lg font-semibold text-slate-900">Painel da conta</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => navigate('/app/payments')} className="lb-toolbar-primary">Nova transferência</button>
                <button type="button" onClick={() => navigate('/app/analytics')} className="lb-toolbar-secondary hidden sm:inline-flex">Relatórios</button>
              </div>
            </div>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="pix" element={<PixPage />} />
          <Route path="payments" element={<Payments />} />
          <Route path="cards" element={<Cards />} />
          <Route path="loans" element={<Loans />} />
          <Route path="investments" element={<Investments />} />
          <Route path="insurance" element={<Insurance />} />
          <Route path="billing" element={<Billing />} />
          <Route path="pj" element={<PJ />} />
          <Route path="open-banking" element={<OpenBanking />} />
          <Route path="support" element={<Support />} />
          <Route path="security" element={<Security />} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="fraud" element={<Fraud />} />
          <Route path="regulatory" element={<Regulatory />} />
          <Route path="observability" element={<Observability />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="feature-flags" element={<FeatureFlags />} />
          <Route path="utilities" element={<Utilities />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
