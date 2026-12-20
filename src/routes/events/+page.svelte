<script>
  let joined = [];
  const gatherings = [
    { day: 'FRI', date: '20', month: 'DEC', title: 'Soft Launch Social', type: 'Meet & mingle', time: '7:00 PM', place: 'Lower Manhattan', note: 'An easygoing evening to meet new faces without the pressure.' },
    { day: 'SAT', date: '21', month: 'DEC', title: 'Queer Board Game Night', type: 'Games', time: '6:30 PM', place: 'Brooklyn', note: 'Bring your competitive streak or just come for the company.' },
    { day: 'SUN', date: '22', month: 'DEC', title: 'Coffee & Conversation', type: 'Coffee', time: '11:00 AM', place: 'Upper Manhattan', note: 'A small-group hangout for good coffee and better conversation.' }
  ];
  function toggle(title){joined=joined.includes(title)?joined.filter(x=>x!==title):[...joined,title]}
</script>
<svelte:head><title>Community · Craved</title></svelte:head>
<div class="page-wrap">
  <div class="eyebrow">Out in the world</div><div class="title-row"><div><h1>Good people.<br/><span class="gradient-text">Good plans.</span></h1><p class="muted">Community is better when you can actually show up.</p></div><span class="pill">✦ Small gatherings, real connection</span></div>
  <div class="events">
    {#each gatherings as event}
      <article class="event panel">
        <div class="date"><small>{event.day}</small><b>{event.date}</b><small>{event.month}</small></div>
        <div class="event-body"><div class="eyebrow">{event.type}</div><h2>{event.title}</h2><p>{event.note}</p><div class="meta"><span>◷ {event.time}</span><span>⌖ {event.place}</span></div></div>
        <button class="btn ghost" class:going={joined.includes(event.title)} on:click={()=>toggle(event.title)}>{joined.includes(event.title)?'✓ Interested':'I’m interested'}</button>
      </article>
    {/each}
  </div>
  <p class="note">These are preview listings, not confirmed events. Event publishing and RSVP storage will be handled by Craved Community when connected.</p>
</div>
<style>
.title-row{display:flex;align-items:end;justify-content:space-between;gap:20px;margin:14px 0 35px}.title-row h1{font-size:clamp(2.7rem,6vw,4.6rem);letter-spacing:-.065em;line-height:.98;margin:0 0 17px}.title-row p{margin:0}.events{display:grid;gap:13px}.event{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:23px;padding:22px}.date{width:66px;height:76px;border-radius:15px;background:rgba(239,124,170,.1);border:1px solid rgba(239,124,170,.18);display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--accent)}.date small{font-size:.57rem;letter-spacing:.12em}.date b{font:800 1.7rem Manrope,sans-serif;line-height:1.2;color:var(--text)}.event-body h2{font-size:1.25rem;letter-spacing:-.04em;margin:7px 0}.event-body p{font-size:.82rem;color:var(--muted);margin:0 0 12px;line-height:1.5}.meta{display:flex;gap:18px;color:var(--soft);font-size:.73rem}.event .btn{font-size:.75rem;white-space:nowrap}.event .btn.going{color:var(--mint);border-color:rgba(155,224,194,.3);background:rgba(155,224,194,.08)}.note{margin-top:20px;color:var(--soft);font-size:.72rem}
@media(max-width:650px){.title-row{align-items:start;flex-direction:column}.event{grid-template-columns:58px 1fr;gap:14px;padding:15px}.date{width:56px;height:68px}.event .btn{grid-column:2;justify-self:start}.meta{flex-direction:column;gap:6px}}
</style>
