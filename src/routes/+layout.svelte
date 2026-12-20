<script>
  import '../app.css';
  import { page } from '$app/stores';
  const links = [
    { href: '/grid', label: 'Discover', icon: '✳' },
    { href: '/map', label: 'Around you', icon: '⌖' },
    { href: '/events', label: 'Community', icon: '◷' },
    { href: '/chats', label: 'Messages', icon: '♡' }
  ];
</script>

<svelte:head>
  <meta name="theme-color" content="#100c15" />
  <meta name="description" content="Craved is a consent-first space for queer connection, community and real-world belonging." />
</svelte:head>

<div class="shell">
  <header class="topbar">
    <a href="/" class="brand-lockup" aria-label="Craved home">
      <span class="mark">c</span><span class="brand">craved<span class="period">.</span></span>
    </a>
    <nav aria-label="Main navigation">
      {#each links as link}
        <a href={link.href} class:active={$page.url.pathname.startsWith(link.href)}><span class="nav-icon">{link.icon}</span>{link.label}</a>
      {/each}
    </nav>
    <div class="top-actions">
      <a href="/safety" class="safety-link">Safety</a>
      <a href="/onboarding" class="profile-link"><span class="profile-dot">+</span><span>Join Craved</span></a>
    </div>
  </header>
  <main><slot /></main>
  <footer class="footer">
    <span class="brand">craved<span class="period">.</span></span>
    <span>Connection, with intention.</span>
    <a href="/safety">Your boundaries come first</a>
  </footer>
  <nav class="mobile-nav" aria-label="Mobile navigation">
    {#each links as link}
      <a href={link.href} class:active={$page.url.pathname.startsWith(link.href)}><span>{link.icon}</span><small>{link.label}</small></a>
    {/each}
  </nav>
</div>

<style>
  .shell{min-height:100vh;display:flex;flex-direction:column}
  .topbar{height:76px;padding:0 max(24px,calc((100vw - 1160px)/2));display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);background:rgba(16,12,21,.78);backdrop-filter:blur(24px);position:sticky;top:0;z-index:20}
  .brand-lockup{display:flex;align-items:center;gap:10px}.mark{width:32px;height:32px;border-radius:11px;background:linear-gradient(140deg,#f5a5c2,#bc83e9);display:grid;place-items:center;color:#291521;font:800 23px Manrope,sans-serif;transform:rotate(-7deg)}
  .brand{font-size:1.35rem;font-weight:800;letter-spacing:-.07em}.period{color:var(--accent)}
  nav{display:flex;align-items:center;gap:8px}nav a{display:flex;align-items:center;gap:8px;padding:11px 14px;border-radius:12px;color:var(--muted);font-size:.88rem;transition:.18s}
  nav a:hover,nav a.active{color:var(--text);background:rgba(255,255,255,.06)}nav a.active{box-shadow:inset 0 0 0 1px var(--border)}.nav-icon{color:var(--accent);font-size:1rem}
  .top-actions{display:flex;align-items:center;gap:20px}.safety-link{font-size:.85rem;color:var(--muted)}.profile-link{display:flex;align-items:center;gap:9px;font-size:.84rem;font-weight:700}
  .profile-dot{width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:rgba(239,124,170,.15);color:var(--accent);font-size:1.2rem}
  main{flex:1}.footer{width:min(1160px,calc(100% - 48px));margin:0 auto;padding:24px 0 30px;border-top:1px solid var(--border);display:flex;align-items:center;gap:20px;color:var(--soft);font-size:.78rem}.footer .brand{color:var(--muted);font-size:1rem}.footer a{margin-left:auto;color:var(--muted)}
  .mobile-nav{display:none}
  @media(max-width:760px){.topbar{height:64px;padding:0 18px}.topbar>nav{display:none}.top-actions{gap:12px}.safety-link{display:none}.profile-link{font-size:.78rem}.footer{width:calc(100% - 32px);padding-bottom:88px;flex-wrap:wrap}.mobile-nav{display:flex;position:fixed;z-index:30;bottom:0;left:0;right:0;padding:9px 8px max(9px,env(safe-area-inset-bottom));justify-content:space-around;background:rgba(20,14,26,.94);backdrop-filter:blur(24px);border-top:1px solid var(--border)}.mobile-nav a{display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 12px;color:var(--soft)}.mobile-nav a span{font-size:1.25rem}.mobile-nav a small{font-size:.62rem}.mobile-nav a.active{color:var(--accent)}}
</style>
