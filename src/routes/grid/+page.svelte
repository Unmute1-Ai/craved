<svelte:head><title>Grid · Craved</title></svelte:head>

<h2>Explore Your World</h2>
<p style="color: var(--text-dim); margin-bottom: 24px;">Discover people, places, events, and conversations that match your vibe.</p>

<div class="grid">
  {#each people as p}
    <div class="person card">
      <div class="avatar">{p.emoji}</div>
      <div class="name">{p.name}</div>
      <div class="meta">{p.meta}</div>
      <div class="dist">{p.dist}</div>
    </div>
  {/each}
</div>

<script>
  const people = [
    { name: 'Alex', meta: 'Bi · 28', dist: '0.4 mi', emoji: '☕' },
    { name: 'Jordan', meta: 'Queer · 31', dist: '0.7 mi', emoji: '✨' },
    { name: 'Sam', meta: 'Bi · 26', dist: '1.1 mi', emoji: '🌙' },
    { name: 'Riley', meta: 'Pan · 29', dist: '0.9 mi', emoji: '🚶' },
    { name: 'Taylor', meta: 'Bi · 34', dist: '1.4 mi', emoji: '🌿' },
    { name: 'Casey', meta: 'Queer · 27', dist: '0.3 mi', emoji: '🔥' }
  ];
</script>

<style>
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 16px; }
  .person { text-align: center; position: relative; }
  .avatar { font-size: 2.5rem; margin-bottom: 8px; }
  .name { font-weight: 600; }
  .meta { font-size: 0.8rem; color: var(--text-dim); }
  .dist { position: absolute; top: 8px; right: 8px; font-size: 0.7rem; background: rgba(0,0,0,0.6); padding: 2px 6px; border-radius: 6px; }
</style>
