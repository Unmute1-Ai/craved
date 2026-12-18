<svelte:head>
  <title>Craved — Your world. Your people. Your way.</title>
</svelte:head>

<section class="hero">
  <h1>Craved</h1>
  <p class="tagline">Your world. Your people. Your way.</p>
  <p>A social space designed for real connection, shared interests, and moments that matter. Built for you, and with you.</p>
  <div class="cta">
    <a href="/onboarding" class="btn">Create account</a>
    <a href="/grid" class="btn secondary">Explore</a>
  </div>
  <div class="pills">
    <span>Safe & Private</span>
    <span>Intentional Connections</span>
    <span>AI That Supports</span>
  </div>
</section>

<style>
  .hero { text-align: center; padding: 80px 20px; }
  h1 { font-size: 4rem; font-weight: 800; letter-spacing: -0.04em; background: linear-gradient(135deg, #fff, var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .tagline { font-size: 1.4rem; color: var(--accent); margin: 12px 0 20px; }
  p { color: var(--text-dim); max-width: 560px; margin: 0 auto 32px; line-height: 1.6; }
  .cta { display: flex; gap: 16px; justify-content: center; margin-bottom: 40px; }
  .pills { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .pills span {
    background: var(--surface-2);
    border: 1px solid var(--border);
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 0.85rem;
    color: var(--text-dim);
  }
</style>
