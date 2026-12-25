import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, Download, MessageSquare, RefreshCw, Shield, Swords, Trophy } from 'lucide-react';
import { FIGHTERS } from '../data/fighters';

const DISCORD_INVITE_URL = 'https://discord.gg/QJt2bXkNsU';
const ONLINE_SERVER_URL = (
  import.meta.env.VITE_REPORTS_API_URL || 'https://brmatched-online.onrender.com'
).replace(/\/+$/, '');

const FETCH_TIMEOUT_MS = 18_000;
const REFRESH_INTERVAL_MS = 60_000;

function formatUpdatedAt(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function LeaderboardSection() {
  const [status, setStatus] = useState('loading'); // 'loading' | 'waking' | 'ready' | 'error'
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const mountedRef = useRef(true);
  const retryTimerRef = useRef(null);

  const fighterMap = useMemo(() => {
    const map = {};
    for (const f of FIGHTERS) {
      map[f.id] = f;
    }
    // Aliases do servidor Online 24h
    map.reiarthur = map.arthur;
    map.pe_grande = map.pegrande;
    map.bigfoot = map.pegrande;
    map.robin_hood = map.robinhood;
    map.maria_sangrenta = map.bloodymary;
    map.sun_wukong = map.sunwukong;
    map.nikola_tesla = map.nikolatesla;
    map.jill_trent = map.jilltrent;
    map.annie_christmas = map.anniechristmas;
    return map;
  }, []);

  const fetchLeaderboard = useCallback(async (isManual = false) => {
    if (!mountedRef.current) return;
    if (isManual) setRefreshing(true);

    const wakeTimer = setTimeout(() => {
      if (mountedRef.current) {
        setStatus((prev) => (prev === 'loading' ? 'waking' : prev));
      }
    }, 2400);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const res = await fetch(`${ONLINE_SERVER_URL}/api/leaderboard`, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!mountedRef.current) return;
      if (json && json.ok) {
        setData({
          totalMatches: Number(json.totalMatches) || 0,
          updatedAt: json.updatedAt || null,
          topPlayers: Array.isArray(json.topPlayers) ? json.topPlayers.slice(0, 5) : [],
          topHeroes: Array.isArray(json.topHeroes) ? json.topHeroes.slice(0, 5) : [],
        });
        setStatus('ready');
      } else {
        throw new Error('Resposta inválida');
      }
    } catch {
      if (!mountedRef.current) return;
      setStatus((prev) => {
        if (prev === 'loading' || prev === 'waking') {
          clearTimeout(retryTimerRef.current);
          retryTimerRef.current = setTimeout(() => {
            if (mountedRef.current) fetchLeaderboard(false);
          }, 5000);
          return 'waking';
        }
        return 'error';
      });
    } finally {
      clearTimeout(wakeTimer);
      clearTimeout(timeoutId);
      if (mountedRef.current && isManual) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    fetchLeaderboard(false);

    const interval = setInterval(() => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        fetchLeaderboard(false);
      }
    }, REFRESH_INTERVAL_MS);

    return () => {
      mountedRef.current = false;
      clearInterval(interval);
      clearTimeout(retryTimerRef.current);
    };
  }, [fetchLeaderboard]);

  const topPlayers = data?.topPlayers || [];
  const topHeroes = data?.topHeroes || [];
  const totalMatches = data?.totalMatches || 0;
  const updatedLabel = formatUpdatedAt(data?.updatedAt);

  return (
    <section id="ranking" className="section lb-live-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <div>
            <span className="eyebrow" style={{ color: '#f5c542' }}>
              <Trophy size={13} /> Online 24h • Placar Oficial Ao Vivo
            </span>
            <h2 className="comic-title section-heading">RANKING COMUNITÁRIO</h2>
            <p className="lb-live-lead">
              Acompanhe em tempo real o <strong>Top 5 Duelistas</strong> e os{' '}
              <strong>Top 5 Heróis mais vitoriosos</strong> nas Salas Online 24h do BRMatched.
            </p>
          </div>

          <div className="lb-live-header-actions">
            {status === 'ready' && (
              <span className="stat-pill">
                <Swords size={13} color="#24d1ff" /> {totalMatches}{' '}
                {totalMatches === 1 ? 'duelo ranqueado' : 'duelos ranqueados'}
              </span>
            )}
            <button
              type="button"
              className="comic-btn comic-btn-sm comic-btn-white"
              onClick={() => fetchLeaderboard(true)}
              disabled={refreshing}
              title="Atualizar placar ao vivo"
            >
              <RefreshCw size={14} className={refreshing ? 'ol-live-spin' : ''} />
              Atualizar
            </button>
          </div>
        </div>

        <div className="comic-panel halftone-cyan lb-live-panel" data-reveal>
          {(status === 'loading' || status === 'waking') && !data && (
            <div className="lb-live-state">
              <RefreshCw size={22} className="ol-live-spin" color="#24d1ff" />
              <p>
                {status === 'waking'
                  ? 'Acordando servidor Online 24h… o placar ao vivo aparecerá em alguns segundos.'
                  : 'Carregando Ranking Comunitário Online 24h…'}
              </p>
            </div>
          )}

          {status === 'error' && !data && (
            <div className="lb-live-state">
              <Shield size={24} color="#f5c542" />
              <p>
                Não foi possível conectar ao servidor Online 24h agora. Clique em{' '}
                <strong>Atualizar</strong> para tentar novamente.
              </p>
              <button
                type="button"
                className="comic-btn comic-btn-sm comic-btn-yellow"
                onClick={() => fetchLeaderboard(true)}
              >
                <RefreshCw size={14} /> Tentar novamente
              </button>
            </div>
          )}

          {data && totalMatches === 0 && (
            <div className="lb-live-empty">
              <div className="lb-live-empty-badge">
                <Crown size={20} color="#f5c542" />
                <span>TEMPORADA BETA 7.0 ABERTA</span>
              </div>
              <h3 className="comic-title lb-live-empty-title">
                SEJA O PRIMEIRO LÍDER DO RANKING ONLINE 24H!
              </h3>
              <p className="lb-live-empty-copy">
                Toda partida concluída em <strong>Salas Públicas</strong> ou{' '}
                <strong>Salas Privadas Online 24h</strong> soma pontos automaticamente aqui no site
                e dentro do jogo (vitórias, taxa de acerto e desempenho por herói).
              </p>
              <div className="lb-live-empty-ctas">
                <Link to="/downloads" className="comic-btn comic-btn-emerald">
                  <Download size={18} /> Baixar Grátis (PC)
                </Link>
                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="comic-btn comic-btn-white"
                >
                  <MessageSquare size={17} /> Chamar adversário no Discord
                </a>
              </div>
            </div>
          )}

          {data && totalMatches > 0 && (
            <div className="lb-live-grid">
              {/* Top 5 Duelistas */}
              <div className="lb-live-card">
                <div className="lb-live-card-head">
                  <h3 className="comic-title lb-live-card-title">
                    <Crown size={18} color="#f5c542" /> TOP 5 DUELISTAS
                  </h3>
                  <span className="mono lb-live-card-tag">PONTOS • VITÓRIAS</span>
                </div>

                <ol className="lb-live-list">
                  {topPlayers.map((p, idx) => (
                    <li key={`${p.name}-${idx}`} className={`lb-live-row rank-${idx + 1}`}>
                      <span className={`lb-live-pos pos-${idx + 1}`}>#{idx + 1}</span>
                      <div className="lb-live-main">
                        <strong className="lb-live-name">{p.name}</strong>
                        <span className="lb-live-sub">
                          Favorito: <b>{p.favoriteHero || '—'}</b> • {p.wins}V / {p.losses}D ({p.winRate}%)
                        </span>
                      </div>
                      <div className="lb-live-score mono">
                        <strong>{p.points}</strong>
                        <span>pts</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Top 5 Heróis */}
              <div className="lb-live-card">
                <div className="lb-live-card-head">
                  <h3 className="comic-title lb-live-card-title">
                    <Swords size={18} color="#24d1ff" /> TOP 5 HERÓIS
                  </h3>
                  <span className="mono lb-live-card-tag">TAXA DE VITÓRIA</span>
                </div>

                <ol className="lb-live-list">
                  {topHeroes.map((h, idx) => {
                    const fighter = fighterMap[h.heroId];
                    return (
                      <li key={`${h.heroId}-${idx}`} className={`lb-live-row rank-${idx + 1}`}>
                        <span className={`lb-live-pos pos-${idx + 1}`}>#{idx + 1}</span>
                        {fighter?.image && (
                          <img
                            src={fighter.image}
                            alt={h.name}
                            className="lb-live-avatar"
                            loading="lazy"
                          />
                        )}
                        <div className="lb-live-main">
                          <strong className="lb-live-name">{h.name}</strong>
                          <div className="lb-live-bar-wrap" aria-hidden="true">
                            <div
                              className="lb-live-bar-fill"
                              style={{
                                width: `${Math.max(8, Math.min(100, h.winRate))}%`,
                                background: fighter?.color || '#24d1ff',
                              }}
                            />
                          </div>
                          <span className="lb-live-sub">
                            {h.wins}V / {h.losses}D em {h.matches}{' '}
                            {h.matches === 1 ? 'duelo' : 'duelos'}
                          </span>
                        </div>
                        <div className="lb-live-score mono">
                          <strong>{h.winRate}%</strong>
                          <span>WR</span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}

          {updatedLabel && (
            <div className="lb-live-footer mono">
              Atualizado em {updatedLabel} • Fonte: Servidor Online 24h BRMatched
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
