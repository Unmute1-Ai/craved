<svelte:head><title>Messages · Craved</title></svelte:head>
<div class="page-wrap">
  <div class="eyebrow">A conversation starts with a yes</div><h1>Messages<span class="gradient-text">.</span></h1>
  <p class="muted intro">A quieter inbox. Only mutual signals can open a conversation.</p>
  <section class="empty panel">
    <div class="heart">♡</div><h2>Your next good conversation<br/>starts with a mutual signal.</h2>
    <p>When you and someone else both choose to connect, your conversation will show up here.</p>
    <a href="/grid" class="btn">Discover people ↗</a>
  </section>
  <div class="privacy"><span>✦</span><div><b>Your inbox, your boundaries.</b><p>Block, mute or report from any conversation. You decide who can reach you.</p></div><a href="/safety">Safety tools ↗</a></div>
</div>
<style>
h1{font-size:clamp(2.8rem,6vw,4.4rem);letter-spacing:-.07em;margin:12px 0}.intro{max-width:500px}.empty{max-width:680px;margin:48px auto 30px;padding:60px 28px;text-align:center}.heart{width:70px;height:70px;margin:0 auto 22px;display:grid;place-items:center;border-radius:24px;background:rgba(239,124,170,.12);color:var(--accent);font-size:2.4rem}.empty h2{font-size:1.7rem;letter-spacing:-.05em;line-height:1.2}.empty p{max-width:420px;margin:0 auto 25px;color:var(--muted);font-size:.86rem;line-height:1.65}.privacy{max-width:680px;margin:auto;display:flex;align-items:center;gap:13px;padding:18px;border:1px solid var(--border);border-radius:17px}.privacy>span{color:var(--accent);font-size:1.4rem}.privacy b{font-size:.82rem}.privacy p{font-size:.72rem;color:var(--muted);margin:4px 0 0}.privacy a{margin-left:auto;color:var(--accent);font-size:.72rem;white-space:nowrap}
@media(max-width:580px){.empty{padding:40px 20px;margin-top:32px}.privacy{align-items:start;flex-wrap:wrap}.privacy a{margin-left:30px}}
</style>
