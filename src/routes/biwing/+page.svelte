<script>
  let prompt = '';
  let response = '';
  function suggest(){ response = 'BiWing is a concept preview. Once Craved’s private AI service is connected, it can help you think through introductions, boundaries and conversation starters. It will never send a message or signal on your behalf.'; }
</script>
<svelte:head><title>BiWing · Craved</title></svelte:head>
<div class="page-wrap wing-wrap">
  <div class="wing-visual"><div class="wing-orbit"></div><div class="wing-heart">✦</div><span class="wing-star s1">✧</span><span class="wing-star s2">♡</span></div>
  <section class="wing-copy"><div class="eyebrow">Your thoughtful sidekick</div><h1>Meet <span class="gradient-text">BiWing.</span></h1><p class="muted">A little support for the moments before hello. Get help finding the words, setting a boundary or starting a conversation that sounds like you.</p>
    <div class="principles"><span>Private by design</span><span>Never sends for you</span><span>Always your choice</span></div>
    <div class="wing-box panel"><label for="idea">What are you thinking about?</label><textarea id="idea" class="field" rows="3" bind:value={prompt} placeholder="I want to say hello, but..."></textarea><button class="btn" on:click={suggest} disabled={!prompt.trim()}>Help me find the words ↗</button>{#if response}<p class="response">{response}</p>{/if}</div>
    <p class="tiny">BiWing is currently a UI preview. No prompt is sent to an AI service.</p>
  </section>
</div>
<style>
.wing-wrap{display:grid;grid-template-columns:.8fr 1.2fr;gap:65px;align-items:center;max-width:1000px;min-height:620px}.wing-visual{height:400px;display:grid;place-items:center;position:relative}.wing-orbit{width:260px;height:260px;border:1px solid rgba(239,124,170,.25);border-radius:50%;box-shadow:0 0 80px rgba(239,124,170,.08),inset 0 0 60px rgba(189,130,233,.07);transform:rotate(35deg)}.wing-orbit:before,.wing-orbit:after{content:'';position:absolute;inset:25px;border:1px solid rgba(189,130,233,.2);border-radius:50%;transform:rotate(65deg)}.wing-orbit:after{inset:-30px 45px;transform:rotate(-55deg)}.wing-heart{position:absolute;width:120px;height:120px;display:grid;place-items:center;border-radius:38px;background:linear-gradient(145deg,rgba(255,255,255,.15),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.15);font-size:3.6rem;color:#f2a0bf;text-shadow:0 0 35px rgba(239,124,170,.7);box-shadow:0 0 90px rgba(239,124,170,.15)}.wing-star{position:absolute;color:var(--accent);font-size:1.5rem}.s1{top:65px;right:60px}.s2{bottom:80px;left:60px}.wing-copy h1{font-size:clamp(2.8rem,6vw,4.4rem);letter-spacing:-.07em;margin:13px 0}.wing-copy>p{line-height:1.7;font-size:.9rem}.principles{display:flex;gap:7px;flex-wrap:wrap;margin:20px 0}.principles span{font-size:.67rem;color:#dfcddd;background:rgba(255,255,255,.04);border:1px solid var(--border);border-radius:99px;padding:7px 10px}.wing-box{padding:20px}.wing-box label{display:block;font-size:.77rem;font-weight:700;margin-bottom:9px}.wing-box textarea{resize:vertical;padding:13px;height:90px}.wing-box button{margin-top:12px}.wing-box button:disabled{opacity:.45;cursor:not-allowed}.response{margin:15px 0 0;padding:13px;border-radius:12px;background:rgba(239,124,170,.07);color:#e8d9e7;font-size:.77rem;line-height:1.6}.tiny{color:var(--soft);font-size:.68rem;margin-top:12px}
@media(max-width:700px){.wing-wrap{grid-template-columns:1fr;gap:10px;min-height:0}.wing-visual{height:260px}.wing-orbit{width:190px;height:190px}.wing-heart{width:95px;height:95px}.s1{top:30px;right:25%}.s2{bottom:30px;left:22%}}
</style>
