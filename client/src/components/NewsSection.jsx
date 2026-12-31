import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Flame,
  Newspaper,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDateBR } from '../services/api';

const ROADMAP_UPDATES = [
  {
    version: 'BETA 10.0 • EM BREVE',
    status: 'PRÓXIMA EXPANSÃO',
    statusColor: '#a855f7',
    statusText: '#ffffff',
    title: 'Riso & Ruína — Shakespeare, Hamlet, Titânia, As Irmãs Perdidas & Teatro Globe (32 Heróis!)',
    icon: Sparkles,
    items: [
      '🎭 EM BREVE — SHAKESPEARE & 3× ATORES (Pentâmetro Iâmbico de 10 Sílabas!) + 💀 HAMLET & ROSENCRANTZ/GUILDENSTERN (A Questão: Ser ou Não Ser)!',
      '🧚‍♀️ TITÂNIA & OBERON (Magia Feérica com Baralho de 6 Encantos!) + 🧙‍♀️ AS IRMÃS PERDIDAS (3× Bruxas Heroínas, Caldeirão de Ingredientes & 3 Feitiços)!',
      '🏛️ 16ª ARENA TEATRO GLOBE (32 espaços · 10 zonas no palco elizabetano de Londres), alcançando a marca histórica de 32 Heróis e 960 Cartas PT-BR!',
    ],
  },
  {
    version: 'BETA 9.0 • NO AR',
    status: 'DISPONÍVEL AGORA',
    statusColor: '#10b981',
    statusText: '#041a12',
    title: 'PRIMAL — T-Rex, Raptors, Neandertal, Mulher-Lagarto & 3 Arenas (28 Heróis & 15 Arenas!)',
    icon: Flame,
    items: [
      '🦖 JÁ JOGÁVEL — T-REX (27 PV • 1ª Lutadora Grande de 2 espaços • Alcance 2) + 🦎 RAPTORS (3× Heróis • 7 PV cada • Caça em Grupo +1 por adjacente)!',
      '🦴 CHEFE NEANDERTAL & 3× GUERREIROS (8 Armadilhas táticas no mapa) + 🐊 MULHER-LAGARTO & HOMEM-LAGARTO (5 Fichas de Percepção)!',
      '🌋 3 NOVAS ARENAS PRÉ-HISTÓRICAS (15 no total · 840 cartas PT-BR): Recinto do T-Rex, Recinto dos Raptores (Setas de Sentido Único!) e Vale Primitivo + Reconexão Automática Online 24h!',
    ],
  },
];

const NEWS_FILTERS = [
  { key: 'ALL', label: 'Todas' },
  { key: 'BETA 10.0', label: 'Beta 10.0 (Prévia)' },
  { key: 'BETA 9.0', label: 'Beta 9.0 (No Ar)' },
];

function matchesFilter(post, filterKey) {
  if (filterKey === 'ALL') return true;
  const tag = String(post.tag || '').toUpperCase();
  if (filterKey === 'BETA 10.0') return tag.includes('10.0') || tag.includes('EM BREVE') || tag.includes('PRÉVIA');
  if (filterKey === 'BETA 9.0') return tag.includes('9.0');
  return tag.includes(filterKey);
}

export default function NewsSection({ posts = [], onOpenPost }) {
  const [filter, setFilter] = useState('ALL');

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

        {/* ROADMAP: BETA 9.0 (EM BREVE) & BETA 8.0 (NO AR) */}
        <div
          className="grid-2-col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.3rem', marginBottom: '2.6rem' }}
          data-reveal="delay-1"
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
          className={filteredPosts.length <= 1 ? '' : 'grid-2-col'}
          style={{
            display: 'grid',
            gridTemplateColumns: filteredPosts.length <= 1 ? '1fr' : 'repeat(2, 1fr)',
            gap: '1.4rem',
          }}
        >
          {filteredPosts.map((post) => {
            const tagUp = String(post.tag || '').toUpperCase();
            const isBeta10 = tagUp.includes('10.0') || tagUp.includes('EM BREVE') || tagUp.includes('PRÉVIA');
            const isBeta9 = tagUp.includes('9.0');
            return (
              <article
                key={post.id}
                className="comic-panel comic-panel-hover"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  borderColor: isBeta10
                    ? 'rgba(192, 132, 252, 0.8)'
                    : isBeta9
                      ? 'rgba(16, 185, 129, 0.78)'
                      : 'rgba(245, 197, 66, 0.35)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    className="comic-tag"
                    style={{
                      background: isBeta10
                        ? 'linear-gradient(135deg, #9333ea, #d97706)'
                        : isBeta9
                          ? 'linear-gradient(135deg, #059669, #dc2626)'
                          : '#f5c542',
                      color: isBeta10 || isBeta9 ? '#ffffff' : '#060a11',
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
    </section>
  );
}
