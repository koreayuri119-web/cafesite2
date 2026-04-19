// Shared components + content data for all three variants
// All style objects use component-specific names to avoid global collisions.

const SHOP = {
  nameJa: "日々のパン",
  nameEn: "Everyday Bread",
  tagline: "自然のままが、一番おいしい。",
  taglineEn: "natural as it is, naturally delicious.",
  address: "〒000-0000 〇〇県〇〇市〇〇町 1-2-3",
  hours: "木 〜 日 / 8:00 – 14:00（売り切れ次第終了）",
  closed: "定休日 : 月・火・水",
  tel: "000-000-0000",
  instagram: "@hibinopan",
};

const PROMISES = [
  {
    no: "01",
    title: "砂糖不使用。自然の甘みで満たす",
    body: "はちみつ・てんさい糖・ドライフルーツの甘みだけ。甘いものを食べる罪悪感は、ここに置いていってください。",
  },
  {
    no: "02",
    title: "全粒粉ブレンドで、お腹から元気に",
    body: "食物繊維・ミネラル豊富な全粒粉をブレンド。もっちり感はそのままに、腹持ち抜群。",
  },
  {
    no: "03",
    title: "バター控えめ、良質な脂質を",
    body: "オリーブオイルやくるみ・アーモンドで、美味しく食べながら「食べる美容液」をチャージ。",
  },
  {
    no: "04",
    title: "母の愛。具材を「これでもか」と詰め込む",
    body: "市販の1.5〜2倍の具材量。どこをかじっても当たる、栄養満点の幸せ。",
  },
];

const BREADS = [
  {
    name: "ご褒美の宝石カンパーニュ",
    sub: "いちじく・くるみ・ドライフルーツ",
    price: "¥1,280",
    tag: "看板商品",
    note: "ゴロゴロ詰め込んだ、見た目も味も特別な一個。",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "じゅわっと塩パン",
    sub: "全粒粉入り",
    price: "¥280",
    note: "噛むほどに小麦の香り。朝いちばんに食べたい一品。",
    img: "https://images.unsplash.com/photo-1568471173242-461f0a730452?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "むぎゅっとブール",
    sub: "はちみつ仕立て・全粒粉",
    price: "¥680",
    note: "はちみつのほのかな甘さと、全粒粉の香ばしさ。",
    img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "いちじくと胡桃のカンパーニュ",
    sub: "パリもち食感",
    price: "¥980",
    note: "外はパリッと、中はもっちり。お茶の時間のために。",
    img: "assets/signature-campagne.png",
  },
  {
    name: "ハーブ香るオリーブフォカッチャ",
    sub: "食べる美容液",
    price: "¥520",
    note: "オリーブオイルとハーブの香りを、そのまま閉じ込めて。",
    img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "絹どけキューブ食パン",
    sub: "てんさい糖使用",
    price: "¥780",
    note: "口の中でとろけるような、やさしい甘さの食パン。",
    img: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=900&q=80&auto=format&fit=crop",
  },
];

const STORY_PARAGRAPHS = [
  "ずっと、人目を気にして生きていました。",
  "小さなことが気になって、誰かの言葉を引きずって、心がいつもギリギリで。",
  "「考えすぎ」「もっと気楽にすれば」と言われるたびに、自分の性格がおかしいんじゃないかと思っていました。",
  "メンタルの調子が良くない日、言葉も出ないくらい追い詰められていたとき。",
  "母が焼いてくれたパンを、ひとくち食べました。",
  "「おいしい。しあわせ。」",
  "気づいたら、言葉が溢れていました。",
  "余計なものが何もない、自然のままのおいしさが、しんどくなっていた私を、そっと取り戻してくれた気がしました。",
  "砂糖も添加物も使わず、自家製酵母をじっくり育てて焼いたパン。急かさない、誤魔化さない、ありのまま。",
  "自然のままが、一番おいしい。そのことを、母のパンが教えてくれました。",
  "だからこそ、このお店を開きます。心がしんどい日も、なんとなく疲れた日も、ひとくち食べたら「おいしい、しあわせ」が溢れてくるパンを届けたい。",
  "そのままのあなたで、今日もいい1日を。",
];

// --- Tiny decorative primitives ---

function Wheat({ size = 24, color = "currentColor", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1" strokeLinecap="round" className={className}>
      <path d="M12 2v20" />
      <path d="M12 6c-2 0-3 1-3 3s1 2 3 2" />
      <path d="M12 6c2 0 3 1 3 3s-1 2-3 2" />
      <path d="M12 11c-2 0-3 1-3 3s1 2 3 2" />
      <path d="M12 11c2 0 3 1 3 3s-1 2-3 2" />
      <path d="M12 16c-2 0-3 1-3 3s1 2 3 2" />
      <path d="M12 16c2 0 3 1 3 3s-1 2-3 2" />
    </svg>
  );
}

function Divider({ label }) {
  return (
    <div style={{display:'flex', alignItems:'center', gap:16, color:'var(--ink-soft)'}}>
      <span style={{flex:1, height:1, background:'currentColor', opacity:0.3}} />
      {label && <span style={{fontSize:12, letterSpacing:'0.3em', textTransform:'uppercase'}}>{label}</span>}
      <span style={{flex:1, height:1, background:'currentColor', opacity:0.3}} />
    </div>
  );
}

// Expose to window for other Babel scripts
Object.assign(window, { SHOP, PROMISES, BREADS, STORY_PARAGRAPHS, Wheat, Divider });
