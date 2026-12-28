import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Castle, Crown, Download, Flame, MapPin, Shield, Sparkles, Swords, X, ZoomIn } from 'lucide-react';
import { assetUrl } from '../utils/assets';

const PREVIEW_HEROES = [
  {
    id: 'oda_nobunaga',
    name: 'ODA NOBUNAGA',
    subtitle: 'Mestre Estrategista • Clã Oda',
    badge: 'CORPO A CORPO • 13 PV • MOV. 2',
    accent: '#ef4444',
    sidekicks: '2× Guarda de Honra (6 PV cada • 2 artes exclusivas)',
    passiveTitle: 'MESTRE ESTRATEGISTA',
    passive:
      'Outros lutadores aliados na zona de Oda Nobunaga recebem +1 no valor das cartas de combate que jogam (Oda não recebe esse bônus). Domine o posicionamento para FLANQUEAR inimigos!',
    icon: assetUrl('/images/beta8/oda-icon.jpg'),
    extraIcons: [
      { img: assetUrl('/images/beta8/guarda1-icon.jpg'), label: 'Guarda 1' },
      { img: assetUrl('/images/beta8/guarda2-icon.jpg'), label: 'Guarda 2' },
    ],
    abilityImg: assetUrl('/images/beta8/oda-habilidade.jpg'),
    cards: [
      {
        title: 'Rei Demônio do Sexto Céu',
        meta: 'Esquema • Boost 3',
        img: assetUrl('/images/beta8/card-oda-rei-demonio.jpg'),
      },
      {
        title: 'Fogo e Chamas',
        meta: 'Ataque 3 (5 se Flanqueado)',
        img: assetUrl('/images/beta8/card-oda-fogo.jpg'),
      },
    ],
  },
  {
    id: 'tomoe_gozen',
    name: 'TOMOE GOZEN',
    subtitle: 'Lendária Onna-Musha • Solo',
    badge: 'À DISTÂNCIA • 14 PV • MOV. 2',
    accent: '#c084fc',
    sidekicks: 'Heroína Solo (30 cartas PT-BR em HD)',
    passiveTitle: 'ATAQUE DE OPORTUNIDADE',
    passive:
      'Quando um herói oponente sair da zona de Tomoe Gozen (por movimento, empurrão ou teleporte), cause 1 de dano àquele herói. Pressione à distância e finalize no corpo a corpo!',
    icon: assetUrl('/images/beta8/tomoe-icon.jpg'),
    extraIcons: [],
    abilityImg: assetUrl('/images/beta8/tomoe-habilidade.jpg'),
    cards: [
      {
        title: 'Testemunhe Minha Última Batalha',
        meta: 'Ataque 7 • Face p/ Cima • Adjacente',
        img: assetUrl('/images/beta8/card-tomoe-ultima-batalha.jpg'),
      },
      {
        title: 'Enfrente Qualquer Demônio ou Deus',
        meta: 'Versátil 3 • Olha e descarta rival',
        img: assetUrl('/images/beta8/card-tomoe-enfrente.jpg'),
      },
    ],
  },
];

const TOWER_TIERS = [
  {
    tier: 'TORRE PEQUENA',
    name: 'Torre do Guerreiro',
    fights: '10 Heróis Aleatórios',
    continues: '3 Continues',
    color: '#22c55e',
    note: 'Revanche no mesmo andar com o mesmo herói ao gastar Continue.',
  },
  {
    tier: 'TORRE MÉDIA',
    name: 'Torre do Mestre',
    fights: '15 Heróis Aleatórios',
    continues: '1 Continue',
    color: '#f59e0b',
    note: 'Apenas 1 chance extra antes do fim da escalada.',
  },
  {
    tier: 'TORRE GRANDE',
    name: 'Torre Imortal',
    fights: '20 Heróis Únicos',
    continues: '0 Continues (Game Over!)',
    color: '#ef4444',
    note: 'Perdeu 1 luta = GAME OVER imediato. Recomece do 1º andar!',
  },
];

export default function Beta8PreviewSection() {
  const [activeTab, setActiveTab] = useState('heroes');
  const [zoomItem, setZoomItem] = useState(null);

  return (
    <section
      id="beta8-preview"
      className="section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 56,
        paddingBottom: 64,
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(220, 38, 38, 0.22) 0%, rgba(124, 58, 237, 0.16) 42%, rgba(9, 10, 18, 0.98) 82%)',
        borderTop: '3px solid #f5c542',
        borderBottom: '3px solid rgba(245, 197, 66, 0.45)',
      }}
    >
      <div className="container">
        {/* Banner Key Art Beta 8.0 */}
        <div
          style={{
            position: 'relative',
            borderRadius: 18,
            overflow: 'hidden',
            border: '2px solid rgba(245, 197, 66, 0.65)',
            boxShadow: '0 22px 54px rgba(0,0,0,0.68)',
            marginBottom: 28,
            background: '#0b0a14',
          }}
        >
          <div style={{ position: 'relative', aspectRatio: '16 / 7.5', minHeight: 240, maxHeight: 420, width: '100%' }}>
            <img
              src={assetUrl('/images/beta8/menu-beta8.jpg')}
              alt="Prévia BRMatched Beta 8.0 — Tokyo Origin: Oda Nobunaga vs Tomoe Gozen"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 35%',
                display: 'block',
                filter: 'brightness(0.82) contrast(1.06)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(10,8,20,0.35) 0%, rgba(10,8,20,0.45) 45%, rgba(10,8,20,0.95) 100%)',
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
                    background: 'linear-gradient(90deg, #10d876, #24d1ff)',
                    border: '1.5px solid #fde047',
                    color: '#05150e',
                    fontWeight: 900,
                    fontSize: '0.78rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    boxShadow: '0 4px 18px rgba(16, 216, 118, 0.45)',
                  }}
                >
                  <Sparkles size={14} /> LANÇAMENTO OFICIAL · JÁ DISPONÍVEL!
                </span>
                <span
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1px solid rgba(250, 204, 21, 0.5)',
                    color: '#fde68a',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    letterSpacing: '0.06em',
                  }}
                >
                  24 HERÓIS · 12 ARENAS · 720 CARTAS
                </span>
              </div>

              <div>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display, "Bangers", Impact, sans-serif)',
                    fontSize: 'clamp(1.9rem, 4.4vw, 3.3rem)',
                    letterSpacing: '0.05em',
                    lineHeight: 1.04,
                    color: '#fff',
                    textShadow: '0 4px 20px rgba(0,0,0,0.9)',
                  }}
                >
                  BETA 8.0 — <span style={{ color: '#f5c542' }}>TOKYO ORIGIN</span> &amp;{' '}
                  <span style={{ color: '#c084fc' }}>TORRE DO DESTINO</span>
                </h2>
                <p
                  style={{
                    margin: '8px 0 0',
                    maxWidth: 780,
                    color: '#e2e8f0',
                    fontSize: 'clamp(0.9rem, 1.5vw, 1.04rem)',
                    lineHeight: 1.5,
                  }}
                >
                  O Japão Feudal já está no ar no BRMatched! Jogue agora com <strong>Oda Nobunaga</strong>,{' '}
                  <strong>Tomoe Gozen</strong>, a arena <strong>Castelo de Azuchi</strong> e o inédito{' '}
                  <strong>Modo Offline Torre do Destino</strong> (10, 15 e 20 desafios aleatórios)!
                </p>
                <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to="/downloads" className="comic-btn comic-btn-sm comic-btn-emerald">
                    <Download size={15} /> Baixar Beta 8.0 Grátis Agora!
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Abas da Prévia */}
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
            { id: 'heroes', label: '⚔️ Heróis Tokyo Origin (2)', icon: Swords },
            { id: 'arena', label: '🏯 Arena: Castelo de Azuchi', icon: MapPin },
            { id: 'towers', label: '🏰 Novo Modo: Torre do Destino', icon: Crown },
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
                  border: active ? '2px solid #f5c542' : '1.5px solid rgba(148,163,184,0.35)',
                  background: active
                    ? 'linear-gradient(135deg, rgba(220,38,38,0.88), rgba(147,51,234,0.88))'
                    : 'rgba(15, 23, 42, 0.82)',
                  color: active ? '#fff' : '#cbd5e1',
                  boxShadow: active ? '0 8px 24px rgba(220, 38, 38, 0.32)' : 'none',
                  transition: 'all 0.16s ease',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ABA 1: HERÓIS ODA NOBUNAGA & TOMOE GOZEN */}
        {activeTab === 'heroes' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: 22,
            }}
          >
            {PREVIEW_HEROES.map((hero) => (
              <div
                key={hero.id}
                style={{
                  borderRadius: 16,
                  padding: 20,
                  background: 'linear-gradient(180deg, rgba(22, 19, 36, 0.94), rgba(11, 10, 20, 0.98))',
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
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      border: `3px solid ${hero.accent}`,
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.72rem',
                        fontWeight: 900,
                        letterSpacing: '0.08em',
                        color: '#fde68a',
                        marginBottom: 3,
                      }}
                    >
                      {hero.badge}
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 900, color: '#fff' }}>
                      {hero.name}
                    </h3>
                    <div style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>{hero.subtitle}</div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(250, 204, 21, 0.25)',
                    fontSize: '0.86rem',
                    lineHeight: 1.5,
                    color: '#e2e8f0',
                  }}
                >
                  <div style={{ color: '#f5c542', fontWeight: 900, fontSize: '0.78rem', letterSpacing: '0.08em', marginBottom: 4 }}>
                    ★ {hero.passiveTitle}
                  </div>
                  {hero.passive}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>
                    <Shield size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                    {hero.sidekicks}
                  </span>
                  {hero.extraIcons.length > 0 && (
                    <div style={{ display: 'flex', gap: 6 }}>
                      {hero.extraIcons.map((sk) => (
                        <img
                          key={sk.label}
                          src={sk.img}
                          alt={sk.label}
                          title={sk.label}
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            border: '1.5px solid #f5c542',
                            objectFit: 'cover',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Ficha + 2 Cartas Icônicas clicáveis para Zoom HD */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                  {[
                    { title: `Ficha — ${hero.name}`, meta: 'Habilidade Oficial', img: hero.abilityImg },
                    ...hero.cards,
                  ].map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setZoomItem(item)}
                      style={{
                        padding: 0,
                        border: '1.5px solid rgba(250, 204, 21, 0.38)',
                        borderRadius: 10,
                        overflow: 'hidden',
                        background: '#090910',
                        cursor: 'zoom-in',
                        position: 'relative',
                        aspectRatio: '5 / 7',
                      }}
                      title={`Ampliar ${item.title}`}
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          right: 6,
                          bottom: 6,
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          background: 'rgba(0,0,0,0.72)',
                          color: '#fde047',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <ZoomIn size={13} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ABA 2: ARENA CASTELO DE AZUCHI */}
        {activeTab === 'arena' && (
          <div
            style={{
              borderRadius: 16,
              padding: 20,
              background: 'linear-gradient(180deg, rgba(22, 19, 36, 0.94), rgba(11, 10, 20, 0.98))',
              border: '2px solid rgba(245, 197, 66, 0.45)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 22,
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              onClick={() =>
                setZoomItem({
                  title: 'Castelo de Azuchi (12ª Arena Oficial)',
                  meta: '31 Espaços • 8 Zonas • Fortaleza do Clã Oda',
                  img: assetUrl('/images/beta8/castelo-azuchi.jpg'),
                })
              }
              style={{
                padding: 0,
                border: '2px solid rgba(245, 197, 66, 0.55)',
                borderRadius: 14,
                overflow: 'hidden',
                cursor: 'zoom-in',
                position: 'relative',
                background: '#000',
              }}
            >
              <img
                src={assetUrl('/images/beta8/castelo-azuchi.jpg')}
                alt="Tabuleiro Castelo de Azuchi — BRMatched Beta 8.0"
                style={{ width: '100%', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  right: 10,
                  bottom: 10,
                  padding: '5px 10px',
                  borderRadius: 999,
                  background: 'rgba(0,0,0,0.78)',
                  color: '#fde047',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <ZoomIn size={14} /> Ampliar Tabuleiro
              </span>
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: '#f5c542',
                  fontWeight: 900,
                  fontSize: '0.8rem',
                  letterSpacing: '0.12em',
                }}
              >
                <Castle size={15} /> 12ª ARENA OFICIAL · TOKYO ORIGIN
              </span>
              <h3 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 900, color: '#fff' }}>
                CASTELO DE AZUCHI
              </h3>
              <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.6, fontSize: '0.94rem' }}>
                A lendária fortaleza do clã Oda chega totalmente calibrada com{' '}
                <strong>31 espaços interconectados</strong> e <strong>8 zonas coloridas</strong> —
                escadas internas, pátios de tatame e corredores estreitos desenhados sob medida tanto
                para emboscadas de <strong>Flanqueamento</strong> do Oda Nobunaga quanto para o
                controle implacável de zona da <strong>Tomoe Gozen</strong>.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['31 Espaços Calibrados', '8 Zonas Táticas', 'Solo • 2P • Online 24h • Modo Torres'].map((pill) => (
                  <span
                    key={pill}
                    style={{
                      padding: '6px 11px',
                      borderRadius: 999,
                      background: 'rgba(245, 197, 66, 0.14)',
                      border: '1px solid rgba(245, 197, 66, 0.42)',
                      color: '#fde68a',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                    }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ABA 3: NOVO MODO OFFLINE — TORRE DO DESTINO */}
        {activeTab === 'towers' && (
          <div
            style={{
              borderRadius: 16,
              padding: 20,
              background: 'linear-gradient(180deg, rgba(28, 16, 46, 0.96), rgba(11, 8, 20, 0.98))',
              border: '2px solid rgba(192, 132, 252, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: 22,
                alignItems: 'center',
              }}
            >
              <button
                type="button"
                onClick={() =>
                  setZoomItem({
                    title: 'Modo Torre do Destino — Tela Real do Jogo',
                    meta: '3 Torres (10 / 15 / 20 Heróis) • Desafio Survival Arcade',
                    img: assetUrl('/images/beta8/torre-do-destino-preview.jpg'),
                  })
                }
                style={{
                  padding: 0,
                  border: '2px solid rgba(250, 204, 21, 0.55)',
                  borderRadius: 14,
                  overflow: 'hidden',
                  cursor: 'zoom-in',
                  position: 'relative',
                  background: '#09060e',
                }}
              >
                <img
                  src={assetUrl('/images/beta8/torre-do-destino-preview.jpg')}
                  alt="Tela Escolha Seu Destino — Modo Torre do Destino do BRMatched Beta 8.0"
                  style={{ width: '100%', display: 'block' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    right: 10,
                    bottom: 10,
                    padding: '5px 10px',
                    borderRadius: 999,
                    background: 'rgba(0,0,0,0.8)',
                    color: '#fde047',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <ZoomIn size={14} /> Captura Real do Jogo
                </span>
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#c084fc',
                    fontWeight: 900,
                    fontSize: '0.8rem',
                    letterSpacing: '0.12em',
                  }}
                >
                  <Flame size={15} /> NOVO MODO OFFLINE · SURVIVAL ARCADE
                </span>
                <h3 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 900, color: '#fff' }}>
                  TORRE DO DESTINO
                </h3>
                <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.6, fontSize: '0.94rem' }}>
                  Escolha <strong>1 entre os 24 heróis</strong> e encare uma sequência{' '}
                  <strong>100% aleatória de adversários e arenas</strong>! A cada luta vencida, você
                  sobe um degrau da torre, um <strong>novo mapa é sorteado aleatoriamente</strong> e a
                  IA fica progressivamente mais forte (<strong>Fácil → Média → Difícil</strong> até o
                  Chefe Final!), com Auto-Save e placar de recordes!
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 14,
              }}
            >
              {TOWER_TIERS.map((t) => (
                <div
                  key={t.tier}
                  style={{
                    borderRadius: 14,
                    padding: 16,
                    background: 'rgba(15, 23, 42, 0.78)',
                    border: `2px solid ${t.color}66`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <span style={{ color: t.color, fontSize: '0.74rem', fontWeight: 900, letterSpacing: '0.1em' }}>
                    {t.tier}
                  </span>
                  <strong style={{ fontSize: '1.15rem', color: '#fff' }}>{t.name}</strong>
                  <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#fde68a' }}>
                    ⚔️ {t.fights} · 🔥 {t.continues}
                  </div>
                  <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.45 }}>
                    {t.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Zoom HD da Prévia Beta 8.0 */}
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
                border: '2px solid #f5c542',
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
                border: '2px solid rgba(245, 197, 66, 0.65)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <strong style={{ color: '#fff', fontSize: '1.05rem', display: 'block' }}>{zoomItem.title}</strong>
              <span style={{ color: '#fde68a', fontSize: '0.84rem' }}>{zoomItem.meta}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
