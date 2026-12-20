<script>
  const filters = ['For you', 'Online now', 'New here'];
  let active = 'For you';
  let sent = [];
  const profiles = [
    { name: 'Jordan', age: 29, note: 'Good coffee, long walks, live music.', tags: ['Music','Coffee','Outdoors'], initials: 'J', tone: 'rose', status: 'Around today' },
    { name: 'Alex', age: 31, note: 'Here for thoughtful conversation and new friends.', tags: ['Art','Food','Books'], initials: 'A', tone: 'lilac', status: 'Online now' },
    { name: 'Sam', age: 27, note: 'Always down to find a new neighborhood spot.', tags: ['City life','Cooking','Film'], initials: 'S', tone: 'peach', status: 'Around today' },
    { name: 'Riley', age: 30, note: 'More community, less small talk.', tags: ['Community','Travel','Dogs'], initials: 'R', tone: 'blue', status: 'New here' },
    { name: 'Taylor', age: 26, note: 'Concerts, bookstores and spontaneous plans.', tags: ['Live music','Books','Design'], initials: 'T', tone: 'gold', status: 'Online now' },
    { name: 'Casey', age: 32, note: 'Making room for good people and good energy.', tags: ['Wellness','Food','Nature'], initials: 'C', tone: 'mint', status: 'Around today' }
  ];
  $: visible = active === 'For you' ? profiles : profiles.filter((p) => p.status === active.replace('Online now','Online now').replace('New here','New here'));
  function wave(name) { sent = sent.includes(name) ? sent.filter((n) => n !== name) : [...sent, name]; }
</script>

<svelte:head><title>Discover · Craved</title></svelte:head>
<div class="page-wrap">
  <div class="heading">
    <div><div class="eyebrow">Your next hello</div><h1>Find your <span class="gradient-text">people.</span></h1><p class="muted">A little less endless scrolling. A little more real connection.</p></div>
    <span class="pill"><span class="dot"></span> Privacy-first discovery</span>
  </div>
  <div class="toolbar">
    <div class="filters">{#each filters as f}<button class:chosen={active===f} on:click={() => active=f}>{f}</button>{/each}</div>
    <div class="search">⌕ <span>Interests and vibes</span></div>
  </div>
  <div class="profile-grid">
    {#each visible as person}
      <article class="profile panel">
        <div class="profile-art {person.tone}"><span class="profile-initial">{person.initials}</span><span class="presence">{#if person.status==='Online now'}<i></i> Online{:else}{person.status}{/if}</span><button class="more" aria-label="More options">···</button><span class="art-orbit"></span></div>
        <div class="profile-info"><div class="name-line"><h2>{person.name}, {person.age}</h2><span class="verified">✦</span></div><p>{person.note}</p><div class="tags">{#each person.tags as tag}<span>{tag}</span>{/each}</div><button class="wave-btn" class:sent={sent.includes(person.name)} on:click={() => wave(person.name)}>{sent.includes(person.name) ? '✓ Signal sent' : '♡ Send a signal'}</button></div>
      </article>
    {/each}
  </div>
  <p class="footnote">Profiles shown here are illustrative preview content. Real discovery requires a connected Craved community service. Exact distance is never displayed.</p>
</div>
<style>
.heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:30px}.heading h1{font-size:clamp(2.5rem,5vw,4rem);letter-spacing:-.065em;margin:12px 0}.heading p{margin:0}.toolbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:22px}.filters{display:flex;gap:7px;flex-wrap:wrap}.filters button{border:1px solid var(--border);background:rgba(255,255,255,.03);border-radius:99px;padding:9px 15px;color:var(--muted);font-size:.78rem;cursor:pointer}.filters button.chosen{color:#2a1521;background:#f1a0bd;border-color:#f1a0bd;font-weight:700}.search{min-width:220px;border:1px solid var(--border);background:rgba(255,255,255,.035);padding:10px 14px;border-radius:12px;color:var(--accent)}.search span{color:var(--soft);font-size:.8rem;margin-left:7px}.profile-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.profile{overflow:hidden}.profile-art{height:170px;position:relative;display:grid;place-items:center;overflow:hidden}.profile-art.rose{background:radial-gradient(circle at 65% 35%,#f5a4c0,#75465f 48%,#2a1b31)}.profile-art.lilac{background:radial-gradient(circle at 65% 35%,#d1b0ef,#614c7c 48%,#261b32)}.profile-art.peach{background:radial-gradient(circle at 65% 35%,#f5c19d,#845b52 48%,#2b1d2d)}.profile-art.blue{background:radial-gradient(circle at 65% 35%,#9cb6d9,#465d7c 48%,#1e1b31)}.profile-art.gold{background:radial-gradient(circle at 65% 35%,#eacb91,#7a6046 48%,#2b1e2c)}.profile-art.mint{background:radial-gradient(circle at 65% 35%,#a5d9c2,#4c7769 48%,#1c252d)}.profile-initial{font:800 6rem Manrope,sans-serif;color:rgba(255,255,255,.78);text-shadow:0 8px 40px rgba(0,0,0,.25);z-index:1}.art-orbit{position:absolute;width:220px;height:140px;border:1px solid rgba(255,255,255,.22);border-radius:50%;transform:rotate(-25deg)}.presence{position:absolute;top:13px;left:13px;border:1px solid rgba(255,255,255,.18);background:rgba(18,12,23,.48);backdrop-filter:blur(10px);padding:6px 9px;border-radius:99px;font-size:.64rem;color:#fff}.presence i{display:inline-block;width:6px;height:6px;background:var(--mint);border-radius:50%;margin-right:5px}.more{position:absolute;right:12px;top:8px;background:rgba(18,12,23,.45);border:1px solid rgba(255,255,255,.15);border-radius:50%;width:30px;height:30px;font-size:1.2rem}.profile-info{padding:17px}.name-line{display:flex;align-items:center;gap:7px}.name-line h2{font-size:1.12rem;margin:0;letter-spacing:-.04em}.verified{font-size:.72rem;color:var(--accent)}.profile-info p{font-size:.79rem;color:var(--muted);line-height:1.5;margin:9px 0 13px;min-height:38px}.tags{display:flex;gap:6px;flex-wrap:wrap}.tags span{font-size:.65rem;color:#cbbdce;border:1px solid var(--border);border-radius:99px;padding:5px 8px}.wave-btn{width:100%;margin-top:17px;border:1px solid rgba(239,124,170,.25);background:rgba(239,124,170,.09);color:#f3a0bd;border-radius:11px;padding:11px;font-weight:700;font-size:.78rem;cursor:pointer}.wave-btn.sent{background:rgba(155,224,194,.1);border-color:rgba(155,224,194,.25);color:var(--mint)}.footnote{font-size:.72rem;color:var(--soft);margin-top:22px}
@media(max-width:850px){.profile-grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:580px){.heading{align-items:start;flex-direction:column}.toolbar{align-items:stretch;flex-direction:column}.search{min-width:0}.profile-grid{gap:10px}.profile-art{height:135px}.profile-info{padding:13px}.profile-info p{min-height:55px}.profile-initial{font-size:4.8rem}}
</style>
