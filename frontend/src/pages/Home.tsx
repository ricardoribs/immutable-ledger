import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Building2,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  CreditCard,
  HandCoins,
  Landmark,
  LockKeyhole,
  Menu,
  QrCode,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import heroImage from '../assets/luisbank-hero.png';
import visaInfiniteSilver from '../assets/cards/visa-infinite-silver.png';
import visaInfiniteBlack from '../assets/cards/visa-infinite-black.png';
import eloNanquimTitanium from '../assets/cards/elo-nanquim-titanium.png';
import eloNanquimRose from '../assets/cards/elo-nanquim-rose.png';
import amexPlatinum from '../assets/cards/amex-platinum.png';

const products = [
  {
    title: 'Conta corrente', description: 'Acompanhe seu saldo e organize sua rotina financeira.', Icon: Landmark,
    offerings: [
      { name: 'Conta corrente', description: 'Saldo, movimentações e dados da conta.' },
      { name: 'Pagamentos e transferências', description: 'Operações pelo painel da conta.' },
    ],
  },
  {
    title: 'Cartões', description: 'Gerencie cartões, limites e informações em um só lugar.', Icon: CreditCard,
    offerings: [
      { name: 'Visa Infinite Silver', description: 'Cartão virtual', image: visaInfiniteSilver },
      { name: 'Visa Infinite Black', description: 'Cartão virtual', image: visaInfiniteBlack },
      { name: 'Elo Nanquim Titanium', description: 'Cartão virtual', image: eloNanquimTitanium },
      { name: 'Elo Nanquim Rose', description: 'Cartão virtual', image: eloNanquimRose },
      { name: 'Amex Platinum', description: 'Cartão virtual', image: amexPlatinum },
    ],
  },
  {
    title: 'Pix', description: 'Faça pagamentos e transferências de forma simples.', Icon: QrCode,
    offerings: [
      { name: 'Chaves Pix', description: 'Cadastre e consulte suas chaves.' },
      { name: 'Transferências e cobranças', description: 'Envie Pix, gere cobranças e QR Codes.' },
      { name: 'Agendamentos e limites', description: 'Configure operações e limites Pix.' },
      { name: 'Devoluções', description: 'Solicite a devolução de uma transação recebida.' },
    ],
  },
  {
    title: 'Empréstimos', description: 'Consulte opções de crédito sujeitas à análise.', Icon: HandCoins,
    offerings: [
      { name: 'Crédito pessoal', description: 'Simule valor e prazo.' },
      { name: 'Crédito consignado', description: 'Disponibilidade sujeita à análise.' },
      { name: 'Financiamento de veículo', description: 'Simule com Tabela Price ou SAC.' },
      { name: 'Crédito imobiliário', description: 'Simule com Tabela Price ou SAC.' },
    ],
  },
  {
    title: 'Investimentos', description: 'Veja e acompanhe seus investimentos pelo painel.', Icon: ChartNoAxesCombined,
    offerings: [
      { name: 'CDB Liquidez', description: 'Liquidez D+0' },
      { name: 'Tesouro Selic', description: 'Liquidez D+1' },
      { name: 'Fundo Renda Fixa', description: 'Liquidez D+3' },
    ],
  },
  {
    title: 'Seguros', description: 'Conheça opções para diferentes momentos da vida.', Icon: ShieldCheck,
    offerings: [
      { name: 'Seguro de vida', description: 'Proteção pessoal' },
      { name: 'Seguro residencial', description: 'Proteção para sua casa' },
      { name: 'Seguro auto', description: 'Proteção para seu veículo' },
      { name: 'Seguro viagem', description: 'Proteção durante viagens' },
    ],
  },
];

const tickerItems = ['Conta digital', 'Pix e pagamentos', 'Cartões', 'Investimentos', 'Segurança e controle'];

const faqs = [
  { question: 'Como faço para acessar minha conta?', answer: 'Selecione “Acessar conta” e entre com seu email ou CPF e senha. Se a autenticação em duas etapas estiver ativa, informe também o código de segurança.' },
  { question: 'Posso abrir uma conta pelo site?', answer: 'Sim. Na tela de acesso, use o formulário “Abra sua conta” e preencha seus dados. A abertura depende da validação cadastral.' },
  { question: 'Como funcionam as opções de crédito?', answer: 'Empréstimos e limites estão sujeitos à análise de crédito, validação cadastral e às condições apresentadas no momento da contratação.' },
  { question: 'Onde encontro ajuda?', answer: 'A Central de apoio reúne os canais de atendimento e orientações para sua conta. Você também pode acessar o suporte depois de entrar no painel.' },
];

export default function Home() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null);
  const openLogin = () => navigate('/login');
  const SelectedProductIcon = selectedProduct?.Icon;

  useEffect(() => {
    if (!selectedProduct) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProduct(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedProduct]);

  return (
    <div className="lb-marketing min-h-screen bg-white text-black">
      <header className="lb-fixed-header">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <a href="#inicio" aria-label="LuisBank, início" className="shrink-0">
            <img src="/luisbank-logo.svg" alt="LuisBank" className="h-11 w-[116px] object-contain sm:h-12 sm:w-[144px] md:h-14 md:w-[164px]" />
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
            <a className="lb-marketing-link" href="#produtos">Produtos</a>
            <a className="lb-marketing-link" href="#conta">Conta digital</a>
            <a className="lb-marketing-link" href="#seguranca">Segurança</a>
            <a className="lb-marketing-link" href="#duvidas">Ajuda</a>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={openLogin} className="lb-button-primary px-3 py-2.5 text-sm md:px-5"><span className="md:hidden">Acessar</span><span className="hidden md:inline">Acessar sua conta</span></button>
            <button
              type="button"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="lb-menu-toggle inline-flex h-11 w-11 items-center justify-center md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-5 pb-5 pt-3 md:hidden">
            <nav aria-label="Navegação móvel" className="mx-auto flex max-w-6xl flex-col gap-1">
              {[
                ['Produtos', '#produtos'], ['Conta digital', '#conta'],
                ['Segurança', '#seguranca'], ['Ajuda', '#duvidas'],
              ].map(([label, href]) => (
                <a key={href} className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-gray-50" href={href} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="inicio">
        <section className="lb-hero-section">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:py-24">
            <div className="lb-fade-up">
              <div className="lb-eyebrow"><span className="lb-eyebrow-dot" /> Banco digital LuisBank</div>
              <h1 className="mt-5 max-w-[12ch] text-[42px] leading-[1.15] md:text-[60px] lg:text-[72px]">
                Sua vida financeira, <span className="lb-highlight inline-block whitespace-nowrap">mais simples.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-gray-700 md:text-lg">
                Conta, pagamentos, cartões e investimentos em um só lugar, com ferramentas para acompanhar suas operações com clareza.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#produtos" className="lb-button-outline px-7 py-3.5 text-base">Conhecer produtos</a>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700">
                {['Acesso digital', 'Controles configuráveis', 'Suporte integrado'].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2"><Check className="text-emerald-700" size={16} />{item}</span>
                ))}
              </div>
            </div>

            <div className="lb-hero-card lb-fade-up lb-fade-delay-2">
              <img src={heroImage} alt="Cliente no escritório do LuisBank" className="lb-hero-photo aspect-[4/3] w-full" />
              <div className="flex flex-wrap items-center justify-between gap-4 px-3 pb-2 pt-5 md:px-4">
                <div>
                  <div className="text-sm font-semibold">Seu banco acompanha você</div>
                  <div className="mt-1 text-sm text-gray-600">Acesse pelo celular ou computador.</div>
                </div>
                <div className="lb-round-icon"><Smartphone size={21} /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="lb-proof-strip" aria-label="Recursos da conta">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-5 py-6 sm:grid-cols-3 md:px-8">
            {[
              { title: 'Dia a dia', detail: 'Conta e pagamentos integrados', Icon: Landmark },
              { title: 'Mais controle', detail: 'Acompanhe cartões e operações', Icon: BadgeCheck },
              { title: 'Acesso protegido', detail: 'Autenticação e monitoramento', Icon: LockKeyhole },
            ].map(({ title, detail, Icon }) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl px-4 py-3">
                <span className="lb-proof-icon"><Icon size={19} /></span>
                <span><span className="block text-sm font-semibold">{title}</span><span className="block text-xs text-gray-600">{detail}</span></span>
              </div>
            ))}
          </div>
        </section>

        <div className="lb-ticker" aria-label="Produtos e serviços LuisBank">
          <div className="lb-marquee-track py-3.5">
            <div className="lb-marquee" aria-hidden="true">
              {[...tickerItems, ...tickerItems].map((item, index) => (
                <span className="lb-marquee-item text-sm font-medium text-white" key={`${item}-${index}`}><span className="lb-ticker-mark" />{item}</span>
              ))}
            </div>
          </div>
        </div>

        <section id="produtos" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="max-w-2xl">
              <div className="lb-eyebrow">Produtos e serviços</div>
              <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Tudo o que você precisa para seguir em frente.</h2>
              <p className="mt-4 text-base leading-7 text-gray-600">Encontre recursos para cuidar da sua conta e organizar seus próximos passos financeiros.</p>
            </div>
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => {
                const { title, description, Icon } = product;
                return (
                <article key={title} className="lb-service-card">
                  <span className="lb-product-icon"><Icon size={22} strokeWidth={1.8} /></span>
                  <h3 className="mt-5 text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
                  <button type="button" onClick={() => setSelectedProduct(product)} aria-haspopup="dialog" className="lb-text-link mt-5">Saiba mais <ArrowRight size={16} /></button>
                </article>
                );
              })}
            </div>
            <p className="mt-5 text-xs text-gray-500">Crédito, limites e produtos sujeitos à análise, validação cadastral e condições aplicáveis.</p>
          </div>
        </section>

        <section id="conta" className="lb-feature-section scroll-mt-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="lb-eyebrow">Conta digital</div>
              <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Uma visão clara da sua rotina financeira.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-gray-700">Consulte informações da conta, organize pagamentos e acompanhe suas movimentações a partir de um painel único.</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-800">
                {['Consulte saldo e movimentações', 'Acesse pagamentos e transferências', 'Gerencie notificações e preferências'].map((item) => (
                  <li key={item} className="flex items-start gap-3"><span className="lb-list-check"><Check size={15} /></span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="lb-product-mockup">
              <div className="flex items-start justify-between gap-4">
                <div><span className="text-xs font-medium text-gray-500">VISÃO GERAL</span><h3 className="mt-1 text-2xl">Sua conta</h3></div>
                <span className="lb-round-icon"><Landmark size={20} /></span>
              </div>
              <div className="mt-7 rounded-2xl bg-gray-50 p-5">
                <span className="text-sm text-gray-500">Saldo disponível</span>
                <div className="mt-2 text-3xl font-bold tracking-tight">R$ ••••••</div>
                <div className="mt-5 flex items-center gap-2 text-sm text-gray-600"><ArrowDownRight size={17} className="text-emerald-700" />Movimentações recentes</div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-100 p-4"><QrCode size={19} /><span className="mt-3 block text-sm font-semibold">Pix</span><span className="text-xs text-gray-500">Transferir ou pagar</span></div>
                <div className="rounded-2xl border border-gray-100 p-4"><CreditCard size={19} /><span className="mt-3 block text-sm font-semibold">Cartões</span><span className="text-xs text-gray-500">Ver seus cartões</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="seguranca" className="lb-security-band scroll-mt-24">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <div className="lb-dark-eyebrow"><ShieldCheck size={15} /> Segurança e controle</div>
              <h2 className="mt-4 text-4xl leading-tight text-white md:text-5xl">Confiança em cada etapa.</h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-white/75">Acompanhe operações com ferramentas de segurança, validação e suporte integradas à experiência da sua conta.</p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { title: 'Autenticação', detail: 'Camadas adicionais de acesso', Icon: LockKeyhole },
                { title: 'Monitoramento', detail: 'Acompanhamento de operações', Icon: ChartNoAxesCombined },
                { title: 'Atendimento', detail: 'Canais de apoio ao cliente', Icon: Building2 },
              ].map(({ title, detail, Icon }) => (
                <div key={title} className="lb-dark-feature-card">
                  <Icon size={22} className="text-[#00f0a0]" />
                  <h3 className="mt-5 text-lg text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="duvidas" className="lb-faq-section scroll-mt-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="lb-eyebrow">Central de ajuda</div>
              <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Dúvidas frequentes.</h2>
              <p className="mt-4 text-base leading-7 text-gray-700">Precisa de ajuda com o acesso ou com sua conta? Consulte as respostas para encontrar orientações.</p>
            </div>
            <div className="lb-faq space-y-0">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="border-b border-black/10 py-5">
                  <summary className="flex items-center justify-between gap-4 text-base font-semibold">
                    {question}<ChevronDown className="lb-faq-plus shrink-0" size={19} />
                  </summary>
                  <p className="max-w-2xl pt-3 pr-8 text-sm leading-6 text-gray-700">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="lb-cta-section">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-14 md:flex-row md:items-center md:px-8 md:py-20">
            <div className="max-w-2xl">
              <div className="lb-eyebrow">LuisBank</div>
              <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Pronto para cuidar da sua vida financeira?</h2>
              <p className="mt-4 text-base leading-7 text-gray-700">Explore os produtos e recursos do LuisBank para organizar sua vida financeira.</p>
            </div>
            <a href="#produtos" className="lb-button-green shrink-0 px-7 py-3.5 text-base">Ver produtos <ArrowRight size={18} /></a>
          </div>
        </section>
      </main>

      {selectedProduct && SelectedProductIcon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5"
          onClick={() => setSelectedProduct(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-details-title"
            className={`relative max-h-[calc(100vh-2.5rem)] w-full ${selectedProduct.title === 'Cartões' ? 'max-w-6xl' : 'max-w-lg'} overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fechar detalhes do produto"
              onClick={() => setSelectedProduct(null)}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
            <span className="lb-product-icon"><SelectedProductIcon size={22} strokeWidth={1.8} /></span>
            <div className="lb-eyebrow mt-5">LuisBank</div>
            <h2 id="product-details-title" className="mt-2 text-3xl">{selectedProduct.title}</h2>
            <h3 className="mt-5 text-sm font-semibold text-gray-500">Opções disponíveis</h3>
            {selectedProduct.title === 'Cartões' ? (
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                {selectedProduct.offerings.map((offering) => (
                  <li key={offering.name} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                    <div className="flex h-40 items-center justify-center bg-gradient-to-b from-[#f0fde8] to-white p-3 sm:h-48">
                      <img src={offering.image} alt={`${offering.name} LuisBank`} className="h-full w-full object-contain" />
                    </div>
                    <div className="p-3 text-center">
                      <span className="block text-sm font-semibold leading-5 text-gray-900">{offering.name}</span>
                      <span className="mt-1 block text-xs text-gray-600">{offering.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {selectedProduct.offerings.map((offering) => (
                  <li key={offering.name} className="rounded-2xl border border-gray-200 p-3">
                    <span className="block text-sm font-semibold text-gray-900">{offering.name}</span>
                    <span className="mt-1 block text-xs leading-5 text-gray-600">{offering.description}</span>
                  </li>
                ))}
              </ul>
            )}
            {selectedProduct.title === 'Investimentos' && (
              <p className="mt-3 text-xs leading-5 text-gray-500">Rentabilidade e disponibilidade dependem das condições vigentes no momento da aplicação.</p>
            )}
            {(selectedProduct.title === 'Empréstimos' || selectedProduct.title === 'Seguros') && (
              <p className="mt-3 text-xs leading-5 text-gray-500">Contratação sujeita à análise, validação cadastral e condições aplicáveis.</p>
            )}
            <button type="button" onClick={() => setSelectedProduct(null)} className="lb-button-primary mt-7 px-6 py-3">
              Entendi
            </button>
          </section>
        </div>
      )}

      <footer className="lb-site-footer">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8 md:py-16">
          <div>
            <img src="/luisbank-logo.svg" alt="LuisBank" className="h-11 w-[140px] object-contain object-left" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-600">Serviços financeiros digitais para acompanhar diferentes momentos da sua vida.</p>
          </div>
          <div className="lb-footer-links"><h3>Produtos</h3><a href="#produtos">Conta e pagamentos</a><a href="#produtos">Cartões</a><a href="#produtos">Investimentos</a></div>
          <div className="lb-footer-links"><h3>Atendimento</h3><a href="#duvidas">Central de ajuda</a><a href="#seguranca">Segurança</a><a href="#conta">Acesso digital</a></div>
          <div className="lb-footer-links"><h3>Legal</h3><a href="/app/compliance">Privacidade e LGPD</a><a href="/app/regulatory">Informações regulatórias</a></div>
        </div>
        <div className="border-t border-gray-100">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-gray-500 md:flex-row md:items-center md:justify-between md:px-8">
            <span>© {new Date().getFullYear()} LuisBank. Todos os direitos reservados.</span>
            <span>Produtos sujeitos a condições e validações aplicáveis.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
