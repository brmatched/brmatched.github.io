import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileArchive,
  HardDrive,
  Monitor,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DonateBannerCompact } from '../components/DonateSection';
import { FALLBACK_RELEASES } from '../data/staticData';
import { api, formatBytes, formatDateBR } from '../services/api';

const CHANNEL_STYLE = {
  stable: { label: 'ESTÁVEL', bg: '#10d876', color: '#04190e' },
  beta: { label: 'BETA', bg: '#f5c542', color: '#08101a' },
  alpha: { label: 'ALPHA', bg: '#e62429', color: '#ffffff' },
};

function extractSha256(release) {
  if (release?.sha256) return release.sha256;
  const match = String(release?.changelog || '').match(/[a-f0-9]{64}/i);
  return match ? match[0] : '';
}

function parseChangelogLines(changelog) {
  return String(changelog || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && !/sha-?256/i.test(line))
    .map((line) =>
      line
        .replace(/^[-*•]\s*/, '')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .trim()
    )
    .filter(Boolean);
}

export default function Downloads() {
  const { user } = useAuth();
  const [releases, setReleases] = useState(FALLBACK_RELEASES);
  const [filter, setFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);
  const [expandedHistoryId, setExpandedHistoryId] = useState(null);

  function loadReleases() {
    api
      .getReleases()
      .then((res) => {
        if (Array.isArray(res.releases) && res.releases.length > 0) {
          setReleases(res.releases);
        }
      })
      .catch(() => {});
  }

  useEffect(() => {
    loadReleases();
  }, []);

  const latest = releases.find((r) => r.is_latest) || releases[0];
  const availableChannels = Array.from(new Set(releases.map((r) => r.channel).filter(Boolean)));
  const showChannelFilters = availableChannels.length > 1;
  const filtered =
    filter === 'all' ? releases : releases.filter((r) => r.channel === filter);

  const latestSha = extractSha256(latest);
  const latestNotes = parseChangelogLines(latest?.changelog);

  function handleDownload(release) {
    window.location.href = api.getDownloadUrl(release);
    setTimeout(loadReleases, 800);
  }

  function handleCopySha(release, sha) {
    if (!sha) return;
    navigator.clipboard?.writeText(sha).then(() => {
      setCopiedId(release.id);
      setTimeout(() => setCopiedId(null), 1800);
    });
  }

  return (
    <div className="section" style={{ paddingTop: '2.8rem' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <div>
            <span className="eyebrow" style={{ color: '#10d876' }}>
              <Monitor size={13} /> 100% Gratuito • Windows PC (x64)
            </span>
            <h1 className="comic-title section-heading">CENTRAL DE DOWNLOADS</h1>
          </div>

          {user?.role === 'admin' && (
            <Link to="/dashboard?tab=admin" className="comic-btn comic-btn-magenta">
              <Upload size={17} />
              Subir Nova Versão (.exe / .zip)
            </Link>
          )}
        </div>

        {/* Featured Latest Release Card */}
        {latest ? (
          <div className="comic-panel halftone-yellow dl-featured-card">
            <div className="dl-featured-grid">
              {/* Left: Main Info + Specs + Primary Download Button */}
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
                  <span className="comic-tag" style={{ background: '#10d876', color: '#04190e' }}>
                    <Sparkles size={13} /> VERSÃO MAIS RECENTE
                  </span>
                  <span
                    className="comic-tag"
                    style={{
                      background: (CHANNEL_STYLE[latest.channel] || CHANNEL_STYLE.beta).bg,
                      color: (CHANNEL_STYLE[latest.channel] || CHANNEL_STYLE.beta).color,
                    }}
                  >
                    {(CHANNEL_STYLE[latest.channel] || CHANNEL_STYLE.beta).label}
                  </span>
                  <span className="stat-pill">{latest.version}</span>
                </div>

                <h2
                  className="comic-title"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)', margin: '0 0 1.15rem', color: '#f5c542' }}
                >
                  {latest.title}
                </h2>

                {/* 4-Tile Key Metadata Grid */}
                <div className="dl-specs-grid">
                  <div className="dl-spec-tile">
                    <span className="dl-spec-label">
                      <HardDrive size={13} color="#24d1ff" /> Tamanho
                    </span>
                    <strong className="dl-spec-value mono">
                      {latest.file_size ? formatBytes(latest.file_size) : '—'}
                    </strong>
                  </div>
                  <div className="dl-spec-tile">
                    <span className="dl-spec-label">
                      <Monitor size={13} color="#10d876" /> Sistema compatível
                    </span>
                    <strong className="dl-spec-value">
                      {latest.platform || 'Windows 10/11 (x64)'}
                    </strong>
                  </div>
                  <div className="dl-spec-tile">
                    <span className="dl-spec-label">
                      <Calendar size={13} color="#f5c542" /> Lançamento
                    </span>
                    <strong className="dl-spec-value">
                      {formatDateBR(latest.created_at) || 'Recente'}
                    </strong>
                  </div>
                  <div className="dl-spec-tile">
                    <span className="dl-spec-label">
                      <FileArchive size={13} color="#a855f7" /> Arquivo
                    </span>
                    <strong className="dl-spec-value mono dl-spec-filename" title={latest.file_name}>
                      {latest.file_name}
                    </strong>
                  </div>
                </div>

                {/* Primary Download CTA */}
                <div className="dl-cta-row">
                  <button
                    type="button"
                    onClick={() => handleDownload(latest)}
                    className="comic-btn comic-btn-lg comic-btn-emerald hero-btn-download"
                  >
                    <Download size={22} strokeWidth={2.75} />
                    <span className="hero-btn-download-copy">
                      <span className="hero-btn-download-main">BAIXAR GRÁTIS</span>
                      <span className="hero-btn-download-sub">
                        {latest.version} • {latest.file_size ? formatBytes(latest.file_size) : 'Instalador Windows'}
                      </span>
                    </span>
                  </button>

                  {latestSha && (
                    <button
                      type="button"
                      onClick={() => handleCopySha(latest, latestSha)}
                      className="comic-btn comic-btn-sm comic-btn-white mono"
                      title="Copiar checksum SHA-256 para verificação"
                    >
                      {copiedId === latest.id ? <Check size={15} color="#10d876" /> : <Copy size={15} />}
                      {copiedId === latest.id ? 'SHA-256 COPIADO!' : `SHA-256: ${latestSha.slice(0, 10)}…`}
                    </button>
                  )}
                </div>

                {/* Clean Release Highlights */}
                {latestNotes.length > 0 && (
                  <div className="dl-notes-box">
                    <div className="mono dl-notes-title">NOVIDADES DESTA VERSÃO</div>
                    <ul className="dl-notes-list">
                      {latestNotes.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right: Installation Instructions + Security */}
              <div className="dl-install-box">
                <h3 className="comic-title" style={{ fontSize: '1.6rem', margin: '0 0 0.9rem', color: '#f5c542' }}>
                  INSTRUÇÕES DE INSTALAÇÃO
                </h3>

                <ol className="dl-steps-list">
                  <li>
                    <strong>Baixe o instalador:</strong> clique em <em>Baixar Grátis</em> para salvar o arquivo{' '}
                    <code>.exe</code> no seu computador.
                  </li>
                  <li>
                    <strong>Execute no Windows:</strong> abra o instalador baixado. Se aparecer a tela azul do
                    Windows SmartScreen, clique em <em>Mais informações → Executar assim mesmo</em>.
                  </li>
                  <li>
                    <strong>Jogue offline sem conta:</strong> finalize o assistente e abra o{' '}
                    <strong>BRMatched</strong> pelo atalho criado na Área de Trabalho.
                  </li>
                </ol>

                <div className="dl-security-box">
                  <div className="dl-security-title">
                    <ShieldCheck size={18} color="#10d876" style={{ flexShrink: 0 }} />
                    100% SEGURO &amp; CÓDIGO ABERTO (GPL-3.0)
                  </div>
                  <p style={{ margin: 0, color: 'var(--text-soft)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                    O aviso de <em>"Fornecedor desconhecido"</em> é comum em jogos indie gratuitos sem certificado
                    pago. Todo o código-fonte do BRMatched é aberto para verificação pública.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', fontSize: '0.79rem', fontWeight: 700 }}>
                    <a
                      href="https://github.com/brmatched/brmatched-game"
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#24d1ff', textDecoration: 'underline' }}
                    >
                      Código-fonte no GitHub
                    </a>
                    <span style={{ color: 'rgba(255,255,255,0.28)' }}>•</span>
                    <a
                      href="https://www.virustotal.com/gui/home/url"
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#f5c542', textDecoration: 'underline' }}
                    >
                      Conferir no VirusTotal
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="comic-panel" style={{ padding: '2.2rem', textAlign: 'center', color: 'var(--text-soft)' }}>
            Nenhuma versão publicada ainda.
          </div>
        )}

        {/* Simplified Version History Below */}
        <section className="dl-history-section" aria-label="Histórico de versões">
          <div className="dl-history-header">
            <div>
              <h2 className="comic-title" style={{ fontSize: '2.05rem', margin: 0 }}>
                HISTÓRICO DE VERSÕES ({filtered.length})
              </h2>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: 'var(--text-soft)' }}>
                Todas as compilações oficiais lançadas para Windows PC.
              </p>
            </div>

            {showChannelFilters && (
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {[
                  { key: 'all', label: 'Todas' },
                  { key: 'stable', label: 'Estável' },
                  { key: 'beta', label: 'Beta' },
                  { key: 'alpha', label: 'Alpha' },
                ]
                  .filter((item) => item.key === 'all' || availableChannels.includes(item.key))
                  .map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setFilter(item.key)}
                      className={`roster-filter-pill ${filter === item.key ? 'is-active' : ''}`}
                    >
                      {item.label}
                    </button>
                  ))}
              </div>
            )}
          </div>

          <div className="dl-history-list">
            {filtered.map((rel) => {
              const st = CHANNEL_STYLE[rel.channel] || CHANNEL_STYLE.beta;
              const isCurrent = latest && rel.id === latest.id;
              const isExpanded = expandedHistoryId === rel.id;
              const notes = parseChangelogLines(rel.changelog);
              const hasDownload = Boolean(api.getDownloadUrl(rel));

              return (
                <div key={rel.id} className={`comic-panel dl-history-row ${isCurrent ? 'is-current' : ''}`}>
                  <div className="dl-history-main">
                    <div className="dl-history-badges">
                      <span className="stat-pill" style={{ color: '#f5c542' }}>
                        {rel.version}
                      </span>
                      <span className="comic-tag" style={{ background: st.bg, color: st.color }}>
                        {st.label}
                      </span>
                      {isCurrent && (
                        <span className="comic-tag" style={{ background: '#10d876', color: '#04190e' }}>
                          ATUAL
                        </span>
                      )}
                      {rel.created_at && (
                        <span className="mono dl-history-date">
                          <Calendar size={12} /> {formatDateBR(rel.created_at)}
                        </span>
                      )}
                    </div>

                    <h3 className="comic-title dl-history-title">{rel.title}</h3>

                    <div className="mono dl-history-meta">
                      <span>{rel.platform || 'Windows 10/11 (x64)'}</span>
                      {rel.file_size > 0 && (
                        <>
                          <span>•</span>
                          <span>{formatBytes(rel.file_size)}</span>
                        </>
                      )}
                      {rel.download_count > 0 && (
                        <>
                          <span>•</span>
                          <span>{rel.download_count} downloads</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="dl-history-actions">
                    {notes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setExpandedHistoryId(isExpanded ? null : rel.id)}
                        className="dl-history-toggle"
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? 'Ocultar notas' : 'Ver notas'}
                        {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                    )}

                    {hasDownload && (
                      <button
                        type="button"
                        onClick={() => handleDownload(rel)}
                        className="comic-btn comic-btn-sm comic-btn-emerald"
                      >
                        <Download size={16} />
                        Baixar
                      </button>
                    )}
                  </div>

                  {isExpanded && notes.length > 0 && (
                    <div className="dl-history-notes">
                      <ul className="dl-notes-list">
                        {notes.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <DonateBannerCompact />
      </div>
    </div>
  );
}
