import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquare, Radio, RefreshCw, Swords, Trophy, Users, X } from 'lucide-react';

const DISCORD_INVITE_URL = 'https://discord.gg/QJt2bXkNsU';

const ONLINE_SERVER_URL = (
  import.meta.env.VITE_REPORTS_API_URL || 'https://brmatched-online.onrender.com'
).replace(/\/+$/, '');

const POLL_INTERVAL_MS = 30_000;
const FETCH_TIMEOUT_MS = 18_000;

export default function OnlineLiveBadge() {
  const [status, setStatus] = useState('connecting'); // 'connecting' | 'waking' | 'online' | 'offline'
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [lbOpen, setLbOpen] = useState(false);
  const [lbLoading, setLbLoading] = useState(false);
  const [lbData, setLbData] = useState(null);
  const [lbError, setLbError] = useState('');
  const mountedRef = useRef(true);
  const retryTimerRef = useRef(null);

  const fetchLeaderboard = useCallback(async () => {
    setLbLoading(true);
    setLbError('');
    try {
      const res = await fetch(`${ONLINE_SERVER_URL}/api/leaderboard`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!mountedRef.current) return;
      if (json && json.ok) setLbData(json);
      else throw new Error('Resposta inválida');
    } catch {
      if (mountedRef.current) setLbError('Servidor Online 24h acordando ou temporariamente indisponível. Tente novamente em alguns segundos.');
    } finally {
      if (mountedRef.current) setLbLoading(false);
    }
  }, []);

  const openLeaderboard = () => {
    setLbOpen(true);
    fetchLeaderboard();
  };

  const fetchHealth = useCallback(async (isManual = false) => {
    if (!mountedRef.current) return;
    if (isManual) setRefreshing(true);

    const wakeTimer = setTimeout(() => {
      if (mountedRef.current) {
        setStatus((prev) => (prev === 'connecting' ? 'waking' : prev));
      }
    }, 2400);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const res = await fetch(`${ONLINE_SERVER_URL}/api/health`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!mountedRef.current) return;

      if (json && json.ok) {
        setData({
          version: json.version || '5.3.0',
          connectedPlayers: Number(json.connectedPlayers) || 0,
          publicRoomsOpen: Number(json.publicRoomsOpen) || 0,
          roomsActive: Number(json.roomsActive) || 0,
        });
        setStatus('online');
      } else {
        throw new Error('Resposta inválida');
      }
    } catch {
      if (!mountedRef.current) return;
      setStatus((prev) => {
        // Se estava acordando (cold-start do Render), faz uma 2ª tentativa suave antes de cair no fallback
        if (prev === 'connecting' || prev === 'waking') {
          clearTimeout(retryTimerRef.current);
          retryTimerRef.current = setTimeout(() => {
            if (mountedRef.current) fetchHealth(false);
          }, 5000);
          return 'waking';
        }
        return 'offline';
      });
    } finally {
      clearTimeout(wakeTimer);
      clearTimeout(timeoutId);
      if (mountedRef.current && isManual) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    fetchHealth(false);

    const interval = setInterval(() => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        fetchHealth(false);
      }
    }, POLL_INTERVAL_MS);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchHealth(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mountedRef.current = false;
      clearInterval(interval);
      clearTimeout(retryTimerRef.current);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [fetchHealth]);

  const players = data?.connectedPlayers ?? 0;
  const publicRooms = data?.publicRoomsOpen ?? 0;
  const activeRooms = data?.roomsActive ?? 0;

  const playersLabel =
    players === 1 ? '1 jogador online' : `${players} jogadores online`;
  const roomsLabel =
    publicRooms === 1
      ? '1 sala pública aberta'
      : publicRooms > 1
        ? `${publicRooms} salas públicas abertas`
        : activeRooms > 0
          ? `${activeRooms} ${activeRooms === 1 ? 'duelo ativo' : 'duelos ativos'}`
          : '0 salas públicas abertas';

  const stateClass =
    status === 'online'
      ? 'is-online'
      : status === 'offline'
        ? 'is-offline'
        : 'is-waking';

  return (
    <div
      className={`online-live-badge ${stateClass}`}
      role="status"
      aria-live="polite"
      title={
        status === 'online' && data
          ? `Servidor brmatched-online v${data.version} operacional (atualiza a cada 30s)`
          : 'Status ao vivo do servidor Online 24h do BRMatched'
      }
    >
      <span className="online-live-dot" aria-hidden="true" />

      {status === 'online' ? (
        <div className="online-live-content">
          <span className="online-live-title">
            <Radio size={13} />
            Servidor Online 24h
          </span>
          <span className="online-live-sep" aria-hidden="true">•</span>
          <span className={`online-live-metric ${players > 0 ? 'is-hot' : ''}`}>
            <Users size={12} />
            {playersLabel}
          </span>
          <span className="online-live-sep" aria-hidden="true">•</span>
          <span className={`online-live-metric ${publicRooms > 0 ? 'is-highlight' : ''}`}>
            <Swords size={12} />
            {roomsLabel}
          </span>
        </div>
      ) : status === 'offline' ? (
        <div className="online-live-content">
          <span className="online-live-title">Salas Online 24h</span>
          <span className="online-live-sep" aria-hidden="true">•</span>
          <span className="online-live-metric">Disponível no jogo PC</span>
        </div>
      ) : (
        <div className="online-live-content">
          <span className="online-live-title">
            <Radio size={13} />
            Servidor Online 24h
          </span>
          <span className="online-live-sep" aria-hidden="true">•</span>
          <span className="online-live-metric">
            {status === 'waking' ? 'Acordando servidor 24h...' : 'Verificando status ao vivo...'}
          </span>
        </div>
      )}

      <button
        type="button"
        className={`online-live-refresh ${refreshing ? 'is-spinning' : ''}`}
        onClick={() => fetchHealth(true)}
        aria-label="Atualizar status do servidor Online 24h"
        title="Atualizar agora"
      >
        <RefreshCw size={12} />
      </button>

      <button
        type="button"
        onClick={openLeaderboard}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.32rem',
          padding: '0.24rem 0.62rem',
          borderRadius: '999px',
          border: '1px solid rgba(250, 204, 21, 0.55)',
          background: 'rgba(202, 138, 4, 0.22)',
          color: '#fef08a',
          fontSize: '0.73rem',
          fontWeight: 800,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
        title="Ver Ranking Online 24h e Heróis Mais Vitoriosos"
      >
        <Trophy size={12} />
        Ranking 24h
      </button>

      <a
        href={DISCORD_INVITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.32rem',
          padding: '0.24rem 0.66rem',
          borderRadius: '999px',
          border: '1px solid rgba(142, 161, 225, 0.65)',
          background: '#5865F2',
          color: '#ffffff',
          fontSize: '0.73rem',
          fontWeight: 800,
          textDecoration: 'none',
          whiteSpace: 'nowrap',
        }}
        title="Entrar no Discord Oficial do BRMatched para combinar duelos no #procurar-duelo"
      >
        <MessageSquare size={12} />
        Discord Oficial
      </a>

      {lbOpen && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setLbOpen(false); }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(4, 8, 18, 0.84)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Ranking Online 24h do BRMatched"
        >
          <div
            style={{
              width: 'min(920px, 96vw)',
              maxHeight: '86vh',
              overflowY: 'auto',
              borderRadius: '18px',
              background: 'linear-gradient(180deg, #0d1629 0%, #070c17 100%)',
              border: '2px solid rgba(250, 204, 21, 0.55)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.85)',
              padding: '1.25rem 1.4rem',
              color: '#f8fafc',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid rgba(148,163,184,0.2)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#facc15', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Trophy size={18} /> RANKING COMUNITÁRIO ONLINE 24H
                </h3>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#94a3b8' }}>
                  {lbData ? `${lbData.totalMatches || 0} duelo(s) ranqueado(s) • Vitória = +3 pts · Participação = +1 pt` : 'Placar ao vivo do servidor Online 24h'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={fetchLeaderboard}
                  style={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(148,163,184,0.35)', color: '#e2e8f0', borderRadius: '8px', padding: '0.4rem 0.65rem', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <RefreshCw size={12} /> Atualizar
                </button>
                <button
                  type="button"
                  onClick={() => setLbOpen(false)}
                  aria-label="Fechar ranking"
                  style={{ background: 'rgba(239,68,68,0.18)', border: '1px solid rgba(239,68,68,0.45)', color: '#fecaca', borderRadius: '8px', padding: '0.4rem', cursor: 'pointer', display: 'inline-flex' }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {lbLoading ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Carregando ranking ao vivo...</div>
            ) : lbError ? (
              <div style={{ padding: '1.5rem', textAlign: 'center', color: '#fca5a5' }}>{lbError}</div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                <div style={{ background: 'rgba(15,23,42,0.75)', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '12px', padding: '0.95rem' }}>
                  <h4 style={{ margin: '0 0 0.7rem', fontSize: '0.85rem', letterSpacing: '0.06em', color: '#fde047', textTransform: 'uppercase' }}>🏆 Top Duelistas</h4>
                  {lbData?.topPlayers?.length ? (
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                      <thead>
                        <tr style={{ color: '#94a3b8', borderBottom: '1px solid rgba(148,163,184,0.2)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem' }}>#</th>
                          <th style={{ padding: '0.35rem' }}>Jogador</th>
                          <th style={{ padding: '0.35rem' }}>Pts</th>
                          <th style={{ padding: '0.35rem' }}>V/D</th>
                          <th style={{ padding: '0.35rem' }}>Taxa</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lbData.topPlayers.slice(0, 15).map((p, i) => (
                          <tr key={`${p.name}-${i}`} style={{ borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                            <td style={{ padding: '0.4rem 0.35rem', fontWeight: 900, color: i === 0 ? '#facc15' : i === 1 ? '#e2e8f0' : i === 2 ? '#f59e0b' : '#94a3b8' }}>{i + 1}º</td>
                            <td style={{ padding: '0.4rem 0.35rem', fontWeight: 700 }}>{p.name}</td>
                            <td style={{ padding: '0.4rem 0.35rem', fontWeight: 900, color: '#fde047' }}>{p.points}</td>
                            <td style={{ padding: '0.4rem 0.35rem' }}><span style={{ color: '#4ade80' }}>{p.wins}</span>/<span style={{ color: '#f87171' }}>{p.losses}</span></td>
                            <td style={{ padding: '0.4rem 0.35rem', fontWeight: 700 }}>{p.winRate}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p style={{ color: '#94a3b8', fontSize: '0.82rem', margin: 0 }}>Nenhum duelo ranqueado concluído ainda. Chame um amigo no Discord e inaugure o placar!</p>
                  )}
                </div>

                <div style={{ background: 'rgba(15,23,42,0.75)', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '12px', padding: '0.95rem' }}>
                  <h4 style={{ margin: '0 0 0.7rem', fontSize: '0.85rem', letterSpacing: '0.06em', color: '#fde047', textTransform: 'uppercase' }}>⚔️ Heróis Mais Vitoriosos</h4>
                  {lbData?.topHeroes?.length ? (
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                      <thead>
                        <tr style={{ color: '#94a3b8', borderBottom: '1px solid rgba(148,163,184,0.2)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem' }}>Herói</th>
                          <th style={{ padding: '0.35rem' }}>V/D</th>
                          <th style={{ padding: '0.35rem' }}>Vitória %</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lbData.topHeroes.slice(0, 18).map((h) => (
                          <tr key={h.heroId} style={{ borderBottom: '1px solid rgba(148,163,184,0.1)' }}>
                            <td style={{ padding: '0.4rem 0.35rem', fontWeight: 700 }}>{h.name}</td>
                            <td style={{ padding: '0.4rem 0.35rem' }}><span style={{ color: '#4ade80' }}>{h.wins}</span>/<span style={{ color: '#f87171' }}>{h.losses}</span></td>
                            <td style={{ padding: '0.4rem 0.35rem', fontWeight: 800, color: '#fde047' }}>{h.winRate}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p style={{ color: '#94a3b8', fontSize: '0.82rem', margin: 0 }}>As taxas de vitória globais dos 18 heróis aparecerão após os primeiros duelos Online 24h.</p>
                  )}
                </div>
              </div>
            )}

            <div style={{ marginTop: '1rem', paddingTop: '0.8rem', borderTop: '1px solid rgba(148,163,184,0.18)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Quer encontrar adversários agora? Combine duelos no #procurar-duelo!</span>
              <a
                href={DISCORD_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 0.9rem', borderRadius: '999px', background: '#5865F2', color: '#fff', fontWeight: 800, fontSize: '0.8rem', textDecoration: 'none' }}
              >
                <MessageSquare size={14} /> Entrar no Discord Oficial
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
