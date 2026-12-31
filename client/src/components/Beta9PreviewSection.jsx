import { useState } from 'react';
import { Flame, Footprints, MapPin, Shield, Sparkles, Swords, X, ZoomIn } from 'lucide-react';
import { assetUrl } from '../utils/assets';

const PRIMAL_HEROES = [
  {
    id: 't_rex',
    name: 'T-REX',
    subtitle: 'Lutadora Grande (2 Espaços!) • Solo',
    badge: 'LUTADORA GRANDE • 27 PV • ALCANCE 2 • MOV. 1',
    accent: '#ef4444',
    sidekicks: '1ª Lutadora Grande do BRMatched (Cabeça + Cauda)',
    passiveTitle: 'LUTADORA GRANDE & TERROR PRÉ-HISTÓRICO',
    passive:
      'Ocupa até 2 espaços conectados no tabuleiro, ataca alvos a até 2 espaços (mesmo por cima de outros lutadores!), ignora setas de sentido único, não usa passagens secretas e compra 1 carta grátis ao final do turno!',
    icon: assetUrl('/images/beta9/trex-icon.jpg?v=902'),
    promoImg: assetUrl('/images/fighter-trex.jpg?v=901'),
    promoPos: '50% 24%',
    isWideIcon: false,
    extraIcons: [],
    cards: [
      {
        title: 'Força Colossal',
        meta: 'Ataque 3 • Ignora defesa rival',
        img: assetUrl('/images/beta9/card-trex-forca.jpg'),
      },
      {
        title: 'Domínio Primordial',
        meta: 'Ataque 2 • Reforçável +1 Ação',
        img: assetUrl('/images/beta9/card-trex-dominio.jpg'),
      },
      {
        title: 'Rugido Aterrorizante',
        meta: 'Versátil 3 • Trava movimento no turno',
        img: assetUrl('/images/decks/t_rex/terrifying-roar.jpg'),
      },
    ],
  },
  {
    id: 'raptors',
    name: 'RAPTORS',
    subtitle: '3 Heróis Coordenados • Caça em Grupo',
    badge: '3× HERÓIS • 7 PV CADA • CORPO A CORPO • MOV. 3',
    accent: '#f59e0b',
    sidekicks: 'Todos os 3 Raptors são Heróis (3 ícones distintos!)',
    passiveTitle: 'CAÇA EM GRUPO (+1 ATK POR RAPTOR ADJACENTE)',
    passive:
      'Os 3 Velociraptors lutam como um bando de Heróis velozes (Mov. 3)! Sempre que um Raptor atacar, soma +1 ao valor do ataque para cada outro Raptor adjacente ao defensor!',
    icon: assetUrl('/images/beta9/raptor1-icon.jpg'),
    promoImg: assetUrl('/images/fighter-raptors.jpg?v=901'),
    promoPos: '50% 24%',
    extraIcons: [
      { img: assetUrl('/images/beta9/raptor2-icon.jpg'), label: 'Raptor 2' },
      { img: assetUrl('/images/beta9/raptor3-icon.jpg'), label: 'Raptor 3' },
    ],
    cards: [
      {
        title: 'Ataque Coordenado',
        meta: 'Esquema • Reúne todo o bando na zona',
        img: assetUrl('/images/beta9/card-raptors-coordenado.jpg'),
      },
      {
        title: 'Caçadores em Grupo',
        meta: 'Ataque 4 • Dano bônus por cerco',
        img: assetUrl('/images/beta9/card-raptors-cacadores.jpg'),
      },
      {
        title: 'Espertinha',
        meta: 'Ataque 3 • +1 Ação com Raptor adjacente',
        img: assetUrl('/images/decks/raptors/clever-girl.jpg'),
      },
    ],
  },
  {
    id: 'chefe_neandertal',
    name: 'CHEFE NEANDERTAL',
    subtitle: 'Mestre das Armadilhas • Tribo Ancestral',
    badge: 'À DISTÂNCIA • 14 PV • MOV. 3 • 8 ARMADILHAS',
    accent: '#fb923c',
    sidekicks: '3× Guerreiro Neandertal (1 PV cada • À Distância)',
    passiveTitle: 'MESTRE DAS ARMADILHAS (8 FICHAS NO TABULEIRO)',
    passive:
      'Começa com 8 armadilhas e pode posicionar 1 armadilha em sua zona no início de cada turno! Inimigos que pisarem em uma armadilha param o movimento, sofrem 1 de dano e fazem você comprar 1 carta!',
    icon: assetUrl('/images/beta9/neandertal-icon.jpg'),
    promoImg: assetUrl('/images/fighter-neandertal.jpg?v=901'),
    promoPos: '50% 20%',
    extraIcons: [
      { img: assetUrl('/images/beta9/guerreiro1-icon.jpg'), label: '3× Guerreiros' },
    ],
    cards: [
      {
        title: 'Caçada Implacável',
        meta: 'Ataque 4 • +1 por armadilha adjacente',
        img: assetUrl('/images/beta9/card-neandertal-cacada.jpg'),
      },
      {
        title: 'Chamado da Tribo',
        meta: 'Esquema • Armadilhas + Revive Tribo',
        img: assetUrl('/images/beta9/card-neandertal-tribo.jpg'),
      },
      {
        title: 'Armadilha Ancestral',
        meta: 'Esquema • Detona armadilha à distância',
        img: assetUrl('/images/decks/chefe_neandertal/remote-detonation.jpg'),
      },
    ],
  },
  {
    id: 'mulher_lagarto',
    name: 'MULHER-LAGARTO',
    subtitle: 'Instinto Reptiliano • Fichas de Percepção',
    badge: 'CORPO A CORPO • 13 PV • MOV. 2 • 5 FICHAS',
    accent: '#10b981',
    sidekicks: 'Homem-Lagarto (7 PV • Corpo a Corpo)',
    passiveTitle: 'INSTINTO REPTILIANO (FICHAS DE PERCEPÇÃO)',
    passive:
      'Começa com 5 Fichas de Percepção e marca espaços ao se mover! Suas cartas consomem as fichas acumuladas no tabuleiro para curar vida, teleportar ou explodir ataques devastadores!',
    icon: assetUrl('/images/beta9/mulher-lagarto-icon.jpg'),
    promoImg: assetUrl('/images/fighter-mulherlagarto.jpg?v=901'),
    promoPos: '50% 18%',
    extraIcons: [
      { img: assetUrl('/images/beta9/homem-lagarto-icon.jpg'), label: 'Homem-Lagarto' },
    ],
    cards: [
      {
        title: 'Instinto Predador',
        meta: 'Ataque 2 • +1 por Ficha no tabuleiro',
        img: assetUrl('/images/beta9/card-lagarto-predador.jpg'),
      },
      {
        title: 'Herdeira da Terra',
        meta: 'Versátil 2 • Cura por Ficha + Compra 1',
        img: assetUrl('/images/beta9/card-lagarto-herdeira.jpg'),
      },
      {
        title: 'Fúria Territorial',
        meta: 'Versátil 3 • 2 de dano em fichas de percepção',
        img: assetUrl('/images/decks/mulher_lagarto/violently-if-necessary.jpg'),
      },
    ],
  },
];

const PRIMAL_ARENAS = [
  {
    id: 'recinto_trex',
    name: 'RECINTO DO T-REX',
    tag: '13ª ARENA • 26 ESPAÇOS • 6 ZONAS',
    accent: '#ef4444',
    image: assetUrl('/images/beta9/recinto-trex.jpg'),
    desc: 'Cerca perimetral sob tempestade e relâmpagos! Corredores largos e zonas abertas ideais para a movimentação em 2 espaços da T-Rex e grandes emboscadas pré-históricas.',
  },
  {
    id: 'recinto_raptores',
    name: 'RECINTO DOS RAPTORES',
    tag: '14ª ARENA • 28 ESPAÇOS • 6 SETAS DE SENTIDO ÚNICO',
    accent: '#f59e0b',
    image: assetUrl('/images/beta9/recinto-raptores.jpg'),
    desc: 'Fosso de contenção com a mecânica inédita de SETAS DE SENTIDO ÚNICO: desça rapidamente ao fosso central para cercar inimigos — só a T-Rex consegue ignorar as setas!',
  },
  {
    id: 'vale_primitivo',
    name: 'VALE PRIMITIVO',
    tag: '15ª ARENA • 31 ESPAÇOS • 6 ZONAS',
    accent: '#10b981',
    image: assetUrl('/images/beta9/vale-primitivo.jpg'),
    desc: 'Caverna Neandertal e acampamento às margens do rio jurássico! Terreno perfeito para armadilhas em gargalos estreitos e trilhas de Fichas de Percepção.',
  },
];

const PRIMAL_MECHANICS = [
  {
    badge: 'MECÂNICA INÉDITA #1',
    title: 'Lutadora Grande (2 Espaços)',
    color: '#ef4444',
    text: 'A T-Rex ocupa 2 espaços simultâneos (cabeça + cauda) no tabuleiro e ataca a até 2 espaços mesmo sobre outros lutadores!',
  },
  {
    badge: 'MECÂNICA INÉDITA #2',
    title: 'Setas de Sentido Único',
    color: '#f59e0b',
    text: 'No Recinto dos Raptores, 6 passagens permitem salto de mão única para dentro do fosso — criando cercos implacáveis!',
  },
  {
    badge: 'MECÂNICA INÉDITA #3',
    title: 'Armadilhas & Percepção',
    color: '#10b981',
    text: '8 Armadilhas Neandertais que travam o movimento inimigo + 5 Fichas de Percepção Reptilianas acumuláveis com VFX/SFX exclusivos!',
  },
];

export default function Beta9PreviewSection() {
  const [activeTab, setActiveTab] = useState('heroes');
  const [zoomItem, setZoomItem] = useState(null);

  return (
    <section
      id="beta9-preview"
      className="section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 56,
        paddingBottom: 64,
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(16, 185, 129, 0.2) 0%, rgba(239, 68, 68, 0.16) 44%, rgba(7, 11, 16, 0.98) 84%)',
        borderTop: '3px solid #10b981',
        borderBottom: '3px solid rgba(245, 197, 66, 0.45)',
      }}
    >
      <div className="container">
        {/* Banner Key Art Beta 9.0 PRIMAL */}
        <div
          style={{
            position: 'relative',
            borderRadius: 18,
            overflow: 'hidden',
            border: '2px solid rgba(16, 185, 129, 0.65)',
            boxShadow: '0 22px 54px rgba(0,0,0,0.72)',
            marginBottom: 28,
            background: '#070c10',
          }}
        >
          <div style={{ position: 'relative', aspectRatio: '16 / 7.5', minHeight: 250, maxHeight: 430, width: '100%' }}>
            <img
              src={assetUrl('/images/beta9/banner-primal.jpg?v=902')}
              alt="Prévia BRMatched Beta 9.0 — PRIMAL: T-Rex, Raptors, Chefe Neandertal e Mulher-Lagarto no Período Jurássico"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 32%',
                display: 'block',
                filter: 'brightness(0.84) contrast(1.06)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(6,12,14,0.32) 0%, rgba(6,12,14,0.48) 46%, rgba(6,12,14,0.96) 100%)',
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
                    background: 'linear-gradient(90deg, #059669, #dc2626)',
                    border: '1.5px solid #fde047',
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '0.78rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    boxShadow: '0 4px 18px rgba(16, 185, 129, 0.45)',
                  }}
                >
                  <Sparkles size={14} /> 🔥 BETA 9.0 NO AR · JÁ DISPONÍVEL GRÁTIS!
                </span>
                <span
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'rgba(15, 23, 42, 0.88)',
                    border: '1px solid rgba(16, 185, 129, 0.55)',
                    color: '#6ee7b7',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    letterSpacing: '0.06em',
                  }}
                >
                  28 HERÓIS · 15 ARENAS · 840 CARTAS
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
                  BETA 9.0 — <span style={{ color: '#34d399' }}>PRIMAL</span>:{' '}
                  <span style={{ color: '#f87171' }}>T-REX</span>,{' '}
                  <span style={{ color: '#fbbf24' }}>RAPTORS</span>,{' '}
                  <span style={{ color: '#fb923c' }}>NEANDERTAL</span> &amp;{' '}
                  <span style={{ color: '#2dd4bf' }}>MULHER-LAGARTO</span>
                </h2>
                <p
                  style={{
                    margin: '8px 0 0',
                    maxWidth: 820,
                    color: '#e2e8f0',
                    fontSize: 'clamp(0.9rem, 1.5vw, 1.04rem)',
                    lineHeight: 1.5,
                  }}
                >
                  A era jurássica e selvagem chegou ao BRMatched! A expansão{' '}
                  <strong>Beta 9.0 — PRIMAL</strong> já está disponível grátis (instalador completo ou atualização em 1 clique via Live Patch!) estreando a{' '}
                  <strong>1ª Lutadora Grande de 2 espaços (T-Rex)</strong>, o bando de <strong>3 Heróis Raptors</strong>,{' '}
                  <strong>8 Armadilhas Neandertais</strong>, <strong>Fichas de Percepção</strong> e <strong>3 novas arenas pré-históricas</strong>!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Abas da Prévia Beta 9.0 */}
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
            { id: 'heroes', label: '🦖 4 Novos Heróis PRIMAL', icon: Swords },
            { id: 'arenas', label: '🌋 3 Novas Arenas Pré-Históricas', icon: MapPin },
            { id: 'mechanics', label: '⚡ Novas Mecânicas & VFX', icon: Footprints },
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
                  border: active ? '2px solid #34d399' : '1.5px solid rgba(148,163,184,0.35)',
                  background: active
                    ? 'linear-gradient(135deg, rgba(5,150,105,0.9), rgba(220,38,38,0.85))'
                    : 'rgba(15, 23, 42, 0.84)',
                  color: active ? '#fff' : '#cbd5e1',
                  boxShadow: active ? '0 8px 24px rgba(16, 185, 129, 0.3)' : 'none',
                  transition: 'all 0.16s ease',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ABA 1: 4 HERÓIS PRIMAL */}
        {activeTab === 'heroes' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 20,
            }}
          >
            {PRIMAL_HEROES.map((hero) => (
              <div
                key={hero.id}
                style={{
                  borderRadius: 16,
                  padding: 18,
                  background: 'linear-gradient(160deg, rgba(15,23,42,0.94), rgba(10,14,22,0.98))',
                  border: `2px solid ${hero.accent}66`,
                  boxShadow: `0 14px 36px rgba(0,0,0,0.48)`,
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
                      width: hero.isWideIcon ? 84 : 68,
                      height: 68,
                      borderRadius: hero.isWideIcon ? 14 : '50%',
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
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{hero.subtitle}</div>
                  </div>
                </div>

                {hero.extraIcons.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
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

                <div
                  style={{
                    borderRadius: 12,
                    padding: '10px 12px',
                    background: 'rgba(2, 6, 23, 0.68)',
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

                {/* Arte Promocional Limpa do Herói (clicável para Zoom HD) */}
                <button
                  type="button"
                  onClick={() =>
                    setZoomItem({
                      img: hero.promoImg,
                      title: `${hero.name} — Arte Oficial PRIMAL`,
                      meta: `${hero.badge} · ${hero.sidekicks}`,
                    })
                  }
                  style={{
                    padding: 0,
                    border: `1.5px solid ${hero.accent}88`,
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: '#050810',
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
                      objectPosition: hero.promoPos || '50% 22%',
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

        {/* ABA 2: 3 NOVAS ARENAS PRÉ-HISTÓRICAS */}
        {activeTab === 'arenas' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 18,
            }}
          >
            {PRIMAL_ARENAS.map((arena) => (
              <div
                key={arena.id}
                style={{
                  borderRadius: 16,
                  padding: 16,
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: `2px solid ${arena.accent}66`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <button
                  type="button"
                  onClick={() =>
                    setZoomItem({
                      img: arena.image,
                      title: `${arena.name} — Beta 9.0 PRIMAL`,
                      meta: arena.tag,
                    })
                  }
                  style={{
                    padding: 0,
                    border: `2px solid ${arena.accent}`,
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: '#050810',
                    cursor: 'zoom-in',
                    position: 'relative',
                  }}
                >
                  <img
                    src={arena.image}
                    alt={`Prévia da arena ${arena.name} no Beta 9.0 PRIMAL`}
                    style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: 'rgba(2, 6, 23, 0.88)',
                      border: `1px solid ${arena.accent}`,
                      color: '#fff',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                    }}
                  >
                    <ZoomIn size={13} color={arena.accent} /> Ampliar Mapa
                  </span>
                </button>

                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 900, letterSpacing: '0.09em', color: arena.accent }}>
                    {arena.tag}
                  </span>
                  <h3 style={{ margin: '3px 0 6px', fontSize: '1.35rem', fontWeight: 900, color: '#fff' }}>
                    {arena.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55, color: '#cbd5e1' }}>
                    {arena.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ABA 3: NOVAS MECÂNICAS & VFX PRIMAL */}
        {activeTab === 'mechanics' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 14,
              }}
            >
              {PRIMAL_MECHANICS.map((m) => (
                <div
                  key={m.title}
                  style={{
                    borderRadius: 14,
                    padding: 18,
                    background: 'rgba(15, 23, 42, 0.86)',
                    border: `2px solid ${m.color}66`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <span style={{ color: m.color, fontSize: '0.72rem', fontWeight: 900, letterSpacing: '0.1em' }}>
                    {m.badge}
                  </span>
                  <strong style={{ fontSize: '1.15rem', color: '#fff' }}>{m.title}</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    {m.text}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                borderRadius: 14,
                padding: '16px 20px',
                background: 'linear-gradient(90deg, rgba(16,185,129,0.14), rgba(239,68,68,0.14))',
                border: '1.5px solid rgba(52, 211, 153, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#fde047', fontWeight: 900, fontSize: '0.78rem', letterSpacing: '0.09em' }}>
                  <Flame size={14} /> EFEITOS CINEMATOGRÁFICOS &amp; 12 SONS WEBAUDIO PRIMAL
                </div>
                <p style={{ margin: '4px 0 0', color: '#e2e8f0', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  Ondas sísmicas e tremores de tela do <strong>T-Rex</strong>, rasgos em garra tripla dos{' '}
                  <strong>Raptors</strong>, estalos de <strong>Armadilhas Neandertais</strong> e runas brilhantes da{' '}
                  <strong>Mulher-Lagarto</strong> — 100% compatível com Solo vs IA, 2P Local, Torre do Destino e Online 24h!
                </p>
              </div>
              <span
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '1.5px solid #34d399',
                  color: '#6ee7b7',
                  fontWeight: 900,
                  fontSize: '0.8rem',
                }}
              >
                🚀 EM BREVE GRÁTIS!
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Modal de Zoom HD da Prévia Beta 9.0 */}
      {zoomItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomItem(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(5, 6, 14, 0.92)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            cursor: 'zoom-out',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 'min(92vw, 960px)',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setZoomItem(null)}
              aria-label="Fechar prévia ampliada"
              style={{
                position: 'absolute',
                top: -12,
                right: -12,
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '2px solid #34d399',
                background: '#dc2626',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
            <img
              src={zoomItem.img}
              alt={zoomItem.title}
              style={{
                maxWidth: '100%',
                maxHeight: '78vh',
                borderRadius: 12,
                border: '2px solid rgba(52, 211, 153, 0.65)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <strong style={{ color: '#fff', fontSize: '1.05rem', display: 'block' }}>{zoomItem.title}</strong>
              <span style={{ color: '#6ee7b7', fontSize: '0.84rem' }}>{zoomItem.meta}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
