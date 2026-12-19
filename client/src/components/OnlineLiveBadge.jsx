import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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

  const leaderboardModal = lbOpen && typeof document !== 'undefined'
    ? createPortal(
      <div
        onClick={(e) => { if (e.target === e.currentTarget) setLbOpen(false); }}
        className="online-lb-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Ranking Online 24h do BRMatched"
      >
        <div className="online-lb-dialog">
          <div className="online-lb-header">
            <div style={{ minWidth: 0 }}>
              <h3 className="online-lb-title">
                <Trophy size={18} style={{ flexShrink: 0 }} />
                <span>RANKING COMUNITÁRIO ONLINE 24H</span>
              </h3>
              <p className="online-lb-sub">
                {lbData
                  ? `${lbData.totalMatches || 0} duelo(s) ranqueado(s) • Vitória = +3 pts · Participação = +1 pt`
                  : 'Placar ao vivo do servidor Online 24h'}
              </p>
            </div>
            <div className="online-lb-header-btns">
              <button
                type="button"
                onClick={fetchLeaderboard}
                className="online-lb-btn-refresh"
              >
                <RefreshCw size={13} /> Atualizar
              </button>
              <button
                type="button"
                onClick={() => setLbOpen(false)}
                aria-label="Fechar ranking"
                className="online-lb-btn-close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {lbLoading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Carregando ranking ao vivo...</div>
          ) : lbError ? (
            <div style={{ padding: '1.5rem', textAlign: 'center', color: '#fca5a5' }}>{lbError}</div>
          ) : (
            <div className="online-lb-grid">
              <div className="online-lb-card">
                <h4>🏆 Top Duelistas</h4>
                {lbData?.topPlayers?.length ? (
                  <div className="online-lb-table-wrap">
                    <table className="online-lb-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Jogador</th>
                          <th>Pts</th>
                          <th>V/D</th>
                          <th>Taxa</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lbData.topPlayers.slice(0, 15).map((p, i) => (
                          <tr key={`${p.name}-${i}`}>
                            <td style={{ fontWeight: 900, color: i === 0 ? '#facc15' : i === 1 ? '#e2e8f0' : i === 2 ? '#f59e0b' : '#94a3b8' }}>{i + 1}º</td>
                            <td style={{ fontWeight: 700 }}>{p.name}</td>
                            <td style={{ fontWeight: 900, color: '#fde047' }}>{p.points}</td>
                            <td><span style={{ color: '#4ade80' }}>{p.wins}</span>/<span style={{ color: '#f87171' }}>{p.losses}</span></td>
                            <td style={{ fontWeight: 700 }}>{p.winRate}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p style={{ color: '#94a3b8', fontSize: '0.84rem', margin: 0 }}>Nenhum duelo ranqueado concluído ainda. Chame um amigo no Discord e inaugure o placar!</p>
                )}
              </div>

              <div className="online-lb-card">
                <h4>⚔️ Heróis Mais Vitoriosos</h4>
                {lbData?.topHeroes?.length ? (
                  <div className="online-lb-table-wrap">
                    <table className="online-lb-table">
                      <thead>
                        <tr>
                          <th>Herói</th>
                          <th>V/D</th>
                          <th>Vitória %</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lbData.topHeroes.slice(0, 18).map((h) => (
                          <tr key={h.heroId}>
                            <td style={{ fontWeight: 700 }}>{h.name}</td>
                            <td><span style={{ color: '#4ade80' }}>{h.wins}</span>/<span style={{ color: '#f87171' }}>{h.losses}</span></td>
                            <td style={{ fontWeight: 800, color: '#fde047' }}>{h.winRate}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p style={{ color: '#94a3b8', fontSize: '0.84rem', margin: 0 }}>As taxas de vitória globais dos 18 heróis aparecerão após os primeiros duelos Online 24h.</p>
                )}
              </div>
            </div>
          )}

          <div className="online-lb-footer">
            <span>Quer encontrar adversários agora? Combine duelos no #procurar-duelo!</span>
            <a
              href={DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="online-lb-discord-cta"
            >
              <MessageSquare size={15} /> Entrar no Discord Oficial
            </a>
          </div>
        </div>
      </div>,
      document.body
    )
    : null;

  return (
    <>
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
        <div className="online-live-top">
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
            <RefreshCw size={13} />
          </button>
        </div>

        <div className="online-live-actions">
          <button
            type="button"
            onClick={openLeaderboard}
            className="online-live-action-btn is-rank"
            title="Ver Ranking Online 24h e Heróis Mais Vitoriosos"
          >
            <Trophy size={13} />
            <span>Ranking 24h</span>
          </button>

          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="online-live-action-btn is-discord"
            title="Entrar no Discord Oficial do BRMatched para combinar duelos no #procurar-duelo"
          >
            <MessageSquare size={13} />
            <span>Discord Oficial</span>
          </a>
        </div>
      </div>

      {leaderboardModal}
    </>
  );
}
