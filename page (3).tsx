<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CRIA STYLE | Streetwear Urbano Premium</title>
<meta name="description" content="Streetwear criado para quem carrega atitude em cada passo. Bonés, camisetas oversized, óculos e acessórios.">
<meta property="og:title" content="CRIA STYLE | Streetwear Urbano Premium">
<meta property="og:description" content="Sua rua. Sua história. Seu estilo.">
<meta property="og:image" content="/images/hero.jpg">
<meta property="og:type" content="website">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box;-webkit-font-smoothing:antialiased}
:root{
  --gold:#C9A227;
  --gold-light:#E8C252;
  --black:#050505;
  --dark1:#0d0d0d;
  --dark2:#141414;
  --dark3:#1c1c1c;
  --line:#1f1f1f;
}
html{scroll-behavior:smooth}
body{
  background:var(--black);
  color:#fff;
  font-family:'Inter',sans-serif;
  font-size:14px;
  line-height:1.5;
  overflow-x:hidden;
}
.wrap{max-width:480px;margin:0 auto;background:var(--black);position:relative}

/* ─── ANNOUNCEMENT BAR ─── */
.announcement{
  background:var(--dark1);
  border-bottom:1px solid var(--line);
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:11px 18px;
  font-size:9.5px;
  font-weight:700;
  letter-spacing:.05em;
  color:#b8b8b8;
}
.announcement span{display:flex;align-items:center;gap:6px;white-space:nowrap}
.announcement svg{width:13px;height:13px;stroke:#b8b8b8;fill:none;stroke-width:1.6;flex-shrink:0}

/* ─── NAV ─── */
nav{
  position:sticky;top:0;z-index:100;
  background:var(--black);
  display:flex;align-items:center;justify-content:space-between;
  padding:0 20px;height:62px;
}
.menu-btn,.icon-btn{
  background:none;border:none;cursor:pointer;padding:6px;
  display:flex;align-items:center;color:#fff;
}
.menu-btn svg{width:22px;height:18px;stroke:#fff;fill:none;stroke-width:2.2}
.logo{
  text-align:center;line-height:1;
  text-decoration:none;
}
.logo-main{
  font-family:'Bebas Neue',sans-serif;
  font-size:30px;letter-spacing:.14em;
  color:#fff;font-weight:400;
  display:block;
  text-shadow:0 0 1px rgba(255,255,255,.3);
}
.logo-sub{
  display:flex;align-items:center;justify-content:center;gap:3px;
  font-size:8px;letter-spacing:.3em;
  color:var(--gold);font-weight:800;
  margin-top:1px;
}
.nav-actions{display:flex;align-items:center;gap:14px}
.icon-btn svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2}
.cart-wrap{position:relative}
.cart-badge{
  position:absolute;top:-2px;right:-4px;
  background:var(--gold);color:#000;
  font-size:9px;font-weight:800;
  border-radius:50%;width:16px;height:16px;
  display:flex;align-items:center;justify-content:center;
  font-family:'Inter',sans-serif;
}

/* ─── HERO ─── */
.hero{
  position:relative;
  background:var(--black);
  height:540px;
  overflow:hidden;
}
.hero-image{
  position:absolute;
  top:0;right:-5%;
  width:85%;
  height:100%;
  background-image:url('images/hero.jpg');
  background-size:cover;
  background-position:center top;
  z-index:1;
}
.hero-fade{
  position:absolute;
  top:0;left:0;right:0;bottom:0;
  background:linear-gradient(to right,
    var(--black) 0%,
    var(--black) 18%,
    rgba(5,5,5,.9) 28%,
    rgba(5,5,5,.5) 42%,
    transparent 60%);
  z-index:2;
}
.hero-content{
  position:relative;z-index:3;
  padding:32px 22px 28px;
  height:100%;
  display:flex;flex-direction:column;justify-content:space-between;
}
.hero-eyebrow{
  font-size:10px;font-weight:700;letter-spacing:.13em;
  color:var(--gold);text-transform:uppercase;
  line-height:1.5;
  opacity:0;
  animation:fadeUp .8s ease-out .2s forwards;
}
.hero-mid{flex:1;display:flex;flex-direction:column;justify-content:center;padding-top:8px}
.hero-title{
  font-family:'Bebas Neue',sans-serif;
  font-size:56px;line-height:.92;
  letter-spacing:.015em;color:#fff;
  font-weight:400;
  opacity:0;
  animation:fadeUp .8s ease-out .4s forwards;
}
.hero-title span{display:block}
.hero-title .accent{
  color:var(--gold);
  font-style:italic;
  position:relative;
  display:inline-block;
}
.hero-title .accent::after{
  content:'';
  position:absolute;
  left:0;right:25%;
  bottom:0;
  height:2px;
  background:var(--gold);
}
.hero-sub{
  font-size:13px;color:#cfcfcf;
  line-height:1.4;max-width:230px;
  margin-top:18px;font-weight:400;
  opacity:0;
  animation:fadeUp .8s ease-out .6s forwards;
}
.hero-cta{
  opacity:0;
  animation:fadeUp .8s ease-out .8s forwards;
}
.btn-white{
  display:inline-flex;align-items:center;gap:14px;
  background:#fff;color:#000;
  border:none;
  font-size:11.5px;font-weight:800;
  letter-spacing:.12em;text-transform:uppercase;
  padding:14px 22px 14px 24px;
  cursor:pointer;
  text-decoration:none;
  transition:transform .2s;
}
.btn-white:hover{transform:translateY(-2px)}
.btn-white svg{width:14px;height:14px;stroke:#000;fill:none;stroke-width:2.5}

@keyframes fadeUp{
  from{opacity:0;transform:translateY(15px)}
  to{opacity:1;transform:translateY(0)}
}

/* ─── SECTION ─── */
.section{padding:30px 20px 18px}
.section-header{
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:16px;
}
.section-title{
  font-family:'Inter',sans-serif;
  font-size:13px;font-weight:800;letter-spacing:.1em;
  color:#fff;text-transform:uppercase;
}
.see-all{
  display:flex;align-items:center;gap:8px;
  font-size:9px;font-weight:700;letter-spacing:.1em;
  color:#b8b8b8;text-transform:uppercase;
  background:none;border:none;cursor:pointer;
  text-decoration:none;
}
.see-all-circle{
  width:18px;height:18px;border-radius:50%;
  border:1px solid #555;
  display:flex;align-items:center;justify-content:center;
}
.see-all svg{width:9px;height:9px;stroke:#b8b8b8;fill:none;stroke-width:2.5}

/* ─── CATEGORIES ─── */
.cat-grid{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:6px;
}
.cat{
  background:var(--dark1);
  border:1px solid var(--line);
  padding:14px 8px 12px;
  cursor:pointer;
  transition:all .25s;
  text-align:left;
  position:relative;
  text-decoration:none;display:block;
}
.cat:hover{border-color:var(--gold);transform:translateY(-2px)}
.cat-icon{
  height:46px;
  display:flex;align-items:center;justify-content:center;
  margin-bottom:8px;
}
.cat-icon svg{stroke:#fff;fill:none;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.cat-name{
  font-size:11px;font-weight:800;
  letter-spacing:.06em;color:#fff;
  text-transform:uppercase;
  margin-bottom:4px;
}
.cat-desc{
  font-size:9px;color:#888;
  line-height:1.45;font-weight:500;
}

/* ─── PRODUCTS ─── */
.products{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:6px;
}
.prod{
  background:var(--dark1);
  cursor:pointer;
  position:relative;
  border:1px solid var(--line);
  transition:all .25s;
}
.prod:hover{transform:translateY(-3px)}
.prod-img{
  aspect-ratio:1/1.15;
  background:#0a0a0a;
  position:relative;overflow:hidden;
}
.prod-img img{
  width:100%;height:100%;
  object-fit:cover;
  display:block;
  transition:transform .5s;
}
.prod:hover .prod-img img{transform:scale(1.06)}
.prod-new{
  position:absolute;top:8px;left:8px;
  background:rgba(0,0,0,.85);
  border:1px solid #fff;
  color:#fff;
  font-size:8px;font-weight:800;
  letter-spacing:.12em;
  padding:3px 7px;
  text-transform:uppercase;
}
.prod-body{padding:9px 10px 14px;position:relative}
.prod-name{
  font-size:10px;font-weight:700;
  color:#fff;letter-spacing:.04em;
  text-transform:uppercase;line-height:1.35;
  margin-bottom:6px;
  min-height:28px;
}
.prod-price{
  font-size:11.5px;font-weight:700;
  color:#fff;
}
.prod-add{
  position:absolute;bottom:8px;right:8px;
  width:24px;height:24px;border-radius:50%;
  background:transparent;
  border:1px solid #555;
  color:#fff;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;transition:all .2s;
  font-size:14px;line-height:1;font-weight:400;
}
.prod-add:hover{background:var(--gold);border-color:var(--gold);color:#000}

.dots{
  display:flex;justify-content:center;gap:6px;
  margin-top:18px;
}
.dot{
  width:6px;height:6px;border-radius:50%;
  background:#333;
  transition:all .2s;
}
.dot.active{background:var(--gold);width:8px;height:8px}

/* ─── MANIFESTO ─── */
.manifesto{
  display:grid;
  grid-template-columns:1fr 1fr;
  background:var(--dark1);
  min-height:240px;
  margin-top:14px;
}
.manifesto-img{
  background-image:url('images/manifesto-back.jpg');
  background-size:cover;
  background-position:center;
  position:relative;
}
.manifesto-img::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(to right,
    transparent 60%,
    var(--dark1) 100%);
}
.manifesto-content{
  padding:22px 20px;
  display:flex;flex-direction:column;justify-content:center;
}
.manifesto-eyebrow{
  font-size:9px;font-weight:700;
  letter-spacing:.15em;
  color:var(--gold);
  text-transform:uppercase;
  margin-bottom:8px;
}
.manifesto-title{
  font-family:'Bebas Neue',sans-serif;
  font-size:28px;line-height:.95;
  color:#fff;margin-bottom:14px;
  font-weight:400;
}
.manifesto-title em{
  color:var(--gold);
  font-style:italic;
  display:block;
}
.manifesto-body{
  font-size:10.5px;
  color:#a8a8a8;
  line-height:1.7;
  margin-bottom:14px;
  font-weight:400;
}
.manifesto-cta{
  font-size:10px;
  font-weight:800;
  letter-spacing:.08em;
  color:#fff;
  text-transform:uppercase;
}
.manifesto-cta .gold-link{
  color:var(--gold);
  text-decoration:none;
}
.manifesto-cta .gold-link:hover{text-decoration:underline}

/* ─── PERKS BAR ─── */
.perks{
  display:grid;grid-template-columns:repeat(4,1fr);
  background:var(--dark1);
  border-top:1px solid var(--line);
  border-bottom:1px solid var(--line);
}
.perk{
  padding:18px 6px;
  display:flex;align-items:center;
  gap:8px;
  border-right:1px solid var(--line);
}
.perk:last-child{border-right:none}
.perk svg{
  width:20px;height:20px;
  stroke:#fff;fill:none;stroke-width:1.5;
  flex-shrink:0;
}
.perk-label{
  font-size:7.5px;font-weight:800;
  letter-spacing:.05em;
  color:#fff;text-transform:uppercase;
  line-height:1.35;
}

/* ─── REVIEWS ─── */
.reviews{padding:24px 20px}
.reviews-title{
  font-family:'Inter',sans-serif;
  font-size:13px;font-weight:800;
  letter-spacing:.1em;
  color:#fff;text-transform:uppercase;
  margin-bottom:16px;
}
.reviews-layout{
  display:grid;
  grid-template-columns:1fr auto;
  gap:14px;
  align-items:center;
}
.review-photos{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:4px;
}
.review-photo{
  aspect-ratio:1/1;
  background:var(--dark2);
  overflow:hidden;
}
.review-photo img{
  width:100%;height:100%;
  object-fit:cover;
  display:block;
}
.review-info{text-align:right;min-width:110px}
.stars{
  color:var(--gold);
  font-size:14px;letter-spacing:2px;
  margin-bottom:6px;
}
.review-quote{
  font-size:10px;
  color:#e0e0e0;
  line-height:1.5;
  margin-bottom:8px;
  font-weight:400;
}
.review-count{
  font-family:'Bebas Neue',sans-serif;
  font-size:28px;
  color:var(--gold);
  line-height:1;
  font-weight:400;
}
.review-count-label{
  font-size:7.5px;
  color:#999;
  letter-spacing:.1em;
  text-transform:uppercase;
  font-weight:700;
  margin-top:2px;
}

/* ─── CTA BAR ─── */
.cta-bar{
  background:var(--dark1);
  padding:24px 22px;
  display:grid;
  grid-template-columns:1fr auto;
  gap:14px;
  align-items:center;
  border-top:1px solid var(--line);
}
.cta-text{
  font-family:'Bebas Neue',sans-serif;
  font-size:22px;
  letter-spacing:.015em;
  color:#fff;
  line-height:.95;
  font-weight:400;
}
.cta-text em{
  color:var(--gold);
  font-style:italic;
  display:block;
}
.btn-gold{
  display:inline-flex;align-items:center;gap:10px;
  background:var(--gold);
  color:#000;
  border:none;
  font-size:11px;font-weight:800;
  letter-spacing:.1em;
  text-transform:uppercase;
  padding:14px 18px;
  cursor:pointer;
  text-decoration:none;
  transition:all .2s;
}
.btn-gold:hover{background:var(--gold-light)}
.btn-gold svg{width:13px;height:13px;stroke:#000;fill:none;stroke-width:2.5}

/* ─── TOAST ─── */
.toast{
  position:fixed;bottom:24px;left:50%;
  transform:translateX(-50%) translateY(20px);
  background:var(--gold);color:#000;
  font-size:10.5px;font-weight:800;
  letter-spacing:.1em;
  padding:12px 24px;
  opacity:0;
  transition:all .3s;
  z-index:999;
  pointer-events:none;
  text-transform:uppercase;
  white-space:nowrap;
}
.toast.show{
  opacity:1;
  transform:translateX(-50%) translateY(0);
}

/* ─── CART DRAWER ─── */
.cart-overlay{
  position:fixed;inset:0;
  background:rgba(0,0,0,.8);
  z-index:200;opacity:0;pointer-events:none;
  transition:opacity .3s;
}
.cart-overlay.open{opacity:1;pointer-events:all}
.cart-drawer{
  position:fixed;right:-100%;top:0;bottom:0;
  width:min(360px,100vw);
  background:var(--dark1);
  z-index:201;
  transition:right .35s cubic-bezier(.4,0,.2,1);
  display:flex;flex-direction:column;
}
.cart-drawer.open{right:0}
.cart-header{
  display:flex;align-items:center;justify-content:space-between;
  padding:20px;
  border-bottom:1px solid var(--line);
}
.cart-header-title{
  font-family:'Bebas Neue',sans-serif;
  font-size:20px;
  letter-spacing:.1em;
}
.cart-close{
  background:none;border:none;cursor:pointer;
  color:#fff;font-size:24px;line-height:1;
}
.cart-items{
  flex:1;overflow-y:auto;
  padding:14px 20px;
}
.cart-empty{
  display:flex;flex-direction:column;
  align-items:center;justify-content:center;
  height:100%;color:#555;gap:14px;
  font-size:12px;letter-spacing:.05em;
  text-transform:uppercase;font-weight:700;
}
.cart-item{
  display:flex;gap:12px;
  padding:14px 0;
  border-bottom:1px solid var(--line);
}
.cart-item-img{
  width:60px;height:60px;
  background:var(--dark2);
  overflow:hidden;
  flex-shrink:0;
}
.cart-item-img img{width:100%;height:100%;object-fit:cover}
.cart-item-info{flex:1}
.cart-item-name{
  font-size:10.5px;font-weight:700;
  letter-spacing:.04em;
  text-transform:uppercase;
  margin-bottom:5px;
}
.cart-item-meta{font-size:11px;color:#999;margin-bottom:5px}
.cart-item-price{
  font-size:12px;
  color:var(--gold);
  font-weight:800;
}
.cart-item-remove{
  background:none;border:none;
  cursor:pointer;
  color:#555;font-size:18px;
  padding:0 4px;
  transition:color .2s;
}
.cart-item-remove:hover{color:#fff}
.cart-footer{
  padding:16px 20px 20px;
  border-top:1px solid var(--line);
}
.cart-subtotal{
  display:flex;justify-content:space-between;
  font-size:11px;
  color:#999;
  letter-spacing:.06em;
  text-transform:uppercase;
  font-weight:700;
  margin-bottom:8px;
}
.cart-total{
  display:flex;justify-content:space-between;align-items:center;
  font-size:12px;font-weight:800;
  letter-spacing:.06em;
  text-transform:uppercase;
  margin-bottom:14px;
}
.cart-total-price{
  color:var(--gold);
  font-size:18px;
  font-family:'Bebas Neue',sans-serif;
  letter-spacing:.04em;
}
.cart-footer .btn-gold{
  width:100%;justify-content:center;padding:15px;
  font-size:11.5px;
}

/* ─── Responsive ─── */
@media(max-width:380px){
  .announcement{padding:9px 12px;font-size:8.5px;gap:0}
  .announcement svg{width:11px;height:11px}
  .hero{height:480px}
  .hero-title{font-size:48px}
  .cat{padding:10px 6px 8px}
  .cat-icon{height:38px}
  .cat-icon svg{transform:scale(.85)}
  .cat-name{font-size:10px}
  .cat-desc{font-size:8px}
  .perk{padding:14px 4px;gap:6px;flex-direction:column}
  .perk svg{width:18px;height:18px}
  .perk-label{font-size:7px;text-align:center}
  .cta-bar{grid-template-columns:1fr}
  .btn-gold{justify-content:center}
}
</style>
</head>
<body>
<div class="wrap">

  <!-- ANNOUNCEMENT BAR -->
  <div class="announcement">
    <span>
      <svg viewBox="0 0 24 24"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 4v4h-7"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
      FRETE GRÁTIS ACIMA DE R$199
    </span>
    <span>
      <svg viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>
      ATÉ 6X SEM JUROS
    </span>
    <span>
      <svg viewBox="0 0 24 24"><path d="M1 4v6h6"/><path d="M23 20v-6h-6"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
      TROCA FÁCIL E RÁPIDA
    </span>
  </div>

  <!-- NAV -->
  <nav>
    <button class="menu-btn" aria-label="Menu">
      <svg viewBox="0 0 24 18"><line x1="0" y1="2" x2="24" y2="2"/><line x1="0" y1="9" x2="24" y2="9"/><line x1="0" y1="16" x2="24" y2="16"/></svg>
    </button>
    <a class="logo" href="#">
      <span class="logo-main">CRIA</span>
      <span class="logo-sub">STYLE <span style="font-size:6px">✦</span></span>
    </a>
    <div class="nav-actions">
      <button class="icon-btn" aria-label="Buscar">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      </button>
      <button class="icon-btn cart-wrap" aria-label="Carrinho" onclick="toggleCart()">
        <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span class="cart-badge" id="cart-count">0</span>
      </button>
    </div>
  </nav>

  <!-- HERO -->
  <section class="hero">
    <div class="hero-image"></div>
    <div class="hero-fade"></div>
    <div class="hero-content">
      <div class="hero-eyebrow">NASCIDO NA RUA.<br>FEITO PRA SE DESTACAR.</div>
      <div class="hero-mid">
        <h1 class="hero-title">
          <span>SUA RUA.</span>
          <span>SUA HISTÓRIA.</span>
          <span><span class="accent">SEU ESTILO.</span></span>
        </h1>
        <p class="hero-sub">Streetwear criado para quem carrega atitude em cada passo.</p>
      </div>
      <div class="hero-cta">
        <a href="#lancamentos" class="btn-white">
          VER COLEÇÃO
          <svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  </section>

  <!-- CATEGORIES -->
  <section class="section">
    <div class="section-header">
      <h2 class="section-title">ESCOLHA SUA VIBE</h2>
      <a href="#" class="see-all">
        VER TODAS
        <span class="see-all-circle">
          <svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </span>
      </a>
    </div>
    <div class="cat-grid">
      <a class="cat" href="#">
        <div class="cat-icon">
          <svg width="44" height="32" viewBox="0 0 60 38"><path d="M6 26 C8 14 16 8 30 8 C44 8 52 14 54 26 L52 28 L8 28 Z"/><path d="M8 28 L8 33 L54 33 L54 28"/><circle cx="42" cy="16" r="1.5" fill="#fff" stroke="none"/></svg>
        </div>
        <div class="cat-name">BONÉS</div>
        <div class="cat-desc">Estilo, presença<br>e identidade.</div>
      </a>
      <a class="cat" href="#">
        <div class="cat-icon">
          <svg width="38" height="38" viewBox="0 0 48 48"><path d="M16 6 L11 12 L4 14 L4 42 L44 42 L44 14 L37 12 L32 6 Z"/><path d="M16 6 C16 6 18 14 24 14 C30 14 32 6 32 6"/></svg>
        </div>
        <div class="cat-name">CAMISETAS</div>
        <div class="cat-desc">Oversized, estampas<br>exclusivas.</div>
      </a>
      <a class="cat" href="#">
        <div class="cat-icon">
          <svg width="48" height="22" viewBox="0 0 64 28"><path d="M2 14 L14 14"/><rect x="14" y="6" width="14" height="16" rx="2"/><path d="M28 14 L36 14"/><rect x="36" y="6" width="14" height="16" rx="2"/><path d="M50 14 L62 14"/></svg>
        </div>
        <div class="cat-name">ÓCULOS</div>
        <div class="cat-desc">O detalhe que muda<br>sua presença.</div>
      </a>
      <a class="cat" href="#">
        <div class="cat-icon">
          <svg width="34" height="42" viewBox="0 0 48 56"><path d="M10 4 C14 14 22 22 24 24 C26 22 34 14 38 4"/><circle cx="24" cy="36" r="6"/><path d="M24 26 L24 30"/><path d="M18 38 L21 35"/><path d="M30 38 L27 35"/></svg>
        </div>
        <div class="cat-name">ACESSÓRIOS</div>
        <div class="cat-desc">Complete<br>seu visual.</div>
      </a>
    </div>
  </section>

  <!-- PRODUCTS -->
  <section class="section" id="lancamentos">
    <div class="section-header">
      <h2 class="section-title">LANÇAMENTOS</h2>
      <a href="#" class="see-all">
        VER TODOS
        <span class="see-all-circle">
          <svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </span>
      </a>
    </div>
    <div class="products">
      <div class="prod" data-name="Boné Panda Red" data-price="129.90" data-img="images/prod-bone-panda-red.jpg">
        <div class="prod-img">
          <img src="images/prod-bone-panda-red.jpg" alt="Boné Panda Red" loading="lazy">
          <span class="prod-new">NOVO</span>
        </div>
        <div class="prod-body">
          <div class="prod-name">BONÉ PANDA<br>RED</div>
          <div class="prod-price">R$ 129,90</div>
          <button class="prod-add" onclick="addToCart(this)" aria-label="Adicionar ao carrinho">+</button>
        </div>
      </div>
      <div class="prod" data-name="Camiseta Panda Oversized" data-price="159.90" data-img="images/prod-camiseta-panda.jpg">
        <div class="prod-img">
          <img src="images/prod-camiseta-panda.jpg" alt="Camiseta Panda Oversized" loading="lazy">
          <span class="prod-new">NOVO</span>
        </div>
        <div class="prod-body">
          <div class="prod-name">CAMISETA PANDA<br>OVERSIZED</div>
          <div class="prod-price">R$ 159,90</div>
          <button class="prod-add" onclick="addToCart(this)" aria-label="Adicionar ao carrinho">+</button>
        </div>
      </div>
      <div class="prod" data-name="Óculos Cria Urban Black" data-price="199.90" data-img="images/prod-oculos-urban.jpg">
        <div class="prod-img">
          <img src="images/prod-oculos-urban.jpg" alt="Óculos Cria Urban Black" loading="lazy">
          <span class="prod-new">NOVO</span>
        </div>
        <div class="prod-body">
          <div class="prod-name">ÓCULOS CRIA<br>URBAN BLACK</div>
          <div class="prod-price">R$ 199,90</div>
          <button class="prod-add" onclick="addToCart(this)" aria-label="Adicionar ao carrinho">+</button>
        </div>
      </div>
      <div class="prod" data-name="Camiseta Maranata Brown" data-price="149.90" data-img="images/prod-camiseta-maranata.jpg">
        <div class="prod-img">
          <img src="images/prod-camiseta-maranata.jpg" alt="Camiseta Maranata Brown" loading="lazy">
          <span class="prod-new">NOVO</span>
        </div>
        <div class="prod-body">
          <div class="prod-name">CAMISETA MARANATA<br>BROWN</div>
          <div class="prod-price">R$ 149,90</div>
          <button class="prod-add" onclick="addToCart(this)" aria-label="Adicionar ao carrinho">+</button>
        </div>
      </div>
    </div>
    <div class="dots">
      <div class="dot active"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  </section>

  <!-- MANIFESTO -->
  <div class="manifesto">
    <div class="manifesto-img"></div>
    <div class="manifesto-content">
      <div class="manifesto-eyebrow">MAIS QUE UMA MARCA.</div>
      <div class="manifesto-title">SER CRIA<em>É TER HISTÓRIA.</em></div>
      <p class="manifesto-body">Não importa de onde você veio.<br>Importa o que você construiu.<br>Cada peça representa coragem, identidade e a força de quem transforma a própria realidade.</p>
      <div class="manifesto-cta">CRIA STYLE — <a href="#" class="gold-link">VISTA SUA ESSÊNCIA.</a></div>
    </div>
  </div>

  <!-- PERKS BAR -->
  <div class="perks">
    <div class="perk">
      <svg viewBox="0 0 24 24"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 4v4h-7"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
      <span class="perk-label">ENVIO PARA<br>TODO BRASIL</span>
    </div>
    <div class="perk">
      <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      <span class="perk-label">COMPRA 100%<br>SEGURA</span>
    </div>
    <div class="perk">
      <svg viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>
      <span class="perk-label">ATÉ 6X SEM<br>JUROS</span>
    </div>
    <div class="perk">
      <svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05"/><path d="M12 22.08V12"/></svg>
      <span class="perk-label">EMBALAGEM<br>EXCLUSIVA</span>
    </div>
  </div>

  <!-- REVIEWS -->
  <section class="reviews">
    <div class="reviews-title">QUEM USA, RECOMENDA.</div>
    <div class="reviews-layout">
      <div class="review-photos">
        <div class="review-photo"><img src="images/review-1.jpg" alt="Cliente CRIA STYLE" loading="lazy"></div>
        <div class="review-photo"><img src="images/review-2.jpg" alt="Cliente CRIA STYLE" loading="lazy"></div>
        <div class="review-photo"><img src="images/review-3.jpg" alt="Cliente CRIA STYLE" loading="lazy"></div>
        <div class="review-photo"><img src="images/review-4.jpg" alt="Cliente CRIA STYLE" loading="lazy"></div>
      </div>
      <div class="review-info">
        <div class="stars">★★★★★</div>
        <p class="review-quote">"Não é só uma roupa,<br>é uma identidade."</p>
        <div class="review-count">+5.000</div>
        <div class="review-count-label">CLIENTES CRIA STYLE</div>
      </div>
    </div>
  </section>

  <!-- CTA BAR -->
  <div class="cta-bar">
    <div class="cta-text">VOCÊ NÃO SEGUE<br>TENDÊNCIA.<em>VOCÊ CRIA A SUA.</em></div>
    <a href="#lancamentos" class="btn-gold">
      COMPRAR AGORA
      <svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    </a>
  </div>

</div>

<!-- CART DRAWER -->
<div class="cart-overlay" id="cart-overlay" onclick="toggleCart()"></div>
<aside class="cart-drawer" id="cart-drawer" aria-label="Carrinho">
  <div class="cart-header">
    <div class="cart-header-title">SEU CARRINHO</div>
    <button class="cart-close" onclick="toggleCart()" aria-label="Fechar">✕</button>
  </div>
  <div class="cart-items" id="cart-items">
    <div class="cart-empty" id="cart-empty">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#444" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      <span>Carrinho vazio</span>
    </div>
  </div>
  <div class="cart-footer">
    <div class="cart-subtotal">
      <span>Subtotal</span>
      <span id="cart-subtotal-price">R$ 0,00</span>
    </div>
    <div class="cart-total">
      <span>TOTAL</span>
      <span class="cart-total-price" id="cart-total-price">R$ 0,00</span>
    </div>
    <button class="btn-gold" onclick="checkout()">
      FINALIZAR COMPRA
      <svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    </button>
  </div>
</aside>

<!-- TOAST -->
<div class="toast" id="toast">ADICIONADO ✓</div>

<script>
const STORAGE_KEY = 'cria-style-cart';
let cart = [];
let cartOpen = false;

// Load cart from localStorage
function loadCart(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if(saved) cart = JSON.parse(saved);
    renderCart();
  } catch(e){ cart = []; }
}

function saveCart(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch(e){}
}

function toggleCart(){
  cartOpen = !cartOpen;
  document.getElementById('cart-overlay').classList.toggle('open', cartOpen);
  document.getElementById('cart-drawer').classList.toggle('open', cartOpen);
}

function addToCart(btn){
  const card = btn.closest('.prod');
  const name = card.dataset.name;
  const price = parseFloat(card.dataset.price);
  const img = card.dataset.img;

  const existing = cart.find(i => i.name === name);
  if(existing){
    existing.qty++;
  } else {
    cart.push({ name, price, img, qty:1 });
  }
  renderCart();
  saveCart();
  showToast('ADICIONADO ✓');
}

function removeFromCart(name){
  cart = cart.filter(i => i.name !== name);
  renderCart();
  saveCart();
}

function changeQty(name, delta){
  const item = cart.find(i => i.name === name);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    removeFromCart(name);
    return;
  }
  renderCart();
  saveCart();
}

function formatPrice(n){
  return 'R$ ' + n.toFixed(2).replace('.', ',');
}

function renderCart(){
  const count = cart.reduce((a,i) => a + i.qty, 0);
  const total = cart.reduce((a,i) => a + i.price * i.qty, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total-price').textContent = formatPrice(total);
  document.getElementById('cart-subtotal-price').textContent = formatPrice(total);

  const container = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');

  // Remove existing items
  container.querySelectorAll('.cart-item').forEach(el => el.remove());

  if(cart.length === 0){
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-img"><img src="${item.img}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Qtd: ${item.qty} × R$ ${item.price.toFixed(2).replace('.',',')}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')" aria-label="Remover">✕</button>
    `;
    container.insertBefore(el, empty);
  });
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg || 'ADICIONADO ✓';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1800);
}

function checkout(){
  if(cart.length === 0){
    showToast('CARRINHO VAZIO');
    return;
  }
  alert('Redirecionando para o checkout...\n\nA integração com Mercado Pago/Pix será ativada na próxima fase do projeto.');
}

// Init
loadCart();
</script>
</body>
</html>
