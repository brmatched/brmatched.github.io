import { useCallback, useEffect, useRef, useState } from 'react';
import { Radio, RefreshCw, Swords, Users } from 'lucide-react';

const ONLINE_SERVER_URL = (
  import.meta.env.VITE_REPORTS_API_URL || 'https://brmatched-online.onrender.com'
).replace(/\/+$/, '');

const POLL_INTERVAL_MS = 30_000;
const FETCH_TIMEOUT_MS = 18_000;

export default function OnlineLiveBadge() {
  const [status, setStatus] = useState('connecting'); // 'connecting' | 'waking' | 'online' | 'offline'
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const mountedRef = useRef(true);
  const retryTimerRef = useRef(null);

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
    </div>
  );
}
