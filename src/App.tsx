import { atlasDark, atlasLight, type AtlasTheme } from './theme';

function Panel({ title, subtitle, children, theme }: { title: string; subtitle?: string; children: React.ReactNode; theme: AtlasTheme }) {
  return (
    <section
      style={{
        background: theme.panel,
        border: `1px solid ${theme.border}`,
        borderRadius: 24,
        boxShadow: `0 20px 60px ${theme.shadow}`,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        minHeight: 0,
      }}
    >
      <header style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h2 style={{ margin: 0, color: theme.text, fontSize: 18, letterSpacing: '-0.02em' }}>{title}</h2>
        {subtitle ? <p style={{ margin: 0, color: theme.textMuted, fontSize: 13 }}>{subtitle}</p> : null}
      </header>
      <div style={{ minHeight: 0, flex: 1 }}>{children}</div>
    </section>
  );
}

function App() {
  const theme = atlasLight;
  const dark = atlasDark;

  return (
    <main
      style={{
        minHeight: '100vh',
        background: `linear-gradient(180deg, ${theme.background} 0%, #E7EDF5 100%)`,
        color: theme.text,
        fontFamily: 'Inter, system-ui, sans-serif',
        padding: 24,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: 1600, margin: '0 auto', display: 'grid', gap: 24 }}>
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.55)',
            border: `1px solid ${theme.border}`,
            borderRadius: 28,
            padding: '18px 24px',
            backdropFilter: 'blur(18px)',
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: theme.textMuted, textTransform: 'uppercase', letterSpacing: '0.16em' }}>
              NEXUS
            </div>
            <h1 style={{ margin: '6px 0 0', fontSize: 26, letterSpacing: '-0.04em' }}>Atlas Workspace</h1>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ padding: '8px 12px', borderRadius: 999, background: theme.surface, border: `1px solid ${theme.border}`, color: theme.textMuted, fontSize: 13 }}>
              Mode clair
            </span>
            <span style={{ padding: '8px 12px', borderRadius: 999, background: dark.panel, border: `1px solid ${dark.border}`, color: dark.text, fontSize: 13 }}>
              Mode sombre prêt
            </span>
          </div>
        </header>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: '280px minmax(0, 1fr) 360px',
            gap: 24,
            alignItems: 'stretch',
            minHeight: 'calc(100vh - 150px)',
          }}
        >
          <Panel title="Flux" subtitle="Veille globale et événements prioritaires" theme={theme}>
            <div style={{ display: 'grid', gap: 12 }}>
              {['Iran : hausse des tensions', 'Mer Rouge : trafic perturbé', 'Cyber : activité anormale', 'Énergie : pétrole en hausse'].map((item) => (
                <article key={item} style={{ padding: 14, borderRadius: 18, background: theme.surface, border: `1px solid ${theme.border}` }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{item}</div>
                  <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 6 }}>Dernière mise à jour il y a quelques minutes.</div>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="Carte du monde" subtitle="Référence visuelle centrale du workspace" theme={theme}>
            <div
              style={{
                height: '100%',
                minHeight: 620,
                borderRadius: 28,
                background: `radial-gradient(circle at 50% 40%, rgba(37,99,235,0.14), transparent 35%), linear-gradient(180deg, ${theme.mapOcean}, ${theme.mapLand})`,
                border: `1px solid ${theme.border}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.18), transparent 40%)' }} />
              <div style={{ position: 'absolute', left: 28, top: 28, padding: '10px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.82)', color: theme.text, fontSize: 13, fontWeight: 600 }}>
                Carte mondiale — fond clair
              </div>
              <div style={{ position: 'absolute', right: 28, bottom: 28, padding: '10px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.82)', color: theme.text, fontSize: 13, fontWeight: 600 }}>
                Couches : événements / routes / acteurs
              </div>
            </div>
          </Panel>

          <Panel title="Atlas AI" subtitle="Analyse, confiance et prochaines pistes" theme={theme}>
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ padding: 16, borderRadius: 18, background: theme.surface, border: `1px solid ${theme.border}` }}>
                <div style={{ fontSize: 12, color: theme.textMuted, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Confiance</div>
                <div style={{ fontSize: 32, fontWeight: 700, marginTop: 6 }}>87%</div>
              </div>
              <div style={{ padding: 16, borderRadius: 18, background: theme.surface, border: `1px solid ${theme.border}` }}>
                <div style={{ fontSize: 12, color: theme.textMuted, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Sources</div>
                <div style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>Reuters, AFP, Reuters, OSINT</div>
              </div>
              <div style={{ padding: 16, borderRadius: 18, background: theme.surface, border: `1px solid ${theme.border}` }}>
                <div style={{ fontSize: 12, color: theme.textMuted, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Lecture</div>
                <p style={{ margin: '8px 0 0', lineHeight: 1.5, color: theme.textMuted }}>
                  L’interface Atlas privilégie l’espace de travail, avec une carte du monde centrale et des panneaux flottants.
                </p>
              </div>
            </div>
          </Panel>
        </section>
      </div>
    </main>
  );
}

export default App;
