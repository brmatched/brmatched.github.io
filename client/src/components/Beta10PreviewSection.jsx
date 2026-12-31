import { useState } from 'react';
import { BookOpen, Crown, Flame, MapPin, Shield, Sparkles, Swords, Wand2, X, ZoomIn } from 'lucide-react';
import { assetUrl } from '../utils/assets';

const RISO_RUINA_HEROES = [
  {
    id: 'shakespeare',
    name: 'SHAKESPEARE',
    subtitle: 'Pentâmetro Iâmbico • 3× Atores no Palco',
    badge: 'CORPO A CORPO • 13 PV • MOV. 2 • LINHA DE 10 SÍLABAS',
    accent: '#f59e0b',
    sidekicks: '3× Atores (1 PV cada • Corpo a Corpo • 3 artes exclusivas)',
    passiveTitle: 'PENTÂMETRO IÂMBICO (CONCLUSÃO COM 10 SÍLABAS EXATAS)',
    passive:
      'Após atacar ou defender, adicione sua carta à sua Linha de Verso! Quando a linha somar 10 ou mais sílabas, descarte-a — e se fechar EXATAMENTE 10 sílabas, dispare o poderoso efeito de CONCLUSÃO da última carta!',
    icon: assetUrl('/images/beta10/shakespeare-icon.jpg'),
    promoImg: assetUrl('/images/beta10/shakespeare-promo.jpg?v=1001'),
    promoPos: '50% 20%',
    extraIcons: [
      { img: assetUrl('/images/beta10/ator1-icon.jpg'), label: 'Ator 1' },
      { img: assetUrl('/images/beta10/ator2-icon.jpg'), label: 'Ator 2' },
      { img: assetUrl('/images/beta10/ator3-icon.jpg'), label: 'Ator 3' },
    ],
    cards: [
      {
        title: 'Meu Reino Por Um Cavalo',
        meta: 'Ataque 5 (6 sílabas) • Conclusão: +2 Ações!',
        img: assetUrl('/images/beta10/card-shakespeare-cavalo.jpg'),
      },
      {
        title: 'Até Tu, Brutus?',
        meta: 'Versátil 3 (4 sílabas) • +1 por aliado adjacente',
        img: assetUrl('/images/beta10/card-shakespeare-brutus.jpg'),
      },
      {
        title: 'Horror',
        meta: 'Ataque 4 (2 sílabas) • Escala com Horrores na linha',
        img: assetUrl('/images/beta10/card-shakespeare-horror.jpg'),
      },
    ],
  },
  {
    id: 'hamlet',
    name: 'HAMLET',
    subtitle: 'Príncipe da Dinamarca • Dilema Trágico',
    badge: 'CORPO A CORPO • 15 PV • MOV. 2 • SER OU NÃO SER',
    accent: '#ef4444',
    sidekicks: 'Rosencrantz & Guildenstern (6 PV • Corpo a Corpo)',
    passiveTitle: 'A QUESTÃO: SER (+1 COMPRA) OU NÃO SER (+2 ATK)',
    passive:
      'No início do turno, escolha SER (compre +1 carta extra ao manobrar) ou NÃO SER (cause 2 de dano a um aliado para somar +2 ao valor de TODOS os ataques de Hamlet neste turno)!',
    icon: assetUrl('/images/beta10/hamlet-icon.jpg'),
    promoImg: assetUrl('/images/beta10/hamlet-promo.jpg?v=1001'),
    promoPos: '50% 20%',
    extraIcons: [
      { img: assetUrl('/images/beta10/rosencrantz-icon.jpg'), label: 'Rosencrantz & Guildenstern' },
    ],
    cards: [
      {
        title: 'Sangue Exige Sangue',
        meta: 'Versátil 2 • Dano extra se sofreu dano no turno',
        img: assetUrl('/images/beta10/card-hamlet-sangue.jpg'),
      },
      {
        title: 'A Peça É a Chave',
        meta: 'Versátil 3 • Descarte rival + Cura pelo Reforço',
        img: assetUrl('/images/beta10/card-hamlet-peca.jpg'),
      },
      {
        title: 'O Fantasma',
        meta: 'Esquema • Cura 2 PV ou Teleporte na zona +1 Ação',
        img: assetUrl('/images/beta10/card-hamlet-fantasma.jpg'),
      },
    ],
  },
  {
    id: 'titania',
    name: 'TITÂNIA',
    subtitle: 'Rainha das Fadas • 6 Encantos Feéricos',
    badge: 'À DISTÂNCIA • 12 PV • MOV. 2 • MAGIA FEÉRICA',
    accent: '#c084fc',
    sidekicks: 'Oberon, Rei das Fadas (6 PV • Corpo a Corpo)',
    passiveTitle: 'MAGIA FEÉRICA (BARALHO EXCLUSIVO DE 6 ENCANTOS)',
    passive:
      'No início do seu turno, se não houver um Encanto ativo, revele o topo do seu Baralho de Encantos! O efeito místico permanece ativo continuamente — ou pode ser consumido pelas cartas para explosões táticas!',
    icon: assetUrl('/images/beta10/titania-icon.jpg'),
    promoImg: assetUrl('/images/beta10/titania-promo.jpg?v=1001'),
    promoPos: '50% 18%',
    extraIcons: [
      { img: assetUrl('/images/beta10/oberon-icon.jpg'), label: 'Oberon (6 PV)' },
    ],
    cards: [
      {
        title: 'Rainha das Fadas',
        meta: 'Ataque 2 • +1 por Encanto descartado',
        img: assetUrl('/images/beta10/card-titania-rainha.jpg'),
      },
      {
        title: 'Apenas um Sonho',
        meta: 'Defesa 0 • Anula efeito/valor e devolve carta rival!',
        img: assetUrl('/images/beta10/card-titania-sonho.jpg'),
      },
      {
        title: 'Encontro ao Luar',
        meta: 'Ataque 5 (Oberon) • Teleporta ao lado de Titânia',
        img: assetUrl('/images/beta10/card-titania-luar.jpg'),
      },
    ],
  },
  {
    id: 'irmas_perdidas',
    name: 'AS IRMÃS PERDIDAS',
    subtitle: '3 Bruxas Heroínas • Caldeirão & Feitiços',
    badge: '3× HERÓIS • 6 PV CADA • CORPO A CORPO • CALDEIRÃO',
    accent: '#10b981',
    sidekicks: 'Todas as 3 Irmãs (Cinza, Preta e Vermelha) são Heróis!',
    passiveTitle: 'POÇÃO BORBULHANTE (CALDEIRÃO DE INGREDIENTES & 3 FEITIÇOS)',
    passive:
      'Suas cartas jogadas entram no Caldeirão acumulando ingredientes (🐍 Cobra, 🐦‍⬛ Corvo e 🦇 Morcego)! Após qualquer ataque, misture os ingredientes do Caldeirão para conjurar 1 dos 3 Feitiços ancestrais!',
    icon: assetUrl('/images/beta10/irma-cinza-icon.jpg'),
    promoImg: assetUrl('/images/beta10/irmas-promo.jpg?v=1001'),
    promoPos: '50% 20%',
    extraIcons: [
      { img: assetUrl('/images/beta10/irma-preta-icon.jpg'), label: 'Irmã Preta' },
      { img: assetUrl('/images/beta10/irma-vermelha-icon.jpg'), label: 'Irmã Vermelha' },
    ],
    cards: [
      {
        title: 'Duplo, Duplo',
        meta: 'Ataque 3 • +1 por ingrediente distinto no Caldeirão',
        img: assetUrl('/images/beta10/card-irmas-duplo.jpg'),
      },
      {
        title: 'Arda, Fogo, Ferva, Caldeirão',
        meta: 'Versátil 3 • Resgata carta do descarte ao Caldeirão',
        img: assetUrl('/images/beta10/card-irmas-caldeirao.jpg'),
      },
      {
        title: 'Algo Maligno Se Aproxima',
        meta: 'Esquema • Conjura 2 Feitiços seguidos sem esvaziar!',
        img: assetUrl('/images/beta10/card-irmas-maligno.jpg'),
      },
    ],
  },
];

const RISO_RUINA_MECHANICS = [
  {
    badge: 'MECÂNICA #1 • SHAKESPEARE',
    title: 'Pentâmetro Iâmbico (10 Sílabas)',
    color: '#f59e0b',
    text: 'Cada carta de combate possui contagem oficial de sílabas (2, 4 ou 6) e entra na Linha de Verso. Feche exatamente 10 sílabas para disparar bônus épicos como +2 Ações, cura ou dano direto!',
  },
  {
    badge: 'MECÂNICA #2 • HAMLET',
    title: 'A Questão: Ser ou Não Ser',
    color: '#ef4444',
    text: 'Alterne a postura a cada turno: SER acelera sua mão comprando +1 carta extra nas manobras; NÃO SER sacrifica 2 de vida aliada para conceder +2 de poder bruto a todos os ataques de Hamlet!',
  },
  {
    badge: 'MECÂNICA #3 • TITÂNIA & OBERON',
    title: 'Baralho de 6 Encantos Feéricos',
    color: '#c084fc',
    text: 'Titânia possui um mini-baralho exclusivo de 6 Encantos que concedem auras passivas contínuas no tabuleiro e podem ser sacrificados em combate para viradas imprevisíveis!',
  },
  {
    badge: 'MECÂNICA #4 • AS IRMÃS PERDIDAS',
    title: 'Caldeirão & Conjuração de Feitiços',
    color: '#10b981',
    text: 'Acumule Cobra, Corvo e Morcego no Caldeirão em vez do descarte comum e dispare Feitiços devastadores após seus ataques com as 3 Bruxas Heroínas!',
  },
];

export default function Beta10PreviewSection() {
  const [activeTab, setActiveTab] = useState('heroes');
  const [zoomItem, setZoomItem] = useState(null);

  return (
    <section
      id="beta10-preview"
      className="section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 56,
        paddingBottom: 64,
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(192, 132, 252, 0.22) 0%, rgba(245, 158, 11, 0.16) 44%, rgba(8, 8, 18, 0.98) 84%)',
        borderTop: '3px solid #c084fc',
        borderBottom: '3px solid rgba(245, 197, 66, 0.45)',
      }}
    >
      <div className="container">
        {/* Banner Key Art Beta 10.0 — Riso & Ruína */}
        <div
          style={{
            position: 'relative',
            borderRadius: 18,
            overflow: 'hidden',
            border: '2px solid rgba(192, 132, 252, 0.68)',
            boxShadow: '0 22px 54px rgba(0,0,0,0.74)',
            marginBottom: 28,
            background: '#090714',
          }}
        >
          <div style={{ position: 'relative', aspectRatio: '16 / 7.5', minHeight: 250, maxHeight: 430, width: '100%' }}>
            <img
              src={assetUrl('/images/beta10/banner-riso-ruina.jpg?v=1001')}
              alt="Prévia Exclusiva BRMatched Beta 10.0 — Riso & Ruína: Shakespeare, Hamlet, Titânia e As Irmãs Perdidas no Teatro Globe"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 28%',
                display: 'block',
                filter: 'brightness(0.84) contrast(1.06)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(10,7,20,0.28) 0%, rgba(10,7,20,0.5) 46%, rgba(10,7,20,0.96) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '20px 24px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 14px',
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #9333ea, #d97706)',
                    border: '1.5px solid #fde047',
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '0.78rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    boxShadow: '0 4px 18px rgba(168, 85, 247, 0.48)',
                  }}
                >
                  <Sparkles size={14} /> ✨ PRÉVIA EXCLUSIVA · PRÓXIMA EXPANSÃO
                </span>
                <span
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'rgba(15, 23, 42, 0.88)',
                    border: '1px solid rgba(192, 132, 252, 0.55)',
                    color: '#e9d5ff',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    letterSpacing: '0.06em',
                  }}
                >
                  32 HERÓIS · 16 ARENAS · 960 CARTAS
                </span>
              </div>

              <div>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display, "Bangers", Impact, sans-serif)',
                    fontSize: 'clamp(1.95rem, 4.5vw, 3.35rem)',
                    letterSpacing: '0.05em',
                    lineHeight: 1.04,
                    color: '#fff',
                    textShadow: '0 4px 20px rgba(0,0,0,0.92)',
                  }}
                >
                  BETA 10.0 — <span style={{ color: '#fde047' }}>RISO &amp; RUÍNA</span>:{' '}
                  <span style={{ color: '#fbbf24' }}>SHAKESPEARE</span>,{' '}
                  <span style={{ color: '#f87171' }}>HAMLET</span>,{' '}
                  <span style={{ color: '#d8b4fe' }}>TITÂNIA</span> &amp;{' '}
                  <span style={{ color: '#34d399' }}>IRMÃS PERDIDAS</span>
                </h2>
                <p
                  style={{
                    margin: '8px 0 0',
                    maxWidth: 840,
                    color: '#e2e8f0',
                    fontSize: 'clamp(0.9rem, 1.5vw, 1.04rem)',
                    lineHeight: 1.5,
                  }}
                >
                  As cortinas do palco elizabetano estão prestes a se abrir! A próxima expansão gratuita{' '}
                  <strong>Beta 10.0 — Riso &amp; Ruína</strong> levará o BRMatched à marca histórica de{' '}
                  <strong>32 Heróis e 960 Cartas PT-BR</strong> com versos de <strong>10 Sílabas</strong>, o dilema{' '}
                  <strong>Ser ou Não Ser</strong>, <strong>6 Encantos Feéricos</strong>, o <strong>Caldeirão de Feitiços</strong> e a nova arena{' '}
                  <strong>Teatro Globe</strong>!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Abas da Prévia Beta 10.0 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            flexWrap: 'wrap',
            marginBottom: 24,
          }}
        >
          {[
            { id: 'heroes', label: '🎭 4 Novos Heróis Riso & Ruína', icon: Swords },
            { id: 'arena', label: '🏛️ 16ª Arena: Teatro Globe', icon: MapPin },
            { id: 'mechanics', label: '✨ 4 Novas Mecânicas & Feitiços', icon: Wand2 },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '11px 18px',
                  borderRadius: 12,
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  border: active ? '2px solid #fde047' : '1.5px solid rgba(148,163,184,0.35)',
                  background: active
                    ? 'linear-gradient(135deg, rgba(147,51,234,0.92), rgba(217,119,6,0.88))'
                    : 'rgba(15, 23, 42, 0.84)',
                  color: active ? '#fff' : '#cbd5e1',
                  boxShadow: active ? '0 8px 24px rgba(168, 85, 247, 0.34)' : 'none',
                  transition: 'all 0.16s ease',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ABA 1: 4 HERÓIS RISO & RUÍNA */}
        {activeTab === 'heroes' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 20,
            }}
          >
            {RISO_RUINA_HEROES.map((hero) => (
              <div
                key={hero.id}
                style={{
                  borderRadius: 16,
                  padding: 18,
                  background: 'linear-gradient(160deg, rgba(20,16,38,0.95), rgba(10,10,22,0.98))',
                  border: `2px solid ${hero.accent}66`,
                  boxShadow: '0 14px 36px rgba(0,0,0,0.52)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <img
                    src={hero.icon}
                    alt={hero.name}
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: `2.5px solid ${hero.accent}`,
                      boxShadow: `0 0 18px ${hero.accent}55`,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.68rem',
                        fontWeight: 900,
                        letterSpacing: '0.08em',
                        color: hero.accent,
                        textTransform: 'uppercase',
                      }}
                    >
                      {hero.badge}
                    </span>
                    <h3 style={{ margin: '2px 0 0', fontSize: '1.42rem', fontWeight: 900, color: '#fff' }}>
                      {hero.name}
                    </h3>
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{hero.subtitle}</div>
                  </div>
                </div>

                {hero.extraIcons.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    {hero.extraIcons.map((ex) => (
                      <span
                        key={ex.label}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '4px 10px 4px 4px',
                          borderRadius: 999,
                          background: 'rgba(255,255,255,0.06)',
                          border: `1px solid ${hero.accent}44`,
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: '#e2e8f0',
                        }}
                      >
                        <img
                          src={ex.img}
                          alt={ex.label}
                          style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }}
                        />
                        {ex.label}
                      </span>
                    ))}
                  </div>
                )}

                {/* Arte Promocional Limpa do Herói (clicável para Zoom HD) */}
                <button
                  type="button"
                  onClick={() =>
                    setZoomItem({
                      img: hero.promoImg,
                      title: `${hero.name} — Arte Oficial Riso & Ruína`,
                      meta: `${hero.badge} · ${hero.sidekicks}`,
                    })
                  }
                  style={{
                    padding: 0,
                    border: `1.5px solid ${hero.accent}88`,
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: '#070612',
                    cursor: 'zoom-in',
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 10',
                  }}
                  title={`Ampliar arte de ${hero.name}`}
                >
                  <img
                    src={hero.promoImg}
                    alt={`Arte oficial ${hero.name}`}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: hero.promoPos || '50% 20%',
                      display: 'block',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 6,
                      right: 6,
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: 'rgba(2,6,23,0.85)',
                      color: '#fde047',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <ZoomIn size={13} />
                  </span>
                </button>

                <div
                  style={{
                    borderRadius: 12,
                    padding: '10px 12px',
                    background: 'rgba(5, 6, 18, 0.72)',
                    border: `1px solid ${hero.accent}38`,
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#fde047', letterSpacing: '0.07em', marginBottom: 4 }}>
                    <Shield size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {hero.passiveTitle}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5, color: '#cbd5e1' }}>
                    {hero.passive}
                  </p>
                </div>

                {/* 3 Cartas Exclusivas do Baralho clicáveis */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  {hero.cards.map((card) => (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() =>
                        setZoomItem({
                          img: card.img,
                          title: `${card.title} (${hero.name})`,
                          meta: card.meta,
                        })
                      }
                      style={{
                        padding: 0,
                        border: '1.5px solid rgba(245, 197, 66, 0.45)',
                        borderRadius: 10,
                        overflow: 'hidden',
                        background: '#050810',
                        cursor: 'zoom-in',
                        position: 'relative',
                      }}
                      title={`Ampliar carta ${card.title}`}
                    >
                      <img
                        src={card.img}
                        alt={card.title}
                        loading="lazy"
                        style={{ width: '100%', aspectRatio: '5 / 7', objectFit: 'cover', display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          bottom: 4,
                          right: 4,
                          width: 22,
                          height: 22,
                          borderRadius: '50%',
                          background: 'rgba(2,6,23,0.85)',
                          color: '#fff',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <ZoomIn size={12} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ABA 2: 16ª ARENA TEATRO GLOBE */}
        {activeTab === 'arena' && (
          <div
            style={{
              borderRadius: 18,
              padding: 22,
              background: 'linear-gradient(160deg, rgba(22,17,38,0.95), rgba(9,9,18,0.98))',
              border: '2px solid rgba(245, 197, 66, 0.55)',
              boxShadow: '0 18px 44px rgba(0,0,0,0.58)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: 24,
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              onClick={() =>
                setZoomItem({
                  img: assetUrl('/images/beta10/teatro-globe.jpg'),
                  title: '16ª Arena — Teatro Globe (Londres Elizabetana)',
                  meta: '32 Espaços Calibrados • 10 Zonas Táticas • Suporte até 4 Posições Iniciais',
                })
              }
              style={{
                padding: 0,
                border: '2px solid rgba(245, 197, 66, 0.65)',
                borderRadius: 14,
                overflow: 'hidden',
                background: '#070610',
                cursor: 'zoom-in',
                position: 'relative',
                width: '100%',
              }}
              title="Ampliar tabuleiro do Teatro Globe"
            >
              <img
                src={assetUrl('/images/beta10/teatro-globe.jpg')}
                alt="Tabuleiro oficial da 16ª Arena: Teatro Globe no BRMatched Beta 10.0"
                style={{ width: '100%', display: 'block', objectFit: 'cover' }}
              />
              <span
                style={{
                  position: 'absolute',
                  right: 10,
                  bottom: 10,
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: 'rgba(6,8,18,0.88)',
                  border: '1px solid #fde047',
                  color: '#fde047',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <ZoomIn size={14} /> Ampliar Arena em HD
              </span>
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span
                style={{
                  alignSelf: 'flex-start',
                  padding: '5px 12px',
                  borderRadius: 999,
                  background: 'rgba(245, 158, 11, 0.18)',
                  border: '1px solid rgba(245, 158, 11, 0.55)',
                  color: '#fde047',
                  fontWeight: 900,
                  fontSize: '0.75rem',
                  letterSpacing: '0.09em',
                }}
              >
                16ª ARENA OFICIAL • 32 ESPAÇOS • 10 ZONAS
              </span>
              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display, "Bangers", Impact, sans-serif)',
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
                  letterSpacing: '0.05em',
                  color: '#fff',
                }}
              >
                TEATRO GLOBE — O PALCO DAS GRANDES TRAGÉDIAS
              </h3>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.96rem', lineHeight: 1.65 }}>
                Inspirado no lendário teatro elizabetano de Londres, o <strong>Teatro Globe</strong> traz{' '}
                <strong>32 espaços calibrados pixel a pixel</strong> divididos em <strong>10 zonas de cores</strong>,
                com palco central tripartido (casas de 3 zonas!), camarotes laterais elevados, fosso da plateia e
                bastidores conectados para emboscadas dramáticas!
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {[
                  { icon: Crown, label: 'Palco Central Triplo', sub: 'Casas centrais conectando 3 zonas simultâneas' },
                  { icon: BookOpen, label: 'Trilha Exclusiva', sub: 'Tema musical teatral próprio na arena' },
                  { icon: Flame, label: 'Todos os Modos', sub: 'Solo vs IA, Torre do Destino, 2P Local & Online 24h' },
                  { icon: Sparkles, label: 'IA Tática Difícil', sub: 'IA treinada p/ fechar 10 sílabas e rituais do Caldeirão' },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.label}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(192, 132, 252, 0.28)',
                      }}
                    >
                      <div style={{ color: '#fde047', fontWeight: 900, fontSize: '0.82rem', marginBottom: 3 }}>
                        <Icon size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                        {f.label}
                      </div>
                      <div style={{ color: '#94a3b8', fontSize: '0.77rem', lineHeight: 1.4 }}>{f.sub}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ABA 3: 4 NOVAS MECÂNICAS TEATRAIS & MÍSTICAS */}
        {activeTab === 'mechanics' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 18,
            }}
          >
            {RISO_RUINA_MECHANICS.map((m) => (
              <div
                key={m.title}
                style={{
                  borderRadius: 16,
                  padding: 20,
                  background: 'linear-gradient(160deg, rgba(19,16,34,0.95), rgba(9,9,18,0.98))',
                  border: `2px solid ${m.color}66`,
                  boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    alignSelf: 'flex-start',
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: `${m.color}22`,
                    border: `1px solid ${m.color}77`,
                    color: m.color,
                    fontWeight: 900,
                    fontSize: '0.7rem',
                    letterSpacing: '0.08em',
                  }}
                >
                  {m.badge}
                </span>
                <h3 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 900, color: '#fff' }}>{m.title}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.6, color: '#cbd5e1' }}>{m.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Lightbox HD */}
      {zoomItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomItem(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(3, 5, 12, 0.9)',
            backdropFilter: 'blur(7px)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: 880,
              width: '100%',
              background: '#0b0a18',
              border: '2px solid #c084fc',
              borderRadius: 16,
              padding: 16,
              boxShadow: '0 24px 70px rgba(0,0,0,0.85)',
              textAlign: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => setZoomItem(null)}
              aria-label="Fechar ampliação"
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1.5px solid rgba(255,255,255,0.3)',
                background: 'rgba(15,23,42,0.9)',
                color: '#fff',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <X size={18} />
            </button>
            <img
              src={zoomItem.img}
              alt={zoomItem.title}
              style={{
                maxWidth: '100%',
                maxHeight: '74vh',
                borderRadius: 12,
                objectFit: 'contain',
                margin: '0 auto',
                display: 'block',
              }}
            />
            <div style={{ marginTop: 12 }}>
              <div style={{ fontWeight: 900, fontSize: '1.08rem', color: '#fff' }}>{zoomItem.title}</div>
              {zoomItem.meta && (
                <div style={{ fontSize: '0.84rem', color: '#cbd5e1', marginTop: 3 }}>{zoomItem.meta}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
