// Variant C — "一筆箋"
// 縦書き・手紙風。店主のストーリーを読み物として味わう設計。

function VariantC() {
  return (
    <div className="vc-root">
      <style>{`
        .vc-root {
          --paper: #F8F3E8;
          --paper-deep: #EDE4D1;
          --paper-line: #DFD2B8;
          --ink: #2B231A;
          --ink-soft: #7A6B57;
          --red: #A84A3B;
          --accent: #8C6B4F;
          background: var(--paper);
          color: var(--ink);
          font-family: "Shippori Mincho", "Noto Serif JP", serif;
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }
        .vc-root::before {
          content: ""; position: fixed; inset: 0; pointer-events: none;
          background-image:
            radial-gradient(circle at 20% 30%, rgba(140,107,79,0.06) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(140,107,79,0.05) 0%, transparent 40%);
          z-index: 0;
        }
        .vc-root .hand { font-family: "Yuji Mai", "Klee One", cursive; }
        .vc-root .serif-en { font-family: "Cormorant Garamond", serif; font-style: italic; }

        .vc-nav {
          display:flex; align-items:center; justify-content:space-between;
          padding: 28px 48px; border-bottom: 1px solid var(--paper-line);
          position: sticky; top: 0; background: rgba(248,243,232,0.94); backdrop-filter: blur(8px); z-index: 50;
        }
        .vc-logo { display: flex; align-items: center; gap: 16px;}
        .vc-seal {
          width: 40px; height: 40px; border: 1.5px solid var(--red); border-radius: 6px;
          display:flex; align-items:center; justify-content:center;
          font-family:"Shippori Mincho", serif; color: var(--red); font-size: 18px;
          transform: rotate(-3deg);
        }
        .vc-logo-name { font-size: 18px; letter-spacing: 0.3em;}
        .vc-logo-sub { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 11px; color: var(--ink-soft); letter-spacing: 0.2em; margin-top: 2px;}
        .vc-nav-links { display: flex; gap: 36px; font-size: 13px; letter-spacing: 0.2em;}
        .vc-nav-links a { color: var(--ink); text-decoration: none;}
        .vc-nav-links a:hover { color: var(--red);}

        /* HERO — vertical writing letter */
        .vc-hero {
          min-height: calc(100vh - 90px); padding: 80px 48px;
          display: grid; grid-template-columns: 1fr 1.2fr; gap: 64px; align-items: center; position: relative;
        }
        .vc-hero-letter {
          position: relative; padding: 56px 48px;
          background:
            repeating-linear-gradient(to right, transparent 0 41px, rgba(140,107,79,0.1) 41px 42px),
            var(--paper);
          border: 1px solid var(--paper-line);
          box-shadow: 0 8px 32px rgba(43,35,26,0.06);
          min-height: 540px;
        }
        .vc-hero-letter::before {
          content:""; position:absolute; top:-1px; left:-1px; right:-1px; height: 28px;
          background: repeating-linear-gradient(45deg, var(--red) 0 8px, var(--paper) 8px 16px, var(--paper-line) 16px 24px, var(--paper) 24px 32px);
          opacity: 0.7;
        }
        .vc-hero-writing {
          writing-mode: vertical-rl; text-orientation: mixed;
          font-size: clamp(28px, 3vw, 40px); line-height: 2.2; letter-spacing: 0.15em;
          height: 420px; margin: 48px 0 0; padding-right: 24px;
        }
        .vc-hero-writing .big { font-size: 1.5em; letter-spacing: 0.08em;}
        .vc-hero-writing .red { color: var(--red);}
        .vc-stamp {
          position: absolute; bottom: 32px; left: 32px;
          width: 80px; height: 80px; border: 2px solid var(--red);
          display:flex; flex-direction: column; align-items:center; justify-content:center;
          color: var(--red); transform: rotate(-6deg);
          font-family:"Shippori Mincho", serif; font-size: 11px; line-height: 1.4; text-align: center;
          background: rgba(248,243,232,0.8);
        }
        .vc-stamp-year { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 20px; font-weight: 600;}
        .vc-hero-right { position: relative;}
        .vc-hero-img { aspect-ratio: 4/5; overflow: hidden; position: relative;}
        .vc-hero-img img { width: 100%; height: 100%; object-fit: cover;}
        .vc-hero-img::after {
          content:""; position: absolute; inset: 0;
          border: 1px solid var(--paper-line);
          box-shadow: inset 0 0 0 12px var(--paper);
        }
        .vc-hero-caption {
          position: absolute; right: -20px; bottom: 40px; background: var(--paper); padding: 12px 20px; border: 1px solid var(--paper-line);
          font-family:"Yuji Mai", cursive; font-size: 16px; transform: rotate(2deg);
        }

        /* SECTION — letter style sections */
        .vc-section { padding: 140px 48px; max-width: 1280px; margin: 0 auto; position: relative;}
        .vc-chapter {
          display: flex; align-items: baseline; gap: 24px; margin-bottom: 64px;
          padding-bottom: 24px; border-bottom: 1px dashed var(--paper-line);
        }
        .vc-chapter-num { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 56px; color: var(--red); line-height: 1;}
        .vc-chapter-label { font-size: 11px; letter-spacing: 0.5em; color: var(--ink-soft); text-transform: uppercase;}
        .vc-chapter-title { font-size: clamp(28px, 3.5vw, 40px); margin-top: 8px;}

        /* STORY — long-form letter */
        .vc-story-body {
          max-width: 720px; margin: 0 auto;
          font-size: 16px; line-height: 2.4; letter-spacing: 0.08em;
        }
        .vc-story-body p { margin-bottom: 28px; text-indent: 1em;}
        .vc-story-body .quote { font-family:"Yuji Mai", cursive; font-size: 26px; color: var(--red); text-align: center; margin: 48px 0; text-indent: 0;}
        .vc-story-body .sign { text-align: right; font-family:"Yuji Mai", cursive; color: var(--accent); font-size: 20px; margin-top: 56px; text-indent: 0;}

        /* PROMISES — vertical list like index */
        .vc-promises-list {
          display: flex; flex-direction: column; gap: 0;
          border-top: 1px solid var(--paper-line);
        }
        .vc-promise-row {
          display: grid; grid-template-columns: 80px 1fr 2fr; gap: 32px;
          padding: 40px 16px; border-bottom: 1px solid var(--paper-line);
          align-items: start; transition: background .4s ease;
        }
        .vc-promise-row:hover { background: var(--paper-deep);}
        .vc-promise-row-num {
          font-family:"Shippori Mincho", serif; font-size: 36px; color: var(--red);
        }
        .vc-promise-row-title { font-size: 22px; line-height: 1.5;}
        .vc-promise-row-body { font-size: 14px; line-height: 2; color: var(--ink-soft);}

        /* SIGNATURE — featured with vertical callout */
        .vc-signature { padding: 140px 48px; background: var(--paper-deep); position: relative;}
        .vc-sig-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;}
        .vc-sig-img { aspect-ratio: 4/5; overflow: hidden; position: relative; box-shadow: 0 12px 40px rgba(43,35,26,0.12);}
        .vc-sig-img img { width:100%; height:100%; object-fit: cover;}
        .vc-sig-washi {
          position: absolute; top: 12px; left: -12px;
          background: var(--red); color: var(--paper);
          padding: 24px 14px; writing-mode: vertical-rl;
          font-size: 12px; letter-spacing: 0.4em;
        }
        .vc-sig-callout { position: absolute; top: 32px; right: 32px; background: var(--paper); padding: 12px 18px; transform: rotate(3deg); border: 1px solid var(--paper-line);}
        .vc-sig-callout .hand { font-size: 14px; color: var(--red);}
        .vc-sig-title { font-size: clamp(32px, 4vw, 44px); line-height: 1.5; margin-bottom: 24px;}
        .vc-sig-price { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 36px; color: var(--red); margin-bottom: 32px;}
        .vc-sig-body p { font-size: 15px; line-height: 2.1; color: var(--ink); margin-bottom: 20px;}
        .vc-sig-tag { display: inline-block; font-family:"Yuji Mai", cursive; font-size: 18px; color: var(--red); padding: 8px 16px; border: 1px dashed var(--red); margin-top: 16px;}

        /* LINEUP — index card style */
        .vc-lineup-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px 40px;}
        .vc-bread {
          background: var(--paper); border: 1px solid var(--paper-line); padding: 0;
          transition: all .4s ease;
        }
        .vc-bread:hover { box-shadow: 0 8px 32px rgba(43,35,26,0.08); transform: translateY(-2px);}
        .vc-bread-img { aspect-ratio: 4/3; overflow: hidden; position: relative;}
        .vc-bread-img img { width:100%; height:100%; object-fit: cover;}
        .vc-bread-index {
          position: absolute; top: 12px; left: 12px;
          width: 36px; height: 36px; background: var(--paper); border: 1px solid var(--ink);
          display:flex; align-items:center; justify-content:center;
          font-family:"Shippori Mincho", serif; font-size: 14px;
        }
        .vc-bread-body { padding: 24px 24px 28px;}
        .vc-bread-sub { font-family:"Yuji Mai", cursive; font-size: 13px; color: var(--red); margin-bottom: 8px;}
        .vc-bread-name { font-size: 19px; line-height: 1.5; margin-bottom: 12px;}
        .vc-bread-note { font-size: 13px; line-height: 2; color: var(--ink-soft); min-height: 52px;}
        .vc-bread-foot {
          display:flex; justify-content: space-between; align-items: baseline;
          padding-top: 16px; margin-top: 16px; border-top: 1px dashed var(--paper-line);
        }
        .vc-bread-price { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 20px; color: var(--red);}

        /* PROFILE */
        .vc-profile { padding: 140px 48px; display: grid; grid-template-columns: 1fr 1.1fr; gap: 64px; align-items: center; max-width: 1280px; margin: 0 auto;}
        .vc-profile-img { aspect-ratio: 4/5; overflow: hidden; position: relative; box-shadow: 0 12px 40px rgba(43,35,26,0.1);}
        .vc-profile-img img { width:100%; height:100%; object-fit: cover;}
        .vc-profile-stamp { position: absolute; bottom: 24px; right: 24px; background: var(--paper); padding: 10px 16px; font-family:"Yuji Mai", cursive; font-size: 14px; border: 1px solid var(--paper-line); transform: rotate(-2deg);}
        .vc-profile h2 { font-size: clamp(30px, 4vw, 42px); line-height: 1.5; margin-bottom: 32px;}
        .vc-profile p { font-size: 15px; line-height: 2.2; color: var(--ink); margin-bottom: 24px;}
        .vc-profile-sign { text-align: right; font-family:"Yuji Mai", cursive; color: var(--red); font-size: 22px; margin-top: 40px;}

        /* VISIT */
        .vc-visit { padding: 140px 48px; background: var(--paper-deep); border-top: 1px solid var(--paper-line);}
        .vc-visit-inner { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;}
        .vc-visit h2 { font-size: clamp(30px, 4vw, 42px); line-height: 1.5; margin-bottom: 32px;}
        .vc-visit-list { background: var(--paper); padding: 32px 40px; border: 1px solid var(--paper-line);}
        .vc-visit-row { display: grid; grid-template-columns: 110px 1fr; gap: 20px; padding: 16px 0; border-bottom: 1px dashed var(--paper-line); font-size: 14px;}
        .vc-visit-row:last-child { border-bottom: none;}
        .vc-visit-row dt { color: var(--red); font-size: 11px; letter-spacing: 0.3em;}
        .vc-visit-img { aspect-ratio: 1/1; overflow: hidden; box-shadow: 0 12px 40px rgba(43,35,26,0.12);}
        .vc-visit-img img { width: 100%; height: 100%; object-fit: cover;}
        .vc-visit-note { margin-top: 32px; font-family:"Yuji Mai", cursive; color: var(--red); font-size: 20px; line-height: 1.8;}

        /* FOOTER */
        .vc-footer { padding: 80px 48px 40px; border-top: 2px solid var(--ink); text-align: center;}
        .vc-footer-title { font-family:"Cormorant Garamond", serif; font-style: italic; font-size: 48px; margin-bottom: 4px;}
        .vc-footer-ja { font-size: 16px; letter-spacing: 0.4em; color: var(--ink-soft);}
        .vc-footer-quote { font-family:"Yuji Mai", cursive; font-size: 18px; color: var(--red); margin-top: 32px;}
        .vc-footer-meta { font-size: 11px; letter-spacing: 0.3em; color: var(--ink-soft); margin-top: 40px;}

        @media (max-width: 900px) {
          .vc-nav { padding: 20px 20px;}
          .vc-nav-links { display: none;}
          .vc-hero { grid-template-columns: 1fr; padding: 48px 20px; gap: 40px;}
          .vc-hero-writing { height: 360px; font-size: 22px;}
          .vc-section, .vc-signature, .vc-profile, .vc-visit { padding: 80px 20px;}
          .vc-sig-inner, .vc-profile, .vc-visit-inner { grid-template-columns: 1fr; gap: 40px;}
          .vc-lineup-grid { grid-template-columns: 1fr 1fr; gap: 24px;}
          .vc-promise-row { grid-template-columns: 1fr; gap: 12px; padding: 24px 0;}
        }
      `}</style>

      {/* NAV */}
      <nav className="vc-nav">
        <div className="vc-logo">
          <div className="vc-seal">日</div>
          <div>
            <div className="vc-logo-name">日々のパン</div>
            <div className="vc-logo-sub">Everyday Bread</div>
          </div>
        </div>
        <div className="vc-nav-links">
          <a href="#story">物語</a>
          <a href="#promises">四つの約束</a>
          <a href="#lineup">パンのこと</a>
          <a href="#about">わたしたち</a>
          <a href="#visit">お店のこと</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="vc-hero">
        <div className="vc-hero-letter">
          <div className="vc-hero-writing">
            <span>—— 拝啓、</span><br/>
            <span className="big red">自然のままが、一番おいしい。</span><br/>
            <span>急かさず、添加せず、そのままで。</span><br/>
            <span className="hand">そのままのあなたで、今日もいい1日を。</span>
          </div>
          <div className="vc-stamp">
            <div className="vc-stamp-year">'26</div>
            <div>HIBI NO<br/>PAN</div>
          </div>
        </div>
        <div className="vc-hero-right">
          <div className="vc-hero-img">
            <img src="assets/shop-display.png" alt="店内のパン" />
          </div>
          <div className="vc-hero-caption">今朝の、焼きたて。</div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="vc-section">
        <div className="vc-chapter">
          <div className="vc-chapter-num">I</div>
          <div>
            <div className="vc-chapter-label">Story — 一章</div>
            <div className="vc-chapter-title">母のパンが、教えてくれたこと。</div>
          </div>
        </div>
        <div className="vc-story-body">
          {STORY_PARAGRAPHS.slice(0, 4).map((p, i) => <p key={i}>{p}</p>)}
          <div className="quote">「おいしい。しあわせ。」</div>
          {STORY_PARAGRAPHS.slice(6, 10).map((p, i) => <p key={i}>{p}</p>)}
          <p style={{color:'var(--red)'}}>{STORY_PARAGRAPHS[11]}</p>
          <div className="sign">—— みき より</div>
        </div>
      </section>

      {/* PROMISES */}
      <section id="promises" className="vc-section">
        <div className="vc-chapter">
          <div className="vc-chapter-num">II</div>
          <div>
            <div className="vc-chapter-label">Promises — 二章</div>
            <div className="vc-chapter-title">心と体が喜ぶ、四つの約束。</div>
          </div>
        </div>
        <div className="vc-promises-list">
          {PROMISES.map(p => (
            <div className="vc-promise-row" key={p.no}>
              <div className="vc-promise-row-num">其の{["一","二","三","四"][parseInt(p.no)-1]}</div>
              <div className="vc-promise-row-title">{p.title}</div>
              <div className="vc-promise-row-body">{p.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="vc-signature">
        <div className="vc-sig-inner">
          <div className="vc-sig-img">
            <div className="vc-sig-washi">SIGNATURE PRODUCT</div>
            <img src={BREADS[0].img} alt={BREADS[0].name} />
            <div className="vc-sig-callout">
              <div className="hand">自分への<br/>ご褒美に。</div>
            </div>
          </div>
          <div className="vc-sig-body">
            <div className="vc-chapter">
              <div className="vc-chapter-num">III</div>
              <div>
                <div className="vc-chapter-label">Signature — 三章</div>
                <div className="vc-chapter-title">ご褒美の宝石カンパーニュ</div>
              </div>
            </div>
            <div className="vc-sig-price">¥1,280</div>
            <p>いちじく・くるみ・ドライフルーツをゴロゴロ詰め込んだ、見た目も味も特別な一個。どこをかじっても当たる、栄養満点の幸せを、そのまま焼きこみました。</p>
            <p style={{fontSize:13, color:'var(--ink-soft)'}}>国産小麦 100% / 自家製酵母 / 砂糖不使用<br/>焼き上がり：金・土・日（各15個限定）</p>
            <div className="vc-sig-tag">手に取ったその瞬間、しあわせ。</div>
          </div>
        </div>
      </section>

      {/* LINEUP */}
      <section id="lineup" className="vc-section">
        <div className="vc-chapter">
          <div className="vc-chapter-num">IV</div>
          <div>
            <div className="vc-chapter-label">Lineup — 四章</div>
            <div className="vc-chapter-title">その日のパン、ひととおり。</div>
          </div>
        </div>
        <div className="vc-lineup-grid">
          {BREADS.map((b, i) => (
            <div className="vc-bread" key={i}>
              <div className="vc-bread-img">
                <div className="vc-bread-index">{["壱","弐","参","肆","伍","陸"][i]}</div>
                <img src={b.img} alt={b.name} />
              </div>
              <div className="vc-bread-body">
                <div className="vc-bread-sub">—— {b.sub}</div>
                <div className="vc-bread-name">{b.name}</div>
                <div className="vc-bread-note">{b.note}</div>
                <div className="vc-bread-foot">
                  <span className="serif-en" style={{fontSize:11, color:'var(--ink-soft)', letterSpacing:'0.3em'}}>No.{String(i+1).padStart(2,"0")}</span>
                  <span className="vc-bread-price">{b.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROFILE */}
      <section id="about" className="vc-profile">
        <div className="vc-profile-img">
          <img src="assets/profile-mother-daughter.jpg" alt="店主と母" />
          <div className="vc-profile-stamp">母と、娘と。</div>
        </div>
        <div>
          <div className="vc-chapter">
            <div className="vc-chapter-num">V</div>
            <div>
              <div className="vc-chapter-label">About — 五章</div>
              <div className="vc-chapter-title">わたしたちのこと。</div>
            </div>
          </div>
          <h2 style={{fontSize:24, lineHeight:1.7, marginBottom:24}}>母と娘で、朝のキッチンから。</h2>
          <p>母のパンが、しんどかった日の私を救ってくれました。その体験を、同じように心も体もギリギリな誰かに届けたくて、このお店を始めます。</p>
          <p>急かさない、誤魔化さない、ありのまま。<br/>そのままのあなたで、今日もいい1日をはじめられますように。</p>
          <div className="vc-profile-sign">—— みき & お母さん</div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="vc-visit">
        <div className="vc-visit-inner">
          <div>
            <div className="vc-chapter">
              <div className="vc-chapter-num">VI</div>
              <div>
                <div className="vc-chapter-label">Visit — 六章</div>
                <div className="vc-chapter-title">お店のこと。</div>
              </div>
            </div>
            <div className="vc-visit-list">
              <dl>
                <div className="vc-visit-row"><dt>所在地</dt><dd>{SHOP.address}</dd></div>
                <div className="vc-visit-row"><dt>営業時間</dt><dd>{SHOP.hours}</dd></div>
                <div className="vc-visit-row"><dt>定休日</dt><dd>{SHOP.closed.replace("定休日 : ", "")}</dd></div>
                <div className="vc-visit-row"><dt>電話</dt><dd>{SHOP.tel}</dd></div>
                <div className="vc-visit-row"><dt>Instagram</dt><dd>{SHOP.instagram}</dd></div>
              </dl>
            </div>
            <div className="vc-visit-note">—— 売り切れ御免。<br/>お早めにどうぞ。</div>
          </div>
          <div className="vc-visit-img"><img src="assets/shop-exterior.png" alt="お店の外観" /></div>
        </div>
      </section>

      <footer className="vc-footer">
        <div className="vc-footer-title">Everyday Bread</div>
        <div className="vc-footer-ja">日 々 の パ ン</div>
        <div className="vc-footer-quote">そのままのあなたで、今日もいい1日を。</div>
        <div className="vc-footer-meta">© 2026 HIBI NO PAN / {SHOP.instagram}</div>
      </footer>
    </div>
  );
}

Object.assign(window, { VariantC });
