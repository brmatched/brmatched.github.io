import { useState } from 'react';
import { Compass, MapPin, Shield, Swords, Users, ZoomIn, X } from 'lucide-react';
import { assetUrl } from '../utils/assets';

const ARENAS = [
  {
    id: 'recinto_trex',
    name: 'RECINTO DO T-REX',
    collection: 'Beta 9.0 • PRIMAL',
    image: assetUrl('/images/beta9/recinto-trex.jpg'),
    color: '#EF4444',
    zones: '6 Zonas • 26 Espaços',
    players: '2 Jogadores',
    style: 'Tempestade Jurássica & Corredores Largos',
    description:
      'A 13ª arena oficial coloca o duelo sob tempestade e relâmpagos! Seus 26 espaços em 6 zonas amplas foram calibrados para a movimentação em 2 espaços da T-Rex e confrontos selvagens de alta pressão.',
  },
  {
    id: 'recinto_raptores',
    name: 'RECINTO DOS RAPTORES',
    collection: 'Beta 9.0 • PRIMAL',
    image: assetUrl('/images/beta9/recinto-raptores.jpg'),
    color: '#F59E0B',
    zones: '6 Zonas • 28 Espaços + 6 Setas de Sentido Único',
    players: '2 Jogadores',
    style: 'Fosso Central & Setas de Sentido Único',
    description:
      'A 14ª arena oficial estreia as SETAS DE SENTIDO ÚNICO! Salte rapidamente para dentro do fosso central para cercar o oponente com os Raptors — apenas a Lutadora Grande T-Rex consegue ignorar as setas!',
  },
  {
    id: 'vale_primitivo',
    name: 'VALE PRIMITIVO',
    collection: 'Beta 9.0 • PRIMAL',
    image: assetUrl('/images/beta9/vale-primitivo.jpg'),
    color: '#10B981',
    zones: '6 Zonas • 31 Espaços',
    players: '2 Jogadores',
    style: 'Caverna Ancestral, Rio Jurássico & Gargalos de Armadilha',
    description:
      'A 15ª arena oficial leva a batalha às margens de um rio jurássico e cavernas ancestrais! Seus 31 espaços criam gargalos naturais perfeitos para as 8 Armadilhas do Chefe Neandertal e as Fichas de Percepção.',
  },
  {
    id: 'castelo_azuchi',
    name: 'CASTELO DE AZUCHI',
    collection: 'Beta 8.0 • Tokyo Origin',
    image: assetUrl('/images/arenas/castelo-azuchi.jpg'),
    color: '#EF4444',
    zones: '8 Zonas • 31 Espaços',
    players: '2 Jogadores',
    style: 'Fortaleza Feudal, Flanqueamento & Sakura',
    description:
      'A 12ª arena oficial leva o duelo ao majestoso Castelo de Azuchi no Japão Feudal! São 31 espaços calibrados em 8 zonas táticas, desenhadas sob medida para cercos, flanqueamentos com Oda Nobunaga e controle de área com Tomoe Gozen!',
  },
  {
    id: 'point_pleasant',
    name: 'POINT PLEASANT',
    collection: 'Beta 7.0 • Histórias Americanas',
    image: assetUrl('/images/arenas/point-pleasant.jpg'),
    color: '#38BDF8',
    zones: '7 Zonas • 42 Espaços',
    players: '2 Jogadores',
    style: 'Cidade Noturna, Pontes & Longas Rotas Táticas',
    description:
      'A 10ª arena oficial mergulha na atmosfera misteriosa de Point Pleasant! São 42 espaços calibrados em 7 zonas amplas, com pontes e cruzamentos estratégicos ideais para controle de território e duelos à distância.',
  },
  {
    id: 'mcminnville',
    name: 'MCMINNVILLE',
    collection: 'Beta 7.0 • Histórias Americanas',
    image: assetUrl('/images/arenas/mcminnville.jpg'),
    color: '#FACC15',
    zones: '10 Zonas • 42 Espaços',
    players: '2 Jogadores',
    style: 'Plantações de Oregon & 10 Zonas Coloridas',
    description:
      'A 11ª arena oficial traz as plantações iluminadas de McMinnville em 42 espaços divididos em 10 zonas distintas! Um campo amplo e versátil que recompensa posicionamento preciso, flanqueamento e gestão de alcance.',
  },
  {
    id: 'mina_rei_salomao',
    name: 'MINA DO REI SALOMÃO',
    collection: 'Beta 6.0 • Houdini × O Gênio',
    image: assetUrl('/images/arenas/mina-rei-salomao.jpg'),
    color: '#F59E0B',
    zones: '7 Zonas + 6 Passagens Secretas',
    players: '2 Jogadores',
    style: 'Caverna Dourada, Pontes & 6 Túneis Secretos',
    description:
      'A 9ª arena oficial leva a batalha para uma mina ancestral repleta de ouro, águas cristalinas e 6 Passagens Secretas! Atravesse qualquer fechadura em 1 passo para escapar de cercos ou surpreender o adversário pelo flanco.',
  },
  {
    id: 'jardins_suspensos',
    name: 'JARDINS SUSPENSOS',
    collection: 'Beta 5.0 • Batalha das Lendas Vol. 2',
    image: assetUrl('/images/arenas/jardins-suspensos.jpg'),
    color: '#FBBF24',
    zones: '8 Zonas + Terreno Elevado (+1 ATK)',
    players: '2 Jogadores',
    style: 'Terraços da Babilônia & Setas +1 de Ataque',
    description:
      'A 8ª arena oficial estreia o TERRENO ELEVADO! Sempre que um lutador atacar seguindo uma seta dourada para um espaço abaixo, ganha +1 no valor do ataque (incancelável — e vale também em Ataques Bônus!).',
  },
  {
    id: 'heorot',
    name: 'HEOROT',
    collection: 'Beta 4.0 • Beowulf vs Chapeuzinho',
    image: assetUrl('/images/news/heorot-40-preview.png'),
    color: '#F59E0B',
    zones: '7 Zonas + 5 Portas Táticas',
    players: '2 Jogadores',
    style: 'Salão de Hidromel & Portas Fecháveis',
    description:
      'O lendário salão de hidromel nórdico estreia as Portas Táticas! Feche até 3 portas simultaneamente sem gastar movimento para bloquear rotas e cortar linhas de visão — ou gaste 1 movimento para abri-las e invadir a sala!',
  },
  {
    id: 'soho',
    name: 'SOHO',
    collection: 'Beta 3.0 • Londres Meia-Noite',
    image: assetUrl('/images/arenas/soho.jpg'),
    color: '#f5c542',
    zones: '6 Zonas',
    players: '2 a 4 Jogadores',
    style: 'Ruas Noturnas & Emboscadas',
    description:
      'Vielas londrinas iluminadas a gás e encobertas por bruma. Suas conexões centrais criam rotas rápidas de flanqueamento e combates intensos pelas esquinas de Londres.',
  },
  {
    id: 'mansao_baskerville',
    name: 'MANSÃO BASKERVILLE',
    collection: 'Beta 3.0 • Londres Meia-Noite',
    image: assetUrl('/images/arenas/mansao-baskerville.jpg'),
    color: '#a855f7',
    zones: '6 Zonas + 4 Passagens Secretas',
    players: '2 a 4 Jogadores',
    style: 'Passagens Secretas & Mansão Gótica',
    description:
      'Salões assombrados ligados por 4 Passagens Secretas que permitem atravessar a mansão em 1 passo! Domine os atalhos escondidos para cercar o adversário ou escapar em segurança.',
  },
  {
    id: 'sherwood',
    name: 'FLORESTA DE SHERWOOD',
    collection: 'Beta 2.0 • Robin Hood vs Pé-Grande',
    image: assetUrl('/images/arenas/sherwood.jpg'),
    color: '#43B54B',
    zones: '5 Zonas',
    players: '2 Jogadores',
    style: 'Emboscadas & Flanqueamento',
    description:
      'Trilhas fechadas sob a copa densa de Sherwood. Espaços multi-zona no centro criam pontos perfeitos para ataques à distância, recuos táticos e cercos com ajudantes.',
  },
  {
    id: 'marmoreal',
    name: 'MARMOREAL',
    collection: 'Beta 2.0 • Batalha das Lendas Vol. 1',
    image: assetUrl('/images/arenas/marmoreal.jpg'),
    color: '#e879a9',
    zones: '7 Zonas',
    players: '2 a 4 Jogadores',
    style: 'Jardins & Passagens Elevadas',
    description:
      'Pátio clássico cercado por cerejeiras e escadarias. Suas 7 zonas coloridas oferecem múltiplas rotas de fuga e grandes duelos táticos tanto em 1v1 quanto em batalhas para 4 jogadores.',
  },
  {
    id: 'sarpedon',
    name: 'SARPEDON',
    collection: 'Beta 2.0 • Batalha das Lendas Vol. 1',
    image: assetUrl('/images/arenas/sarpedon.jpg'),
    color: '#24d1ff',
    zones: '6 Zonas',
    players: '2 a 4 Jogadores',
    style: 'Ilha Grega & Convés do Navio',
    description:
      'Uma arena dividida entre ruínas mitológicas à beira-mar e o convés de um navio corsário. Controlar as pontes de areia e água decide quem domina o ritmo da partida!',
  },
  {
    id: 'yukon',
    name: 'YUKON',
    collection: 'Beta 2.0 • Robin Hood vs Pé-Grande',
    image: assetUrl('/images/arenas/yukon.jpg'),
    color: '#FF7A18',
    zones: '6 Zonas',
    players: '2 Jogadores',
    style: 'Desfiladeiro de Outono',
    description:
      'Terreno acidentado cercado por rochas e folhagem outonal. Ideal para combates intensos corpo a corpo e controle de zonas isoladas para comprar cartas extras.',
  },
];

export default function ArenasSection() {
  const [activeArena, setActiveArena] = useState(ARENAS[0]);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section id="arenas" className="section">
      <div className="container">
        <div className="section-header" data-reveal="">
          <div>
            <span className="eyebrow" style={{ color: '#24d1ff' }}>
              <Compass size={13} /> Tabuleiros Oficiais • Beta 8.0 (12 Arenas)
            </span>
            <h2 className="comic-title section-heading">ARENAS DE BATALHA ILUSTRADAS</h2>
          </div>
          <p className="section-subtitle">
            O lado <strong style={{ color: 'var(--text-main)' }}>Tabuleiro</strong> do Sistema DBT:
            cada espaço colorido define linhas de visão, alcance de ataques à distância e zonas de
            habilidades especiais.
          </p>
        </div>

        <div
          className="fighter-dossier"
          key={activeArena.id}
          style={{
            '--fighter-color': activeArena.color,
            '--fighter-soft': `${activeArena.color}28`,
            '--fighter-glow': `${activeArena.color}55`,
          }}
          data-reveal="delay-1"
        >
          {/* Top Arena Switcher Bar */}
          <div className="arena-switcher-bar">
            {ARENAS.map((arena) => {
              const isSelected = arena.id === activeArena.id;
              return (
                <button
                  key={arena.id}
                  type="button"
                  onClick={() => setActiveArena(arena)}
                  className={`comic-btn comic-btn-sm arena-switcher-btn ${isSelected ? 'comic-btn-yellow' : 'comic-btn-white'}`}
                  style={
                    isSelected
                      ? { background: arena.color, color: '#060a11', borderColor: '#f4f1ea' }
                      : undefined
                  }
                >
                  <MapPin size={14} />
                  {arena.name}
                </button>
              );
            })}
          </div>

          <div
            className="grid-2-col arena-content-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.25fr 0.75fr',
              gap: '1.8rem',
              padding: '1.6rem',
              alignItems: 'center',
            }}
          >
            {/* Interactive Full Map Preview */}
            <button
              type="button"
              onClick={() => setZoomed(true)}
              title={`Ampliar mapa ${activeArena.name}`}
              style={{
                position: 'relative',
                padding: 0,
                border: `2px solid ${activeArena.color}`,
                borderRadius: '14px',
                overflow: 'hidden',
                background: '#05080f',
                cursor: 'zoom-in',
                boxShadow: `0 24px 48px -18px rgba(0,0,0,0.9), 0 0 32px -12px ${activeArena.color}66`,
                display: 'block',
                width: '100%',
              }}
            >
              <img
                src={activeArena.image}
                alt={`Mapa oficial da arena ${activeArena.name} no BRMatched`}
                style={{ display: 'block', width: '100%', height: 'auto' }}
              />
              <span
                className="stat-pill"
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  background: 'rgba(4, 7, 13, 0.88)',
                  borderColor: activeArena.color,
                }}
              >
                <ZoomIn size={14} color={activeArena.color} /> Ampliar Mapa
              </span>
            </button>

            {/* Arena Tactical Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <span
                  className="mono"
                  style={{ fontSize: '0.73rem', fontWeight: 700, color: activeArena.color, letterSpacing: '0.09em' }}
                >
                  {activeArena.collection.toUpperCase()}
                </span>
                <h3 className="comic-title" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.7rem)', margin: '0.25rem 0 0' }}>
                  {activeArena.name}
                </h3>
              </div>

              <p style={{ margin: 0, color: 'var(--text-soft)', lineHeight: 1.65, fontSize: '0.96rem' }}>
                {activeArena.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                <span className="stat-pill">
                  <Compass size={14} color={activeArena.color} /> {activeArena.zones}
                </span>
                <span className="stat-pill">
                  <Users size={14} color="#f5c542" /> {activeArena.players}
                </span>
              </div>

              <div
                style={{
                  padding: '0.95rem 1.15rem',
                  borderRadius: '12px',
                  background: 'rgba(6, 10, 18, 0.72)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                  DESTAQUE TÁTICO
                </div>
                <div style={{ fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Swords size={15} color={activeArena.color} />
                  {activeArena.style}
                </div>
              </div>

              {/* Mini thumbnail selector */}
              <div className="arena-thumbs-grid">
                {ARENAS.map((a) => {
                  const sel = a.id === activeArena.id;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setActiveArena(a)}
                      title={a.name}
                      style={{
                        padding: 0,
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border: sel ? `2px solid ${a.color}` : '1px solid rgba(255,255,255,0.14)',
                        opacity: sel ? 1 : 0.58,
                        cursor: 'pointer',
                        background: '#05080f',
                        aspectRatio: '16 / 10',
                      }}
                    >
                      <img
                        src={a.image}
                        alt={a.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                }}
              >
                <Shield size={15} color="#10d876" style={{ flexShrink: 0 }} />
                Todas as 11 arenas (incluindo Point Pleasant e McMinnville do Beta 7.0, Mina do Rei Salomão com 6 Passagens Secretas, Jardins Suspensos com Terreno Elevado +1, Heorot com Portas Táticas e Mansão Baskerville) já vêm desbloqueadas gratuitamente no Beta 7.0!
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Map Lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          className="modal-backdrop"
          onClick={() => setZoomed(false)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '1040px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.9rem',
            }}
          >
            <div className="lightbox-header">
              <span className="comic-title lightbox-title" style={{ color: activeArena.color }}>
                {activeArena.name} — {activeArena.zones}
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="comic-btn comic-btn-sm comic-btn-yellow"
              >
                <X size={15} /> Fechar
              </button>
            </div>
            <img
              src={activeArena.image}
              alt={`Mapa ampliado: ${activeArena.name}`}
              style={{
                width: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: '16px',
                border: `2px solid ${activeArena.color}`,
                boxShadow: '0 28px 64px rgba(0, 0, 0, 0.92)',
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
