import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Flame,
  MapPin,
  Newspaper,
  Rocket,
  Sparkles,
  Swords,
  X,
  ZoomIn,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDateBR } from '../services/api';
import { assetUrl } from '../utils/assets';

const ROADMAP_UPDATES = [
  {
    version: 'BETA 8.0 • NO AR',
    status: 'DISPONÍVEL',
    statusColor: '#10d876',
    statusText: '#05150e',
    title: 'Tokyo Origin & Torre do Destino (24 Heróis & 12 Arenas!)',
    icon: Flame,
    items: [
      '⚔️ JÁ JOGÁVEL — ODA NOBUNAGA & 2× GUARDA DE HONRA (13/6 PV • Mestre Estrategista +1 na zona & Flanqueamento com selo 🔥 FLANQUEADO)!',
      '🏹 TOMOE GOZEN (14 PV • Solo À Distância • Ataque de Oportunidade & Testemunhe Minha Última Batalha) + 12ª Arena CASTELO DE AZUCHI!',
      '🏰 NOVO MODO OFFLINE TORRE DO DESTINO (10, 15 e 20 lutas aleatórias), IA de Defesa 100% justa e Online 24h v8.0.0!',
    ],
  },
  {
    version: 'BETA 7.0 • INCLUSO',
    status: 'COMPLETO',
    statusColor: '#24d1ff',
    statusText: '#04141d',
    title: 'Histórias Americanas (22 Heróis & 11 Arenas)',
    icon: Sparkles,
    items: [
      '⚡ NIKOLA TESLA (14 PV • 2 Bobinas), 🔬 DRA. JILL TRENT & DAISY (Dispositivos), ⚓ ANNIE CHRISTMAS & CHARLIE (+2 ATK) e 💀 FANTOMAS (+2 ATK)!',
      '🗺️ Point Pleasant e McMinnville + Seletor 1-Clique, Modo Melhor de 3 (MD3) Online, barra Organizar Mão e Tutorial/Quiz interativo!',
      '💎 Também inclui Houdini × O Gênio (Beta 6.0) e Mina do Rei Salomão grátis no mesmo instalador!',
    ],
  },
  {
    version: 'BETA 1.0–6.0 • INCLUSO',
    status: 'COMPLETO',
    statusColor: '#f5c542',
    statusText: '#08101a',
    title: 'Houdini × Gênio, Vol. 2, Heorot, Londres & Clássicos (18 Heróis)',
    icon: Swords,
    items: [
      '18 heróis clássicos liberados grátis: Houdini, O Gênio, Aquiles, Bloody Mary, Sun Wukong, Yennenga, Beowulf, Chapeuzinho, Sherlock, Drácula, Homem Invisível, Jekyll & Hyde, Robin Hood, Pé-Grande, Medusa, Rei Arthur, Alice e Sinbad.',
      '9 arenas clássicas com Passagens Secretas (Mina do Rei Salomão & Baskerville), Terreno Elevado (Jardins Suspensos) e Portas Táticas (Heorot).',
      'Total de 720 cartas oficiais em PT-BR no Beta 8.0, todas padronizadas em HD 5:7 com Caixa de Leitura!',
    ],
  },
];

const NEWS_FILTERS = [
  { key: 'ALL', label: 'Todas' },
  { key: 'BETA 9.0', label: 'Beta 9.0 (Em Breve)' },
  { key: 'BETA 8.0', label: 'Beta 8.0' },
  { key: 'BETA 7.0', label: 'Beta 7.0' },
  { key: 'BETA 6.0', label: 'Beta 6.0' },
  { key: 'BETA 5.0', label: 'Beta 5.0' },
];

function matchesFilter(post, filterKey) {
  if (filterKey === 'ALL') return true;
  const tag = String(post.tag || '').toUpperCase();
  if (filterKey === 'BETA 9.0') return tag.includes('9.0') || tag.includes('EM BREVE') || tag.includes('PRÉVIA');
  if (filterKey === 'BETA 8.0') return tag.includes('8.0');
  if (filterKey === 'BETA 7.0') return tag.includes('7.0');
  if (filterKey === 'BETA 6.0') return tag.includes('6.0');
  if (filterKey === 'BETA 5.0') return tag.includes('5.0');
  return tag.includes(filterKey);
}

export default function NewsSection({ posts = [], onOpenPost }) {
  const [filter, setFilter] = useState('ALL');
  const [previewMap, setPreviewMap] = useState(null);

  const filteredPosts = posts.filter((p) => matchesFilter(p, filter));

  return (
    <section id="noticias" className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header" data-reveal="">
          <div>
            <span className="eyebrow" style={{ color: '#f5c542' }}>
              <Newspaper size={13} /> Central de Notícias &amp; Roadmap
            </span>
            <h2 className="comic-title section-heading">NOTÍCIAS &amp; FUTUROS UPDATES</h2>
          </div>

          <Link to="/bugs" className="comic-btn comic-btn-sm comic-btn-white">
            Mural de Bugs &amp; Opiniões <ArrowRight size={15} />
          </Link>
        </div>

        {/* FEATURED UPCOMING EXPANSION PREVIEW — BETA 7.0: AVENTURAS INCRÍVEIS */}
        <div
          className="comic-panel halftone-dark"
          data-reveal="delay-1"
          style={{
            padding: 'clamp(1.5rem, 3.2vw, 2.3rem)',
            marginBottom: '2rem',
            borderColor: 'rgba(36, 209, 255, 0.55)',
            boxShadow: '0 22px 54px -18px rgba(36, 209, 255, 0.3)',
          }}
        >
          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.02fr 0.98fr',
              gap: '2rem',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <span className="comic-tag" style={{ background: 'linear-gradient(135deg, #10d876, #24d1ff)', color: '#050914' }}>
                  <Flame size={13} /> LANÇAMENTO OFICIAL • BETA 7.0 NO AR!
                </span>
                <span className="stat-pill" style={{ color: '#f5c542', borderColor: 'rgba(245, 197, 66, 0.45)' }}>
                  22 HERÓIS • 11 ARENAS • 660 CARTAS PT-BR
                </span>
              </div>

              <h3 className="comic-title" style={{ fontSize: 'clamp(1.95rem, 3.4vw, 2.85rem)', margin: '0 0 0.7rem' }}>
                JÁ DISPONÍVEL — BETA 7.0 HISTÓRIAS AMERICANAS:{' '}
                <span style={{ color: '#c084fc' }}>NIKOLA TESLA</span>,{' '}
                <span style={{ color: '#22d3ee' }}>DRA. JILL TRENT</span>,{' '}
                <span style={{ color: '#f472b6' }}>ANNIE CHRISTMAS</span>{' '}
                <span style={{ color: '#f5c542' }}>&amp;</span>{' '}
                <span style={{ color: '#fbbf24' }}>FANTOMAS!</span>
              </h3>

              <p style={{ margin: '0 0 1rem', color: 'var(--text-soft)', lineHeight: 1.65, fontSize: '0.96rem' }}>
                A maior expansão gratuita da história do <strong style={{ color: '#f5c542' }}>BRMatched</strong> já
                está no ar! O <strong style={{ color: '#10d876' }}>Beta 7.0 — Histórias Americanas</strong> elevou o
                elenco para <strong>22 heróis jogáveis</strong> (<strong>660 cartas</strong> em PT-BR padronizadas em
                HD 5:7!) e inaugurou <strong>2 novas arenas</strong>:{' '}
                <strong style={{ color: '#38bdf8' }}>Point Pleasant</strong> e{' '}
                <strong style={{ color: '#fbbf24' }}>McMinnville</strong>!
              </p>

              <div
                style={{
                  display: 'grid',
                  gap: '0.55rem',
                  marginBottom: '1.15rem',
                  padding: '0.95rem 1.05rem',
                  borderRadius: '12px',
                  background: 'rgba(6, 11, 22, 0.8)',
                  border: '1px solid rgba(36, 209, 255, 0.36)',
                  fontSize: '0.86rem',
                  color: 'var(--text-soft)',
                  lineHeight: 1.52,
                }}
              >
                <div>
                  <strong style={{ color: '#c084fc' }}>⚡ Nikola Tesla (14 PV • À Distância • Mov. 2 — Sobrecarga Elétrica):</strong>{' '}
                  Gerencie <strong>2 Bobinas</strong> (carrega 1 por turno) para disparar sobrecarga adjacente e
                  descarregar energia em cartas devastadoras como <strong>Raio da Morte (Valor 7!)</strong>.
                </div>
                <div>
                  <strong style={{ color: '#22d3ee' }}>🔬 Dra. Jill Trent &amp; Daisy (13/6 PV • Corpo a corpo — Tecnologia de Combate):</strong>{' '}
                  Ative um dispositivo no início do turno (<em>Hypnoray Blaster</em> ou <em>Ultrabiotic Tonic</em>) e
                  aplique seu efeito nos ataques, com invenções como <strong>Difusor de Estase</strong>.
                </div>
                <div>
                  <strong style={{ color: '#f472b6' }}>⚓ Annie Christmas &amp; Charlie (14/8 PV • Charlie À Distância — Colar de Pérolas):</strong>{' '}
                  Ganhe <strong style={{ color: '#f5c542' }}>+2 de ataque</strong> sempre que Annie tiver menos vida que
                  o defensor, usando riscos táticos como <strong>Um Extra de Brinde</strong>!
                </div>
                <div>
                  <strong style={{ color: '#fbbf24' }}>💀 Fantomas (18 PV • Solo • Mov. 3 — O Primeiro Super-Herói):</strong>{' '}
                  Ganhe <strong style={{ color: '#f5c542' }}>+2 de ataque</strong> se ainda não fez Manobra no turno —
                  pressão explosiva com <strong>Raios Oculares Vaporizantes</strong> e{' '}
                  <strong>Um Soco Para Tremer a Terra</strong>!
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
                <Link to="/downloads" className="comic-btn comic-btn-sm comic-btn-emerald">
                  <Rocket size={14} /> Baixar Beta 8.0 Grátis Agora!
                </Link>
                {['2 Bobinas (Tesla)', 'Dispositivos (Jill Trent)', 'Colar de Pérolas (+2)', 'Point Pleasant & McMinnville'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="pill-ghost"
                      style={{ color: '#f4f1ea', borderColor: 'rgba(36, 209, 255, 0.38)' }}
                    >
                      <Sparkles size={12} color="#f5c542" /> {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Beta 7.0: 4 Heroes Showcase (2x2) + 2 New Arenas Showcase (Point Pleasant & McMinnville) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="news-preview-pair">
                {[
                  {
                    name: 'NIKOLA TESLA',
                    subtitle: '14 PV • Sobrecarga Elétrica • Ver Habilidade',
                    image: assetUrl('/images/news/beta7/tesla-preview.jpg?v=700'),
                    lightboxImage: assetUrl('/images/news/beta7/tesla-habilidade.jpg?v=700'),
                    pos: '50% 20%',
                    color: '#c084fc',
                  },
                  {
                    name: 'DRA. JILL TRENT & DAISY',
                    subtitle: '13/6 PV • Tecnologia de Combate • Ver Habilidade',
                    image: assetUrl('/images/news/beta7/jill-trent-preview.jpg?v=700'),
                    lightboxImage: assetUrl('/images/news/beta7/jill-trent-habilidade.jpg?v=700'),
                    pos: '50% 20%',
                    color: '#22d3ee',
                  },
                  {
                    name: 'ANNIE CHRISTMAS',
                    subtitle: '14/8 PV • Colar de Pérolas • Ver Habilidade',
                    image: assetUrl('/images/news/beta7/annie-preview.jpg?v=700'),
                    lightboxImage: assetUrl('/images/news/beta7/annie-habilidade.jpg?v=700'),
                    pos: '50% 18%',
                    color: '#f472b6',
                  },
                  {
                    name: 'FANTOMAS',
                    subtitle: '18 PV • Primeiro Super-Herói • Ver Habilidade',
                    image: assetUrl('/images/news/beta7/fantomas-preview.jpg?v=700'),
                    lightboxImage: assetUrl('/images/news/beta7/fantomas-habilidade.jpg?v=700'),
                    pos: '50% 18%',
                    color: '#fbbf24',
                  },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setPreviewMap({ ...item, image: item.lightboxImage || item.image })}
                    style={{
                      position: 'relative',
                      padding: 0,
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: `1.5px solid ${item.color}99`,
                      background: '#05080f',
                      cursor: 'zoom-in',
                      textAlign: 'left',
                      boxShadow: `0 16px 32px -12px rgba(0,0,0,0.88), 0 0 18px -6px ${item.color}55`,
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 11', overflow: 'hidden', width: '100%' }}>
                      <img
                        src={item.image}
                        alt={`Prévia do Beta 7.0: ${item.name}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: item.pos || 'center top', display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '7px',
                          right: '7px',
                          background: 'rgba(4, 7, 13, 0.88)',
                          color: item.color,
                          border: `1px solid ${item.color}`,
                          borderRadius: '8px',
                          padding: '0.16rem 0.45rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.22rem',
                          fontSize: '0.64rem',
                          fontWeight: 800,
                        }}
                      >
                        <ZoomIn size={11} /> BETA 7.0
                      </span>
                    </div>
                    <div style={{ padding: '0.52rem 0.7rem', background: 'rgba(10, 16, 28, 0.96)' }}>
                      <div className="comic-title" style={{ fontSize: '1.05rem', color: item.color }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* 2 New Arenas Preview Pair: Point Pleasant & McMinnville */}
              <div className="news-preview-pair">
                {[
                  {
                    name: 'POINT PLEASANT (10ª ARENA)',
                    shortName: 'POINT PLEASANT',
                    subtitle: '42 espaços • 7 zonas • Cidade Noturna',
                    badge: '10ª ARENA',
                    image: assetUrl('/images/news/beta7/point-pleasant-preview.jpg?v=700'),
                    color: '#38bdf8',
                  },
                  {
                    name: 'MCMINNVILLE (11ª ARENA)',
                    shortName: 'MCMINNVILLE',
                    subtitle: '42 espaços • 10 zonas • Plantações de Oregon',
                    badge: '11ª ARENA',
                    image: assetUrl('/images/news/beta7/mcminnville-preview.jpg?v=700'),
                    color: '#fbbf24',
                  },
                ].map((arena) => (
                  <button
                    key={arena.name}
                    type="button"
                    onClick={() =>
                      setPreviewMap({
                        name: `${arena.name} — BETA 7.0 NO AR`,
                        subtitle: `${arena.subtitle} • Tabuleiro Oficial Calibrado!`,
                        image: arena.image,
                        color: arena.color,
                      })
                    }
                    style={{
                      position: 'relative',
                      padding: 0,
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: `1.5px solid ${arena.color}99`,
                      background: '#05080f',
                      cursor: 'zoom-in',
                      textAlign: 'left',
                      boxShadow: '0 16px 32px -12px rgba(0,0,0,0.88)',
                      display: 'flex',
                      flexDirection: 'column',
                      width: '100%',
                    }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', width: '100%' }}>
                      <img
                        src={arena.image}
                        alt={`Tabuleiro oficial da arena ${arena.shortName} do Beta 7.0`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '7px',
                          right: '7px',
                          background: 'rgba(4, 7, 13, 0.88)',
                          color: arena.color,
                          border: `1px solid ${arena.color}`,
                          borderRadius: '8px',
                          padding: '0.16rem 0.45rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.22rem',
                          fontSize: '0.64rem',
                          fontWeight: 800,
                        }}
                      >
                        <ZoomIn size={11} /> {arena.badge}
                      </span>
                    </div>
                    <div style={{ padding: '0.52rem 0.7rem', background: 'rgba(10, 16, 28, 0.96)' }}>
                      <div className="comic-title" style={{ fontSize: '1.05rem', color: arena.color }}>
                        {arena.shortName}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                        {arena.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 8 Official Beta 7.0 Card Sneak Peeks (2 per Hero — 5:7 HD!) */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#24d1ff', letterSpacing: '0.08em' }}>
                CARTAS OFICIAIS DO BETA 7.0 — CLIQUE PARA AMPLIAR
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Nikola Tesla • Dra. Jill Trent • Annie Christmas • Fantomas (Artes oficiais em PT-BR!)
              </span>
            </div>
            <div className="news-cards-grid news-cards-grid-beta5">
              {[
                { name: 'NIKOLA TESLA — RAIO DA MORTE', image: assetUrl('/images/news/beta7/card-tesla-1.jpg?v=700'), color: '#c084fc' },
                { name: 'NIKOLA TESLA — TEMPESTADE DE RAIOS', image: assetUrl('/images/news/beta7/card-tesla-2.jpg?v=700'), color: '#c084fc' },
                { name: 'DRA. JILL TRENT — DIFUSOR DE ESTASE', image: assetUrl('/images/news/beta7/card-jill-1.jpg?v=700'), color: '#22d3ee' },
                { name: 'DRA. JILL TRENT — MOCHILA A JATO GIROSCÓPICA', image: assetUrl('/images/news/beta7/card-jill-2.jpg?v=700'), color: '#22d3ee' },
                { name: 'ANNIE CHRISTMAS — UM EXTRA DE BRINDE', image: assetUrl('/images/news/beta7/card-annie-1.jpg?v=700'), color: '#f472b6' },
                { name: 'ANNIE CHRISTMAS — RAINHA DO MISSISSIPPI', image: assetUrl('/images/news/beta7/card-annie-2.jpg?v=700'), color: '#f472b6' },
                { name: 'FANTOMAS — RAIOS OCULARES VAPORIZANTES', image: assetUrl('/images/news/beta7/card-fantomas-1.jpg?v=700'), color: '#fbbf24' },
                { name: 'FANTOMAS — UM SOCO PARA TREMER A TERRA', image: assetUrl('/images/news/beta7/card-fantomas-2.jpg?v=700'), color: '#fbbf24' },
              ].map((card) => (
                <button
                  key={card.name}
                  type="button"
                  onClick={() => setPreviewMap(card)}
                  style={{
                    padding: 0,
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: `1.5px solid ${card.color}77`,
                    background: '#05080f',
                    cursor: 'zoom-in',
                    aspectRatio: '5 / 7',
                    boxShadow: '0 10px 22px -10px rgba(0,0,0,0.85)',
                  }}
                  title={`Ampliar carta: ${card.name}`}
                >
                  <img
                    src={card.image}
                    alt={card.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ROADMAP OF UPCOMING UPDATES */}
        <div
          className="grid-3-col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.3rem', marginBottom: '2.6rem' }}
          data-reveal="delay-2"
        >
          {ROADMAP_UPDATES.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="action-step-card"
                style={{ '--step-color': step.statusColor }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.85rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="comic-tag" style={{ background: step.statusColor, color: step.statusText }}>
                    <Icon size={13} /> {step.status}
                  </span>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                    {step.version}
                  </span>
                </div>

                <h3 className="comic-title" style={{ fontSize: '1.75rem', margin: '0 0 0.7rem' }}>
                  {step.title}
                </h3>

                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                    color: 'var(--text-soft)',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                  }}
                >
                  {step.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* FILTERABLE NEWS & DEVLOG FEED */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.4rem',
          }}
        >
          <div>
            <h3 className="comic-title" style={{ fontSize: '2rem', margin: 0 }}>
              ÚLTIMAS NOTÍCIAS &amp; NOTAS DO CRIADOR
            </h3>
          </div>

          <div className="news-filters-row">
            {NEWS_FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`comic-btn comic-btn-sm ${
                  filter === item.key ? 'comic-btn-yellow' : 'comic-btn-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={filteredPosts.length <= 2 ? 'grid-2-col' : 'grid-3-col'}
          style={{ display: 'grid', gridTemplateColumns: filteredPosts.length <= 2 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: '1.4rem' }}
        >
          {filteredPosts.map((post) => {
            const tagUp = String(post.tag || '').toUpperCase();
            const isBeta9 = tagUp.includes('9.0');
            const isBeta8 = tagUp.includes('8.0');
            const isBeta7 = tagUp.includes('7.0');
            const isBeta6 = tagUp.includes('6.0') || tagUp.includes('EM BREVE') || tagUp.includes('PRÉVIA');
            const isUpcoming = isBeta9 || isBeta8 || isBeta7 || isBeta6 || tagUp.includes('UPDATE') || tagUp.includes('4.0');
            return (
              <article
                key={post.id}
                className="comic-panel comic-panel-hover"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  borderColor: isBeta9 ? 'rgba(16, 185, 129, 0.78)' : (isBeta8 ? 'rgba(239, 68, 68, 0.72)' : (isBeta7 ? 'rgba(16, 216, 118, 0.6)' : (isBeta6 ? 'rgba(168, 85, 247, 0.55)' : (isUpcoming ? 'rgba(245, 197, 66, 0.3)' : undefined)))),
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    className="comic-tag"
                    style={{
                      background: isBeta9 ? 'linear-gradient(135deg, #059669, #dc2626)' : (isBeta8 ? 'linear-gradient(135deg, #ef4444, #f59e0b)' : (isBeta7 ? 'linear-gradient(135deg, #10d876, #24d1ff)' : (isBeta6 ? 'linear-gradient(135deg, #a855f7, #06b6d4)' : (isUpcoming ? '#f5c542' : '#24d1ff')))),
                      color: (isBeta9 || isBeta8) ? '#ffffff' : (isBeta7 ? '#05150e' : (isBeta6 ? '#ffffff' : '#060a11')),
                    }}
                  >
                    {post.tag}
                  </span>
                  <span className="mono" style={{ fontWeight: 700, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    EDIÇÃO #{String(post.issue_number).padStart(2, '0')}
                  </span>
                </div>

                <h4 className="comic-title" style={{ fontSize: '1.65rem', margin: 0, lineHeight: 1.06 }}>
                  {post.title}
                </h4>

                <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--text-soft)', flex: 1, fontSize: '0.93rem' }}>
                  {post.summary}
                </p>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <Calendar size={13} /> {formatDateBR(post.created_at)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenPost?.(post)}
                    className="comic-btn comic-btn-sm comic-btn-yellow"
                  >
                    Ler Notícia
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Preview Map Lightbox */}
      {previewMap && (
        <div
          role="dialog"
          aria-modal="true"
          className="modal-backdrop"
          onClick={() => setPreviewMap(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '980px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.85rem',
            }}
          >
            <div className="lightbox-header">
              <span className="comic-title lightbox-title" style={{ color: previewMap.color }}>
                PRÉVIA: {previewMap.name}
              </span>
              <button
                type="button"
                onClick={() => setPreviewMap(null)}
                className="comic-btn comic-btn-sm comic-btn-yellow"
              >
                <X size={15} /> Fechar
              </button>
            </div>
            <img
              src={previewMap.image}
              alt={previewMap.name}
              style={{
                width: 'auto',
                maxWidth: '100%',
                height: 'auto',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: '16px',
                border: `2px solid ${previewMap.color}`,
                boxShadow: '0 28px 64px rgba(0, 0, 0, 0.92)',
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
