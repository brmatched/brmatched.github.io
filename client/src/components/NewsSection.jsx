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
import { formatDateBR, getGitHubIssuesUrl, IS_STATIC_SITE } from '../services/api';
import { assetUrl } from '../utils/assets';

const ROADMAP_UPDATES = [
  {
    version: 'BETA 6.0 • PRÓXIMO',
    status: 'EM BREVE',
    statusColor: '#a855f7',
    statusText: '#ffffff',
    title: 'Houdini × O Gênio (18 Heróis & 9 Arenas!)',
    icon: Sparkles,
    items: [
      '🎩 HOUDINI & BESS (14/5 PV • Artista da Fuga): Ao Reforçar uma Manobra, coloque Houdini em qualquer espaço do mapa!',
      '🧞‍♂️ O GÊNIO (16 PV • Poder Infinito): Descarte 1 carta no início do turno para ganhar +1 ação e ativar combos de Três Desejos!',
      '💎 NOVA ARENA (9ª): Mina do Rei Salomão — caverna ancestral repleta de tesouros e Passagens Secretas!',
    ],
  },
  {
    version: 'BETA 5.0 • NO AR',
    status: 'DISPONÍVEL',
    statusColor: '#10d876',
    statusText: '#05150e',
    title: 'Batalha das Lendas Vol. 2 (16 Heróis & Online 24h)',
    icon: Rocket,
    items: [
      'JÁ JOGÁVEL: Aquiles & Pátroclo, Bloody Mary, Sun Wukong & 3 Clones e Yennenga & 2 Arqueiras + Jardins Suspensos (Terreno Elevado +1 ATK)!',
      'ONLINE 24H TURBINADO: Salas Públicas em 1 clique, Revanche instantânea, Emotes táticos na arena e Relógio de Turno (Livre / 60s / 90s)!',
      'NOVO NÍVEL IA MESTRE + Modo Histórico Pós-Partida, FX completos nos 16 heróis e clima animado nas 8 arenas!',
    ],
  },
  {
    version: 'BETA 1.0–4.0 • INCLUSO',
    status: 'COMPLETO',
    statusColor: '#f5c542',
    statusText: '#08101a',
    title: 'Heorot, Londres Meia-Noite & Clássicos',
    icon: Swords,
    items: [
      '12 heróis já desbloqueados grátis: Beowulf, Chapeuzinho, Sherlock, Drácula, Homem Invisível, Jekyll & Hyde, Robin Hood, Pé-Grande, Medusa, Rei Arthur, Alice e Sinbad.',
      '7 arenas clássicas com Portas Táticas (Heorot), Passagens Secretas (Baskerville) e Névoa (Soho).',
      '480 cartas oficiais em PT-BR (subindo para 540 no Beta 6.0!) com trilhas sonoras e dublagens exclusivas.',
    ],
  },
];

const NEWS_FILTERS = [
  { key: 'ALL', label: 'Todas' },
  { key: 'FUTURO UPDATE', label: 'Beta 6.0 & Updates' },
  { key: 'BETA 3.0', label: 'Lançamentos' },
  { key: 'ARTE', label: 'Arte & Bastidores' },
];

function matchesFilter(post, filterKey) {
  if (filterKey === 'ALL') return true;
  const tag = String(post.tag || '').toUpperCase();
  if (filterKey === 'FUTURO UPDATE') {
    return tag.includes('6.0') || tag.includes('5.0') || tag.includes('4.0') || tag.includes('EM BREVE') || tag.includes('PRÉVIA') || tag.includes('UPDATE') || tag.includes('FUTURO') || tag.includes('ROADMAP') || tag.includes('NOTÍCIA');
  }
  if (filterKey === 'BETA 3.0') {
    return tag.includes('BETA') || tag.includes('PATCH') || tag.includes('ANÚNCIO') || tag.includes('LANÇAMENTO');
  }
  return tag.includes(filterKey);
}

export default function NewsSection({ posts = [], onOpenPost }) {
  const [filter, setFilter] = useState('ALL');
  const [previewMap, setPreviewMap] = useState(null);
  const issuesUrl = getGitHubIssuesUrl();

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

          {!IS_STATIC_SITE ? (
            <Link to="/dashboard?tab=community" className="comic-btn comic-btn-sm comic-btn-white">
              Mural de Bugs &amp; Ideias <ArrowRight size={15} />
            </Link>
          ) : issuesUrl ? (
            <a
              href={issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="comic-btn comic-btn-sm comic-btn-white"
            >
              Sugerir Próximo Herói / Ideia <ArrowRight size={15} />
            </a>
          ) : null}
        </div>

        {/* FEATURED UPCOMING EXPANSION PREVIEW — BETA 6.0: HOUDINI × O GÊNIO */}
        <div
          className="comic-panel halftone-dark"
          data-reveal="delay-1"
          style={{
            padding: 'clamp(1.5rem, 3.2vw, 2.3rem)',
            marginBottom: '2rem',
            borderColor: 'rgba(168, 85, 247, 0.5)',
            boxShadow: '0 22px 54px -18px rgba(168, 85, 247, 0.35)',
          }}
        >
          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 0.95fr',
              gap: '2rem',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <span className="comic-tag" style={{ background: 'linear-gradient(135deg, #a855f7, #06b6d4)', color: '#ffffff' }}>
                  <Sparkles size={13} /> PRÉVIA OFICIAL • BETA 6.0 EM BREVE!
                </span>
                <span className="stat-pill" style={{ color: '#f5c542', borderColor: 'rgba(245, 197, 66, 0.45)' }}>
                  18 HERÓIS • 9 ARENAS • 540 CARTAS PT-BR
                </span>
              </div>

              <h3 className="comic-title" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.95rem)', margin: '0 0 0.7rem' }}>
                PRÓXIMA EXPANSÃO — BETA 6.0:{' '}
                <span style={{ color: '#c084fc' }}>HOUDINI</span>{' '}
                <span style={{ color: '#f5c542' }}>×</span>{' '}
                <span style={{ color: '#22d3ee' }}>O GÊNIO!</span>
              </h3>

              <p style={{ margin: '0 0 1rem', color: 'var(--text-soft)', lineHeight: 1.65, fontSize: '0.97rem' }}>
                O ilusionismo encontra a magia cósmica na próxima grande expansão gratuita do{' '}
                <strong style={{ color: '#f5c542' }}>BRMatched</strong>! O{' '}
                <strong style={{ color: '#c084fc' }}>Beta 6.0 — Houdini vs. O Gênio</strong> está em produção e vai
                elevar o elenco para <strong>18 heróis jogáveis</strong> (<strong>540 cartas</strong> em PT-BR),
                inaugurando também a 9ª arena ilustrada:{' '}
                <strong style={{ color: '#fbbf24' }}>Mina do Rei Salomão</strong> com{' '}
                <strong style={{ color: '#22d3ee' }}>Passagens Secretas</strong>!
              </p>

              <div
                style={{
                  display: 'grid',
                  gap: '0.58rem',
                  marginBottom: '1.15rem',
                  padding: '0.95rem 1.05rem',
                  borderRadius: '12px',
                  background: 'rgba(6, 11, 22, 0.78)',
                  border: '1px solid rgba(168, 85, 247, 0.42)',
                  fontSize: '0.88rem',
                  color: 'var(--text-soft)',
                  lineHeight: 1.55,
                }}
              >
                <div>
                  <strong style={{ color: '#c084fc' }}>🎩 Houdini &amp; Bess (14/5 PV • Corpo a corpo • Mov. 2 — Artista da Fuga):</strong>{' '}
                  Quando realizar a ação de Manobra e usar <strong>REFORÇO</strong>, você pode colocar Houdini em{' '}
                  <strong style={{ color: '#f5c542' }}>qualquer espaço do tabuleiro</strong> em vez de movê-lo — além
                  de combos de duplo reforço com <strong>A Grande Revelação</strong> e ações extras com{' '}
                  <strong>E a Bela Bess!</strong>
                </div>
                <div>
                  <strong style={{ color: '#22d3ee' }}>🧞‍♂️ O Gênio (16 PV • Solo • À Distância • Mov. 3 — Poder Infinito):</strong>{' '}
                  No início do seu turno, pode <strong>descartar 1 carta para ganhar +1 ação</strong> — com a carta
                  icônica <strong style={{ color: '#f5c542' }}>Três Desejos</strong> (+1 ação e escolha: <em>Compre 5 cartas</em>,{' '}
                  <em>seus valores são 4 inalteráveis no turno</em> ou <em>cada oponente descarta 2 cartas</em>!).
                </div>
                <div>
                  <strong style={{ color: '#fbbf24' }}>💎 Nova Arena — Mina do Rei Salomão:</strong>{' '}
                  Câmaras de tesouro ancestral interligadas por <strong>Passagens Secretas</strong> para fugas
                  cinematográficas e emboscadas de alto risco!
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
                <Link to="/downloads" className="comic-btn comic-btn-sm comic-btn-emerald">
                  <Rocket size={14} /> Baixar Beta 5.0 Atual
                </Link>
                {['Artista da Fuga', 'Poder Infinito (+1 Ação)', 'Três Desejos', 'Mina do Rei Salomão'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="pill-ghost"
                      style={{ color: '#f4f1ea', borderColor: 'rgba(168, 85, 247, 0.42)' }}
                    >
                      <Sparkles size={12} color="#f5c542" /> {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Beta 6.0 Heroes (Houdini & O Gênio — Official Card Art!) + Mina do Rei Salomão Showcase */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="news-preview-pair">
                {[
                  {
                    name: 'HOUDINI & BESS',
                    subtitle: '14/5 PV • Artista da Fuga • Clique p/ Habilidade',
                    image: assetUrl('/images/news/beta6/houdini-preview.jpg?v=604'),
                    lightboxImage: assetUrl('/images/news/beta6/houdini-habilidade.jpg?v=604'),
                    pos: '50% 25%',
                    color: '#c084fc',
                  },
                  {
                    name: 'O GÊNIO',
                    subtitle: '16 PV • Poder Infinito • Clique p/ Habilidade',
                    image: assetUrl('/images/news/beta6/genio-preview.jpg?v=604'),
                    lightboxImage: assetUrl('/images/news/beta6/genio-habilidade.jpg?v=604'),
                    pos: '50% 22%',
                    color: '#22d3ee',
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
                    <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', width: '100%' }}>
                      <img
                        src={item.image}
                        alt={`Prévia do Beta 6.0: ${item.name}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: item.pos || 'center top', display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          background: 'rgba(4, 7, 13, 0.88)',
                          color: item.color,
                          border: `1px solid ${item.color}`,
                          borderRadius: '8px',
                          padding: '0.2rem 0.5rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.68rem',
                          fontWeight: 800,
                        }}
                      >
                        <ZoomIn size={12} /> BETA 6.0
                      </span>
                    </div>
                    <div style={{ padding: '0.65rem 0.78rem', background: 'rgba(10, 16, 28, 0.96)' }}>
                      <div className="comic-title" style={{ fontSize: '1.12rem', color: item.color }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Arena Mina do Rei Salomão Preview Banner */}
              <button
                type="button"
                onClick={() =>
                  setPreviewMap({
                    name: 'MINA DO REI SALOMÃO (PRÉVIA BETA 6.0)',
                    subtitle: '9ª Arena Oficial • Passagens Secretas • Arte Oficial do Tabuleiro!',
                    image: assetUrl('/images/news/beta6/mina-salomao-preview.jpg?v=603'),
                    color: '#fbbf24',
                  })
                }
                style={{
                  position: 'relative',
                  padding: 0,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(251, 191, 36, 0.65)',
                  background: '#05080f',
                  cursor: 'zoom-in',
                  textAlign: 'left',
                  boxShadow: '0 16px 32px -12px rgba(0,0,0,0.88)',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', width: '100%' }}>
                  <img
                    src={assetUrl('/images/news/beta6/mina-salomao-preview.jpg?v=603')}
                    alt="Tabuleiro oficial da Arena Mina do Rei Salomão do Beta 6.0"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(4, 7, 13, 0.88)',
                      color: '#fbbf24',
                      border: '1px solid #fbbf24',
                      borderRadius: '8px',
                      padding: '0.2rem 0.55rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                    }}
                  >
                    <ZoomIn size={12} /> 9ª ARENA • TABULEIRO OFICIAL
                  </span>
                </div>
                <div style={{ padding: '0.62rem 0.85rem', background: 'rgba(10, 16, 28, 0.96)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div className="comic-title" style={{ fontSize: '1.14rem', color: '#fbbf24' }}>
                    MINA DO REI SALOMÃO (PRÉVIA 6.0)
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Passagens Secretas • Clique para ampliar o tabuleiro
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* 8 Official Beta 6.0 Card Sneak Peeks (4 Houdini + 4 O Gênio) */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#c084fc', letterSpacing: '0.08em' }}>
                PRÉVIA DAS CARTAS OFICIAIS DO BETA 6.0 — CLIQUE PARA AMPLIAR
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Houdini &amp; Bess • O Gênio (Artes oficiais em PT-BR!)
              </span>
            </div>
            <div className="news-cards-grid news-cards-grid-beta5">
              {[
                { name: 'HOUDINI — A GRANDE FUGA', image: assetUrl('/images/news/beta6/card-houdini-1.jpg?v=604'), color: '#c084fc' },
                { name: 'HOUDINI — A GRANDE REVELAÇÃO', image: assetUrl('/images/news/beta6/card-houdini-2.jpg?v=604'), color: '#c084fc' },
                { name: 'HOUDINI — ATO DE DESAPARECIMENTO', image: assetUrl('/images/news/beta6/card-houdini-3.jpg?v=604'), color: '#c084fc' },
                { name: 'BESS — E A BELA BESS!', image: assetUrl('/images/news/beta6/card-houdini-4.jpg?v=604'), color: '#f5c542' },
                { name: 'O GÊNIO — TRÊS DESEJOS', image: assetUrl('/images/news/beta6/card-genio-1.jpg?v=604'), color: '#22d3ee' },
                { name: 'O GÊNIO — EU ESTOU LIVRE', image: assetUrl('/images/news/beta6/card-genio-2.jpg?v=604'), color: '#22d3ee' },
                { name: 'O GÊNIO — EU TE CONCEDO... A MORTE', image: assetUrl('/images/news/beta6/card-genio-3.jpg?v=604'), color: '#22d3ee' },
                { name: 'O GÊNIO — ISSO NÃO É TRUQUE DE SALÃO', image: assetUrl('/images/news/beta6/card-genio-4.jpg?v=604'), color: '#22d3ee' },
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
          className="grid-3-col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.4rem' }}
        >
          {filteredPosts.map((post) => {
            const tagUp = String(post.tag || '').toUpperCase();
            const isBeta6 = tagUp.includes('6.0') || tagUp.includes('EM BREVE') || tagUp.includes('PRÉVIA');
            const isUpcoming = isBeta6 || tagUp.includes('UPDATE') || tagUp.includes('4.0');
            return (
              <article
                key={post.id}
                className="comic-panel comic-panel-hover"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  borderColor: isBeta6 ? 'rgba(168, 85, 247, 0.55)' : (isUpcoming ? 'rgba(245, 197, 66, 0.3)' : undefined),
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    className="comic-tag"
                    style={{
                      background: isBeta6 ? 'linear-gradient(135deg, #a855f7, #06b6d4)' : (isUpcoming ? '#f5c542' : '#24d1ff'),
                      color: isBeta6 ? '#ffffff' : '#060a11',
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
