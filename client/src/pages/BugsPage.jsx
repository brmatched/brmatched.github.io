import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bug,
  CheckCircle2,
  Download,
  Globe,
  Lightbulb,
  Lock,
  LogOut,
  MessageSquare,
  Pin,
  Plus,
  RefreshCw,
  Search,
  Send,
  Shield,
  Sparkles,
  ThumbsUp,
  Trash2,
  X,
} from 'lucide-react';
import { FIGHTERS } from '../data/fighters';
import { formatDateBR, getGitHubIssuesUrl } from '../services/api';
import {
  getSavedNick,
  getStoredAdminKey,
  reportsApi,
  saveNick,
  setStoredAdminKey,
} from '../services/reportsApi';

const CATEGORIES = {
  bug: { label: 'BUG NO JOGO', short: 'Bugs', icon: Bug, bg: '#e62429', color: '#ffffff' },
  erro_carta: { label: 'CARTA / REGRA', short: 'Cartas', icon: Sparkles, bg: '#a855f7', color: '#ffffff' },
  online: { label: 'ONLINE 24H', short: 'Online', icon: Globe, bg: '#06b6d4', color: '#041320' },
  sugestao: { label: 'SUGESTÃO', short: 'Sugestões', icon: Lightbulb, bg: '#f5c542', color: '#08101a' },
};

const STATUSES = {
  novo: { label: 'NOVO', bg: '#f5c542', color: '#08101a' },
  em_analise: { label: 'EM ANÁLISE', bg: '#24d1ff', color: '#041320' },
  em_correcao: { label: 'EM CORREÇÃO', bg: '#a855f7', color: '#ffffff' },
  corrigido: { label: 'CORRIGIDO ✓', bg: '#10d876', color: '#04190e' },
};

const HERO_OPTIONS = [
  'Geral',
  'Salas Online 24h',
  'Site / Instalador',
  ...FIGHTERS.map((f) => f.name),
];

export default function BugsPage() {
  const [reports, setReports] = useState([]);
  const [summary, setSummary] = useState({ total: 0, open: 0, inProgress: 0, fixed: 0 });
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState('');
  const [slowWake, setSlowWake] = useState(false);

  // Filtros
  const [catFilter, setCatFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('recent');
  const [searchTerm, setSearchTerm] = useState('');

  // Novo relato
  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState(getSavedNick());
  const [category, setCategory] = useState('bug');
  const [hero, setHero] = useState('Geral');
  const [version, setVersion] = useState('v8.0.21');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Comentários por relato
  const [expandedIds, setExpandedIds] = useState({});
  const [commentDrafts, setCommentDrafts] = useState({});
  const [adminStatusOnReply, setAdminStatusOnReply] = useState({});
  const [commentBusyId, setCommentBusyId] = useState(null);

  // Modo ADM
  const [adminKey, setAdminKey] = useState(getStoredAdminKey());
  const [isAdmin, setIsAdmin] = useState(!!getStoredAdminKey());
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminInput, setAdminInput] = useState('');
  const [adminAuthErr, setAdminAuthErr] = useState('');
  const [adminChecking, setAdminChecking] = useState(false);

  const [notice, setNotice] = useState(null);
  const issuesUrl = getGitHubIssuesUrl();

  function showNotice(type, text) {
    setNotice({ type, text });
    setTimeout(() => setNotice((cur) => (cur?.text === text ? null : cur)), 5000);
  }

  async function loadReports(silent = false) {
    if (!silent) {
      setLoading(true);
      setServerError('');
    }
    const wakeTimer = setTimeout(() => setSlowWake(true), 3200);
    try {
      const res = await reportsApi.listReports();
      setReports(Array.isArray(res.reports) ? res.reports : []);
      if (res.summary) setSummary(res.summary);
      setServerError('');
    } catch (err) {
      setServerError(
        err.status === 404
          ? 'O servidor Online 24h ainda está atualizando para a versão com o Mural de Bugs (v5.3.0). Aguarde 1 minuto ou clique em Atualizar.'
          : err.message || 'Não foi possível conectar ao servidor do Mural de Bugs agora.'
      );
    } finally {
      clearTimeout(wakeTimer);
      setSlowWake(false);
      setLoading(false);
    }
  }

  useEffect(() => {
    window.scrollTo({ top: 0 });
    loadReports(false);
    // Se já havia chave salva na sessão, valida silenciosamente
    const saved = getStoredAdminKey();
    if (saved) {
      reportsApi.verifyAdmin(saved).catch(() => {
        setStoredAdminKey('');
        setAdminKey('');
        setIsAdmin(false);
      });
    }
  }, []);

  const filteredReports = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = reports.filter((r) => {
      if (catFilter !== 'ALL' && r.category !== catFilter) return false;
      if (statusFilter === 'OPEN' && r.status === 'corrigido') return false;
      if (statusFilter === 'FIXED' && r.status !== 'corrigido') return false;
      if (q) {
        const hay = `${r.title} ${r.description} ${r.author} ${r.hero} ${(r.comments || []).map((c) => c.text).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      if (sortBy === 'votes') return (b.votes || 0) - (a.votes || 0);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [reports, catFilter, statusFilter, sortBy, searchTerm]);

  async function handleCreateReport(e) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      if (!isAdmin && author.trim()) saveNick(author);
      const res = await reportsApi.createReport(
        { author: isAdmin ? 'ADM • BRMATCHED' : author, category, hero, version, title, description },
        isAdmin ? adminKey : ''
      );
      if (res.report) {
        setReports((prev) => [res.report, ...prev]);
        setSummary((s) => ({ ...s, total: s.total + 1, open: s.open + 1 }));
        setExpandedIds((prev) => ({ ...prev, [res.report.id]: true }));
      }
      setTitle('');
      setDescription('');
      setFormOpen(false);
      showNotice('success', 'Relato publicado no mural! Todos já podem opinar e o ADM acompanhar.');
    } catch (err) {
      showNotice('error', err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleVote(reportId) {
    try {
      const res = await reportsApi.toggleVote(reportId);
      if (res.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? res.report : r)));
      }
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleAddComment(e, reportId) {
    e.preventDefault();
    const text = String(commentDrafts[reportId] || '').trim();
    if (text.length < 2 || commentBusyId === reportId) return;
    setCommentBusyId(reportId);
    try {
      if (!isAdmin && author.trim()) saveNick(author);
      const newStatus = isAdmin ? (adminStatusOnReply[reportId] || '') : '';
      const res = await reportsApi.addComment(
        reportId,
        { author: isAdmin ? 'ADM • BRMATCHED' : (author || 'Duelista'), text, newStatus },
        isAdmin ? adminKey : ''
      );
      if (res.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? res.report : r)));
      }
      setCommentDrafts((prev) => ({ ...prev, [reportId]: '' }));
      setAdminStatusOnReply((prev) => ({ ...prev, [reportId]: '' }));
      setExpandedIds((prev) => ({ ...prev, [reportId]: true }));
      showNotice('success', isAdmin ? 'Resposta oficial do ADM publicada!' : 'Sua opinião foi publicada!');
    } catch (err) {
      showNotice('error', err.message);
    } finally {
      setCommentBusyId(null);
    }
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    if (!adminInput.trim() || adminChecking) return;
    setAdminChecking(true);
    setAdminAuthErr('');
    try {
      await reportsApi.verifyAdmin(adminInput.trim());
      setAdminKey(adminInput.trim());
      setStoredAdminKey(adminInput.trim());
      setIsAdmin(true);
      setAdminInput('');
      setAdminModalOpen(false);
      showNotice('success', 'Modo ADM ativado! Suas respostas agora exibem o selo oficial 🛡️ ADM • BRMATCHED.');
    } catch (err) {
      setAdminAuthErr(err.message || 'Chave de ADM incorreta.');
    } finally {
      setAdminChecking(false);
    }
  }

  function handleAdminLogout() {
    setStoredAdminKey('');
    setAdminKey('');
    setIsAdmin(false);
    showNotice('success', 'Você saiu do Modo ADM.');
  }

  async function handleAdminPatch(reportId, patch) {
    try {
      const res = await reportsApi.updateReport(reportId, patch, adminKey);
      if (res.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? res.report : r)));
        loadReports(true);
      }
      showNotice('success', 'Relato atualizado pelo ADM.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleAdminDeleteReport(reportId) {
    if (!window.confirm('Remover este relato permanentemente?')) return;
    try {
      await reportsApi.deleteReport(reportId, adminKey);
      setReports((prev) => prev.filter((r) => r.id !== reportId));
      showNotice('success', 'Relato removido.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleAdminDeleteComment(reportId, commentId) {
    if (!window.confirm('Remover este comentário?')) return;
    try {
      const res = await reportsApi.deleteComment(reportId, commentId, adminKey);
      if (res.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? res.report : r)));
      }
      showNotice('success', 'Comentário removido.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  function handleExportBackup() {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), reports }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brmatched-bugs-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="section" style={{ paddingTop: '2.2rem', paddingBottom: '4rem' }}>
      <div className="container">
        {/* CABEÇALHO */}
        <div
          className="comic-panel halftone-dark"
          style={{
            padding: 'clamp(1.5rem, 3.2vw, 2.35rem)',
            marginBottom: '1.8rem',
            borderColor: isAdmin ? 'rgba(245, 197, 66, 0.7)' : 'rgba(36, 209, 255, 0.35)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.2rem' }}>
            <div style={{ maxWidth: '720px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.7rem' }}>
                <span className="comic-tag" style={{ background: '#e62429', color: '#ffffff' }}>
                  <Bug size={13} /> CENTRAL DE BUGS &amp; COMUNIDADE
                </span>
                <span className="stat-pill" style={{ color: '#24d1ff', borderColor: 'rgba(36, 209, 255, 0.45)' }}>
                  ABERTO A TODOS • SEM CADASTRO
                </span>
              </div>
              <h1 className="comic-title" style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.3rem)', margin: '0 0 0.6rem', lineHeight: 1.03 }}>
                REPORTAR ERROS, BUGS &amp; <span style={{ color: '#f5c542' }}>OPINIÕES</span>
              </h1>
              <p style={{ margin: 0, color: 'var(--text-soft)', fontSize: '0.98rem', lineHeight: 1.6 }}>
                Achou algum bug em carta, problema no Online 24h ou tem uma ideia para o jogo? Publique aqui!{' '}
                <strong style={{ color: '#f4f1ea' }}>Todos podem opinar e votar</strong>, e o{' '}
                <strong style={{ color: '#10d876' }}>ADM responde diretamente</strong> atualizando o status até a correção sair no Live Patch.
              </p>
            </div>

            <div className="bugs-header-actions" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', alignItems: 'flex-end' }}>
              <div className="bugs-header-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setFormOpen((o) => !o)}
                  className="comic-btn comic-btn-emerald"
                >
                  {formOpen ? <X size={17} /> : <Plus size={17} />}
                  {formOpen ? 'Fechar Formulário' : 'Reportar Erro / Bug'}
                </button>
                <button
                  type="button"
                  onClick={() => loadReports(false)}
                  className="comic-btn comic-btn-sm comic-btn-white"
                  title="Atualizar lista"
                >
                  <RefreshCw size={15} /> Atualizar
                </button>
              </div>
              {isAdmin ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', justifyContent: 'flex-end' }}>
                  <span className="comic-tag" style={{ background: '#f5c542', color: '#08101a' }}>
                    <Shield size={13} /> MODO ADM ATIVO
                  </span>
                  <button type="button" onClick={handleExportBackup} className="comic-btn comic-btn-sm comic-btn-cyan">
                    <Download size={14} /> Backup JSON
                  </button>
                  <button type="button" onClick={handleAdminLogout} className="comic-btn comic-btn-sm comic-btn-white">
                    <LogOut size={14} /> Sair ADM
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => { setAdminModalOpen(true); setAdminAuthErr(''); }}
                  className="bugs-admin-btn"
                  style={{
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1px solid rgba(245, 197, 66, 0.45)',
                    color: '#f5c542',
                    borderRadius: '999px',
                    padding: '0.45rem 0.95rem',
                    minHeight: '38px',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <Shield size={13} /> Área do ADM
                </button>
              )}
            </div>
          </div>

          {/* RESUMO DE STATUS */}
          <div
            className="bugs-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '0.75rem',
              marginTop: '1.25rem',
              paddingTop: '1.1rem',
              borderTop: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {[
              { label: 'Total de Relatos', val: summary.total, color: '#f4f1ea' },
              { label: 'Abertos', val: summary.open, color: '#f5c542' },
              { label: 'Em Análise', val: summary.inProgress, color: '#24d1ff' },
              { label: 'Corrigidos ✓', val: summary.fixed, color: '#10d876' },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: 'rgba(4, 9, 20, 0.7)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '12px',
                  padding: '0.68rem 0.85rem',
                }}
              >
                <div className="comic-title" style={{ fontSize: '1.65rem', color: s.color, lineHeight: 1 }}>
                  {s.val}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.2rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NOTIFICAÇÃO */}
        {notice && (
          <div
            className="comic-panel"
            style={{
              padding: '0.9rem 1.2rem',
              marginBottom: '1.2rem',
              borderColor: notice.type === 'error' ? '#e62429' : '#10d876',
              background: notice.type === 'error' ? 'rgba(127, 29, 29, 0.35)' : 'rgba(6, 78, 59, 0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontWeight: 700,
              color: '#f8fafc',
            }}
          >
            {notice.type === 'error' ? <AlertCircle size={18} color="#f87171" /> : <CheckCircle2 size={18} color="#10d876" />}
            <span>{notice.text}</span>
          </div>
        )}

        {/* FORMULÁRIO DE NOVO RELATO */}
        {formOpen && (
          <form
            onSubmit={handleCreateReport}
            className="comic-panel"
            style={{
              padding: '1.5rem',
              marginBottom: '1.8rem',
              borderColor: 'rgba(16, 216, 118, 0.55)',
              background: 'rgba(8, 15, 30, 0.96)',
            }}
          >
            <h2 className="comic-title" style={{ fontSize: '1.8rem', margin: '0 0 1rem', color: '#10d876' }}>
              NOVO RELATO DE ERRO, BUG OU OPINIÃO
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {Object.entries(CATEGORIES).map(([key, cfg]) => {
                const Icon = cfg.icon;
                const active = category === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategory(key)}
                    className="comic-btn comic-btn-sm"
                    style={{
                      background: active ? cfg.bg : 'rgba(15, 23, 42, 0.9)',
                      color: active ? cfg.color : '#cbd5e1',
                      borderColor: active ? cfg.bg : 'rgba(148, 163, 184, 0.3)',
                    }}
                  >
                    <Icon size={14} /> {cfg.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <div>
                <label className="mono" style={{ display: 'block', fontSize: '0.74rem', color: '#94a3b8', marginBottom: '0.3rem', fontWeight: 700 }}>
                  SEU APELIDO {isAdmin ? '(ADM)' : '(OPCIONAL)'}
                </label>
                <input
                  type="text"
                  maxLength={22}
                  disabled={isAdmin}
                  value={isAdmin ? 'ADM • BRMATCHED' : author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Ex.: DuelistaBR"
                  className="input-field"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label className="mono" style={{ display: 'block', fontSize: '0.74rem', color: '#94a3b8', marginBottom: '0.3rem', fontWeight: 700 }}>
                  HERÓI / ÁREA RELACIONADA
                </label>
                <select value={hero} onChange={(e) => setHero(e.target.value)} className="input-field" style={{ width: '100%' }}>
                  {HERO_OPTIONS.map((h) => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mono" style={{ display: 'block', fontSize: '0.74rem', color: '#94a3b8', marginBottom: '0.3rem', fontWeight: 700 }}>
                  VERSÃO DO JOGO
                </label>
                <input
                  type="text"
                  maxLength={20}
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="Ex.: v8.0.21"
                  className="input-field"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '0.85rem' }}>
              <label className="mono" style={{ display: 'block', fontSize: '0.74rem', color: '#94a3b8', marginBottom: '0.3rem', fontWeight: 700 }}>
                TÍTULO DO ERRO / SUGESTÃO *
              </label>
              <input
                type="text"
                required
                minLength={4}
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Carta X não ativou o efeito"
                className="input-field"
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label className="mono" style={{ display: 'block', fontSize: '0.74rem', color: '#94a3b8', marginBottom: '0.3rem', fontWeight: 700 }}>
                DESCRIÇÃO DETALHADA (O QUE ACONTECEU / COMO REPRODUZIR) *
              </label>
              <textarea
                required
                minLength={10}
                maxLength={1500}
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Conte o passo a passo do que aconteceu (modo Solo ou Online, qual carta/arena estava usando, etc.)..."
                className="input-field"
                style={{ width: '100%', resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button type="button" onClick={() => setFormOpen(false)} className="comic-btn comic-btn-sm comic-btn-white">
                Cancelar
              </button>
              <button type="submit" disabled={submitting} className="comic-btn comic-btn-emerald">
                <Send size={15} /> {submitting ? 'Enviando...' : 'Publicar Relato'}
              </button>
            </div>
          </form>
        )}

        {/* BARRA DE FILTROS & BUSCA */}
        <div
          className="comic-panel"
          style={{
            padding: '1rem 1.2rem',
            marginBottom: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => setCatFilter('ALL')}
              className={`comic-btn comic-btn-sm ${catFilter === 'ALL' ? 'comic-btn-yellow' : 'comic-btn-white'}`}
            >
              Todos
            </button>
            {Object.entries(CATEGORIES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCatFilter(key)}
                className={`comic-btn comic-btn-sm ${catFilter === key ? 'comic-btn-yellow' : 'comic-btn-white'}`}
              >
                {cfg.short}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
              style={{ padding: '0.45rem 0.7rem', fontSize: '0.84rem' }}
              aria-label="Filtrar por status"
            >
              <option value="ALL">Todos status</option>
              <option value="OPEN">Apenas abertos</option>
              <option value="FIXED">Já corrigidos</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
              style={{ padding: '0.45rem 0.7rem', fontSize: '0.84rem' }}
              aria-label="Ordenar relatos"
            >
              <option value="recent">Mais recentes</option>
              <option value="votes">Mais votados</option>
            </select>

            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar bug ou herói..."
                className="input-field"
                style={{ padding: '0.45rem 0.75rem 0.45rem 2rem', fontSize: '0.84rem', width: '195px' }}
              />
            </div>
          </div>
        </div>

        {/* ESTADOS DE CARREGAMENTO / ERRO */}
        {loading && (
          <div className="comic-panel" style={{ padding: '2.4rem', textAlign: 'center', color: 'var(--text-soft)' }}>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.4rem' }}>
              ⏳ Carregando Mural de Bugs &amp; Opiniões...
            </div>
            {slowWake && (
              <div style={{ fontSize: '0.86rem', color: '#f5c542' }}>
                Acordando servidor 24h (na primeira abertura do dia pode levar ~20 segundos)...
              </div>
            )}
          </div>
        )}

        {!loading && serverError && (
          <div className="comic-panel" style={{ padding: '1.8rem', borderColor: 'rgba(245, 197, 66, 0.5)', textAlign: 'center' }}>
            <AlertCircle size={28} color="#f5c542" style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontWeight: 800, marginBottom: '0.5rem', color: '#f8fafc' }}>{serverError}</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap', marginTop: '0.9rem' }}>
              <button type="button" onClick={() => loadReports(false)} className="comic-btn comic-btn-sm comic-btn-yellow">
                <RefreshCw size={14} /> Tentar Novamente
              </button>
              {issuesUrl && (
                <a href={issuesUrl} target="_blank" rel="noreferrer" className="comic-btn comic-btn-sm comic-btn-white">
                  Abrir GitHub Issues
                </a>
              )}
            </div>
          </div>
        )}

        {/* LISTA DE RELATOS */}
        {!loading && !serverError && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {filteredReports.length === 0 ? (
              <div className="comic-panel" style={{ padding: '2.2rem', textAlign: 'center', color: 'var(--text-soft)' }}>
                Nenhum relato encontrado com esse filtro. Clique em <strong>Reportar Erro / Bug</strong> para abrir o primeiro!
              </div>
            ) : (
              filteredReports.map((rep) => {
                const cat = CATEGORIES[rep.category] || CATEGORIES.bug;
                const CatIcon = cat.icon;
                const st = STATUSES[rep.status] || STATUSES.novo;
                const comments = Array.isArray(rep.comments) ? rep.comments : [];
                const isOpen = expandedIds[rep.id] ?? (comments.length > 0 || rep.pinned);
                const hasAdminReply = comments.some((c) => c.isAdmin);

                return (
                  <article
                    key={rep.id}
                    className="comic-panel"
                    style={{
                      padding: '1.4rem',
                      borderColor: rep.pinned
                        ? 'rgba(245, 197, 66, 0.65)'
                        : hasAdminReply
                          ? 'rgba(16, 216, 118, 0.42)'
                          : undefined,
                    }}
                  >
                    {/* TOPO DO RELATO */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ flex: 1, minWidth: '250px' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', marginBottom: '0.6rem' }}>
                          {rep.pinned && (
                            <span className="comic-tag" style={{ background: '#f5c542', color: '#08101a' }}>
                              <Pin size={12} /> FIXADO
                            </span>
                          )}
                          <span className="comic-tag" style={{ background: cat.bg, color: cat.color }}>
                            <CatIcon size={12} /> {cat.label}
                          </span>
                          <span className="comic-tag" style={{ background: st.bg, color: st.color }}>
                            {st.label}
                          </span>
                          {rep.hero && rep.hero !== 'Geral' && (
                            <span className="stat-pill" style={{ fontSize: '0.72rem' }}>⚔️ {rep.hero}</span>
                          )}
                          {rep.version && (
                            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                              {rep.version}
                            </span>
                          )}
                          {hasAdminReply && (
                            <span className="stat-pill" style={{ fontSize: '0.72rem', color: '#10d876', borderColor: 'rgba(16, 216, 118, 0.5)' }}>
                              <Shield size={11} /> Respondido pelo ADM
                            </span>
                          )}
                        </div>

                        <h3 className="comic-title" style={{ fontSize: '1.65rem', margin: '0 0 0.45rem', lineHeight: 1.08 }}>
                          #{rep.id} — {rep.title}
                        </h3>

                        <p style={{ margin: '0 0 0.85rem', color: 'var(--text-soft)', lineHeight: 1.62, whiteSpace: 'pre-line', fontSize: '0.94rem' }}>
                          {rep.description}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 800, color: rep.isAdminAuthor ? '#f5c542' : '#cbd5e1' }}>
                            {rep.isAdminAuthor && <Shield size={13} color="#f5c542" />}
                            {rep.author}
                          </span>
                          <span>• {formatDateBR(rep.createdAt)}</span>
                          <button
                            type="button"
                            onClick={() => setExpandedIds((prev) => ({ ...prev, [rep.id]: !isOpen }))}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#38bdf8',
                              fontWeight: 800,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              padding: 0,
                            }}
                          >
                            <MessageSquare size={14} />
                            {comments.length === 0
                              ? 'Opinar / Responder'
                              : `${comments.length} ${comments.length === 1 ? 'opinião' : 'opiniões'} ${isOpen ? '(ocultar)' : '(ver)'}`}
                          </button>
                        </div>
                      </div>

                      {/* BOTÃO DE VOTO */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', alignItems: 'flex-end' }}>
                        <button
                          type="button"
                          onClick={() => handleToggleVote(rep.id)}
                          className={`comic-btn comic-btn-sm ${rep.votedByMe ? 'comic-btn-emerald' : 'comic-btn-white'}`}
                          title="Clique se você também teve este bug ou apoia esta ideia"
                        >
                          <ThumbsUp size={14} />
                          <span>{rep.votes}</span>
                          <span style={{ fontSize: '0.72rem' }}>{rep.votedByMe ? 'Apoiado' : 'Apoiar'}</span>
                        </button>
                      </div>
                    </div>

                    {/* BARRA DE MODERAÇÃO DO ADM */}
                    {isAdmin && (
                      <div
                        style={{
                          marginTop: '0.9rem',
                          padding: '0.65rem 0.85rem',
                          borderRadius: '10px',
                          background: 'rgba(245, 197, 66, 0.1)',
                          border: '1px solid rgba(245, 197, 66, 0.45)',
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.55rem',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#f5c542', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Shield size={14} /> Controles do ADM:
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                          <select
                            value={rep.status}
                            onChange={(e) => handleAdminPatch(rep.id, { status: e.target.value })}
                            className="input-field"
                            style={{ padding: '0.32rem 0.6rem', fontSize: '0.8rem' }}
                          >
                            {Object.entries(STATUSES).map(([k, v]) => (
                              <option key={k} value={k}>Status: {v.label}</option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => handleAdminPatch(rep.id, { pinned: !rep.pinned })}
                            className="comic-btn comic-btn-sm comic-btn-yellow"
                          >
                            <Pin size={13} /> {rep.pinned ? 'Desfixar' : 'Fixar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdminDeleteReport(rep.id)}
                            className="comic-btn comic-btn-sm"
                            style={{ background: '#dc2626', color: '#fff', borderColor: '#f87171' }}
                          >
                            <Trash2 size={13} /> Excluir
                          </button>
                        </div>
                      </div>
                    )}

                    {/* COMENTÁRIOS / OPINIÕES & RESPOSTA DO ADM */}
                    {isOpen && (
                      <div
                        style={{
                          marginTop: '1rem',
                          paddingTop: '1rem',
                          borderTop: '1px solid rgba(255,255,255,0.1)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.7rem',
                        }}
                      >
                        {comments.map((c) => (
                          <div
                            key={c.id}
                            style={{
                              padding: '0.8rem 1rem',
                              borderRadius: '12px',
                              background: c.isAdmin
                                ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.16), rgba(245, 197, 66, 0.12))'
                                : 'rgba(6, 11, 22, 0.72)',
                              border: c.isAdmin
                                ? '1.5px solid rgba(16, 216, 118, 0.65)'
                                : '1px solid rgba(148, 163, 184, 0.22)',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                                {c.isAdmin ? (
                                  <span className="comic-tag" style={{ background: '#10d876', color: '#04190e', fontSize: '0.7rem', padding: '0.16rem 0.5rem' }}>
                                    <Shield size={11} /> ADM • BRMATCHED
                                  </span>
                                ) : (
                                  <strong style={{ color: '#38bdf8', fontSize: '0.84rem' }}>{c.author}</strong>
                                )}
                                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                  {formatDateBR(c.createdAt)}
                                </span>
                              </div>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={() => handleAdminDeleteComment(rep.id, c.id)}
                                  style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 700 }}
                                  title="Excluir comentário"
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </div>
                            <p style={{ margin: 0, color: '#f1f5f9', fontSize: '0.9rem', lineHeight: 1.55, whiteSpace: 'pre-line' }}>
                              {c.text}
                            </p>
                          </div>
                        ))}

                        {/* FORMULÁRIO DE OPINIÃO / RESPOSTA */}
                        <form onSubmit={(e) => handleAddComment(e, rep.id)} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.2rem' }}>
                          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                            {!isAdmin && (
                              <input
                                type="text"
                                maxLength={22}
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                                placeholder="Seu apelido"
                                className="input-field"
                                style={{ width: '170px', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                              />
                            )}
                            {isAdmin && (
                              <select
                                value={adminStatusOnReply[rep.id] || ''}
                                onChange={(e) => setAdminStatusOnReply((prev) => ({ ...prev, [rep.id]: e.target.value }))}
                                className="input-field"
                                style={{ padding: '0.5rem 0.75rem', fontSize: '0.84rem', borderColor: 'rgba(245, 197, 66, 0.55)' }}
                              >
                                <option value="">Manter status atual</option>
                                <option value="em_analise">Alterar para: Em Análise</option>
                                <option value="em_correcao">Alterar para: Em Correção</option>
                                <option value="corrigido">Alterar para: Corrigido ✓</option>
                              </select>
                            )}
                            <input
                              type="text"
                              required
                              minLength={2}
                              maxLength={1000}
                              value={commentDrafts[rep.id] || ''}
                              onChange={(e) => setCommentDrafts((prev) => ({ ...prev, [rep.id]: e.target.value }))}
                              placeholder={
                                isAdmin
                                  ? 'Escreva a resposta oficial do ADM...'
                                  : 'Deixe sua opinião, confirmação ou detalhe sobre este relato...'
                              }
                              className="input-field"
                              style={{ flex: 1, minWidth: '220px', padding: '0.5rem 0.8rem', fontSize: '0.88rem' }}
                            />
                            <button
                              type="submit"
                              disabled={commentBusyId === rep.id}
                              className={`comic-btn comic-btn-sm ${isAdmin ? 'comic-btn-emerald' : 'comic-btn-cyan'}`}
                            >
                              {isAdmin ? <Shield size={14} /> : <Send size={14} />}
                              {commentBusyId === rep.id
                                ? 'Enviando...'
                                : isAdmin
                                  ? 'Responder ADM'
                                  : 'Opinar'}
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* MODAL DE LOGIN DO ADM */}
      {adminModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="modal-backdrop"
          onClick={() => setAdminModalOpen(false)}
        >
          <form
            className="comic-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAdminLogin}
            style={{
              width: 'min(420px, 92vw)',
              padding: '1.6rem',
              borderColor: 'rgba(245, 197, 66, 0.65)',
              background: '#08101e',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
              <h3 className="comic-title" style={{ margin: 0, fontSize: '1.65rem', color: '#f5c542', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Shield size={20} /> ACESSO DO ADM
              </h3>
              <button
                type="button"
                onClick={() => setAdminModalOpen(false)}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            <p style={{ margin: '0 0 1rem', fontSize: '0.88rem', color: 'var(--text-soft)', lineHeight: 1.5 }}>
              Digite a chave secreta do administrador para responder com selo oficial{' '}
              <strong style={{ color: '#10d876' }}>🛡️ ADM • BRMATCHED</strong>, alterar status e moderar relatos.
            </p>
            <div style={{ marginBottom: '0.9rem' }}>
              <label className="mono" style={{ display: 'block', fontSize: '0.74rem', color: '#94a3b8', marginBottom: '0.3rem', fontWeight: 700 }}>
                <Lock size={11} /> CHAVE DE ADMINISTRADOR
              </label>
              <input
                type="password"
                autoFocus
                required
                value={adminInput}
                onChange={(e) => setAdminInput(e.target.value)}
                placeholder="Digite a chave do ADM"
                className="input-field"
                style={{ width: '100%' }}
              />
            </div>
            {adminAuthErr && (
              <div style={{ color: '#f87171', fontSize: '0.84rem', fontWeight: 700, marginBottom: '0.8rem' }}>
                {adminAuthErr}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.55rem' }}>
              <button type="button" onClick={() => setAdminModalOpen(false)} className="comic-btn comic-btn-sm comic-btn-white">
                Cancelar
              </button>
              <button type="submit" disabled={adminChecking} className="comic-btn comic-btn-sm comic-btn-yellow">
                <Shield size={14} /> {adminChecking ? 'Verificando...' : 'Entrar como ADM'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
