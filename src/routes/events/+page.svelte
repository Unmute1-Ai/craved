<svelte:head><title>Events · Craved</title></svelte:head>

<h2>Events</h2>
<p style="color: var(--text-dim); margin-bottom: 24px;">What's happening — tonight & this weekend.</p>

<div class="list">
  {#each events as e}
    <div class="card" style="margin-bottom: 12px;">
      <strong>{e.title}</strong>
      <div style="color: var(--text-dim); font-size: 0.9rem;">{e.meta}</div>
    </div>
  {/each}
</div>

<script>
  const events = [
    { title: 'Neon Nights', meta: 'Tonight · 9 PM · 12 going' },
    { title: 'Queer Game Night', meta: 'Sat · 7 PM · 8 going' },
    { title: 'Sunset Hike', meta: 'Sun · 4 PM · 5 going' }
  ];
</script>
