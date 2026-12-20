<script>
  let email = '';
  let agreed = false;
  let submitted = false;
  function submit(){ if(email.trim() && agreed) submitted = true; }
</script>
<svelte:head><title>Join Craved</title></svelte:head>
<div class="page-wrap join-wrap">
  <section class="join-card panel">
    <a href="/" class="back">← Back to Craved</a>
    <div class="brand-mark">c</div>
    {#if submitted}
      <div class="eyebrow">You're on the list</div><h1>Good things<br/><span class="gradient-text">start here.</span></h1><p class="muted">This is a front-end preview. Account creation is not active until Craved Identity is connected.</p>
      <button class="btn ghost" on:click={()=>submitted=false}>Edit details</button>
    {:else}
      <div class="eyebrow">Make your next connection count</div><h1>Come as<br/><span class="gradient-text">you are.</span></h1>
      <p class="muted">Join a space built around mutual interest, clear boundaries and community.</p>
      <form on:submit|preventDefault={submit}>
        <label for="email">Email address</label><input id="email" class="field" type="email" bind:value={email} placeholder="you@example.com" required />
        <label class="check"><input type="checkbox" bind:checked={agreed}/><span>I agree to Craved’s <a href="/safety">community and consent principles</a>.</span></label>
        <button class="btn submit" type="submit" disabled={!email.trim() || !agreed}>Continue <span>↗</span></button>
      </form>
      <p class="tiny">No public profile is created by submitting this preview form.</p>
    {/if}
  </section>
  <aside class="join-aside"><div class="eyebrow">The Craved difference</div><h2>Connection should feel like an invitation, never an obligation.</h2><ul><li>♡ Mutual signals before messaging</li><li>⌖ Approximate presence by default</li><li>✦ Tools to protect your boundaries</li><li>◷ Community that extends offline</li></ul></aside>
</div>
<style>
.join-wrap{display:grid;grid-template-columns:1fr .8fr;gap:70px;align-items:center;max-width:950px;min-height:650px}.join-card{padding:35px;max-width:480px;width:100%;margin:auto}.back{display:inline-block;color:var(--muted);font-size:.75rem;margin-bottom:36px}.brand-mark{width:48px;height:48px;display:grid;place-items:center;border-radius:16px;background:linear-gradient(140deg,#f5a5c2,#bc83e9);color:#291521;font:800 34px Manrope,sans-serif;margin-bottom:27px}.join-card h1{font-size:3.2rem;line-height:.98;letter-spacing:-.07em;margin:14px 0}.join-card>p{font-size:.84rem;line-height:1.6}.join-card form{margin-top:25px}.join-card label:not(.check){display:block;font-size:.75rem;font-weight:700;margin-bottom:8px}.join-card .field{margin-bottom:18px}.check{display:flex;align-items:start;gap:9px;color:var(--muted);font-size:.72rem;line-height:1.5;margin:4px 0 22px}.check input{accent-color:#ef7caa;margin-top:2px}.check a{color:var(--accent)}.submit{width:100%}.submit:disabled{opacity:.45;cursor:not-allowed;transform:none}.tiny{font-size:.65rem!important;color:var(--soft);margin-top:16px}.join-aside{padding:25px 0}.join-aside h2{font-size:2.1rem;line-height:1.12;letter-spacing:-.06em;margin:18px 0 30px}.join-aside ul{list-style:none;padding:0;margin:0;display:grid;gap:17px;color:#d9cddd;font-size:.84rem}.join-aside li{padding-bottom:14px;border-bottom:1px solid var(--border)}
@media(max-width:700px){.join-wrap{grid-template-columns:1fr;gap:15px;min-height:0}.join-card{padding:25px}.join-aside{padding:10px 8px 35px}.join-aside h2{font-size:1.7rem}}
</style>
