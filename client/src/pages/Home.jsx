import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Cpu,
  Dices,
  Download,
  Footprints,
  HardDrive,
  Heart,
  Layers,
  Monitor,
  Search,
  Shield,
  Sparkles,
  Swords,
  Target,
  Users,
  X,
  Zap,
  ZoomIn,
} from 'lucide-react';
import ArenasSection from '../components/ArenasSection';
import Beta10PreviewSection from '../components/Beta10PreviewSection';
import Beta9PreviewSection from '../components/Beta9PreviewSection';
import DonateSection, { PIX_KEY } from '../components/DonateSection';
import LeaderboardSection from '../components/LeaderboardSection';
import NewsSection from '../components/NewsSection';
import OnlineLiveBadge from '../components/OnlineLiveBadge';
import TiltCard from '../components/TiltCard';
import { useAuth } from '../context/AuthContext';
import { FIGHTER_EDITIONS, FIGHTERS } from '../data/fighters';
import { HERO_DECKS } from '../data/heroDecks';
import { getCardSpec } from '../data/cardSpecs';
import { FALLBACK_RELEASES } from '../data/staticData';
import { useScrollReveal } from '../hooks/useReveal';
import { api, formatBytes, formatDateBR, getGitHubIssuesUrl, IS_STATIC_SITE } from '../services/api';
import { assetUrl } from '../utils/assets';

const CARD_TYPES = [
  {
    name: 'ATAQUE',
    color: '#e62429',
    icon: Swords,
    desc: 'Cartas vermelhas com estrela usadas para atacar um alvo dentro do seu alcance tático.',
  },
  {
    name: 'DEFESA',
    color: '#1f8bff',
    icon: Shield,
    desc: 'Cartas azuis com escudo reveladas secretamente para absorver dano e virar o combate.',
  },
  {
    name: 'VERSÁTIL',
    color: '#8b42ff',
    icon: Sparkles,
    desc: 'Cartas roxas flexíveis: podem ser jogadas tanto no Ataque quanto na Defesa (ex: Finta!).',
  },
  {
    name: 'ESTRATAGEMA',
    color: '#f5c542',
    icon: Zap,
    desc: 'Cartas amarelas de ação imediata: cura, reposicionamento, dano direto e combos.',
  },
];

const ACTION_STEPS = [
  {
    num: '01',
    tag: '+1 CARTA & MOVIMENTO',
    title: 'MANOBRAR NA ARENA',
    color: '#24d1ff',
    icon: Compass,
    text: (
      <>
        Compre 1 carta do seu baralho e mova seu Herói e Ajudantes pelos espaços conectados.
        Precisa de alcance extra? Descarte uma carta para ativar o valor de{' '}
        <strong style={{ color: '#f5c542' }}>Reforço (Boost)</strong>!
      </>
    ),
  },
  {
    num: '02',
    tag: 'EFEITO IMEDIATO',
    title: 'JOGAR ESTRATAGEMA',
    color: '#f5c542',
    icon: Zap,
    text: (
      <>
        Ative uma carta amarela de efeito imediato para curar vida, buscar cartas lendárias como{' '}
        <strong style={{ color: '#f5c542' }}>Excalibur</strong>, reposicionar ajudantes ou armar
        emboscadas no tabuleiro.
      </>
    ),
  },
  {
    num: '03',
    tag: 'DUELO SECRETO',
    title: 'ATACAR O OPONENTE',
    color: '#e62429',
    icon: Swords,
    text: (
      <>
        Escolha sua carta de Ataque virada para baixo. O rival responde com uma Defesa secreta.
        Revelem juntos e resolvam{' '}
        <strong style={{ color: '#f5c542' }}>Imediatamente → Durante → Após o Combate</strong>!
      </>
    ),
  },
];

const HERO_SLICE_GROUP_SIZE = 6;

const DUEL_ARENAS = [
  { id: 'recinto_trex', name: 'Recinto do T-Rex', tag: 'Beta 9.0 · 26 espaços', image: assetUrl('/images/beta9/recinto-trex.jpg') },
  { id: 'recinto_raptores', name: 'Recinto dos Raptores', tag: 'Beta 9.0 · Sentido Único', image: assetUrl('/images/beta9/recinto-raptores.jpg') },
  { id: 'vale_primitivo', name: 'Vale Primitivo', tag: 'Beta 9.0 · 31 espaços', image: assetUrl('/images/beta9/vale-primitivo.jpg') },
  { id: 'castelo_azuchi', name: 'Castelo de Azuchi', tag: 'Beta 8.0 · 31 espaços', image: assetUrl('/images/arenas/castelo-azuchi.jpg') },
  { id: 'point_pleasant', name: 'Point Pleasant', tag: 'Beta 7.0 · 42 espaços', image: assetUrl('/images/arenas/point-pleasant.jpg') },
  { id: 'mcminnville', name: 'McMinnville', tag: 'Beta 7.0 · 10 zonas', image: assetUrl('/images/arenas/mcminnville.jpg') },
  { id: 'mina_rei_salomao', name: 'Mina do Rei Salomão', tag: 'Beta 6.0 · 6 Passagens', image: assetUrl('/images/arenas/mina-rei-salomao.jpg') },
  { id: 'jardins_suspensos', name: 'Jardins Suspensos', tag: 'Beta 5.0 · Terreno +1', image: assetUrl('/images/arenas/jardins-suspensos.jpg') },
  { id: 'heorot', name: 'Heorot', tag: 'Beta 4.0 · 5 Portas', image: assetUrl('/images/news/heorot-40-preview.png') },
  { id: 'soho', name: 'Soho', tag: 'Londres · 6 zonas', image: assetUrl('/images/arenas/soho.jpg') },
  { id: 'mansao_baskerville', name: 'Mansão Baskerville', tag: 'Londres · 4 Passagens', image: assetUrl('/images/arenas/mansao-baskerville.jpg') },
  { id: 'sherwood', name: 'Floresta de Sherwood', tag: 'Clássica · 5 zonas', image: assetUrl('/images/arenas/sherwood.jpg') },
  { id: 'yukon', name: 'Yukon', tag: 'Clássica · 5 zonas', image: assetUrl('/images/arenas/yukon.jpg') },
  { id: 'marmoreal', name: 'Marmoreal', tag: 'Clássica · 7 zonas', image: assetUrl('/images/arenas/marmoreal.jpg') },
  { id: 'sarpedon', name: 'Sarpedon', tag: 'Clássica · 7 zonas', image: assetUrl('/images/arenas/sarpedon.jpg') },
];

const HERO_ACCESSORIES = {
  nikolatesla: [
    { name: 'Bobina Carregada (×2)', desc: 'Carrega +1 ao fim do turno; com 2 carregadas ativa Sobrecarga Elétrica.', image: assetUrl('/images/acessorios/tesla-bobina-carregada.png') },
    { name: 'Bobina Descarregada', desc: 'Descarregue 1 ou 2 bobinas nas cartas para efeitos devastadores.', image: assetUrl('/images/acessorios/tesla-bobina-descarregada.png') },
  ],
  jilltrent: [
    { name: 'Disparador de Raios Hipnóticos', desc: 'Ataque com valor menor: revela topo do baralho rival e soma o REFORÇO.', image: assetUrl('/images/acessorios/jill-hypnoray.png') },
    { name: 'Tônico Ultrabiótico', desc: 'Ataque com valor maior: Dra. Jill Trent recupera +1 de vida após o combate.', image: assetUrl('/images/acessorios/jill-tonic.png') },
  ],
  alice: [
    { name: 'Alice Grande (+2 ATK)', desc: 'Adiciona +2 ao valor de todos os ataques da Alice.', image: assetUrl('/images/acessorios/alice-grande.png') },
    { name: 'Alice Pequena (+1 DEF)', desc: 'Adiciona +1 ao valor de todas as defesas da Alice.', image: assetUrl('/images/acessorios/alice-pequena.png') },
  ],
  jekyll: [
    { name: 'Dr. Jekyll', desc: 'Forma controlada: sem dano após Manobra.', image: assetUrl('/images/acessorios/jekyll.png') },
    { name: 'Sr. Hyde', desc: 'Forma brutal: sofre 1 de dano ao manobrar, mas libera combos explosivos.', image: assetUrl('/images/acessorios/hyde.png') },
  ],
  beowulf: [
    { name: 'Medalhão de Fúria (0–3)', desc: 'Ganha +1 Fúria sempre que sofrer dano (até 3) para turbinar suas cartas.', image: assetUrl('/images/acessorios/beowulf-furia.png') },
  ],
  littlered: [
    { name: 'Cesta da Chapeuzinho', desc: 'O topo do descarte ativa o símbolo de combo na Cesta.', image: assetUrl('/images/acessorios/chapeuzinho-cesta.png') },
    { name: 'Coringa', desc: 'Vale como Lobo, Flor ou Lâminas.', image: assetUrl('/images/acessorios/chapeuzinho-coringa.png') },
    { name: 'Lobo', desc: 'Símbolo ofensivo da Cesta.', image: assetUrl('/images/acessorios/chapeuzinho-lobo.png') },
    { name: 'Flor', desc: 'Símbolo de cura e recuperação.', image: assetUrl('/images/acessorios/chapeuzinho-flor.png') },
    { name: 'Lâminas', desc: 'Símbolo de dano direto e precisão.', image: assetUrl('/images/acessorios/chapeuzinho-laminas.png') },
  ],
};

export default function Home() {
  const { user } = useAuth();
  const location = useLocation();
  const [stats, setStats] = useState(null);
  const [posts, setPosts] = useState([]);
  const [heroActiveIdx, setHeroActiveIdx] = useState(24); // T-Rex (Beta 9.0 PRIMAL) spotlight by default
  const [heroPaused, setHeroPaused] = useState(false);
  const [rosterEdition, setRosterEdition] = useState('all');
  const [rosterSearch, setRosterSearch] = useState('');
  const [drawnDuel, setDrawnDuel] = useState(null);
  const [duelBo3, setDuelBo3] = useState(true);
  const [duelCopied, setDuelCopied] = useState(false);

  function rollRandomDuel() {
    if (FIGHTERS.length < 2) return;
    const i1 = Math.floor(Math.random() * FIGHTERS.length);
    let i2 = Math.floor(Math.random() * (FIGHTERS.length - 1));
    if (i2 >= i1) i2 += 1;
    const arena = DUEL_ARENAS[Math.floor(Math.random() * DUEL_ARENAS.length)];
    setDrawnDuel({ p1: FIGHTERS[i1], p2: FIGHTERS[i2], arena });
    setDuelCopied(false);
  }

  function copyDuelSummary() {
    if (!drawnDuel) return;
    const fmt = duelBo3 ? '🏆 Melhor de 3 (MD3)' : '⚔️ Duelo Livre';
    const text = `🎲 Duelo Sorteado no BRMatched (${fmt}): ${drawnDuel.p1.name} × ${drawnDuel.p2.name} · 🗺️ Arena: ${drawnDuel.arena.name} — https://brmatched.github.io`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setDuelCopied(true);
        setTimeout(() => setDuelCopied(false), 2200);
      }).catch(() => {});
    }
  }
  const [selectedFighter, setSelectedFighter] = useState(FIGHTERS[24] || FIGHTERS[0]);
  const [showFullDeck, setShowFullDeck] = useState(false);
  const [activePost, setActivePost] = useState(null);
  const [lightboxState, setLightboxState] = useState(null);
  const [heroTouchStartX, setHeroTouchStartX] = useState(null);
  const [lightboxTouchStartX, setLightboxTouchStartX] = useState(null);
  const [heroPixCopied, setHeroPixCopied] = useState(false);

  function handleHeroCopyPix() {
    navigator.clipboard?.writeText(PIX_KEY).then(() => {
      setHeroPixCopied(true);
      setTimeout(() => setHeroPixCopied(false), 2200);
    });
  }

  function scrollToSupport(e) {
    e.preventDefault();
    const el = document.getElementById('apoiar');
    if (el) {
      el.querySelectorAll('[data-reveal]').forEach((node) => node.classList.add('is-revealed'));
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  useScrollReveal();

  const normalizedSearch = rosterSearch
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  const filteredFighters = useMemo(() => {
    const byEd =
      rosterEdition === 'all'
        ? FIGHTERS
        : FIGHTERS.filter((f) => f.editionKey === rosterEdition);
    if (!normalizedSearch) return byEd;
    return byEd.filter((f) => {
      const hay = [f.name, f.subtitle, f.collection, f.sidekick, f.ability, f.abilityTitle]
        .filter(Boolean)
        .join(' ')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
      if (hay.includes(normalizedSearch)) return true;
      const deck = HERO_DECKS[f.id] || [];
      return deck.some((c) =>
        String(c.label || '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .includes(normalizedSearch)
      );
    });
  }, [rosterEdition, normalizedSearch]);

  const matchedSearchCards = useMemo(() => {
    if (normalizedSearch.length < 2) return [];
    const results = [];
    for (const f of FIGHTERS) {
      const deck = HERO_DECKS[f.id] || [];
      for (let i = 0; i < deck.length; i += 1) {
        const card = deck[i];
        const normLabel = String(card.label || '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();
        if (normLabel.includes(normalizedSearch)) {
          results.push({ fighter: f, card, deck, deckIndex: i });
          if (results.length >= 16) return results;
        }
      }
    }
    return results;
  }, [normalizedSearch]);
  const fullDeck = HERO_DECKS[selectedFighter.id] || [];
  const heroSpotlight = FIGHTERS[heroActiveIdx] || FIGHTERS[6] || FIGHTERS[0];
  const heroGroupStart =
    Math.floor(heroActiveIdx / HERO_SLICE_GROUP_SIZE) * HERO_SLICE_GROUP_SIZE;
  const visibleHeroSlices = FIGHTERS.slice(
    heroGroupStart,
    heroGroupStart + HERO_SLICE_GROUP_SIZE
  );

  function stepHero(delta) {
    setHeroActiveIdx((prev) => (prev + delta + FIGHTERS.length) % FIGHTERS.length);
  }

  useEffect(() => {
    if (heroPaused || activePost || lightboxState) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }
    const timer = setInterval(() => {
      setHeroActiveIdx((prev) => (prev + 1) % FIGHTERS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroPaused, activePost, lightboxState]);

  useEffect(() => {
    api.getStats().then(setStats).catch(() => {});
    api.getPosts().then((res) => setPosts(res.posts || [])).catch(() => {});
  }, []);

  useEffect(() => {
    if (!location.hash) return undefined;
    const targetId = location.hash.replace('#', '');
    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.querySelectorAll('[data-reveal]').forEach((node) => node.classList.add('is-revealed'));
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [location.hash]);

  useEffect(() => {
    if (!activePost && !lightboxState) return undefined;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setActivePost(null);
        setLightboxState(null);
      } else if (lightboxState && e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.cards.length } : null
        );
      } else if (lightboxState && e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.cards.length) % prev.cards.length }
            : null
        );
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePost, lightboxState]);

  const latest = stats?.latestRelease;
  const activeRelease = latest || FALLBACK_RELEASES[0];
  const issuesUrl = getGitHubIssuesUrl();

  function handleQuickDownload() {
    const target = activeRelease;
    if (!target) return;
    window.location.href = api.getDownloadUrl(target);
    setTimeout(() => {
      api.getStats().then(setStats).catch(() => {});
    }, 800);
  }

  function handleSelectHero(fighter, openAll = false, scrollToDossier = false) {
    if (rosterEdition !== 'all' && fighter.editionKey !== rosterEdition) {
      setRosterEdition('all');
    }
    setSelectedFighter(fighter);
    if (openAll) setShowFullDeck(true);
    if (scrollToDossier) {
      setTimeout(() => {
        const el = document.getElementById('ficha-lutador');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 45);
    }
  }

  function handleRosterEditionChange(editionId) {
    setRosterEdition(editionId);
    const matching =
      editionId === 'all'
        ? FIGHTERS
        : FIGHTERS.filter((f) => f.editionKey === editionId);
    if (matching.length > 0 && !matching.some((f) => f.id === selectedFighter.id)) {
      setSelectedFighter(matching[0]);
    }
  }

  function openCardLightbox(cardsList, idx, heroId = selectedFighter?.id) {
    setLightboxState({ cards: cardsList, index: idx, heroId });
  }

  function renderStandardizedCardDesc(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return 'Sem efeito adicional.';
    const segments = clean.split(/(?=(?:INSTANTÂNEO|DURANTE O COMBATE|APÓS O COMBATE):)/g).filter(Boolean);
    return segments.map((seg, sIdx) => {
      const m = seg.match(/^(INSTANTÂNEO:|DURANTE O COMBATE:|APÓS O COMBATE:)\s*([\s\S]*)$/);
      const renderInlineBasket = (txt) =>
        txt.split(/(\[(?:LOBO|FLOR|LÂMINAS|CORINGA)\])/g).map((part, pIdx) =>
          /^\[(?:LOBO|FLOR|LÂMINAS|CORINGA)\]$/.test(part) ? (
            <span key={pIdx} className="site-kw-basket">{part}</span>
          ) : (
            part
          )
        );
      if (m) {
        const kw = m[1];
        const kwCls = kw.startsWith('INSTANT')
          ? 'site-kw-instant'
          : kw.startsWith('DURANTE')
            ? 'site-kw-during'
            : 'site-kw-after';
        return (
          <p key={sIdx} className="site-reader-line">
            <span className={`site-kw ${kwCls}`}>{kw}</span> {renderInlineBasket(m[2].trim())}
          </p>
        );
      }
      return (
        <p key={sIdx} className="site-reader-line">
          {renderInlineBasket(seg.trim())}
        </p>
      );
    });
  }

  return (
    <div>
      {/* ---------- CINEMATIC HERO SECTION ---------- */}
      <section
        className="hero-section"
        style={{ '--hero-glow': heroSpotlight.accentGlow }}
      >
        <div
          className="hero-backdrop"
          aria-hidden="true"
          style={{ backgroundImage: `url(${assetUrl('/images/hero-arena.jpg')})` }}
        />
        <div className="hero-aura" aria-hidden="true" />

        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-eyebrow-row">
                <span className="hero-free-pill">
                  <Monitor size={14} /> 100% GRATUITO • PC WINDOWS
                </span>
                <span className="comic-tag mono" style={{ background: '#f5c542', color: '#08101a' }}>
                  {activeRelease.version} • ONLINE 24H
                </span>
                <span className="pill-ghost">PT-BR • Sistema DBT</span>
              </div>

              <OnlineLiveBadge />

              <div className="hero-logo-wrap">
                <h1 style={{ margin: 0 }}>
                  <img
                    src={assetUrl('/images/brmatched-logo.png')}
                    alt="BRMatched — A Batalha de Mitos"
                    className="hero-logo-img"
                  />
                </h1>
              </div>

              <div className="display-title comic-outline hero-slogan">
                EM BATALHA, NÃO HÁ <span className="hero-title-accent">IGUAIS!</span>
              </div>

              <p className="hero-lead">
                <strong>BRMatched</strong> é um jogo brasileiro{' '}
                <strong style={{ color: '#10d876' }}>100% gratuito para PC Windows</strong> de{' '}
                <strong>Deck-Building com Tabuleiro (Sistema DBT)</strong>, com artes em estilo{' '}
                <em>graphic novel</em> e baralhos assimétricos em português. Jogue agora o{' '}
                <strong>Beta 9.0 — PRIMAL &amp; Torre do Destino</strong> com{' '}
                <strong style={{ color: '#38bdf8' }}>Salas Online 24h</strong>, 28 heróis e 15 arenas!
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  onClick={handleQuickDownload}
                  className="comic-btn comic-btn-lg comic-btn-emerald hero-btn-download"
                >
                  <Download size={23} strokeWidth={2.8} />
                  <span className="hero-btn-download-copy">
                    <span className="hero-btn-download-main">BAIXAR GRÁTIS</span>
                    <span className="hero-btn-download-sub">
                      {activeRelease.version} • Windows PC (x64)
                    </span>
                  </span>
                </button>

                <a href="#lutadores" className="comic-btn comic-btn-white hero-btn-secondary">
                  <Swords size={18} />
                  VER HERÓIS &amp; CARTAS
                </a>
              </div>

              <div className="hero-download-meta">
                <span className="hero-download-meta-item">
                  <CheckCircle2 size={14} color="#10d876" /> Grátis para sempre
                </span>
                <span className="hero-download-meta-sep" aria-hidden="true">•</span>
                <span className="hero-download-meta-item">
                  {activeRelease.platform || 'Windows 10/11 (x64)'}
                </span>
                <span className="hero-download-meta-sep" aria-hidden="true">•</span>
                <span className="hero-download-meta-item mono">
                  {formatBytes(activeRelease.file_size)}
                </span>
                <span className="hero-download-meta-sep" aria-hidden="true">•</span>
                <Link to="/downloads" className="hero-download-meta-link">
                  Notas da versão &amp; guia <ArrowRight size={13} />
                </Link>
              </div>

              {/* LIVE STATS RIBBON */}
              <div className="hero-stats-ribbon">
                <div className="hero-stat-card" style={{ '--stat-color': '#f5c542' }}>
                  <div className="hero-stat-value">{stats ? stats.totalDownloads : '—'}</div>
                  <div className="hero-stat-label">Downloads PC</div>
                </div>
                <div className="hero-stat-card" style={{ '--stat-color': '#24d1ff' }}>
                  <div className="hero-stat-value">28 HERÓIS</div>
                  <div className="hero-stat-label">No Beta 9.0</div>
                </div>
                <div className="hero-stat-card" style={{ '--stat-color': '#10d876' }}>
                  <div className="hero-stat-value">840</div>
                  <div className="hero-stat-label">Cartas PT-BR</div>
                </div>
              </div>

              {/* HERO SUPPORT / PIX CALLOUT STRIP */}
              <div className="hero-support-strip">
                <div className="hero-support-copy">
                  <span className="hero-support-icon" aria-hidden="true">
                    <Heart size={18} fill="currentColor" className="donate-heart-pulse" />
                  </span>
                  <div className="hero-support-text">
                    <div className="hero-support-title">
                      Curtiu o projeto? <span>Apoie o BRMatched via PIX!</span>
                    </div>
                    <div className="hero-support-sub">
                      100% gratuito • ajude a criar novos heróis e manter o Online 24h no ar
                    </div>
                  </div>
                </div>
                <div className="hero-support-actions">
                  <button
                    type="button"
                    onClick={handleHeroCopyPix}
                    className={`comic-btn comic-btn-sm ${heroPixCopied ? 'comic-btn-emerald' : 'comic-btn-yellow'}`}
                  >
                    {heroPixCopied ? <Check size={14} /> : <Copy size={14} />}
                    {heroPixCopied ? 'PIX Copiado!' : 'Copiar PIX'}
                  </button>
                  <a
                    href="#apoiar"
                    onClick={scrollToSupport}
                    className="hero-support-more"
                  >
                    Apoiar <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </div>

            {/* INTERACTIVE 10-HERO COMIC SLASH SHOWCASE */}
            <div
              className="hero-showcase-wrap"
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              onFocus={() => setHeroPaused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setHeroPaused(false);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  stepHero(-1);
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  stepHero(1);
                }
              }}
            >
              <div className="sfx-badge hero-float-badge">
                <Sparkles size={14} /> 28 HERÓIS • BETA 9.0 NO AR!
              </div>

              <div className="hero-slash-frame" style={{ '--active-color': heroSpotlight.color }}>
                <div className="hero-slash-topbar">
                  <div className="hero-slash-meta">
                    <span className="hero-slash-counter">
                      {String(heroActiveIdx + 1).padStart(2, '0')} / {String(FIGHTERS.length).padStart(2, '0')}
                    </span>
                    <span
                      className="hero-slash-collection"
                      style={{
                        borderColor: `${heroSpotlight.color}66`,
                        color: heroSpotlight.color,
                      }}
                    >
                      {heroSpotlight.collection}
                    </span>
                  </div>

                  <div className="hero-slash-nav">
                    <button
                      type="button"
                      className="hero-slash-nav-btn"
                      onClick={() => stepHero(-1)}
                      aria-label="Herói anterior"
                      title="Herói anterior"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="hero-slash-nav-btn"
                      onClick={() => stepHero(1)}
                      aria-label="Próximo herói"
                      title="Próximo herói"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                <div
                  className="hero-slash-deck"
                  role="list"
                  aria-label="Galeria interativa de heróis"
                  onTouchStart={(e) => {
                    setHeroPaused(true);
                    setHeroTouchStartX(e.touches?.[0]?.clientX ?? null);
                  }}
                  onTouchEnd={(e) => {
                    const endX = e.changedTouches?.[0]?.clientX;
                    if (heroTouchStartX != null && endX != null) {
                      const dx = endX - heroTouchStartX;
                      if (Math.abs(dx) > 40) {
                        stepHero(dx < 0 ? 1 : -1);
                      }
                    }
                    setHeroTouchStartX(null);
                    setTimeout(() => setHeroPaused(false), 3500);
                  }}
                >
                  {visibleHeroSlices.map((f, sliceOffset) => {
                    const idx = heroGroupStart + sliceOffset;
                    const isActive = idx === heroActiveIdx;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="listitem"
                        aria-pressed={isActive}
                        className={`hero-slash-slice ${isActive ? 'is-active' : ''}`}
                        style={{ '--slice-color': f.color }}
                        onMouseEnter={() => setHeroActiveIdx(idx)}
                        onClick={() => {
                          if (isActive) {
                            handleSelectHero(f, true, true);
                          } else {
                            setHeroActiveIdx(idx);
                          }
                        }}
                        title={`Explorar ${f.name}`}
                      >
                        <img
                          src={f.image}
                          alt={`Arte oficial de ${f.name} no BRMatched`}
                          style={f.cardPosition ? { objectPosition: f.cardPosition } : undefined}
                        />
                        <div className="hero-slash-overlay">
                          <span className="hero-slash-vertical-name">{f.name}</span>
                          <div className="hero-slash-details">
                            <span
                              className="hero-slash-stat-chip"
                              style={{ borderColor: f.color }}
                            >
                              <span style={{ color: f.color, marginRight: '0.35rem' }}>●</span>
                              HP {f.hp} • MOV {f.move} • {f.range.toUpperCase()}
                            </span>
                            <div
                              className="comic-title hero-slash-name"
                              style={{
                                color: '#f4f1ea',
                                margin: '0.1rem 0 0.25rem',
                                textShadow: '0 3px 12px rgba(0, 0, 0, 0.9)',
                              }}
                            >
                              {f.name}
                            </div>
                            <div
                              style={{
                                fontSize: '0.8rem',
                                color: '#e2e8f0',
                                fontWeight: 700,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                              }}
                            >
                              Clique novamente para ver baralho <ArrowRight size={13} color={f.color} />
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* 16-HERO QUICK-SELECT PORTRAIT STRIP */}
                <div className="hero-slash-roster" role="tablist" aria-label="Selecionar qualquer um dos 28 heróis">
                  {FIGHTERS.map((f, idx) => {
                    const isActive = idx === heroActiveIdx;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`${f.name} (${f.collection})`}
                        title={`${f.name} — ${f.collection}`}
                        className={`hero-slash-thumb ${isActive ? 'is-active' : ''}`}
                        style={{ '--thumb-color': f.color }}
                        onClick={() => setHeroActiveIdx(idx)}
                      >
                        <img
                          src={f.image}
                          alt={f.name}
                          style={f.cardPosition ? { objectPosition: f.cardPosition } : undefined}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="hero-slash-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', minWidth: 0 }}>
                    <Swords size={15} color={heroSpotlight.color} style={{ flexShrink: 0 }} />
                    <span className="hero-slash-footer-text">
                      Em destaque: <strong style={{ color: '#f4f1ea' }}>{heroSpotlight.name}</strong> —{' '}
                      {heroSpotlight.subtitle}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectHero(heroSpotlight, true, true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: heroSpotlight.color,
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: 0,
                      fontSize: '0.82rem',
                      flexShrink: 0,
                    }}
                  >
                    Ver Cartas <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- EDITORIAL MARQUEE RIBBON ---------- */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          <span style={{ color: '#10b981' }}>🦖 BETA 9.0 PRIMAL NO AR • T-REX (2 ESPAÇOS!) • 3× RAPTORS • CHEFE NEANDERTAL • MULHER-LAGARTO</span>
          <span className="marquee-sep" />
          <span style={{ color: '#f5c542' }}>28 HERÓIS JOGÁVEIS • 15 ARENAS ILUSTRADAS • 840 CARTAS PT-BR • ONLINE 24H</span>
          <span className="marquee-sep" />
          <span>EM BATALHA, NÃO HÁ IGUAIS</span>
          <span className="marquee-sep" />
          <span style={{ color: '#10d876' }}>100% GRATUITO PARA WINDOWS PC • BARALHOS ASSIMÉTRICOS DE 30 CARTAS</span>
          <span className="marquee-sep" />
          <span>ARTES OFICIAIS ESTILO GRAPHIC NOVEL</span>
          <span className="marquee-sep" />
          <span style={{ color: '#10b981' }}>🦖 BETA 9.0 PRIMAL NO AR • T-REX (2 ESPAÇOS!) • 3× RAPTORS • CHEFE NEANDERTAL • MULHER-LAGARTO</span>
          <span className="marquee-sep" />
          <span style={{ color: '#f5c542' }}>28 HERÓIS JOGÁVEIS • 15 ARENAS ILUSTRADAS • 840 CARTAS PT-BR • ONLINE 24H</span>
          <span className="marquee-sep" />
          <span>EM BATALHA, NÃO HÁ IGUAIS</span>
        </div>
      </div>

      {/* ---------- BETA 9.0 PRIMAL NO AR + PRÉVIA BETA 10.0 RISO & RUÍNA + NOTÍCIAS ---------- */}
      <Beta9PreviewSection />

      <Beta10PreviewSection />

      <NewsSection posts={posts} onOpenPost={setActivePost} />

      {/* ---------- FIGHTER ROSTER & DYNAMIC DOSSIER ---------- */}
      <section id="lutadores" className="section">
        <div className="container">
          <div className="section-header" data-reveal="">
            <div>
              <span className="eyebrow" style={{ color: '#10b981' }}>
                Catálogo Oficial • Beta 9.0 (28 Heróis Jogáveis)
              </span>
              <h2 className="comic-title section-heading">OS 28 LUTADORES DO BETA 9.0</h2>
            </div>
            <p className="section-subtitle">
              De <strong style={{ color: 'var(--text-main)' }}>Lendas Vol. 1</strong> e{' '}
              <strong style={{ color: '#ef4444' }}>Tokyo Origin</strong> até{' '}
              <strong style={{ color: '#10b981' }}>PRIMAL (Beta 9.0)</strong>: cada um
              dos 28 heróis traz estilo próprio, ajudantes e um baralho completo de{' '}
              <strong style={{ color: 'var(--text-main)' }}>30 cartas oficiais em PT-BR</strong>.
              Selecione qualquer cartão para abrir a ficha tática e o baralho completo.
            </p>
          </div>

          {/* Expansion Filter Bar */}
          <div className="roster-filter-bar" role="tablist" aria-label="Filtrar heróis por expansão" data-reveal="delay-1">
            {FIGHTER_EDITIONS.map((ed) => {
              const active = rosterEdition === ed.id;
              return (
                <button
                  key={ed.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleRosterEditionChange(ed.id)}
                  className={`roster-filter-pill ${active ? 'is-active' : ''} ${ed.highlight ? 'is-highlight' : ''}`}
                >
                  <span>{ed.label}</span>
                  <span className="roster-filter-count">{ed.count}</span>
                </button>
              );
            })}
          </div>

          {/* Fast Hero & Card Search + Random Duel Roller */}
          <div className="roster-search-row" data-reveal="delay-1">
            <div className="roster-search-wrap">
              <Search size={18} className="roster-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={rosterSearch}
                onChange={(e) => setRosterSearch(e.target.value)}
                placeholder="Buscar herói ou carta (ex.: Oda, Tomoe, Tesla, Fantomas, Finta, Excalibur)..."
                aria-label="Buscar herói ou carta"
                className="roster-search-input"
              />
              {rosterSearch && (
                <button
                  type="button"
                  onClick={() => setRosterSearch('')}
                  className="roster-search-clear"
                  aria-label="Limpar busca"
                  title="Limpar busca"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={rollRandomDuel}
              className="comic-btn comic-btn-yellow duel-roller-trigger"
              title="Sortear confronto aleatório entre os 28 Heróis e 15 Arenas"
            >
              <Dices size={18} />
              SORTEAR DUELO
            </button>
          </div>

          {drawnDuel && (
            <div className="duel-roller-card" role="region" aria-label="Duelo sorteado">
              <div className="duel-roller-head">
                <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 800, color: '#facc15', letterSpacing: '0.09em' }}>
                  🎲 DUELO SORTEADO • 28 HERÓIS × 15 ARENAS
                </span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setDuelBo3((v) => !v)}
                    className={`duel-fmt-pill ${duelBo3 ? 'is-md3' : ''}`}
                    title="Alternar formato sugerido"
                  >
                    {duelBo3 ? '🏆 Melhor de 3 (MD3)' : '⚔️ Duelo Livre'}
                  </button>
                  <button type="button" onClick={copyDuelSummary} className="duel-fmt-pill">
                    {duelCopied ? <><Check size={13} /> Copiado!</> : <><Copy size={13} /> Copiar p/ Discord</>}
                  </button>
                  <button type="button" onClick={rollRandomDuel} className="duel-fmt-pill is-roll">
                    <Dices size={13} /> Novo Sorteio
                  </button>
                  <button type="button" onClick={() => setDrawnDuel(null)} className="duel-fmt-pill" aria-label="Fechar sorteador">
                    <X size={13} />
                  </button>
                </div>
              </div>

              <div className="duel-roller-body">
                <button
                  type="button"
                  className="duel-roller-fighter"
                  style={{ '--f-color': drawnDuel.p1.color }}
                  onClick={() => handleSelectHero(drawnDuel.p1, false, true)}
                >
                  <img src={drawnDuel.p1.image} alt={drawnDuel.p1.name} />
                  <div>
                    <span className="mono" style={{ fontSize: '0.68rem', color: drawnDuel.p1.color, fontWeight: 800 }}>JOGADOR 1</span>
                    <strong className="comic-title">{drawnDuel.p1.name}</strong>
                    <small>{drawnDuel.p1.hp} PV · Mov {drawnDuel.p1.move} · {drawnDuel.p1.range}</small>
                  </div>
                </button>

                <div className="duel-roller-vs">
                  <span className="comic-title duel-vs-badge">VS</span>
                  <div className="duel-arena-chip">
                    <img src={drawnDuel.arena.image} alt={drawnDuel.arena.name} />
                    <div>
                      <span className="mono" style={{ fontSize: '0.64rem', color: '#38bdf8', fontWeight: 800 }}>🗺️ ARENA</span>
                      <strong>{drawnDuel.arena.name}</strong>
                      <small>{drawnDuel.arena.tag}</small>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="duel-roller-fighter"
                  style={{ '--f-color': drawnDuel.p2.color }}
                  onClick={() => handleSelectHero(drawnDuel.p2, false, true)}
                >
                  <img src={drawnDuel.p2.image} alt={drawnDuel.p2.name} />
                  <div>
                    <span className="mono" style={{ fontSize: '0.68rem', color: drawnDuel.p2.color, fontWeight: 800 }}>JOGADOR 2</span>
                    <strong className="comic-title">{drawnDuel.p2.name}</strong>
                    <small>{drawnDuel.p2.hp} PV · Mov {drawnDuel.p2.move} · {drawnDuel.p2.range}</small>
                  </div>
                </button>
              </div>
            </div>
          )}

          {matchedSearchCards.length > 0 && (
            <div className="roster-search-results">
              <div className="roster-search-results-head mono">
                <span>
                  CARTAS ENCONTRADAS PARA &ldquo;{rosterSearch.trim().toUpperCase()}&rdquo; ({matchedSearchCards.length})
                </span>
                <span style={{ color: 'var(--text-muted)' }}>Clique na carta para ampliar</span>
              </div>
              <div className="roster-search-cards-grid">
                {matchedSearchCards.map((item) => (
                  <button
                    key={`${item.fighter.id}-${item.card.id}`}
                    type="button"
                    className="roster-search-card-item"
                    style={{ '--card-accent': item.fighter.color }}
                    onClick={() => {
                      handleSelectHero(item.fighter, false, false);
                      openCardLightbox(
                        item.deck.map((c) => ({ name: c.label, image: c.image })),
                        item.deckIndex,
                        item.fighter.id
                      );
                    }}
                    title={`${item.card.label} — ${item.fighter.name}`}
                  >
                    <img src={item.card.image} alt={`${item.card.label} (${item.fighter.name})`} loading="lazy" />
                    <span className="roster-search-card-caption">
                      <strong>{item.card.label}</strong>
                      <small>{item.fighter.name}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Standardized 10-Hero Character Cards Grid */}
          {filteredFighters.length === 0 ? (
            <div className="comic-panel" style={{ padding: '1.6rem', textAlign: 'center', marginBottom: '2.2rem', color: 'var(--text-soft)' }}>
              Nenhum herói ou carta encontrado para <strong>&ldquo;{rosterSearch}&rdquo;</strong>.{' '}
              <button
                type="button"
                onClick={() => {
                  setRosterSearch('');
                  setRosterEdition('all');
                }}
                className="comic-btn comic-btn-sm comic-btn-yellow"
                style={{ marginLeft: '0.6rem' }}
              >
                Mostrar todos os 28 heróis
              </button>
            </div>
          ) : (
          <div className="fighters-grid" style={{ marginBottom: '2.2rem' }} data-reveal="delay-1">
            {filteredFighters.map((fighter) => {
              const active = selectedFighter.id === fighter.id;
              const deckCount = (HERO_DECKS[fighter.id] || []).length || 30;
              return (
                <button
                  key={fighter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectHero(fighter, false, false)}
                  className={`fighter-select-card ${active ? 'selected' : ''}`}
                  style={{ '--f-color': fighter.color, '--f-glow': fighter.accentGlow }}
                >
                  <div className="fighter-select-art">
                    <img
                      src={fighter.image}
                      alt={`Retrato oficial de ${fighter.name}`}
                      style={fighter.cardPosition ? { objectPosition: fighter.cardPosition } : undefined}
                    />
                    <span
                      className={`fighter-select-edition ${fighter.isNewBeta7 || fighter.isNewBeta6 || fighter.isNewBeta5 || fighter.isNewBeta4 ? 'is-beta4' : fighter.isNewBeta3 ? 'is-beta3' : ''}`}
                      title={fighter.collection}
                    >
                      {fighter.editionShort}
                    </span>
                    <span className="fighter-select-hp" title={`Vida Inicial: ${fighter.hp}`}>
                      {fighter.hp}
                    </span>
                  </div>
                  <div className="fighter-select-meta">
                    <div className="fighter-select-name">{fighter.name}</div>
                    <div className="fighter-select-subtitle" title={fighter.subtitle}>
                      {fighter.subtitle}
                    </div>
                    <div className="fighter-select-chips">
                      <span className="fighter-stat-chip">MOV {fighter.move}</span>
                      <span className="fighter-stat-chip">{fighter.range}</span>
                    </div>
                    <div className="fighter-select-footer">
                      <span>{deckCount} cartas</span>
                      <span className="fighter-select-action">
                        {active ? 'Em exibição' : 'Ver ficha →'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          )}

          {/* Dynamic-Aura Fighter Dossier */}
          <div
            id="ficha-lutador"
            key={selectedFighter.id}
            className="fighter-dossier"
            style={{
              '--fighter-color': selectedFighter.color,
              '--fighter-soft': selectedFighter.accentSoft,
              '--fighter-glow': selectedFighter.accentGlow,
            }}
          >
            <div className="dossier-header">
              <div>
                <span
                  className="mono"
                  style={{ fontSize: '0.74rem', fontWeight: 700, color: selectedFighter.color, letterSpacing: '0.1em' }}
                >
                  FICHA TÁTICA • {selectedFighter.collection.toUpperCase()}
                </span>
                <h3 className="comic-title" style={{ fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', margin: '0.2rem 0 0' }}>
                  {selectedFighter.name}{' '}
                  <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>— {selectedFighter.subtitle}</span>
                </h3>
              </div>

              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <span className="stat-pill" style={{ borderColor: 'rgba(230, 57, 70, 0.45)' }}>
                  <Heart size={14} color="#e63946" /> VIDA {selectedFighter.hp}
                </span>
                <span className="stat-pill" style={{ borderColor: 'rgba(36, 209, 255, 0.4)' }}>
                  <Footprints size={14} color="#24d1ff" /> MOV {selectedFighter.move}
                </span>
                <span className="stat-pill" style={{ borderColor: selectedFighter.color }}>
                  <Target size={14} color={selectedFighter.color} /> {selectedFighter.range}
                </span>
              </div>
            </div>

            <div className="dossier-body">
              {/* Left Column: Portrait + Special Ability + Sidekick + Quote */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <div className="dossier-portrait-card">
                  <img
                    src={selectedFighter.image}
                    alt={`Ilustração oficial de ${selectedFighter.name}`}
                    style={
                      selectedFighter.dossierPosition
                        ? { objectPosition: selectedFighter.dossierPosition }
                        : undefined
                    }
                  />
                </div>

                <div
                  style={{
                    padding: '1.2rem 1.3rem',
                    borderRadius: '14px',
                    background: 'rgba(6, 10, 18, 0.78)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      color: selectedFighter.color,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      marginBottom: '0.35rem',
                    }}
                  >
                    HABILIDADE ESPECIAL
                  </div>
                  <div className="comic-title" style={{ fontSize: '1.7rem', marginBottom: '0.45rem' }}>
                    {selectedFighter.abilityTitle}
                  </div>
                  <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--text-soft)', fontSize: '0.94rem' }}>
                    {selectedFighter.abilityText}
                  </p>
                </div>

                <div
                  style={{
                    padding: '0.95rem 1.2rem',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                    AJUDANTE(S) NA ARENA
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                    {selectedFighter.sidekick}
                  </div>
                </div>

                <div className="quote-box">{selectedFighter.quote}</div>
              </div>

              {/* Right Column: 3 Highlight 3D Tilt Cards + Full Deck Toggle */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                  }}
                >
                  <span className="mono" style={{ fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.06em' }}>
                    DESTAQUES DO BARALHO DE {selectedFighter.name}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.74rem',
                      color: 'var(--text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <ZoomIn size={14} color={selectedFighter.color} /> Clique para inspecionar em tela cheia
                  </span>
                </div>

                <div className="dossier-highlight-cards">
                  {selectedFighter.cards.map((c, idx) => (
                    <TiltCard
                      key={c.name}
                      onClick={() => openCardLightbox(selectedFighter.cards, idx, selectedFighter.id)}
                      title={`Ampliar carta ${c.name}`}
                      accentColor={selectedFighter.color}
                    >
                      <img src={c.image} alt={`Carta oficial BRMatched: ${c.name}`} />
                    </TiltCard>
                  ))}
                </div>

                {HERO_ACCESSORIES[selectedFighter.id] && (
                  <div className="dossier-acc-section">
                    <div className="mono dossier-acc-title" style={{ color: selectedFighter.color }}>
                      🧩 ACESSÓRIOS EXCLUSIVOS DE {selectedFighter.name} (clique para ampliar)
                    </div>
                    <div className="dossier-acc-grid">
                      {HERO_ACCESSORIES[selectedFighter.id].map((acc, aIdx) => (
                        <button
                          key={acc.name}
                          type="button"
                          className="dossier-acc-item"
                          onClick={() => openCardLightbox(HERO_ACCESSORIES[selectedFighter.id], aIdx, selectedFighter.id)}
                          title={`${acc.name} — ${acc.desc}`}
                        >
                          <img src={acc.image} alt={acc.name} loading="lazy" />
                          <div className="dossier-acc-info">
                            <strong>{acc.name}</strong>
                            <span>{acc.desc}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginTop: '1.3rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowFullDeck((v) => !v)}
                    className={`comic-btn dossier-deck-toggle ${showFullDeck ? 'comic-btn-dark' : 'comic-btn-yellow'}`}
                    style={{ width: '100%' }}
                  >
                    <Layers size={19} />
                    {showFullDeck
                      ? `OCULTAR BARALHO COMPLETO DE ${selectedFighter.name}`
                      : `EXPLORAR TODAS AS ${fullDeck.length} CARTAS DE ${selectedFighter.name}`}
                  </button>
                </div>
              </div>
            </div>

            {/* EXPANDED COMPLETE DECK GALLERY */}
            {showFullDeck && fullDeck.length > 0 && (
              <div className="dossier-deck-expanded">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.8rem',
                    marginBottom: '1.4rem',
                  }}
                >
                  <div>
                    <span className="eyebrow" style={{ color: selectedFighter.color }}>
                      Carta de Habilidade + Baralho Completo • {fullDeck.length} Cartas
                    </span>
                    <h4 className="comic-title" style={{ fontSize: '2.1rem', margin: '0.25rem 0 0' }}>
                      TODAS AS CARTAS DE {selectedFighter.name} (PT-BR)
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowFullDeck(false)}
                    className="comic-btn comic-btn-sm comic-btn-white"
                  >
                    <X size={15} /> Recolher Galeria
                  </button>
                </div>

                <div className="deck-gallery-grid">
                  {fullDeck.map((card, idx) => (
                    <TiltCard
                      key={card.id}
                      onClick={() =>
                        openCardLightbox(
                          fullDeck.map((fc) => ({
                            id: fc.id,
                            name: fc.label,
                            image: fc.image,
                            isAbility: !!fc.isAbility,
                          })),
                          idx,
                          selectedFighter.id
                        )
                      }
                      title={`Ampliar carta ${card.label}`}
                      accentColor={selectedFighter.color}
                    >
                      <img
                        src={card.image}
                        alt={`Carta oficial de ${selectedFighter.name}: ${card.label}`}
                        loading="lazy"
                      />
                    </TiltCard>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Upcoming Expansion Teaser */}
          <div
            className="comic-panel halftone-dark"
            data-reveal=""
            style={{
              marginTop: '1.6rem',
              padding: '1.25rem 1.6rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
              <span className="comic-tag" style={{ background: '#10d876', color: '#05150e' }}>
                BETA 9.0 NO AR • JÁ DISPONÍVEL!
              </span>
              <span style={{ color: 'var(--text-soft)', fontSize: '0.95rem' }}>
                <strong style={{ color: 'var(--text-main)' }}>Novo no Beta 9.0 — PRIMAL:</strong>{' '}
                T-Rex (1ª Lutadora Grande de 2 espaços · 27 PV · Alcance 2), Matilha de 3 Heróis Raptors, Chefe Neandertal (8 Armadilhas), Mulher-Lagarto (5 Fichas de Percepção) e 3 arenas pré-históricas inéditas!{' '}
                <Link to="/downloads" style={{ color: '#f5c542', fontWeight: 700, textDecoration: 'underline' }}>
                  Baixar Beta 9.0 agora →
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- OFFICIAL ARENAS SHOWCASE ---------- */}
      <ArenasSection />

      {/* ---------- RULES (3 ACTIONS) + CARD ANATOMY ---------- */}
      <section id="regras" className="section halftone-yellow rules-band">
        <div className="container">
          <div style={{ marginBottom: '2.6rem', textAlign: 'center' }} data-reveal="">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              Sistema DBT — Deck-Building com Tabuleiro
            </span>
            <h2 className="comic-title section-heading">2 AÇÕES POR TURNO. INFINITAS ESTRATÉGIAS.</h2>
            <p
              style={{
                maxWidth: '62ch',
                margin: '0.85rem auto 0',
                fontSize: '1.02rem',
                lineHeight: 1.62,
                color: 'var(--text-soft)',
              }}
            >
              No <strong style={{ color: '#f5c542' }}>Sistema DBT</strong> do BRMatched, cada rodada
              combina gestão de mão, leitura de blefes e posicionamento tático em arenas de zonas
              coloridas.
            </p>
          </div>

          {/* 3 Actions */}
          <div
            className="grid-3-col"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.35rem', marginBottom: '2rem' }}
            data-reveal="delay-1"
          >
            {ACTION_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.num}
                  className="action-step-card"
                  style={{ '--step-color': step.color }}
                >
                  <span className="action-step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.85rem' }}>
                    <span
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '9px',
                        background: `${step.color}20`,
                        border: `1px solid ${step.color}66`,
                        color: step.color,
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: step.color }}>
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="comic-title" style={{ fontSize: '1.85rem', margin: '0 0 0.55rem' }}>
                    {step.title}
                  </h3>
                  <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--text-soft)', fontSize: '0.94rem' }}>
                    {step.text}
                  </p>
                </article>
              );
            })}
          </div>

          {/* 4 Card Types Legend */}
          <div className="cards-grid" style={{ marginBottom: '2rem' }} data-reveal="delay-2">
            {CARD_TYPES.map((ct) => {
              const Icon = ct.icon;
              return (
                <div
                  key={ct.name}
                  className="card-type-pill"
                  style={{ '--type-color': ct.color }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.32rem 0.78rem',
                      borderRadius: '8px',
                      background: `${ct.color}22`,
                      color: ct.color,
                      border: `1px solid ${ct.color}66`,
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontStyle: 'italic',
                      fontSize: '1.2rem',
                      letterSpacing: '0.04em',
                      marginBottom: '0.65rem',
                    }}
                  >
                    <Icon size={16} /> {ct.name}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text-soft)' }}>
                    {ct.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Conversion CTA driving visitors to download the PC game */}
          <div
            data-reveal=""
            className="rules-cta-box"
          >
            <div>
              <div className="comic-title" style={{ fontSize: '1.7rem', color: '#f4f1ea', margin: '0 0 0.25rem' }}>
                PRONTO PARA TESTAR ESSAS ESTRATÉGIAS NA ARENA?
              </div>
              <p style={{ margin: 0, color: 'var(--text-soft)', fontSize: '0.94rem' }}>
                Baixe o <strong style={{ color: '#f5c542' }}>BRMatched Beta 9.0 — PRIMAL</strong> grátis para
                Windows PC e jogue com os 28 heróis, 15 arenas oficiais (incl. Recinto do T-Rex, Recinto dos Raptores e Vale Primitivo), Modo Torre do Destino e Salas Online 24h!
              </p>
            </div>
            {latest ? (
              <button
                type="button"
                onClick={handleQuickDownload}
                className="comic-btn comic-btn-emerald"
              >
                <Download size={19} strokeWidth={2.75} />
                BAIXAR E TESTAR NO PC
              </button>
            ) : (
              <Link to="/downloads" className="comic-btn comic-btn-emerald">
                <Download size={19} strokeWidth={2.75} />
                BAIXAR E TESTAR NO PC
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ---------- DOWNLOAD SPOTLIGHT + WINDOWS REQUIREMENTS ---------- */}
      <section className="section">
        <div className="container">
          <div
            className="comic-panel halftone-cyan"
            data-reveal=""
            style={{ padding: 'clamp(1.6rem, 3.5vw, 2.8rem)' }}
          >
            <div
              className="grid-2-col"
              style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '2.2rem', alignItems: 'center' }}
            >
              <div>
                <span className="eyebrow" style={{ color: '#10d876' }}>
                  <Monitor size={13} /> Download Oficial Windows PC
                </span>
                <h2 className="comic-title section-heading" style={{ marginBottom: '0.85rem' }}>
                  BAIXE O BRMATCHED AGORA!
                </h2>
                <p style={{ fontSize: '1.03rem', lineHeight: 1.65, color: 'var(--text-soft)', margin: '0 0 1.6rem' }}>
                  {latest
                    ? `Versão atual: ${latest.version} — "${latest.title}". Todos os 28 heróis jogáveis (incluindo T-Rex, Raptors, Chefe Neandertal, Mulher-Lagarto, Oda Nobunaga e Tomoe Gozen), 15 arenas, Torre do Destino e Salas Online 24h prontos para Windows 10 e 11.`
                    : 'Baixe a build mais recente do BRMatched para Windows PC com atualizações diretas pelo portal.'}
                </p>

                <div className="download-spotlight-actions">
                  {latest ? (
                    <button
                      type="button"
                      onClick={handleQuickDownload}
                      className="comic-btn comic-btn-lg comic-btn-emerald"
                    >
                      <Download size={21} strokeWidth={2.75} />
                      BAIXAR {latest.version} ({formatBytes(latest.file_size)})
                    </button>
                  ) : null}
                  <Link to="/downloads" className="comic-btn comic-btn-white">
                    TODAS AS VERSÕES &amp; PATCH NOTES
                  </Link>
                </div>

                {/* Safe Install / SmartScreen Reassurance Box */}
                <div
                  style={{
                    marginTop: '1.25rem',
                    padding: '0.95rem 1.15rem',
                    borderRadius: '12px',
                    background: 'rgba(16, 216, 118, 0.08)',
                    border: '1px solid rgba(16, 216, 118, 0.3)',
                    fontSize: '0.85rem',
                    lineHeight: 1.55,
                    color: 'var(--text-soft)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      color: '#10d876',
                      fontWeight: 800,
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Shield size={16} /> INSTALAÇÃO SEGURA • CÓDIGO ABERTO (GPL-3.0)
                  </div>
                  Se o Windows mostrar a tela azul de <em>"Fornecedor desconhecido"</em>, clique em{' '}
                  <strong style={{ color: '#f4f1ea' }}>Mais informações → Executar assim mesmo</strong>. Isso
                  acontece em jogos indie brasileiros enquanto a assinatura oficial (SignPath Foundation) é
                  liberada.{' '}
                  <a
                    href="https://github.com/brmatched/brmatched-game"
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#24d1ff', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    Confira o código no GitHub →
                  </a>
                </div>
              </div>

              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: '14px',
                  background: 'rgba(6, 10, 18, 0.78)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <h3 className="comic-title" style={{ fontSize: '1.65rem', margin: '0 0 1.1rem', color: '#f5c542' }}>
                  REQUISITOS DO PC (WINDOWS)
                </h3>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    color: 'var(--text-soft)',
                    fontSize: '0.94rem',
                  }}
                >
                  <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'center', fontWeight: 600 }}>
                    <Monitor size={18} color="#24d1ff" style={{ flexShrink: 0 }} />
                    <span>SO: Windows 10 ou Windows 11 (64-bit)</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'center', fontWeight: 600 }}>
                    <Cpu size={18} color="#24d1ff" style={{ flexShrink: 0 }} />
                    <span>CPU: Intel Core i3 / AMD Ryzen 3 ou superior</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'center', fontWeight: 600 }}>
                    <HardDrive size={18} color="#24d1ff" style={{ flexShrink: 0 }} />
                    <span>Memória: 4 GB RAM • 500 MB livres em disco</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'center', fontWeight: 600 }}>
                    <CheckCircle2 size={18} color="#10d876" style={{ flexShrink: 0 }} />
                    <span>Integridade verificada com hash SHA-256 oficial</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- RANKING COMUNITÁRIO AO VIVO (ONLINE 24H) ---------- */}
      <LeaderboardSection />

      {/* ---------- DONATE / APOIE VIA PIX ---------- */}
      <DonateSection />

      {/* ---------- FULL-SIZE CARD LIGHTBOX ---------- */}
      {lightboxState && lightboxState.cards[lightboxState.index] && (() => {
        const activeCard = lightboxState.cards[lightboxState.index];
        const cardSpec = getCardSpec(lightboxState.heroId, activeCard);
        const typeMetaMap = {
          ATAQUE: { label: 'ATAQUE', cls: 'atk', icon: '⚔️' },
          DEFESA: { label: 'DEFESA', cls: 'def', icon: '🛡️' },
          VERSATIL: { label: 'VERSÁTIL', cls: 'ver', icon: '⚔️🛡️' },
          ESQUEMA: { label: 'ESQUEMA', cls: 'sch', icon: '⚡' },
          HABILIDADE: { label: 'HABILIDADE ESPECIAL', cls: 'ability', icon: '⭐' },
        };
        const tMeta = cardSpec ? (typeMetaMap[cardSpec.type] || typeMetaMap.VERSATIL) : null;
        return (
          <div
            role="dialog"
            aria-modal="true"
            className="modal-backdrop"
            onClick={() => setLightboxState(null)}
          >
            <div
              className="modal-content card-lightbox-modal"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => setLightboxTouchStartX(e.touches?.[0]?.clientX ?? null)}
              onTouchEnd={(e) => {
                const endX = e.changedTouches?.[0]?.clientX;
                if (lightboxTouchStartX != null && endX != null && lightboxState.cards.length > 1) {
                  const dx = endX - lightboxTouchStartX;
                  if (Math.abs(dx) > 40) {
                    setLightboxState((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              dx < 0
                                ? (prev.index + 1) % prev.cards.length
                                : (prev.index - 1 + prev.cards.length) % prev.cards.length,
                          }
                        : null
                    );
                  }
                }
                setLightboxTouchStartX(null);
              }}
            >
              <div className="card-lightbox-stage">
                <img
                  src={activeCard.image}
                  alt={`Carta ampliada: ${activeCard.name}`}
                  className="card-lightbox-img"
                />

                {cardSpec && (
                  <div className="site-card-reader-box">
                    <div className="site-reader-head">
                      <span className={`site-reader-type site-type-${tMeta.cls}`}>{tMeta.label}</span>
                      <div className="site-reader-title">{cardSpec.title}</div>
                    </div>

                    {cardSpec.type === 'HABILIDADE' ? (
                      <div className="site-reader-stats">
                        <span className="site-reader-stat">❤️ Vida <b>{cardSpec.hp}</b></span>
                        <span className="site-reader-stat">👣 Mov <b>{cardSpec.move}</b></span>
                        <span className="site-reader-stat">🎯 {cardSpec.range}</span>
                      </div>
                    ) : (
                      <div className="site-reader-stats">
                        <span className="site-reader-stat">
                          {cardSpec.type === 'ESQUEMA' ? '⚡ Esquema' : <b>{tMeta.icon} {cardSpec.val}</b>}
                        </span>
                        <span className="site-reader-stat">⚡ Reforço <b>+{cardSpec.boost}</b></span>
                        <span className="site-reader-stat">👤 {cardSpec.who}</span>
                        {cardSpec.count > 0 && (
                          <span className="site-reader-stat">📚 ×{cardSpec.count}</span>
                        )}
                      </div>
                    )}

                    <div className="site-reader-desc">
                      {renderStandardizedCardDesc(cardSpec.desc)}
                    </div>

                    {cardSpec.type === 'HABILIDADE' && cardSpec.sidekick && (
                      <div className="site-reader-sub">
                        🛡️ Ajudante: <b>{cardSpec.sidekick}</b>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {lightboxState.cards.length > 1 && (
                  <button
                    type="button"
                    aria-label="Carta anterior"
                    className="comic-btn comic-btn-sm comic-btn-white"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? { ...prev, index: (prev.index - 1 + prev.cards.length) % prev.cards.length }
                          : null
                      )
                    }
                  >
                    <ChevronLeft size={17} /> Anterior
                  </button>
                )}

                <span className="stat-pill">
                  {lightboxState.index + 1} / {lightboxState.cards.length}
                </span>

                {lightboxState.cards.length > 1 && (
                  <button
                    type="button"
                    aria-label="Próxima carta"
                    className="comic-btn comic-btn-sm comic-btn-white"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.cards.length } : null
                      )
                    }
                  >
                    Próxima <ChevronRight size={17} />
                  </button>
                )}

                <button
                  type="button"
                  aria-label="Fechar"
                  className="comic-btn comic-btn-sm comic-btn-yellow"
                  onClick={() => setLightboxState(null)}
                >
                  <X size={15} /> Fechar
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ---------- DEVLOG READER MODAL ---------- */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          className="modal-backdrop"
          onClick={() => setActivePost(null)}
        >
          <div
            className="comic-panel modal-content devlog-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="devlog-modal-header">
              <span className="comic-tag" style={{ background: '#f5c542', color: '#08101a' }}>
                {activePost.tag} • EDIÇÃO #{String(activePost.issue_number).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Fechar"
                className="comic-btn comic-btn-sm comic-btn-magenta"
                onClick={() => setActivePost(null)}
              >
                <X size={15} /> Fechar
              </button>
            </div>
            <h3 className="comic-title" style={{ fontSize: '2.3rem', margin: '0 0 0.7rem', color: '#f5c542' }}>
              {activePost.title}
            </h3>
            <p className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Por {activePost.author} • {formatDateBR(activePost.created_at)}
            </p>
            <p style={{ fontSize: '1.03rem', lineHeight: 1.78, whiteSpace: 'pre-line', margin: 0, color: 'var(--text-soft)' }}>
              {activePost.content}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
