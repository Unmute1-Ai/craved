<svelte:head>
  <title>Craved — Your world. Your people. Your way.</title>
  <meta name="description" content="A more intentional way to meet, connect and find your people." />
</svelte:head>

<div class="page-wrap home">
  <section class="hero">
    <div class="hero-copy">
      <div class="eyebrow"><span class="live"></span> A different kind of connection</div>
      <h1 class="display">Find your<br /><span class="gradient-text">kind of people.</span></h1>
      <p class="intro">A space to meet with intention, find your community, and let connection happen at your pace.</p>
      <div class="hero-actions">
        <a class="btn" href="/onboarding">Find your people <span>↗</span></a>
        <a class="btn ghost" href="/grid">Explore Craved</a>
      </div>
      <div class="proof"><span class="proof-mark">✦</span><span>Consent first. Always.</span><i></i><span>Privacy by default.</span></div>
    </div>
    <div class="hero-art" aria-label="Abstract Craved connection artwork">
      <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
      <div class="glow"></div>
      <div class="core"><span>c</span></div>
      <div class="float-card one"><span class="mini-avatar rose">J</span><div><b>Jordan</b><small>Looking for good conversation</small></div><span class="spark">✦</span></div>
      <div class="float-card two"><span class="mini-avatar lilac">A</span><div><b>Alex</b><small>New connections, no rush</small></div><span class="online"></span></div>
      <div class="float-card three"><span class="mini-avatar peach">M</span><div><b>Meet in the middle</b><small>Community starts here</small></div></div>
      <span class="star star-a">✧</span><span class="star star-b">✳</span><span class="star star-c">✦</span>
    </div>
  </section>

  <section class="value-row">
    <div><span class="value-icon">♡</span><div><b>Mutual by design</b><small>Connection starts with a yes from both sides.</small></div></div>
    <div><span class="value-icon">⌖</span><div><b>Your location stays yours</b><small>Approximate presence, never a live pin.</small></div></div>
    <div><span class="value-icon">✧</span><div><b>Community over noise</b><small>People, gatherings and shared interests.</small></div></div>
  </section>

  <section class="below">
    <div><div class="eyebrow">Make room for more</div><h2>Connection that feels<br /><span class="gradient-text">like you.</span></h2></div>
    <div class="feature-grid">
      <a class="feature panel" href="/grid"><span>01 / DISCOVER</span><h3>Meet beyond the scroll.</h3><p>Find people by shared energy, interests and what you're open to.</p><b>Explore people ↗</b></a>
      <a class="feature panel" href="/events"><span>02 / COMMUNITY</span><h3>Find your people IRL.</h3><p>Low-pressure gatherings make it easier to turn a hello into a memory.</p><b>See what's happening ↗</b></a>
      <a class="feature panel" href="/safety"><span>03 / YOUR SPACE</span><h3>Your boundaries stay yours.</h3><p>Clear controls, mutual signals and safety tools at every step.</p><b>Our safety promise ↗</b></a>
    </div>
  </section>
</div>

<style>
.home{padding-top:56px}.hero{min-height:510px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:34px}.hero-copy{padding:20px 0 40px}.eyebrow{display:flex;align-items:center;gap:9px}.live{width:7px;height:7px;border-radius:50%;background:var(--mint);box-shadow:0 0 14px var(--mint)}.hero h1{margin:25px 0 22px}.intro{max-width:470px;color:var(--muted);font-size:1.08rem;line-height:1.75}.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}.proof{display:flex;align-items:center;gap:10px;color:var(--soft);font-size:.76rem;margin-top:38px}.proof-mark{color:var(--accent)}.proof i{height:4px;width:4px;border-radius:50%;background:var(--soft);margin:0 4px}
.hero-art{height:450px;position:relative;display:grid;place-items:center;overflow:hidden}.glow{position:absolute;width:270px;height:270px;border-radius:50%;background:radial-gradient(circle,rgba(239,124,170,.22),rgba(189,130,233,.12) 42%,transparent 72%);filter:blur(8px)}.orbit{position:absolute;border:1px solid rgba(239,124,170,.17);border-radius:50%;transform:rotate(-25deg)}.orbit-one{width:370px;height:230px}.orbit-two{width:440px;height:310px;transform:rotate(42deg);border-color:rgba(189,130,233,.18)}.core{width:150px;height:150px;border-radius:48px;display:grid;place-items:center;background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.025));border:1px solid rgba(255,255,255,.17);box-shadow:0 0 100px rgba(239,124,170,.19),inset 0 1px rgba(255,255,255,.2);transform:rotate(-9deg);z-index:1}.core span{font:800 112px Manrope,sans-serif;line-height:1;color:#f4a2c0;text-shadow:0 0 35px rgba(239,124,170,.55);transform:rotate(9deg)}
.float-card{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;padding:12px 14px;background:rgba(31,23,38,.82);border:1px solid rgba(255,255,255,.12);border-radius:17px;box-shadow:0 15px 50px rgba(0,0,0,.3);backdrop-filter:blur(16px)}.float-card b{display:block;font-size:.82rem}.float-card small{display:block;color:var(--muted);font-size:.67rem;margin-top:3px}.float-card.one{top:68px;left:4px}.float-card.two{right:0;top:195px}.float-card.three{bottom:55px;left:35px}.mini-avatar{width:36px;height:36px;border-radius:13px;display:grid;place-items:center;font-weight:800;color:#24131d}.rose{background:linear-gradient(135deg,#f6b1c8,#cb85ab)}.lilac{background:linear-gradient(135deg,#d4b8f4,#997ac9)}.peach{background:linear-gradient(135deg,#ffd3b5,#db9a88)}.spark{color:var(--accent)}.online{width:7px;height:7px;border-radius:50%;background:var(--mint)}.star{position:absolute;color:#e9a7c5}.star-a{top:55px;right:90px;font-size:25px}.star-b{bottom:80px;right:50px;font-size:18px}.star-c{top:115px;left:100px}
.value-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:24px 0 100px}.value-row>div{display:flex;gap:14px;align-items:center;padding:20px 18px;border:1px solid var(--border);border-radius:18px;background:rgba(255,255,255,.025)}.value-icon{width:38px;height:38px;display:grid;place-items:center;border-radius:13px;background:rgba(239,124,170,.1);color:var(--accent);font-size:1.2rem}.value-row b,.value-row small{display:block}.value-row b{font-size:.86rem}.value-row small{color:var(--muted);font-size:.72rem;margin-top:4px;line-height:1.5}.below{display:grid;grid-template-columns:.72fr 1.28fr;gap:40px;padding-bottom:40px}.below h2{font-size:2.5rem;letter-spacing:-.06em;line-height:1.05;margin-top:18px}.feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.feature{padding:22px 19px;transition:transform .2s,border-color .2s}.feature:hover{transform:translateY(-4px);border-color:rgba(239,124,170,.35)}.feature>span{color:var(--accent);font-size:.65rem;letter-spacing:.13em}.feature h3{font-size:1.08rem;line-height:1.25;margin:22px 0 10px}.feature p{color:var(--muted);font-size:.79rem;line-height:1.6;min-height:75px}.feature b{font-size:.73rem;color:#f1a1bd}
@media(max-width:850px){.hero{grid-template-columns:1fr;gap:0}.hero-copy{padding-bottom:0}.hero-art{height:370px}.value-row{margin-bottom:70px}.below{grid-template-columns:1fr;gap:22px}.feature-grid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:600px){.home{padding-top:30px}.display{font-size:clamp(2.7rem,14vw,4rem)}.intro{font-size:.98rem}.hero-art{height:330px;margin-top:5px}.orbit-one{width:290px;height:185px}.orbit-two{width:330px;height:240px}.core{width:120px;height:120px;border-radius:40px}.core span{font-size:90px}.float-card.one{top:32px;left:0}.float-card.two{top:158px;right:-3px}.float-card.three{bottom:30px;left:0}.value-row{grid-template-columns:1fr;margin:15px 0 60px}.value-row>div{padding:15px}.feature-grid{grid-template-columns:1fr}.feature p{min-height:0}.feature h3{margin-top:13px}.proof{flex-wrap:wrap}}
</style>
