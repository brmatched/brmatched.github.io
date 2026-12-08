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
    version: 'BETA 5.0 • NO AR',
    status: 'DISPONÍVEL',
    statusColor: '#10d876',
    statusText: '#05150e',
    title: 'Batalha das Lendas Vol. 2 (16 Heróis & 8 Arenas!)',
    icon: Rocket,
    items: [
      'JÁ JOGÁVEL: Aquiles & Pátroclo, Bloody Mary, Sun Wukong & 3 Clones e Yennenga & 2 Arqueiras — 120 novas cartas em PT-BR!',
      'NOVA ARENA: Jardins Suspensos da Babilônia com Terreno Elevado (+1 de ataque incancelável seguindo as setas douradas!).',
      'Disponível agora no Solo vs IA, 1v1 Local e Salas Online 24h v5.0!',
    ],
  },
  {
    version: 'BETA 4.0 • INCLUSO',
    status: 'COMPLETO',
    statusColor: '#f5c542',
    statusText: '#08101a',
    title: 'Beowulf vs Chapeuzinho + Salas Online 24h',
    icon: Flame,
    items: [
      'Beowulf (com Wiglaf e pontos de Fúria) e Chapeuzinho Vermelho (com Caçador e mecânica da Cesta) — 60 cartas em PT-BR!',
      'Arena Heorot (Salão de Hidromel) com 5 Portas Táticas fecháveis que bloqueiam movimento e dividem zonas!',
      '🌐 Salas Online 24h com código de 6 dígitos, chat, revanche e privacidade total das cartas na mão!',
    ],
  },
  {
    version: 'BETA 3.0 & CLÁSSICOS',
    status: 'COMPLETO',
    statusColor: '#24d1ff',
    statusText: '#05121d',
    title: 'Londres Meia-Noite + Lendas Vol. 1',
    icon: Swords,
    items: [
      'Todos os 16 heróis já desbloqueados grátis: Aquiles, Bloody Mary, Sun Wukong, Yennenga, Beowulf, Chapeuzinho, Sherlock, Drácula, Homem Invisível, Jekyll & Hyde, Robin Hood, Pé-Grande, Medusa, Rei Arthur, Alice e Sinbad.',
      '8 arenas ilustradas gratuitas: Jardins Suspensos, Heorot, Soho, Mansão Baskerville, Sherwood, Yukon, Marmoreal e Sarpedon.',
      '480 cartas oficiais em PT-BR com efeitos visuais e trilhas sonoras exclusivas.',
    ],
  },
];

const NEWS_FILTERS = [
  { key: 'ALL', label: 'Todas' },
  { key: 'FUTURO UPDATE', label: 'Beta 5.0 & Updates' },
  { key: 'BETA 3.0', label: 'Lançamentos' },
  { key: 'ARTE', label: 'Arte & Bastidores' },
];

function matchesFilter(post, filterKey) {
  if (filterKey === 'ALL') return true;
  const tag = String(post.tag || '').toUpperCase();
  if (filterKey === 'FUTURO UPDATE') {
    return tag.includes('5.0') || tag.includes('4.0') || tag.includes('EM BREVE') || tag.includes('UPDATE') || tag.includes('FUTURO') || tag.includes('ROADMAP') || tag.includes('NOTÍCIA');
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

        {/* FEATURED UPCOMING EXPANSION PREVIEW */}
        <div
          className="comic-panel halftone-dark"
          data-reveal="delay-1"
          style={{
            padding: 'clamp(1.5rem, 3.2vw, 2.3rem)',
            marginBottom: '2rem',
            borderColor: 'rgba(245, 197, 66, 0.32)',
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
                <span className="comic-tag" style={{ background: '#10d876', color: '#05150e' }}>
                  <Rocket size={13} /> BETA 5.0 NO AR • DISPONÍVEL AGORA!
                </span>
                <span className="stat-pill" style={{ color: '#f5c542', borderColor: 'rgba(245, 197, 66, 0.45)' }}>
                  16 HERÓIS • 8 ARENAS • 480 CARTAS PT-BR
                </span>
              </div>

              <h3 className="comic-title" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)', margin: '0 0 0.7rem' }}>
                BETA 5.0 DISPONÍVEL AGORA:{' '}
                <span style={{ color: '#f5c542' }}>AQUILES, BLOODY MARY, SUN WUKONG &amp; YENNENGA!</span>
              </h3>

              <p style={{ margin: '0 0 1rem', color: 'var(--text-soft)', lineHeight: 1.65, fontSize: '0.97rem' }}>
                A nova expansão gratuita do <strong style={{ color: '#10d876' }}>BRMatched</strong> já está{' '}
                <strong style={{ color: '#f5c542' }}>liberada para download no Windows PC e Online 24h</strong>! São{' '}
                <strong style={{ color: '#f5c542' }}>4 novos heróis lendários</strong> (120 novas cartas em PT-BR),
                elevando o elenco para <strong>16 heróis</strong>, junto da 8ª arena ilustrada:{' '}
                <strong style={{ color: '#24d1ff' }}>Jardins Suspensos da Babilônia</strong> com a mecânica inédita de{' '}
                <strong style={{ color: '#fbbf24' }}>Terreno Elevado (+1 ATK incancelável)</strong>!
              </p>

              <div
                style={{
                  display: 'grid',
                  gap: '0.5rem',
                  marginBottom: '1.15rem',
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  background: 'rgba(6, 11, 22, 0.72)',
                  border: '1px solid rgba(168, 85, 247, 0.35)',
                  fontSize: '0.86rem',
                  color: 'var(--text-soft)',
                  lineHeight: 1.5,
                }}
              >
                <div><strong style={{ color: '#f5c542' }}>⚔️ Aquiles &amp; Pátroclo (18/6 PV):</strong> Quando Pátroclo cai, Aquiles entra em Fúria (+2 ATK incancelável e compra 1 carta ao vencer combates).</div>
                <div><strong style={{ color: '#ef4444' }}>🪞 Bloody Mary (16 PV • Solo):</strong> Começar o turno com exatamente 3 cartas concede +1 ação (3 ações!) e ativa combos explosivos na 3ª ação.</div>
                <div><strong style={{ color: '#fb923c' }}>🐒 Sun Wukong &amp; 3 Clones (17 PV):</strong> Começa sem Clones e pode sofrer 1 de dano no início do turno para invocar Clones adjacentes; qualquer carta pode ser jogada por eles!</div>
                <div><strong style={{ color: '#22c55e' }}>🏹 Yennenga &amp; 2 Arqueiras (15/2 PV • Distância):</strong> Redireciona qualquer dano sofrido para Arqueiras na mesma zona e encadeia Ataques Bônus!</div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
                <Link to="/downloads" className="comic-btn comic-btn-sm comic-btn-emerald">
                  <Rocket size={14} /> Baixar Beta 5.0 Agora
                </Link>
                {['16 Heróis • 480 Cartas', 'Terreno Elevado (+1 ATK)', 'Ataques Bônus em Cadeia', 'Solo, 1v1 Local & Online 24h'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="pill-ghost"
                      style={{ color: '#f4f1ea', borderColor: 'rgba(16, 216, 118, 0.38)' }}
                    >
                      <Sparkles size={12} color="#f5c542" /> {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Beta 5.0 Heroes (4) + Jardins Suspensos Showcase */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="news-preview-pair">
                {[
                  {
                    name: 'AQUILES & PÁTROCLO',
                    subtitle: '18/6 PV • Fúria (+2 ATK) • Beta 5.0',
                    image: assetUrl('/images/fighter-aquiles.jpg?v=501'),
                    pos: '54% 24%',
                    color: '#f5c542',
                  },
                  {
                    name: 'BLOODY MARY',
                    subtitle: '16 PV • 3 Cartas = +1 Ação • Beta 5.0',
                    image: assetUrl('/images/fighter-bloodymary.jpg?v=501'),
                    pos: '47% 20%',
                    color: '#ef4444',
                  },
                  {
                    name: 'SUN WUKONG',
                    subtitle: '17 PV • 3 Clones & Formas • Beta 5.0',
                    image: assetUrl('/images/fighter-sunwukong.jpg?v=501'),
                    pos: '58% 22%',
                    color: '#fb923c',
                  },
                  {
                    name: 'YENNENGA',
                    subtitle: '15 PV • 2 Arqueiras (Escudo) • Beta 5.0',
                    image: assetUrl('/images/fighter-yennenga.jpg?v=501'),
                    pos: '36% 22%',
                    color: '#22c55e',
                  },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setPreviewMap(item)}
                    style={{
                      position: 'relative',
                      padding: 0,
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: `1.5px solid ${item.color}88`,
                      background: '#05080f',
                      cursor: 'zoom-in',
                      textAlign: 'left',
                      boxShadow: '0 16px 32px -12px rgba(0,0,0,0.85)',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', width: '100%' }}>
                      <img
                        src={item.image}
                        alt={`Arte oficial do Beta 5.0: ${item.name}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: item.pos || 'center top', display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          background: 'rgba(4, 7, 13, 0.85)',
                          color: item.color,
                          border: `1px solid ${item.color}`,
                          borderRadius: '8px',
                          padding: '0.2rem 0.45rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                        }}
                      >
                        <ZoomIn size={12} /> 5.0
                      </span>
                    </div>
                    <div style={{ padding: '0.6rem 0.72rem', background: 'rgba(10, 16, 28, 0.96)' }}>
                      <div className="comic-title" style={{ fontSize: '1.05rem', color: item.color }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Arena Jardins Suspensos Preview Banner */}
              <button
                type="button"
                onClick={() =>
                  setPreviewMap({
                    name: 'JARDINS SUSPENSOS DA BABILÔNIA (BETA 5.0)',
                    subtitle: '33 Espaços • 8 Zonas • Nova Mecânica: Terreno Elevado (+1 ATK)!',
                    image: assetUrl('/images/news/beta5/jardins-suspensos-preview.jpg'),
                    color: '#fbbf24',
                  })
                }
                style={{
                  position: 'relative',
                  padding: 0,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(251, 191, 36, 0.6)',
                  background: '#05080f',
                  cursor: 'zoom-in',
                  textAlign: 'left',
                  boxShadow: '0 16px 32px -12px rgba(0,0,0,0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 7', overflow: 'hidden', width: '100%' }}>
                  <img
                    src={assetUrl('/images/news/beta5/jardins-suspensos-preview.jpg')}
                    alt="Prévia da Arena Jardins Suspensos da Babilônia do Beta 5.0"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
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
                      padding: '0.2rem 0.5rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                    }}
                  >
                    <ZoomIn size={12} /> NOVA ARENA 5.0
                  </span>
                </div>
                <div style={{ padding: '0.6rem 0.85rem', background: 'rgba(10, 16, 28, 0.96)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div className="comic-title" style={{ fontSize: '1.12rem', color: '#fbbf24' }}>
                    JARDINS SUSPENSOS (JÁ NO AR!)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    33 Espaços • Terreno Elevado (+1 ATK)
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* 8 Official Beta 5.0 Card Sneak Peeks (2 per new hero) */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#f5c542', letterSpacing: '0.08em' }}>
                DESTAQUES DAS CARTAS OFICIAIS DO BETA 5.0 — CLIQUE PARA AMPLIAR
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Aquiles • Bloody Mary • Sun Wukong • Yennenga
              </span>
            </div>
            <div className="news-cards-grid news-cards-grid-beta5">
              {[
                { name: 'AQUILES — SOB O ELMO DE AQUILES', image: assetUrl('/images/news/beta5/card-aquiles-1.jpg'), color: '#f5c542' },
                { name: 'AQUILES — TESTE DE FRAQUEZA', image: assetUrl('/images/news/beta5/card-aquiles-2.jpg'), color: '#f5c542' },
                { name: 'BLOODY MARY — RÉQUIEM SANGRENTO', image: assetUrl('/images/news/beta5/card-mary-1.jpg'), color: '#ef4444' },
                { name: 'BLOODY MARY — DIGA TRÊS VEZES', image: assetUrl('/images/news/beta5/card-mary-2.jpg'), color: '#ef4444' },
                { name: 'SUN WUKONG — FORMA DE BOI', image: assetUrl('/images/news/beta5/card-wukong-1.jpg'), color: '#fb923c' },
                { name: 'SUN WUKONG — COTA DE MALHA DOURADA', image: assetUrl('/images/news/beta5/card-wukong-2.jpg'), color: '#fb923c' },
                { name: 'YENNENGA — CHUVA DE FLECHAS', image: assetUrl('/images/news/beta5/card-yennenga-1.jpg'), color: '#22c55e' },
                { name: 'YENNENGA — CARGA DO GARANHÃO', image: assetUrl('/images/news/beta5/card-yennenga-2.jpg'), color: '#22c55e' },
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
                    style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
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
            const isUpcoming = String(post.tag || '').toUpperCase().includes('UPDATE') || String(post.tag || '').toUpperCase().includes('4.0');
            return (
              <article
                key={post.id}
                className="comic-panel comic-panel-hover"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  borderColor: isUpcoming ? 'rgba(245, 197, 66, 0.3)' : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    className="comic-tag"
                    style={{
                      background: isUpcoming ? '#f5c542' : '#24d1ff',
                      color: '#060a11',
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
