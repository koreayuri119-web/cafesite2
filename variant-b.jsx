// Variant B — "朝の光" (mobile-first v3)
// 柔らかい暖色の白、写真メイン、手書き文字アクセント。
// Mobile-first: base styles target phones; min-width breakpoints unlock tablet/desktop.

function VariantB() {
  const [navOpen, setNavOpen] = React.useState(false);

  return (
    <div className="vb-root">
      <style>{`
        /* =========================================================
           Base = Mobile (375–600px)
           ========================================================= */
        .vb-root {
          --paper: #FDFAF4;
          --paper-warm: #F6EDDC;
          --paper-deep: #EFE3CB;
          --glow: #F5E4C8;
          --cream: #FBF5E8;
          --ink: #2E2418;
          --ink-soft: #80715D;
          --line: #E3D6BC;
          --line-soft: #EFE5D1;
          --accent: #A8784D;
          --accent-deep: #8A5E35;
          --accent-soft: #D9B994;
          --rose: #C17A62;
          background: var(--paper);
          color: var(--ink);
          font-family: "Shippori Mincho", "Noto Serif JP", serif;
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }
        .vb-root::before {
          content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 1;
          background-image: radial-gradient(rgba(168,120,77,0.025) 1px, transparent 1px);
          background-size: 3px 3px;
        }
        .vb-root > * { position: relative; z-index: 2; }
        .vb-root .hand { font-family: "Klee One", "Zen Kurenaido", "Shippori Mincho", serif; font-weight: 600; }
        .vb-root .serif-en { font-family: "Cormorant Garamond", serif; }

        /* --- Ornaments --- */
        .vb-ornament {
          display: inline-flex; align-items: center; gap: 8px;
          color: var(--accent); font-family:"Cormorant Garamond", serif;
          font-size: 11px; letter-spacing: 0.35em; text-transform: uppercase;
        }
        .vb-ornament::before, .vb-ornament::after { content:""; width: 20px; height: 1px; background: currentColor; opacity: 0.5;}
        .vb-rule { display: flex; align-items: center; justify-content: center; gap: 12px; color: var(--accent); margin: 16px 0;}
        .vb-rule .dot { width: 4px; height: 4px; border-radius: 50%; background: currentColor; opacity: 0.6;}
        .vb-rule .line { width: 32px; height: 1px; background: currentColor; opacity: 0.4;}

        /* --- NAV (mobile) --- */
        .vb-nav {
          display:flex; align-items:center; justify-content:space-between;
          padding: 16px 20px; position: absolute; top: 0; left: 0; right: 0; z-index: 30;
        }
        .vb-nav-brand { display:flex; align-items:center; gap: 10px; color: var(--paper);}
        .vb-mono {
          width: 36px; height: 36px; border-radius: 50%;
          border: 1.5px solid rgba(253,250,244,0.85); display:flex; align-items:center; justify-content:center;
          font-family:"Cormorant Garamond", serif; font-size: 18px;
          background: rgba(255,255,255,0.06); backdrop-filter: blur(4px);
        }
        .vb-logo-name { font-size: 14px; letter-spacing: 0.25em;}
        .vb-logo-sub { font-size: 8px; letter-spacing: 0.3em; opacity: 0.75; margin-top:2px; font-family:"Cormorant Garamond", serif;}
        .vb-nav-links { display: none;}

        .vb-burger {
          width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(253,250,244,0.6);
          background: rgba(255,255,255,0.08); backdrop-filter: blur(6px);
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
          cursor: pointer; padding: 0;
        }
        .vb-burger span { display: block; width: 14px; height: 1px; background: var(--paper); transition: transform .3s;}
        .vb-burger.open span:nth-child(1) { transform: translateY(2.5px) rotate(45deg);}
        .vb-burger.open span:nth-child(2) { transform: translateY(-2.5px) rotate(-45deg);}

        .vb-mobile-menu {
          position: fixed; inset: 0; z-index: 40;
          background: var(--ink); color: var(--paper);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 28px; opacity: 0; pointer-events: none; transition: opacity .35s;
        }
        .vb-mobile-menu.open { opacity: 1; pointer-events: auto;}
        .vb-mobile-menu a {
          color: var(--paper); text-decoration: none; font-size: 16px; letter-spacing: 0.4em;
          font-family:"Cormorant Garamond", serif;
        }
        .vb-mobile-menu .ja { font-family: "Shippori Mincho", serif; font-size: 11px; letter-spacing: 0.3em; opacity: 0.55; margin-top: 4px;}
        .vb-mobile-menu .item { text-align: center;}
        .vb-mobile-close {
          position: absolute; top: 16px; right: 20px; width: 40px; height: 40px;
          background: transparent; border: 1px solid rgba(253,250,244,0.4); border-radius: 50%; color: var(--paper);
          font-size: 20px; cursor: pointer;
        }

        /* --- HERO (mobile) --- */
        .vb-hero { position:relative; height: 92vh; min-height: 540px; overflow:hidden;}
        .vb-hero-img { position:absolute; inset:0; }
        .vb-hero-img img { width:100%; height:100%; object-fit: cover; filter: brightness(0.78) saturate(1.04);}
        .vb-hero-overlay {
          position:absolute; inset:0;
          background: linear-gradient(180deg, rgba(46,36,24,0.5) 0%, rgba(46,36,24,0.12) 30%, rgba(46,36,24,0.7) 100%);
        }
        .vb-hero-content {
          position:relative; z-index:5; height:100%; display:flex; flex-direction:column; justify-content:flex-end;
          padding: 0 24px 48px; color: var(--paper);
        }
        .vb-hero-kicker {
          font-size:9px; letter-spacing: 0.4em; margin-bottom: 18px; opacity: 0.92;
          display: inline-flex; align-items: center; gap: 10px; text-transform: uppercase;
        }
        .vb-hero-kicker::before { content:""; width: 24px; height:1px; background: currentColor;}
        .vb-hero-title {
          font-size: 38px; line-height: 1.25; font-weight: 400; letter-spacing: 0.015em;
        }
        .vb-hero-title em { font-style: normal; color: var(--glow); font-family:"Shippori Mincho", serif; font-weight: 500;}
        .vb-hero-hand { display: none;}
        .vb-hero-meta { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 24px; font-size: 9px; letter-spacing: 0.3em; gap: 12px;}
        .vb-hero-en { font-family:"Cormorant Garamond", serif; font-size: 12px; opacity: 0.85; letter-spacing: 0.08em; flex: 1;}
        .vb-hero-scroll { writing-mode: vertical-rl; font-size: 9px; letter-spacing: 0.5em; opacity: 0.7; display: flex; align-items: center; gap: 10px;}
        .vb-hero-scroll::after { content:""; width: 1px; height: 28px; background: currentColor; opacity: 0.5;}

        /* --- INTRO --- */
        .vb-intro { padding: 72px 24px 64px; max-width: 880px; margin: 0 auto; text-align: center;}
        .vb-intro-quote { font-family:"Klee One", serif; font-size: 21px; color: var(--accent); margin: 18px 0 24px; font-weight: 600;}
        .vb-intro-title { font-size: 24px; line-height: 1.7; margin-bottom: 28px; font-weight: 400;}
        .vb-intro-title em { font-style: normal; font-family:"Cormorant Garamond", serif; color: var(--accent);}
        .vb-intro-body { font-size: 14px; line-height: 2.1; color: var(--ink-soft); letter-spacing: 0.04em; max-width: 620px; margin: 0 auto;}
        .vb-intro-body p { margin-bottom: 22px;}
        .vb-intro-sign { font-family:"Klee One", serif; font-weight: 600; color: var(--accent); font-size: 14px; margin-top: 12px;}

        /* --- PROMISES --- */
        .vb-promises { padding: 72px 20px; background: var(--paper-warm); position: relative; overflow: hidden;}
        .vb-promises::before {
          content:""; position:absolute; inset:0;
          background:
            radial-gradient(ellipse at 15% 10%, var(--glow) 0%, transparent 45%),
            radial-gradient(ellipse at 85% 90%, var(--cream) 0%, transparent 50%);
          opacity: 0.7;
        }
        .vb-promises-inner { position: relative; max-width: 1240px; margin: 0 auto;}
        .vb-promises-head { text-align: center; margin-bottom: 40px;}
        .vb-promises-title { font-size: 26px; line-height: 1.55; margin-top: 16px;}
        .vb-promises-hand { font-family:"Klee One", serif; font-weight: 600; color: var(--accent); font-size: 14px; margin-top: 14px;}

        .vb-promises-grid { display:grid; grid-template-columns: 1fr; gap: 14px;}
        .vb-promise {
          background: var(--paper); border-radius: 14px; padding: 28px 22px; position: relative;
          box-shadow: 0 1px 0 var(--line-soft), 0 8px 22px -10px rgba(46,36,24,0.1);
          border: 1px solid var(--line-soft);
          display: grid; grid-template-columns: 56px 1fr; gap: 18px; align-items: start;
        }
        .vb-promise-seal {
          width: 48px; height: 48px; border-radius: 50%; background: var(--paper-warm); border: 1px dashed var(--accent-soft);
          display:flex; align-items:center; justify-content:center; margin: 0;
          font-family:"Cormorant Garamond", serif; font-size: 19px; color: var(--accent);
          position: relative;
        }
        .vb-promise-seal::after { content:""; position: absolute; inset: 4px; border-radius: 50%; border: 1px solid var(--accent-soft); opacity: 0.4;}
        .vb-promise-num { font-size: 9px; letter-spacing: 0.35em; color: var(--accent); margin-bottom: 8px; text-transform: uppercase;}
        .vb-promise-title { font-size: 15px; line-height: 1.6; margin-bottom: 10px;}
        .vb-promise-body { font-size: 12px; line-height: 1.95; color: var(--ink-soft);}

        /* --- SIGNATURE --- */
        .vb-signature { padding: 72px 20px; max-width: 1400px; margin: 0 auto;}
        .vb-sig-head { text-align: center; margin-bottom: 28px;}
        .vb-sig-card {
          position: relative;
          display:grid; grid-template-columns: 1fr;
          background: var(--paper-warm); border-radius: 16px; overflow: hidden;
          box-shadow: 0 16px 40px -16px rgba(46,36,24,0.18);
          border: 1px solid var(--line);
        }
        .vb-sig-img { position: relative; overflow: hidden; aspect-ratio: 4/3;}
        .vb-sig-img img { width:100%; height:100%; object-fit: cover;}
        .vb-sig-ribbon {
          position: absolute; top: 16px; left: 16px;
          background: var(--paper); padding: 7px 12px; border-radius: 999px;
          font-size: 9px; letter-spacing: 0.3em; color: var(--accent); font-weight: 500; text-transform: uppercase;
          display: flex; align-items: center; gap: 6px;
          box-shadow: 0 4px 16px rgba(46,36,24,0.12);
        }
        .vb-sig-ribbon::before { content:""; width: 5px; height: 5px; border-radius: 50%; background: var(--accent); }
        .vb-sig-body { padding: 36px 24px; display: flex; flex-direction: column; justify-content: center;}
        .vb-sig-title { font-size: 26px; line-height: 1.45; margin: 12px 0 10px;}
        .vb-sig-subtitle { font-family:"Cormorant Garamond", serif; font-size: 12px; color: var(--ink-soft); letter-spacing: 0.1em; margin-bottom: 16px;}
        .vb-sig-price-row { display: flex; align-items: baseline; gap: 10px; margin-bottom: 22px;}
        .vb-sig-price { font-family:"Cormorant Garamond", serif; font-size: 28px; color: var(--accent); font-weight: 500;}
        .vb-sig-price-note { font-size: 9px; letter-spacing: 0.3em; color: var(--ink-soft); text-transform: uppercase;}
        .vb-sig-hand { font-family:"Klee One", serif; font-weight: 600; color: var(--accent); font-size: 15px; line-height: 1.85; margin: 18px 0; padding: 16px 0; border-top: 1px dashed var(--accent-soft); border-bottom: 1px dashed var(--accent-soft);}
        .vb-sig-body p { font-size: 13px; line-height: 2; color: var(--ink); margin-bottom: 14px;}
        .vb-sig-specs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px;}
        .vb-sig-chip { padding: 5px 11px; border: 1px solid var(--line); border-radius: 999px; font-size: 10px; letter-spacing: 0.1em; color: var(--ink-soft);}

        /* --- LINEUP --- */
        .vb-lineup { padding: 72px 20px; background: var(--paper-warm);}
        .vb-lineup-inner { max-width: 1400px; margin: 0 auto;}
        .vb-lineup-head { display: flex; flex-direction: column; align-items: flex-start; margin-bottom: 32px; gap: 12px; padding-bottom: 20px; border-bottom: 1px dashed var(--accent-soft);}
        .vb-lineup-title { font-size: 26px; line-height: 1.55; margin-top: 10px;}
        .vb-lineup-hand-side { font-family:"Klee One", serif; font-weight: 600; font-size: 13px; color: var(--accent); line-height: 1.8;}
        .vb-lineup-grid { display: grid; grid-template-columns: 1fr; gap: 18px;}
        .vb-bread {
          background: var(--paper); border-radius: 14px; overflow: hidden;
          transition: all .4s ease;
          border: 1px solid var(--line-soft);
          box-shadow: 0 1px 0 var(--line-soft), 0 6px 18px -10px rgba(46,36,24,0.1);
          display: grid; grid-template-columns: 130px 1fr;
        }
        .vb-bread-img { aspect-ratio: auto; overflow: hidden; position: relative; align-self: stretch;}
        .vb-bread-img::after { content:""; position:absolute; inset:0; background: linear-gradient(180deg, transparent 60%, rgba(46,36,24,0.08) 100%);}
        .vb-bread-img img { width:100%; height:100%; object-fit: cover; transition: transform .9s ease;}
        .vb-bread-badge {
          position: absolute; top: 8px; left: 8px; z-index: 2;
          background: var(--paper); border-radius: 999px;
          padding: 4px 8px; font-family:"Cormorant Garamond", serif; font-size: 9px; color: var(--accent); letter-spacing: 0.2em;
        }
        .vb-bread-body { padding: 18px 18px 16px;}
        .vb-bread-sub { font-family:"Cormorant Garamond", serif; font-size: 11px; color: var(--accent); letter-spacing: 0.18em; margin-bottom: 6px;}
        .vb-bread-name { font-size: 15px; line-height: 1.5; margin-bottom: 8px;}
        .vb-bread-note { font-size: 12px; line-height: 1.85; color: var(--ink-soft); margin-bottom: 12px; min-height: 0;}
        .vb-bread-foot { display: flex; justify-content: space-between; align-items: baseline; padding-top: 10px; border-top: 1px dashed var(--line);}
        .vb-bread-price { font-family:"Cormorant Garamond", serif; font-size: 17px; color: var(--accent); font-weight: 500;}

        /* --- PROFILE --- */
        .vb-profile { padding: 72px 20px; display: flex; flex-direction: column; gap: 40px; max-width: 1400px; margin: 0 auto;}
        .vb-profile-img-wrap { position: relative; padding: 10px; background: var(--paper-warm); border-radius: 16px; box-shadow: 0 16px 40px -16px rgba(46,36,24,0.2);}
        .vb-profile-img { aspect-ratio: 4/5; overflow: hidden; border-radius: 10px; position: relative;}
        .vb-profile-img img { width:100%; height:100%; object-fit: cover;}
        .vb-profile-body h2 { font-size: 26px; line-height: 1.55; margin: 16px 0 24px; font-weight: 400;}
        .vb-profile-body p { font-size: 14px; line-height: 2.05; color: var(--ink-soft); margin-bottom: 18px;}
        .vb-profile-sign { font-family:"Klee One", serif; font-weight: 600; font-size: 17px; color: var(--accent); margin-top: 24px; display: flex; align-items: center; gap: 12px;}
        .vb-profile-sign::before { content:""; width: 28px; height: 1px; background: var(--accent); opacity: 0.5;}

        /* --- VISIT --- */
        .vb-visit {
          position: relative; padding: 72px 20px;
          background: linear-gradient(180deg, var(--paper-warm) 0%, var(--paper-deep) 100%);
        }
        .vb-visit-inner { max-width: 1400px; margin: 0 auto; display: flex; flex-direction: column; gap: 40px;}
        .vb-visit h2 { font-size: 26px; line-height: 1.55; margin: 14px 0 24px; font-weight: 400;}
        .vb-visit-list {
          background: var(--paper); border-radius: 14px; padding: 6px 22px;
          box-shadow: 0 8px 24px -12px rgba(46,36,24,0.12);
          border: 1px solid var(--line-soft);
        }
        .vb-visit-row { display: grid; grid-template-columns: 84px 1fr; gap: 14px; padding: 16px 0; border-bottom: 1px dashed var(--line); font-size:13px; align-items: start;}
        .vb-visit-row:last-child { border-bottom: none;}
        .vb-visit-row dt { color: var(--accent); font-size: 9px; letter-spacing: 0.3em; font-family:"Cormorant Garamond", serif; text-transform: uppercase; padding-top: 3px;}
        .vb-visit-img { aspect-ratio: 4/5; overflow: hidden; border-radius: 14px; box-shadow: 0 16px 40px -16px rgba(46,36,24,0.2);}
        .vb-visit-img img { width:100%; height:100%; object-fit: cover;}
        .vb-visit-hand { font-family:"Klee One", serif; font-weight: 600; font-size: 15px; color: var(--accent); margin-top: 22px; line-height: 1.85;
          padding: 14px 18px; background: var(--paper); border-radius: 12px; border: 1px dashed var(--accent-soft); display: inline-block;}

        /* --- FOOTER --- */
        .vb-footer { background: var(--ink); color: var(--paper); padding: 60px 24px 32px; text-align: center; position: relative;}
        .vb-footer::before { content:""; position: absolute; left: 50%; top: -1px; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, var(--accent), transparent);}
        .vb-footer-mono {
          width: 56px; height: 56px; border-radius: 50%; border: 1px solid rgba(253,250,244,0.3);
          display:inline-flex; align-items:center; justify-content:center;
          font-family:"Cormorant Garamond", serif; font-size: 24px; margin-bottom: 22px;
        }
        .vb-footer-title { font-family:"Cormorant Garamond", serif; font-size: 36px; margin-bottom: 6px; font-weight: 500;}
        .vb-footer-ja { font-size: 12px; letter-spacing: 0.45em; opacity: 0.7;}
        .vb-footer-rule { display: flex; justify-content: center; align-items: center; gap: 12px; margin: 28px 0; opacity: 0.4;}
        .vb-footer-rule .dot { width: 4px; height: 4px; border-radius: 50%; background: currentColor;}
        .vb-footer-rule .line { width: 36px; height: 1px; background: currentColor;}
        .vb-footer-tag { font-family:"Klee One", serif; font-weight: 600; font-size: 14px; opacity: 0.92; line-height: 1.8;}
        .vb-footer-meta { font-size: 9px; letter-spacing: 0.35em; opacity: 0.4; margin-top: 32px; line-height: 1.8;}

        /* =========================================================
           Tablet (≥ 600px)
           ========================================================= */
        @media (min-width: 600px) {
          .vb-hero { min-height: 620px;}
          .vb-hero-content { padding: 0 40px 64px;}
          .vb-hero-title { font-size: 56px; line-height: 1.18;}
          .vb-hero-en { font-size: 14px;}

          .vb-intro { padding: 96px 40px 84px;}
          .vb-intro-quote { font-size: 24px;}
          .vb-intro-title { font-size: 30px;}
          .vb-intro-body { font-size: 14.5px;}

          .vb-promises { padding: 96px 32px;}
          .vb-promises-title { font-size: 32px;}
          .vb-promises-grid { grid-template-columns: 1fr 1fr; gap: 16px;}

          .vb-signature { padding: 96px 32px;}
          .vb-sig-card { grid-template-columns: 1.05fr 1fr;}
          .vb-sig-img { aspect-ratio: auto;}
          .vb-sig-body { padding: 48px 40px;}
          .vb-sig-title { font-size: 32px;}
          .vb-sig-price { font-size: 32px;}

          .vb-lineup { padding: 96px 32px;}
          .vb-lineup-head { flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 24px;}
          .vb-lineup-title { font-size: 32px;}
          .vb-lineup-grid { grid-template-columns: 1fr 1fr; gap: 24px;}
          .vb-bread { display: block; grid-template-columns: none;}
          .vb-bread-img { aspect-ratio: 4/3;}
          .vb-bread-body { padding: 22px 20px 20px;}
          .vb-bread-name { font-size: 17px;}
          .vb-bread-note { font-size: 13px; min-height: 50px;}

          .vb-profile { padding: 96px 32px; flex-direction: row; gap: 56px; align-items: center;}
          .vb-profile > * { flex: 1;}
          .vb-profile-body h2 { font-size: 32px;}

          .vb-visit { padding: 96px 32px;}
          .vb-visit-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;}
          .vb-visit h2 { font-size: 32px;}
          .vb-visit-img { aspect-ratio: 4/5;}

          .vb-footer { padding: 80px 32px 40px;}
          .vb-footer-title { font-size: 44px;}
        }

        /* =========================================================
           Desktop (≥ 1024px)
           ========================================================= */
        @media (min-width: 1024px) {
          .vb-nav { padding: 24px 56px;}
          .vb-nav-links { display:flex; gap: 32px; font-size: 11px; letter-spacing: 0.3em; color: var(--paper);}
          .vb-nav-links a { color: inherit; text-decoration:none; position: relative; padding-bottom: 3px;}
          .vb-nav-links a::after { content:""; position: absolute; left:0; right:0; bottom:0; height:1px; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform .4s ease;}
          .vb-nav-links a:hover::after { transform: scaleX(1);}
          .vb-burger { display: none;}
          .vb-mono { width: 44px; height: 44px; font-size: 22px;}
          .vb-logo-name { font-size: 18px; letter-spacing: 0.3em;}
          .vb-logo-sub { font-size: 9px; letter-spacing: 0.35em;}

          .vb-hero { height: 100vh; min-height: 720px;}
          .vb-hero-content { padding: 0 72px 96px;}
          .vb-hero-kicker { font-size: 10px; letter-spacing: 0.55em; margin-bottom: 24px;}
          .vb-hero-kicker::before { width: 36px;}
          .vb-hero-title { font-size: clamp(72px, 8vw, 118px); line-height: 1.12;}
          .vb-hero-en { font-size: 18px; letter-spacing: 0.1em;}
          .vb-hero-scroll { font-size: 10px; letter-spacing: 0.6em;}
          .vb-hero-scroll::after { height: 40px;}
          .vb-hero-hand {
            display: block; position: absolute; right: 96px; top: 42%; transform: rotate(-3.5deg);
            font-family:"Klee One", serif; color: var(--paper); font-size: 24px; line-height: 1.9; font-weight: 600;
            text-align: right; max-width: 340px;
            padding: 18px 22px; background: rgba(46,36,24,0.28); backdrop-filter: blur(10px);
            border: 1px solid rgba(253,250,244,0.18); border-radius: 10px;
          }

          .vb-intro { padding: 140px 56px 120px;}
          .vb-intro-quote { font-size: 30px;}
          .vb-intro-title { font-size: clamp(34px, 4vw, 46px);}
          .vb-intro-body { font-size: 15px; line-height: 2.4;}

          .vb-promises { padding: 130px 40px;}
          .vb-promises-title { font-size: clamp(36px, 4.2vw, 52px);}
          .vb-promises-grid { grid-template-columns: repeat(4, 1fr); gap: 20px;}
          .vb-promise { display: block; grid-template-columns: none; padding: 40px 28px 36px;}
          .vb-promise-seal { width: 54px; height: 54px; font-size: 22px; margin-bottom: 24px;}
          .vb-promise-num { font-size: 10px; margin-bottom: 12px;}
          .vb-promise-title { font-size: 17px;}
          .vb-promise-body { font-size: 13px;}

          .vb-signature { padding: 140px 56px;}
          .vb-sig-body { padding: 72px 64px;}
          .vb-sig-title { font-size: clamp(34px, 3.8vw, 46px);}
          .vb-sig-price { font-size: 38px;}
          .vb-sig-hand { font-size: 20px;}

          .vb-lineup { padding: 140px 40px;}
          .vb-lineup-title { font-size: clamp(34px, 4vw, 46px);}
          .vb-lineup-grid { grid-template-columns: repeat(3, 1fr); gap: 36px 28px;}
          .vb-bread:hover { transform: translateY(-6px); box-shadow: 0 1px 0 var(--line-soft), 0 20px 36px -12px rgba(46,36,24,0.2);}
          .vb-bread:hover .vb-bread-img img { transform: scale(1.06);}
          .vb-bread-body { padding: 26px 24px 24px;}
          .vb-bread-name { font-size: 18px;}

          .vb-profile { padding: 150px 56px; gap: 96px;}
          .vb-profile-body h2 { font-size: clamp(34px, 4vw, 44px);}
          .vb-profile-body p { font-size: 15px;}
          .vb-profile-sign { font-size: 22px;}

          .vb-visit { padding: 150px 56px;}
          .vb-visit-inner { gap: 96px;}
          .vb-visit h2 { font-size: clamp(34px, 4vw, 46px);}
          .vb-visit-list { padding: 12px 32px;}
          .vb-visit-row { grid-template-columns: 100px 1fr; gap: 20px; padding: 20px 0; font-size: 14px;}
          .vb-visit-row dt { font-size: 10px;}
          .vb-visit-hand { font-size: 20px;}

          .vb-footer { padding: 96px 56px 40px;}
          .vb-footer-mono { width: 72px; height: 72px; font-size: 32px;}
          .vb-footer-title { font-size: 56px;}
          .vb-footer-ja { font-size: 15px;}
          .vb-footer-tag { font-size: 18px;}
          .vb-footer-meta { font-size: 10px;}
        }
      `}</style>

      {/* NAV */}
      <nav className="vb-nav">
        <div className="vb-nav-brand">
          <div className="vb-mono">日</div>
          <div>
            <div className="vb-logo-name">日々のパン</div>
            <div className="vb-logo-sub">Everyday Bread</div>
          </div>
        </div>
        <div className="vb-nav-links">
          <a href="#concept">CONCEPT</a>
          <a href="#promises">PROMISES</a>
          <a href="#lineup">LINEUP</a>
          <a href="#about">ABOUT</a>
          <a href="#visit">VISIT</a>
        </div>
        <button className={"vb-burger" + (navOpen ? " open" : "")} onClick={() => setNavOpen(!navOpen)} aria-label="menu">
          <span/><span/>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={"vb-mobile-menu" + (navOpen ? " open" : "")}>
        <button className="vb-mobile-close" onClick={() => setNavOpen(false)}>×</button>
        {[
          {en:"CONCEPT", ja:"コンセプト", id:"concept"},
          {en:"PROMISES", ja:"四つの約束", id:"promises"},
          {en:"LINEUP", ja:"パンのご紹介", id:"lineup"},
          {en:"ABOUT", ja:"わたしたち", id:"about"},
          {en:"VISIT", ja:"店舗詳細", id:"visit"},
        ].map(l => (
          <a key={l.id} href={"#"+l.id} onClick={() => setNavOpen(false)} className="item">
            <div>{l.en}</div>
            <div className="ja">{l.ja}</div>
          </a>
        ))}
      </div>

      {/* HERO */}
      <section className="vb-hero">
        <div className="vb-hero-img"><img src="assets/hero-shop-interior.png" alt="店内の様子" /></div>
        <div className="vb-hero-overlay" />
        <div className="vb-hero-content">
          <div className="vb-hero-kicker">HIBI NO PAN — EST. 2026</div>
          <h1 className="vb-hero-title">
            自然のままが、<br/><em>一番</em>おいしい。
          </h1>
          <div className="vb-hero-meta">
            <div className="vb-hero-en">— natural as it is, naturally delicious.</div>
            <div className="vb-hero-scroll">SCROLL</div>
          </div>
        </div>
        <div className="vb-hero-hand">
          今日の朝、<br/>おいしい一日を<br/>はじめませんか。
        </div>
      </section>

      {/* INTRO */}
      <section id="concept" className="vb-intro">
        <div className="vb-ornament">Our Concept</div>
        <div className="vb-intro-quote">「おいしい。しあわせ。」</div>
        <h2 className="vb-intro-title">
          急かさず、添加せず、<br/><em>そのまま</em>で。
        </h2>
        <div className="vb-rule"><span className="line"/><span className="dot"/><span className="line"/></div>
        <div className="vb-intro-body">
          <p>メンタルの調子が良くない日、言葉も出ないくらい追い詰められていたとき。母が焼いてくれたパンを、ひとくち食べました。余計なものが何もない、自然のままのおいしさが、しんどくなっていた私を、そっと取り戻してくれた気がしました。</p>
          <p>砂糖も添加物も使わず、自家製酵母をじっくり育てて焼いたパン。急かさない、誤魔化さない、ありのまま。</p>
          <div className="vb-intro-sign">—— そのままのあなたで、今日もいい1日を。</div>
        </div>
      </section>

      {/* PROMISES */}
      <section id="promises" className="vb-promises">
        <div className="vb-promises-inner">
          <div className="vb-promises-head">
            <div className="vb-ornament">Four Promises</div>
            <h2 className="vb-promises-title">心と体が喜ぶ、<br/>至福の朝ごぱん。</h2>
            <div className="vb-promises-hand">私たちから、四つのちいさな約束を。</div>
          </div>
          <div className="vb-promises-grid">
            {PROMISES.map(p => (
              <div className="vb-promise" key={p.no}>
                <div className="vb-promise-seal">{p.no}</div>
                <div>
                  <div className="vb-promise-num">Promise No.{p.no}</div>
                  <div className="vb-promise-title">{p.title}</div>
                  <div className="vb-promise-body">{p.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="vb-signature">
        <div className="vb-sig-head">
          <div className="vb-ornament">Our Signature</div>
        </div>
        <div className="vb-sig-card">
          <div className="vb-sig-img">
            <div className="vb-sig-ribbon">Signature Product</div>
            <img src="assets/signature-campagne-cut.png" alt={BREADS[0].name} />
          </div>
          <div className="vb-sig-body">
            <div className="vb-sig-subtitle">— No.01 / Campagne of Jewels</div>
            <h3 className="vb-sig-title">ご褒美の<br/>宝石カンパーニュ</h3>
            <div className="vb-sig-price-row">
              <div className="vb-sig-price">¥1,280</div>
              <div className="vb-sig-price-note">per piece</div>
            </div>
            <p>いちじく・くるみ・ドライフルーツをゴロゴロ詰め込んだ、見た目も味も特別な一個。切った瞬間にあらわれる鮮やかな紫の断面は、まさに宝石のよう。</p>
            <div className="vb-sig-hand">「自分へのご褒美」として、<br/>そっと手に取ってください。</div>
            <div className="vb-sig-specs">
              <span className="vb-sig-chip">国産小麦 100%</span>
              <span className="vb-sig-chip">自家製酵母</span>
              <span className="vb-sig-chip">砂糖不使用</span>
              <span className="vb-sig-chip">金・土・日 限定</span>
            </div>
          </div>
        </div>
      </section>

      {/* LINEUP */}
      <section id="lineup" className="vb-lineup">
        <div className="vb-lineup-inner">
          <div className="vb-lineup-head">
            <div>
              <div className="vb-ornament">Our Lineup</div>
              <h2 className="vb-lineup-title">素材の味を、<br/>そのまま焼きました。</h2>
            </div>
            <div className="vb-lineup-hand-side">
              日替わりで<br/>並びます。
            </div>
          </div>
          <div className="vb-lineup-grid">
            {BREADS.map((b, i) => (
              <div className="vb-bread" key={i}>
                <div className="vb-bread-img">
                  {i === 0 && <div className="vb-bread-badge">Signature</div>}
                  <img src={b.img} alt={b.name} />
                </div>
                <div className="vb-bread-body">
                  <div className="vb-bread-sub">— {b.sub}</div>
                  <div className="vb-bread-name">{b.name}</div>
                  <div className="vb-bread-note">{b.note}</div>
                  <div className="vb-bread-foot">
                    <span className="serif-en" style={{fontSize:10, color:'var(--ink-soft)', letterSpacing:'0.3em'}}>No.{String(i+1).padStart(2,"0")}</span>
                    <span className="vb-bread-price">{b.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROFILE */}
      <section id="about" className="vb-profile">
        <div className="vb-profile-img-wrap">
          <div className="vb-profile-img"><img src="assets/mother-daughter-image.png" alt="母と娘のイメージ" /></div>
        </div>
        <div className="vb-profile-body">
          <div className="vb-ornament">About Us</div>
          <h2>母と娘の、<br/>朝のキッチンから。</h2>
          <p>母のパンが、しんどかった日の私を救ってくれました。その体験を、同じように心も体もギリギリな誰かに届けたくて、このお店を始めます。</p>
          <p>急かさない、誤魔化さない、ありのまま。<br/>そのままのあなたで、今日もいい1日をはじめられますように。</p>
          <div className="vb-profile-sign">Miki & Yuri</div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="vb-visit">
        <div className="vb-visit-inner">
          <div>
            <div className="vb-ornament">Visit</div>
            <h2>店舗詳細</h2>
            <div className="vb-visit-list">
              <dl>
                <div className="vb-visit-row"><dt>Address</dt><dd>{SHOP.address}</dd></div>
                <div className="vb-visit-row"><dt>Hours</dt><dd>{SHOP.hours}</dd></div>
                <div className="vb-visit-row"><dt>Closed</dt><dd>{SHOP.closed.replace("定休日 : ", "")}</dd></div>
                <div className="vb-visit-row"><dt>Tel</dt><dd>{SHOP.tel}</dd></div>
                <div className="vb-visit-row"><dt>Instagram</dt><dd>{SHOP.instagram}</dd></div>
              </dl>
            </div>
            <div className="vb-visit-hand">売り切れ御免。お早めにどうぞ。</div>
          </div>
          <div className="vb-visit-img"><img src="assets/shop-exterior.png" alt="お店の外観" /></div>
        </div>
      </section>

      <footer className="vb-footer">
        <div className="vb-footer-mono">日</div>
        <div className="vb-footer-title">Everyday Bread</div>
        <div className="vb-footer-ja">日 々 の パ ン</div>
        <div className="vb-footer-rule"><span className="line"/><span className="dot"/><span className="line"/></div>
        <div className="vb-footer-tag">そのままのあなたで、<br/>今日もいい1日を。</div>
        <div className="vb-footer-meta">© 2026 HIBI NO PAN<br/>{SHOP.instagram}</div>
      </footer>
    </div>
  );
}

Object.assign(window, { VariantB });
