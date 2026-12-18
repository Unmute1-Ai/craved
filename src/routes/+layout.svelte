<script>
  import '../app.css';
  import { page } from '$app/stores';
</script>

<div class="app">
  <header>
    <a href="/" class="logo">C<span>raved</span></a>
    <nav>
      <a href="/grid" class:active={$page.url.pathname.startsWith('/grid')}>Grid</a>
      <a href="/map" class:active={$page.url.pathname.startsWith('/map')}>Map</a>
      <a href="/events" class:active={$page.url.pathname.startsWith('/events')}>Events</a>
      <a href="/chats" class:active={$page.url.pathname.startsWith('/chats')}>Chats</a>
      <a href="/safety" class:active={$page.url.pathname.startsWith('/safety')}>Safety</a>
      <a href="/biwing" class:active={$page.url.pathname.startsWith('/biwing')}>BiWing</a>
    </nav>
  </header>
  <main>
    <slot />
  </main>
</div>

<style>
  .app { min-height: 100dvh; display: flex; flex-direction: column; }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    border-bottom: 1px solid var(--border);
    background: rgba(7, 4, 15, 0.8);
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .logo { font-size: 1.5rem; font-weight: 700; letter-spacing: -0.03em; }
  .logo span { color: var(--accent); }
  nav { display: flex; gap: 20px; }
  nav a { color: var(--text-dim); font-size: 0.95rem; }
  nav a.active, nav a:hover { color: var(--accent); }
  main { flex: 1; padding: 24px; max-width: 1200px; margin: 0 auto; width: 100%; }
</style>
