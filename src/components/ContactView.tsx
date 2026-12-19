import { useState, type FormEvent } from 'react';
import { Mail, Calendar } from 'lucide-react';

interface ContactViewProps {
  preselectedSubject?: string;
}

const CONTACT_EMAIL = 'atelier@studio-og.fr';
/** Au-delà, certains systèmes n'ouvrent pas le lien mailto (environ 2 000 caractères sous Windows). */
const MAX_MAILTO = 1900;
const MOTIFS = ['Presse', 'Achat professionnel', 'Sur-mesure', 'Collaboration', 'Rendez-vous atelier'];

export function ContactView({ preselectedSubject }: ContactViewProps) {
  const [motif, setMotif] = useState(preselectedSubject ? 'Sur-mesure' : 'Presse');
  const [name, setName] = useState('');
  const [message, setMessage] = useState(preselectedSubject ? `Référence : ${preselectedSubject}\n` : '');
  const [tooLong, setTooLong] = useState(false);
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${motif} — ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()}`.replace(/\n/g, '\r\n'));
    const base = `mailto:${CONTACT_EMAIL}?subject=${subject}`;
    const full = `${base}&body=${body}`;
    const long = full.length > MAX_MAILTO;
    setTooLong(long);
    window.location.href = long ? base : full;
    setPrepared(true);
  };

  return (
    <section
      style={{
        padding: '124px clamp(20px, 4vw, 56px) 110px',
        minHeight: '86vh',
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
          gap: 'clamp(40px, 7vw, 108px)',
          alignItems: 'start',
        }}
      >
        {/* Left: Direct Email & Atelier Appointment */}
        <div>
          <div style={{ fontSize: 11.5, letterSpacing: '0.28em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 14 }}>
            Contact
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(24px, 4vw, 46px)',
              fontWeight: 400,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              lineHeight: 1.08,
              marginBottom: 20,
            }}
          >
            Écrire à l’atelier
          </h1>

          <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.85, color: 'var(--ink-soft)', maxWidth: 420 }}>
            Pour toute demande presse, achat professionnel, création sur-mesure, collaboration ou visite privée à l’atelier.
          </p>

          <div style={{ marginTop: 40, paddingTop: 28, borderTop: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.24em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: 6 }}>
                E-mail direct
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{ fontSize: 15, fontWeight: 300, letterSpacing: '0.08em', color: 'var(--ink)', borderBottom: '1px solid var(--hairline-gold)', paddingBottom: 3 }}
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.24em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: 6 }}>
                Rendez-vous atelier
              </div>
              <p style={{ fontSize: 13.5, fontWeight: 300, color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 12 }}>
                Essayages, présentation de collection et prêts éditoriaux uniquement sur rendez-vous à Paris.
              </p>
              <button
                type="button"
                onClick={() => setMotif('Rendez-vous atelier')}
                className="whisper-btn"
                style={{ padding: '10px 18px' }}
              >
                <Calendar size={13} strokeWidth={1.4} />
                <span>Demander un créneau</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Simple Quiet Form */}
        <div>
          {prepared ? (
            <div role="status" style={{ padding: '48px 0', borderTop: '1px solid var(--hairline)' }}>
              <Mail size={24} color="var(--red-text)" strokeWidth={1.4} style={{ marginBottom: 16 }} />
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  fontWeight: 400,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 10,
                }}
              >
                E-mail prêt à envoyer
              </h2>
              <p style={{ fontSize: 14, fontWeight: 300, color: 'var(--ink-soft)', lineHeight: 1.8, marginBottom: 28 }}>
                {tooLong
                  ? 'Votre message est trop long pour être prérempli. Copiez le texte ci-dessous dans l’e-mail qui s’ouvre. '
                  : 'Votre messagerie s’ouvre avec le message prérempli : il reste à l’envoyer. '}
                Si rien ne s’ouvre, écrivez à{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--ink)', textDecoration: 'underline' }}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
              {tooLong && (
                <textarea
                  readOnly
                  rows={8}
                  aria-label="Message à copier"
                  value={`${message.trim()}\n\n${name.trim()}`}
                  onFocus={(e) => e.currentTarget.select()}
                  style={{ ...fieldStyle, marginBottom: 28 }}
                />
              )}
              <button
                type="button"
                onClick={() => setPrepared(false)}
                className="whisper-btn"
              >
                Modifier le message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.24em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: 12 }}>
                  Motif
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Motif de contact">
                  {MOTIFS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={motif === m}
                      onClick={() => setMotif(m)}
                      style={{
                        background: motif === m ? 'var(--gold)' : 'transparent',
                        border: `1px solid ${motif === m ? 'var(--gold)' : 'var(--hairline)'}`,
                        color: motif === m ? '#ffffff' : 'var(--ink-soft)',
                        fontSize: 11.5,
                        fontWeight: motif === m ? 600 : 300,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        padding: '8px 14px',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <input
                required
                aria-label="Nom ou Maison"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nom / Maison"
                style={fieldStyle}
              />

              <textarea
                required
                rows={5}
                aria-label="Votre message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Votre message..."
                style={{ ...fieldStyle, resize: 'vertical' }}
              />

              <div style={{ paddingTop: 6 }}>
                <button type="submit" className="whisper-btn-solid">
                  Préparer l’e-mail
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const fieldStyle: React.CSSProperties = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(243, 240, 232, 0.45)',
  color: '#f3f0e8',
  padding: '13px 2px',
  fontSize: 15,
  fontWeight: 300,
  fontFamily: 'inherit',
};
