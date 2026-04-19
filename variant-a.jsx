// Variant A — "余白のエディトリアル"
// 静謐で縦組みを取り入れたエディトリアル。余白と線で間を取る。

function VariantA() {
  return (
    <div className="va-root">
      <style>{`
        .va-root {
          --paper: #FBF8F3;
          --paper-warm: #F3ECE0;
          --ink: #2A2520;
          --ink-soft: #6B5D4E;
          --line: #D9CFBE;
          --accent: #8C6B4F;
          background: var(--paper);
          color: var(--ink);
          font-family: "Shippori Mincho", "Noto Serif JP", serif;
          min-height: 100vh;
          overflow-x: hidden;
        }
        .va-root .hand { font-family: "Yuji Mai", "Klee One", cursive; }
        .va-root .serif-en { font-family: "Cormorant Garamond", serif; font-style: italic; }
        .va-root .mono { font-family: "JetBrains Mono", ui-monospace, monospace; }

        .va-nav {
          display:flex; align-items:center; justify-content:space-between;
          padding: 28px 48px; border-bottom: 1px solid var(--line);
          position: sticky; top: 0; background: rgba(251,248,243,0.92); backdrop-filter: blur(8px); z-index: 50;
        }
        .va-logo { display:flex; align-items:center; gap:14px; }
        .va-logo-mark { width:36px; height:36px; border-radius:50%; border:1px solid var(--ink); display:flex; align-items:center; justify-content:center; font-family:"Cormorant Garamond", serif; font-style: italic; font-size:18px;}
        .va-logo-name { font-size: 18px; letter-spacing: 0.24em; }
        .va-logo-sub { font-size: 10px; letter-spacing: 0.3em; color: var(--ink-soft); margin-top:2px;}
        .va-nav-links { display:flex; gap: 36px; font-size: 13px; letter-spacing: 0.2em; }
        .va-nav-links a { color: var(--ink); text-decoration: none; position: relative; padding-bottom: 4px;}
        .va-nav-links a:hover { color: var(--accent);}
        .va-nav-links a::after { content:""; position:absolute; left:0; right:0; bottom:0; height:1px; background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform .4s ease;}
        .va-nav-links a:hover::after { transform: scaleX(1);}

        /* HERO */
        .va-hero { display:grid; grid-template-columns: 1.1fr 1fr; min-height: calc(100vh - 90px); }
        .va-hero-left {
          padding: 80px 48px 48px 64px; display:flex; flex-direction:column; justify-content:space-between;
          border-right: 1px solid var(--line); position:relative;
        }
        .va-hero-meta { font-size:11px; letter-spacing:0.4em; color: var(--ink-soft); text-transform:uppercase;}
        .va-hero-title {
          font-size: clamp(48px, 6vw, 92px); line-height:1.25; margin:36px 0; font-weight:400; letter-spacing: 0.02em;
        }
        .va-hero-title em { font-style: normal; color: var(--accent); }
        .va-hero-title .line { display:block; }
        .va-hero-en {
          font-family:"Cormorant Garamond", serif; font-style:italic; font-size:20px; color: var(--ink-soft); margin-top: 4px;
        }
        .va-hero-footer { display:flex; justify-content: space-between; align-items:flex-end; font-size: 12px; color: var(--ink-soft); letter-spacing: 0.15em;}
        .va-hero-number { font-family:"Cormorant Garamond", serif; font-size: 72px; color: var(--line); line-height: 1;}

        .va-hero-right { position: relative; overflow:hidden; }
        .va-hero-right img { width:100%; height:100%; object-fit: cover; }
        .va-hero-caption {
          position:absolute; right: 28px; bottom: 28px; background: rgba(251,248,243,0.95); padding: 14px 20px;
          font-size: 12px; letter-spacing: 0.18em; color: var(--ink-soft); border: 1px solid var(--line);
        }
        .va-vertical {
          position:absolute; left: 20px; top: 50%; transform: translateY(-50%);
          writing-mode: vertical-rl; font-size: 12px; letter-spacing: 0.5em; color: var(--ink-soft);
        }

        /* CONCEPT */
        .va-concept { padding: 140px 64px; display:grid; grid-template-columns: 1fr 2fr; gap: 80px; border-bottom: 1px solid var(--line);}
        .va-section-label { font-size:11px; letter-spacing:0.4em; color: var(--ink-soft); text-transform:uppercase;}
        .va-section-num { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 18px; color: var(--accent); margin-top: 8px;}
        .va-section-title { font-size: 44px; line-height: 1.4; margin-top: 24px; }
        .va-concept-body { font-size: 16px; line-height: 2.1; color: var(--ink); letter-spacing: 0.05em; max-width: 620px;}
        .va-concept-body p { margin-bottom: 28px; }
        .va-concept-quote { font-family:"Yuji Mai", cursive; font-size: 22px; color: var(--accent); line-height: 1.8; padding-left: 24px; border-left: 2px solid var(--accent); margin: 32px 0;}

        /* PROMISES */
        .va-promises { padding: 140px 64px; background: var(--paper-warm); }
        .va-promises-head { display:flex; justify-content: space-between; align-items:flex-end; margin-bottom: 80px; padding-bottom: 28px; border-bottom: 1px solid var(--line);}
        .va-promises-head h2 { font-size: 44px; }
        .va-promises-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: var(--line);}
        .va-promise-card { background: var(--paper-warm); padding: 48px 40px; display:flex; flex-direction:column; gap:16px; min-height: 280px;}
        .va-promise-num { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 56px; color: var(--accent); line-height:1;}
        .va-promise-title { font-size: 22px; line-height:1.5; margin-top: 8px;}
        .va-promise-body { font-size: 14px; line-height: 2; color: var(--ink-soft); letter-spacing: 0.04em;}

        /* HERO PRODUCT */
        .va-hero-product { padding: 140px 64px; display:grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items:center; }
        .va-hero-product-img { aspect-ratio: 4/5; background: var(--paper-warm); position:relative; overflow:hidden;}
        .va-hero-product-img img { width:100%; height:100%; object-fit:cover;}
        .va-hero-product-img .badge {
          position:absolute; top:24px; left:24px; background: var(--paper); padding: 8px 14px; font-size:11px; letter-spacing:0.3em;
          border: 1px solid var(--line);
        }
        .va-hero-product h3 { font-size: 36px; line-height: 1.5; margin: 16px 0 24px;}
        .va-hero-product .price { font-family:"Cormorant Garamond", serif; font-size: 36px; font-style: italic; color: var(--accent);}
        .va-hero-product-body { font-size: 15px; line-height: 2.2; letter-spacing: 0.04em; margin-top: 24px; max-width: 480px;}
        .va-hero-product-list { margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--line); display:flex; flex-direction:column; gap:8px;}
        .va-hero-product-list li { font-size: 13px; color: var(--ink-soft); letter-spacing: 0.1em; display:flex; gap:12px;}
        .va-hero-product-list li::before { content:"•"; color: var(--accent);}

        /* LINEUP */
        .va-lineup { padding: 140px 64px; border-top: 1px solid var(--line);}
        .va-lineup-head { margin-bottom: 80px;}
        .va-lineup-grid { display:grid; grid-template-columns: repeat(3, 1fr); gap: 56px 40px; }
        .va-bread-card { display:flex; flex-direction:column; gap:16px;}
        .va-bread-img { aspect-ratio: 1/1; background: var(--paper-warm); overflow:hidden; position:relative;}
        .va-bread-img img { width:100%; height:100%; object-fit:cover; transition: transform .8s ease;}
        .va-bread-card:hover .va-bread-img img { transform: scale(1.04);}
        .va-bread-name { font-size: 20px; line-height:1.5; margin-top:8px;}
        .va-bread-sub { font-size: 12px; color: var(--ink-soft); letter-spacing: 0.15em;}
        .va-bread-row { display:flex; justify-content:space-between; align-items:baseline; padding-top:8px; border-top: 1px solid var(--line);}
        .va-bread-price { font-family:"Cormorant Garamond", serif; font-style:italic; font-size: 18px; color: var(--accent);}
        .va-bread-note { font-size: 13px; color: var(--ink-soft); line-height: 1.9; }

        /* PROFILE */
        .va-profile { padding: 140px 64px; background: var(--paper-warm); display:grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items:center;}
        .va-profile img { width:100%; aspect-ratio: 4/5; object-fit: cover;}
        .va-profile h2 { font-size: 40px; line-height:1.5; margin-bottom: 32px;}
        .va-profile p { font-size: 15px; line-height: 2.1; letter-spacing: 0.04em; margin-bottom: 24px;}
        .va-profile .sign { font-family:"Yuji Mai", cursive; font-size: 20px; color: var(--accent); margin-top: 32px;}

        /* INFO */
        .va-info { padding: 140px 64px; display: grid; grid-template-columns: 1fr 1fr; gap: 80px;}
        .va-info-block { display:flex; flex-direction:column; gap: 24px;}
        .va-info-row { display:grid; grid-template-columns: 120px 1fr; gap: 24px; padding: 16px 0; border-bottom: 1px solid var(--line); font-size:14px; letter-spacing:0.05em;}
        .va-info-row dt { color: var(--ink-soft); font-size: 12px; letter-spacing: 0.3em; }
        .va-map { aspect-ratio: 4/5; background: var(--paper-warm); overflow:hidden; position: relative;}
        .va-map-placeholder {
          width:100%; height:100%;
          background: repeating-linear-gradient(45deg, var(--paper) 0 12px, var(--paper-warm) 12px 24px);
          display:flex; align-items:center; justify-content:center; color: var(--ink-soft); font-size: 12px; letter-spacing: 0.3em;
        }

        /* FOOTER */
        .va-footer { padding: 80px 64px 48px; border-top: 1px solid var(--line); display:flex; justify-content:space-between; align-items:flex-end;}
        .va-footer-title { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 48px; }
        .va-footer-ja { font-size: 20px; letter-spacing: 0.3em; margin-top: 8px;}
        .va-footer-meta { font-size: 11px; letter-spacing: 0.3em; color: var(--ink-soft); text-align: right; line-height: 2;}

        @media (max-width: 900px) {
          .va-nav { padding: 20px 24px; }
          .va-nav-links { display: none;}
          .va-hero { grid-template-columns: 1fr; }
          .va-hero-left { padding: 48px 24px; border-right:none; border-bottom: 1px solid var(--line);}
          .va-hero-right { min-height: 60vh;}
          .va-concept, .va-promises, .va-hero-product, .va-lineup, .va-profile, .va-info { padding: 80px 24px; grid-template-columns: 1fr; gap: 40px;}
          .va-lineup-grid { grid-template-columns: 1fr 1fr; gap: 32px 20px;}
          .va-promises-grid { grid-template-columns: 1fr; }
          .va-footer { flex-direction: column; align-items: flex-start; gap: 24px; padding: 48px 24px;}
          .va-footer-meta { text-align: left;}
          .va-section-title, .va-promises-head h2, .va-profile h2 { font-size: 28px; }
        }
      `}</style>

      {/* NAV */}
      <nav className="va-nav">
        <div className="va-logo">
          <div className="va-logo-mark">E</div>
          <div>
            <div className="va-logo-name">日々のパン</div>
            <div className="va-logo-sub">EVERYDAY BREAD</div>
          </div>
        </div>
        <div className="va-nav-links">
          <a href="#concept">CONCEPT</a>
          <a href="#promises">PROMISES</a>
          <a href="#lineup">LINEUP</a>
          <a href="#about">ABOUT</a>
          <a href="#visit">VISIT</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="va-hero">
        <div className="va-hero-left">
          <div>
            <div className="va-hero-meta">ISSUE 01 — A BAKERY IN THE MORNING LIGHT</div>
            <h1 className="va-hero-title">
              <span className="line">自然のままが、</span>
              <span className="line"><em>一番</em>おいしい。</span>
            </h1>
            <div className="va-hero-en">natural as it is, naturally delicious.</div>
          </div>
          <div className="va-hero-footer">
            <div>
              <div>急かさない、添加しない、そのままで。</div>
              <div style={{marginTop:8}} className="hand">自家製酵母でじっくり育てたパン、あります。</div>
            </div>
            <div className="va-hero-number serif-en">'26</div>
          </div>
        </div>
        <div className="va-hero-right">
          <img src="assets/shop-display.png" alt="店内のパンの陳列" />
          <div className="va-vertical">朝 の 光 と、パン の 香 り</div>
          <div className="va-hero-caption">SHOP DISPLAY — 本日焼きあがり</div>
        </div>
      </section>

      {/* CONCEPT */}
      <section id="concept" className="va-concept">
        <div>
          <div className="va-section-label">Concept</div>
          <div className="va-section-num serif-en">—— No.01</div>
          <h2 className="va-section-title">
            「おいしい」が<br/>溢れてくるパンを。
          </h2>
        </div>
        <div className="va-concept-body">
          <p>ずっと、人目を気にして生きていました。小さなことが気になって、誰かの言葉を引きずって、心がいつもギリギリで。</p>
          <p>メンタルの調子が良くない日、言葉も出ないくらい追い詰められていたとき。母が焼いてくれたパンを、ひとくち食べました。</p>
          <div className="va-concept-quote hand">「おいしい。しあわせ。」<br/>気づいたら、言葉が溢れていました。</div>
          <p>余計なものが何もない、自然のままのおいしさが、しんどくなっていた私を、そっと取り戻してくれた気がしました。</p>
          <p>砂糖も添加物も使わず、自家製酵母をじっくり育てて焼いたパン。急かさない、誤魔化さない、ありのまま。<br/>—— 自然のままが、一番おいしい。</p>
          <p style={{color:'var(--accent)', letterSpacing:'0.1em'}}>そのままのあなたで、今日もいい1日を。</p>
        </div>
      </section>

      {/* PROMISES */}
      <section id="promises" className="va-promises">
        <div className="va-promises-head">
          <div>
            <div className="va-section-label">Our Four Promises</div>
            <div className="va-section-num serif-en">—— No.02</div>
            <h2 style={{marginTop:16}}>心と体が喜ぶ、<br/>至福の朝ごぱん。</h2>
          </div>
          <div className="serif-en" style={{fontSize:14, color:'var(--ink-soft)', fontStyle:'italic'}}>four quiet promises, kept every morning.</div>
        </div>
        <div className="va-promises-grid">
          {PROMISES.map(p => (
            <div className="va-promise-card" key={p.no}>
              <div className="va-promise-num">{p.no}</div>
              <div className="va-promise-title">{p.title}</div>
              <div className="va-promise-body">{p.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HERO PRODUCT */}
      <section className="va-hero-product">
        <div className="va-hero-product-img">
          <div className="badge">SIGNATURE — No.01</div>
          <img src={BREADS[0].img} alt={BREADS[0].name} />
        </div>
        <div>
          <div className="va-section-label">Signature</div>
          <div className="va-section-num serif-en">—— No.03</div>
          <h3>ご褒美の宝石<br/>カンパーニュ</h3>
          <div className="price">¥1,280 <span style={{fontSize:13, color:'var(--ink-soft)', letterSpacing:'0.2em', marginLeft:12}}>/ piece</span></div>
          <div className="va-hero-product-body">
            いちじく・くるみ・ドライフルーツをゴロゴロ詰め込んだ、見た目も味も特別な一個。<br/>
            <span className="hand" style={{color:'var(--accent)'}}>「自分へのご褒美」として、手に取ってください。</span>
          </div>
          <ul className="va-hero-product-list">
            <li>国産小麦 100% / 自家製酵母 / 砂糖不使用</li>
            <li>いちじく、胡桃、クランベリー、レーズンをたっぷり</li>
            <li>焼き上がり：金・土・日（各15個限定）</li>
          </ul>
        </div>
      </section>

      {/* LINEUP */}
      <section id="lineup" className="va-lineup">
        <div className="va-lineup-head">
          <div className="va-section-label">Lineup</div>
          <div className="va-section-num serif-en">—— No.04</div>
          <h2 className="va-section-title" style={{maxWidth:720}}>急かさず、添加せず。<br/>素材の味を生かしたパンたち。</h2>
        </div>
        <div className="va-lineup-grid">
          {BREADS.map((b, i) => (
            <div className="va-bread-card" key={i}>
              <div className="va-bread-img"><img src={b.img} alt={b.name} /></div>
              <div>
                <div className="va-bread-sub">{b.sub}</div>
                <div className="va-bread-name">{b.name}</div>
              </div>
              <div className="va-bread-note">{b.note}</div>
              <div className="va-bread-row">
                <span className="serif-en" style={{fontSize:12, color:'var(--ink-soft)', letterSpacing:'0.3em'}}>No.{String(i+1).padStart(2,"0")}</span>
                <span className="va-bread-price">{b.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROFILE */}
      <section id="about" className="va-profile">
        <img src="assets/profile-mother-daughter.jpg" alt="店主と母" />
        <div>
          <div className="va-section-label">About Us</div>
          <div className="va-section-num serif-en">—— No.05</div>
          <h2>母と、娘と、<br/>朝のキッチンで。</h2>
          <p>母のパンが、しんどかった日の私を救ってくれました。その体験を、同じように心も体もギリギリな誰かに届けたくて、このお店を始めます。</p>
          <p>急かさない、誤魔化さない、ありのまま。<br/>そのままのあなたで、今日もいい1日をはじめられますように。</p>
          <div className="sign">—— みき & お母さん</div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="va-info">
        <div className="va-info-block">
          <div>
            <div className="va-section-label">Visit</div>
            <div className="va-section-num serif-en">—— No.06</div>
            <h2 className="va-section-title">お店の場所と、<br/>開いている時間。</h2>
          </div>
          <dl style={{marginTop:24}}>
            <div className="va-info-row"><dt>ADDRESS</dt><dd>{SHOP.address}</dd></div>
            <div className="va-info-row"><dt>HOURS</dt><dd>{SHOP.hours}</dd></div>
            <div className="va-info-row"><dt>CLOSED</dt><dd>{SHOP.closed}</dd></div>
            <div className="va-info-row"><dt>TEL</dt><dd>{SHOP.tel}</dd></div>
            <div className="va-info-row"><dt>INSTAGRAM</dt><dd>{SHOP.instagram}</dd></div>
          </dl>
          <div className="hand" style={{fontSize:18, color:'var(--accent)', marginTop:24, lineHeight:1.8}}>
            売り切れ御免。お早めにどうぞ。
          </div>
        </div>
        <div className="va-map">
          <img src="assets/shop-exterior.png" alt="お店の外観" style={{width:'100%', height:'100%', objectFit:'cover'}} />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="va-footer">
        <div>
          <div className="va-footer-title">Everyday Bread</div>
          <div className="va-footer-ja">日 々 の パ ン</div>
        </div>
        <div className="va-footer-meta">
          <div>© 2026 HIBI NO PAN</div>
          <div>natural as it is, naturally delicious.</div>
          <div>instagram : {SHOP.instagram}</div>
        </div>
      </footer>
    </div>
  );
}

Object.assign(window, { VariantA });
