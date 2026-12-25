import { useEffect, useMemo, useState } from 'react';
import { Check, Coffee, Copy, Heart, Palette, QrCode, Server, Sparkles } from 'lucide-react';
import QRCode from 'qrcode';

export const PIX_KEY = '31992713847';
const PIX_KEY_BRCODE = '+5531992713847';
const MIN_DONATE = 10;

function pixTlv(id, value) {
  const str = String(value);
  return `${id}${String(str.length).padStart(2, '0')}${str}`;
}

function crc16Ccitt(payload) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i += 1) {
    crc ^= (payload.charCodeAt(i) & 0xff) << 8;
    for (let b = 0; b < 8; b += 1) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function buildPixBrCode(amountValue) {
  const merchantAccount = pixTlv('26', pixTlv('00', 'br.gov.bcb.pix') + pixTlv('01', PIX_KEY_BRCODE));
  const hasValidAmount = Number.isFinite(amountValue) && amountValue >= MIN_DONATE;
  const base =
    pixTlv('00', '01') +
    merchantAccount +
    pixTlv('52', '0000') +
    pixTlv('53', '986') +
    (hasValidAmount ? pixTlv('54', amountValue.toFixed(2)) : '') +
    pixTlv('58', 'BR') +
    pixTlv('59', 'BRMATCHED') +
    pixTlv('60', 'BELO HORIZONTE') +
    pixTlv('62', pixTlv('05', 'BRMATCHED')) +
    '6304';
  return base + crc16Ccitt(base);
}

const SUPPORT_TIERS = [
  {
    value: 10,
    amount: 'R$ 10',
    label: 'Forja de Cartas',
    note: 'Ajuda na criação e revisão das novas cartas em estilo graphic novel PT-BR.',
  },
  {
    value: 25,
    amount: 'R$ 25',
    label: 'Apoio Lendário',
    note: 'Impulsiona o Beta 7.0 e a chegada dos próximos heróis lendários e expansões gratuitas!',
  },
  {
    value: 50,
    amount: 'R$ 50',
    label: 'Mecenas da Arena',
    note: 'Ajuda a cobrir servidor, novas arenas ilustradas e trilha sonora original!',
  },
  {
    value: 100,
    amount: 'R$ 100',
    label: 'Patrono Mítico',
    note: 'Acelera expansões inteiras e garante o BRMatched sempre gratuito para todos!',
  },
];

function getTierDescription(numericValue) {
  if (Number.isNaN(numericValue) || numericValue < MIN_DONATE) {
    return null;
  }
  if (numericValue >= 100) return SUPPORT_TIERS[3];
  if (numericValue >= 50) return SUPPORT_TIERS[2];
  if (numericValue >= 25) return SUPPORT_TIERS[1];
  return SUPPORT_TIERS[0];
}

export function DonateBannerCompact() {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard?.writeText(PIX_KEY).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  }

  return (
    <div className="comic-panel halftone-dark donate-compact-banner">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
        <span
          className="donate-compact-heart-wrap"
        >
          <Heart size={22} fill="currentColor" className="donate-heart-pulse" />
        </span>
        <div>
          <div className="comic-title" style={{ fontSize: '1.55rem', color: '#f5c542', margin: 0 }}>
            CURTIU O BRMATCHED? APOIE O DESENVOLVIMENTO VIA PIX!
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-soft)', marginTop: '0.2rem' }}>
            O jogo é 100% gratuito. Doe qualquer valor a partir de <strong style={{ color: '#f5c542' }}>R$ 10</strong> para ajudar em novos heróis, cartas e servidores.
          </div>
        </div>
      </div>

      <div className="donate-compact-actions">
        <span className="stat-pill" style={{ borderColor: 'rgba(245, 197, 66, 0.45)', color: '#f5c542' }}>
          PIX: {PIX_KEY}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`comic-btn comic-btn-sm ${copied ? 'comic-btn-emerald' : 'comic-btn-yellow'}`}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'PIX COPIADO!' : 'COPIAR PIX'}
        </button>
      </div>
    </div>
  );
}

export default function DonateSection() {
  const [customAmount, setCustomAmount] = useState('25');
  const [copiedMode, setCopiedMode] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');

  const parsedValue = Number(String(customAmount).replace(',', '.'));
  const isBelowMin = customAmount !== '' && (Number.isNaN(parsedValue) || parsedValue < MIN_DONATE);
  const effectiveAmount = !isBelowMin && !Number.isNaN(parsedValue) && parsedValue >= MIN_DONATE ? parsedValue : MIN_DONATE;
  const activeTier = getTierDescription(parsedValue);

  const pixBrCode = useMemo(() => buildPixBrCode(effectiveAmount), [effectiveAmount]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(pixBrCode, {
      width: 220,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#08101a', light: '#ffffff' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pixBrCode]);

  function handleCopyText(text, mode) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(''), 2400);
    });
  }

  return (
    <section id="apoiar" className="section" style={{ paddingTop: '1.5rem' }}>
      <div className="container">
        <div
          className="comic-panel halftone-dark donate-spotlight-panel"
          data-reveal=""
        >
          <div className="donate-spotlight-ribbon">
            <Heart size={13} fill="currentColor" className="donate-heart-pulse" />
            MANTENHA O BRMATCHED 100% GRATUITO &amp; ONLINE 24H • APOIE VIA PIX
          </div>
          <div
            className="grid-2-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.08fr 0.92fr',
              gap: '2.2rem',
              alignItems: 'center',
            }}
          >
            {/* Left Pitch */}
            <div>
              <span className="eyebrow" style={{ color: '#ff5a60' }}>
                <Heart size={13} fill="currentColor" /> Apoie o Desenvolvimento Indie
              </span>
              <h2 className="comic-title section-heading" style={{ marginBottom: '0.85rem' }}>
                AJUDE A EXPANDIR O{' '}
                <span className="hero-title-accent">BRMATCHED!</span>
              </h2>
              <p
                style={{
                  fontSize: '1.02rem',
                  lineHeight: 1.65,
                  color: 'var(--text-soft)',
                  margin: '0 0 1.45rem',
                  maxWidth: '52ch',
                }}
              >
                O <strong style={{ color: 'var(--text-main)' }}>BRMatched</strong> é um projeto
                independente brasileiro feito com paixão e distribuído gratuitamente para Windows PC.
                Você pode apoiar com <strong style={{ color: '#f5c542' }}>qualquer valor a partir de R$ 10</strong>{' '}
                via <strong style={{ color: '#10d876' }}>PIX</strong> — tudo vai direto para o desenvolvimento!
              </p>

              <div className="donate-benefits-grid">
                <div
                  style={{
                    padding: '0.85rem 0.9rem',
                    borderRadius: '12px',
                    background: 'rgba(6, 10, 18, 0.72)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Palette size={18} color="#f5c542" style={{ marginBottom: '0.4rem' }} />
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-main)' }}>
                    Novos Heróis
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    Baralhos de 30 cartas PT-BR
                  </div>
                </div>

                <div
                  style={{
                    padding: '0.85rem 0.9rem',
                    borderRadius: '12px',
                    background: 'rgba(6, 10, 18, 0.72)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Sparkles size={18} color="#24d1ff" style={{ marginBottom: '0.4rem' }} />
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-main)' }}>
                    Novas Arenas
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    Mapas, áudio e efeitos
                  </div>
                </div>

                <div
                  style={{
                    padding: '0.85rem 0.9rem',
                    borderRadius: '12px',
                    background: 'rgba(6, 10, 18, 0.72)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Server size={18} color="#10d876" style={{ marginBottom: '0.4rem' }} />
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-main)' }}>
                    100% Grátis
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    Builds e servidores online
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive PIX Card */}
            <div className="donate-pix-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  marginBottom: '1rem',
                }}
              >
                <span className="comic-tag" style={{ background: '#10d876', color: '#04190e' }}>
                  <Coffee size={13} /> APOIO DIRETO VIA PIX
                </span>
                <span className="mono" style={{ fontSize: '0.72rem', color: '#f5c542', fontWeight: 700 }}>
                  VALOR LIVRE • MÍNIMO R$ 10
                </span>
              </div>

              {/* Quick suggestion pills */}
              <div className="donate-tiers-grid">
                {SUPPORT_TIERS.map((tier) => {
                  const active = parsedValue === tier.value;
                  return (
                    <button
                      key={tier.value}
                      type="button"
                      onClick={() => setCustomAmount(String(tier.value))}
                      style={{
                        padding: '0.52rem 0.35rem',
                        borderRadius: '10px',
                        border: active
                          ? '1.5px solid #f5c542'
                          : '1px solid rgba(244, 241, 234, 0.14)',
                        background: active
                          ? 'rgba(245, 197, 66, 0.16)'
                          : 'rgba(255, 255, 255, 0.03)',
                        color: active ? '#f5c542' : 'var(--text-soft)',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease',
                      }}
                    >
                      {tier.amount}
                    </button>
                  );
                })}
              </div>

              {/* Custom free-amount input (min R$ 10) */}
              <div style={{ marginBottom: '0.85rem' }}>
                <label
                  htmlFor="donate-custom-amount"
                  className="mono"
                  style={{
                    display: 'block',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    marginBottom: '0.35rem',
                    letterSpacing: '0.07em',
                  }}
                >
                  ESCOLHA OU DIGITE QUALQUER VALOR (A PARTIR DE R$ 10)
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.15rem 0.85rem',
                    borderRadius: '10px',
                    background: '#070b13',
                    border: isBelowMin
                      ? '1.5px solid #e62429'
                      : '1.5px solid rgba(244, 241, 234, 0.16)',
                  }}
                >
                  <span className="mono" style={{ color: '#f5c542', fontWeight: 700, fontSize: '0.95rem' }}>
                    R$
                  </span>
                  <input
                    id="donate-custom-amount"
                    type="number"
                    min={MIN_DONATE}
                    step="1"
                    inputMode="decimal"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="10"
                    style={{
                      width: '100%',
                      padding: '0.58rem 0',
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: '#f4f1ea',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      fontSize: '1.05rem',
                    }}
                  />
                </div>
                {isBelowMin && (
                  <div style={{ color: '#ff7a80', fontSize: '0.78rem', fontWeight: 600, marginTop: '0.35rem' }}>
                    O valor mínimo para doação é R$ 10,00.
                  </div>
                )}
              </div>

              {activeTier && (
                <div
                  style={{
                    padding: '0.72rem 0.92rem',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                    marginBottom: '1rem',
                    fontSize: '0.84rem',
                    color: 'var(--text-soft)',
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ color: '#f5c542' }}>
                    {activeTier.label} (R$ {parsedValue.toFixed(2).replace('.', ',')}):
                  </strong>{' '}
                  {activeTier.note}
                </div>
              )}

              {/* Dynamic Official PIX QR Code + Key */}
              <div className="donate-qr-box">
                <div className="donate-qr-img-wrap">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`QR Code PIX oficial para apoiar o BRMatched com R$ ${effectiveAmount.toFixed(2).replace('.', ',')}`}
                      width={168}
                      height={168}
                    />
                  ) : (
                    <div className="donate-qr-loading">
                      <QrCode size={32} color="#08101a" />
                    </div>
                  )}
                </div>
                <div className="donate-qr-info">
                  <div className="mono donate-qr-kicker">
                    <QrCode size={13} color="#10d876" /> QR CODE PIX OFICIAL (BANCO CENTRAL)
                  </div>
                  <div className="donate-qr-amount">
                    R$ {effectiveAmount.toFixed(2).replace('.', ',')}
                  </div>
                  <p className="donate-qr-hint">
                    Aponte a câmera do app do seu banco para doar na hora — o valor já entra preenchido!
                  </p>
                  <div className="donate-qr-key-pill">
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      CHAVE:
                    </span>
                    <strong className="mono" style={{ color: '#f4f1ea', userSelect: 'all', fontSize: '0.9rem' }}>
                      {PIX_KEY}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="donate-copy-row">
                <button
                  type="button"
                  disabled={isBelowMin}
                  onClick={() => handleCopyText(pixBrCode, 'brcode')}
                  className={`comic-btn ${copiedMode === 'brcode' ? 'comic-btn-emerald' : 'comic-btn-yellow'}`}
                  style={{ width: '100%' }}
                >
                  {copiedMode === 'brcode' ? <Check size={18} strokeWidth={2.75} /> : <QrCode size={17} />}
                  {copiedMode === 'brcode'
                    ? 'PIX COPIA E COLA COPIADO!'
                    : `COPIAR PIX COPIA E COLA (R$ ${effectiveAmount.toFixed(0)})`}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyText(PIX_KEY, 'key')}
                  className={`comic-btn comic-btn-sm ${copiedMode === 'key' ? 'comic-btn-emerald' : 'comic-btn-white'}`}
                  style={{ width: '100%' }}
                >
                  {copiedMode === 'key' ? <Check size={16} strokeWidth={2.75} /> : <Copy size={15} />}
                  {copiedMode === 'key' ? 'CHAVE PIX COPIADA!' : `COPIAR SÓ A CHAVE (${PIX_KEY})`}
                </button>
              </div>

              <p
                style={{
                  margin: '0.72rem 0 0',
                  fontSize: '0.77rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  lineHeight: 1.5,
                }}
              >
                No celular, use <strong>PIX Copia e Cola</strong> ou copie a chave. No PC, escaneie o{' '}
                <strong>QR Code</strong> direto na tela. Muito obrigado!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
