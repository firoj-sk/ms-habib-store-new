import React, { useMemo, useState } from "react";
const T = {
  tagline: '\u0986\u09aa\u09a8\u09be\u09b0 \u09ac\u09bf\u09b6\u09cd\u09ac\u09b8\u09cd\u09a4 \u0985\u09a8\u09b2\u09be\u0987\u09a8 \u09b6\u09aa\u09bf\u0982 \u0997\u09a8\u09cd\u09a4\u09ac\u09cd\u09af',
  home: '\u09b9\u09cb\u09ae',
  categories: '\u0995\u09cd\u09af\u09be\u099f\u09be\u0997\u09b0\u09bf',
  products: '\u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u09aa\u09a3\u09cd\u09af',
  about: '\u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u09b8\u09ae\u09cd\u09aa\u09b0\u09cd\u0995\u09c7',
  bag: '\u09ac\u09cd\u09af\u09be\u0997',
  welcome: '\u09b8\u09cd\u09ac\u09be\u0997\u09a4\u09ae MS HABIB STORE-\u098f',
  title1: '\u09aa\u099b\u09a8\u09cd\u09a6\u09c7\u09b0 \u09b8\u09ac\u0995\u09bf\u099b\u09c1,',
  title2: '\u098f\u0995 \u09a0\u09bf\u0995\u09be\u09a8\u09be\u09af\u09bc\u0964',
  intro: '\u0997\u09cd\u09af\u09be\u099c\u09c7\u099f, \u09ab\u09cd\u09af\u09be\u09b6\u09a8, \u0998\u09b0-\u09b8\u0982\u09b8\u09be\u09b0, \u0995\u09c3\u09b7\u09bf \u0993 \u09a6\u09c8\u09a8\u09a8\u09cd\u09a6\u09bf\u09a8 \u09aa\u09cd\u09b0\u09af\u09bc\u09cb\u099c\u09a8\u2014\u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09a8 \u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u099b\u09a8\u09cd\u09a6\u09c7\u09b0 \u09aa\u09a3\u09cd\u09af, \u09a8\u09bf\u09b6\u09cd\u099a\u09bf\u09a8\u09cd\u09a4\u09c7\u0964',
  shop: '\u098f\u0996\u09a8\u0987 \u0995\u09c7\u09a8\u09be\u0995\u09be\u099f\u09be \u0995\u09b0\u09c1\u09a8',
  viewCats: '\u09ac\u09bf\u09ad\u09be\u0997 \u09a6\u09c7\u0996\u09c1\u09a8',
  trust1: '\u09b8\u09b9\u099c \u0985\u09b0\u09cd\u09a1\u09be\u09b0',
  trust2: '\u09a8\u09bf\u09b0\u09be\u09aa\u09a6 \u0995\u09c7\u09a8\u09be\u0995\u09be\u099f\u09be',
  trust3: '\u09a8\u09bf\u09b0\u09cd\u09ad\u09b0\u09af\u09cb\u0997\u09cd\u09af \u09b8\u09c7\u09ac\u09be',
  benefit1: '\u09a1\u09c7\u09b2\u09bf\u09ad\u09be\u09b0\u09bf \u09b8\u09c1\u09ac\u09bf\u09a7\u09be',
  benefit1s: '\u09b8\u09c1\u09ac\u09bf\u09a7\u09be\u099c\u09a8\u0995 \u09a1\u09c7\u09b2\u09bf\u09ad\u09be\u09b0\u09bf \u09b8\u09c7\u09ac\u09be',
  benefit2: '\u0997\u09cd\u09b0\u09be\u09b9\u0995\u09c7\u09b0 \u0986\u09b8\u09cd\u09a5\u09be',
  benefit2s: '\u09b8\u09a8\u09cd\u09a4\u09c1\u09b7\u09cd\u099f\u09bf\u0987 \u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u0985\u0997\u09cd\u09b0\u09be\u09a7\u09bf\u0995\u09be\u09b0',
  benefit3: '\u09b8\u09b9\u099c \u09aa\u09a3\u09cd\u09af \u0996\u09c1\u0981\u099c\u09c1\u09a8',
  benefit3s: '\u09aa\u099b\u09a8\u09cd\u09a6\u09c7\u09b0 \u09aa\u09a3\u09cd\u09af \u09b8\u09b9\u099c\u09c7 \u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09a8',
  explore: '\u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u09cd\u09b0\u09af\u09bc\u09cb\u099c\u09a8\u09c7\u09b0',
  allCats: '\u09b8\u09ac \u09ac\u09bf\u09ad\u09be\u0997',
  choose: '\u09aa\u099b\u09a8\u09cd\u09a6\u09c7\u09b0 \u0995\u09cd\u09af\u09be\u099f\u09be\u0997\u09b0\u09bf \u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09af\u09bc\u09c7 \u0995\u09c7\u09a8\u09be\u0995\u09be\u099f\u09be \u09b6\u09c1\u09b0\u09c1 \u0995\u09b0\u09c1\u09a8\u0964',
  count: '\u0995\u09cd\u09af\u09be\u099f\u09be\u0997\u09b0\u09bf',
  search: '\u09aa\u09a3\u09cd\u09af\u09c7\u09b0 \u09a8\u09be\u09ae \u09ac\u09be \u0995\u09cd\u09af\u09be\u099f\u09be\u0997\u09b0\u09bf \u0996\u09c1\u0981\u099c\u09c1\u09a8...',
  showing: '\u099f\u09bf \u09aa\u09a3\u09cd\u09af \u09a6\u09c7\u0996\u09be\u09a8\u09cb \u09b9\u099a\u09cd\u099b\u09c7',
  add: '\u09ac\u09cd\u09af\u09be\u0997\u09c7 \u09af\u09cb\u0997 \u0995\u09b0\u09c1\u09a8',
  none: '\u0995\u09cb\u09a8\u09cb \u09aa\u09a3\u09cd\u09af \u09aa\u09be\u0993\u09af\u09bc\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf\u0964 \u0985\u09a8\u09cd\u09af \u09a8\u09be\u09ae\u09c7 \u0996\u09c1\u0981\u099c\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964',
  closing1: '\u0986\u09aa\u09a8\u09be\u09b0 \u0995\u09c7\u09a8\u09be\u0995\u09be\u099f\u09be \u09b9\u09cb\u0995',
  closing2: '\u0986\u09b0\u0993 \u09b8\u09b9\u099c, \u0986\u09b0\u0993 \u0986\u09a8\u09a8\u09cd\u09a6\u09c7\u09b0\u0964',
  closing3: 'MS HABIB STORE \u2014 \u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u09cd\u09b0\u09a4\u09bf\u09a6\u09bf\u09a8\u09c7\u09b0 \u09aa\u099b\u09a8\u09cd\u09a6\u09c7\u09b0 \u09b8\u0999\u09cd\u0997\u09c0\u0964',
  footer: '\u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u099b\u09a8\u09cd\u09a6, \u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u0985\u0999\u09cd\u0997\u09c0\u0995\u09be\u09b0\u0964',
  rights: '\u00a9 2026 MS HABIB STORE. \u09b8\u09b0\u09cd\u09ac\u09b8\u09cd\u09ac\u09a4\u09cd\u09ac \u09b8\u0982\u09b0\u0995\u09cd\u09b7\u09bf\u09a4\u0964',
  drawer: '\u0986\u09aa\u09a8\u09be\u09b0 \u09b6\u09aa\u09bf\u0982 \u09ac\u09cd\u09af\u09be\u0997',
  total: '\u09ae\u09cb\u099f',
  checkout: '\u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u09b8\u09ae\u09cd\u09aa\u09a8\u09cd\u09a8 \u0995\u09b0\u09be\u09b0 \u09b8\u09c1\u09ac\u09bf\u09a7\u09be \u09b6\u09bf\u0997\u0997\u09bf\u09b0\u0987 \u09af\u09c1\u0995\u09cd\u09a4 \u09b9\u09ac\u09c7\u0964',
  empty: '\u0986\u09aa\u09a8\u09be\u09b0 \u09ac\u09cd\u09af\u09be\u0997 \u098f\u0996\u09a8\u09cb \u0996\u09be\u09b2\u09bf\u0964',
  catAll: '\u09b8\u09ac \u09aa\u09a3\u09cd\u09af',
  catGadgets: '\u0997\u09cd\u09af\u09be\u099c\u09c7\u099f \u0993 \u0987\u09b2\u09c7\u0995\u099f\u09cd\u09b0\u09a8\u09bf\u0995\u09cd\u09b8',
  catHome: '\u0998\u09b0 \u0993 \u099c\u09c0\u09ac\u09a8\u09af\u09be\u09aa\u09a8',
  catFashion: '\u09ab\u09cd\u09af\u09be\u09b6\u09a8 \u0993 \u09aa\u09cb\u09b6\u09be\u0995',
  catAgri: '\u0995\u09c3\u09b7\u09bf \u0993 \u09ac\u09be\u0997\u09be\u09a8',
  catFood: '\u09ae\u09be\u099b \u0993 \u0996\u09be\u09ac\u09be\u09b0',
  p1: '\u0993\u09af\u09bc\u09cd\u09af\u09be\u09b0\u09b2\u09c7\u09b8 \u09b9\u09c7\u09a1\u09ab\u09cb\u09a8',
  p2: '\u09b8\u09cd\u09ae\u09be\u09b0\u09cd\u099f \u0993\u09af\u09bc\u09be\u099a',
  p3: '\u09aa\u09cd\u09b0\u09bf\u09ae\u09bf\u09af\u09bc\u09be\u09ae \u09b9\u09cb\u09ae \u09a1\u09c7\u0995\u09b0',
  p4: '\u0995\u09cd\u09af\u09be\u099c\u09c1\u09af\u09bc\u09be\u09b2 \u099f\u09bf-\u09b6\u09be\u09b0\u09cd\u099f',
  p5: '\u0997\u09be\u09b0\u09cd\u09a1\u09c7\u09a8 \u0995\u09c7\u09af\u09bc\u09be\u09b0 \u09b8\u09c7\u099f',
  p6: '\u09a4\u09be\u099c\u09be \u09ae\u09be\u099b',
  popular: '\u099c\u09a8\u09aa\u09cd\u09b0\u09bf\u09af\u09bc',
  new: '\u09a8\u09a4\u09c1\u09a8',
  offer: '\u0985\u09ab\u09be\u09b0',
  fresh: '\u09ab\u09cd\u09b0\u09c7\u09b6'
};


const categories = [
  { id: "all", name: T.catAll, icon: "\u2726" },
  { id: "gadgets", name: T.catGadgets, icon: "\u2318" },
  { id: "home", name: T.catHome, icon: "\u2302" },
  { id: "fashion", name: T.catFashion, icon: "\u25c7" },
  { id: "agri", name: T.catAgri, icon: "\u2726" },
  { id: "food", name: T.catFood, icon: "\u25c7" },
];
const products = [
  { id: 1, name: T.p1, category: "gadgets", price: 1250, old: 1500, tag: T.popular, art: "\u{1f3a7}", tone: "lavender" },
  { id: 2, name: T.p2, category: "gadgets", price: 1890, old: 2200, tag: T.new, art: "\u{231a}", tone: "sand" },
  { id: 3, name: T.p3, category: "home", price: 950, old: 1150, tag: T.offer, art: "\u{1f3e1}", tone: "rose" },
  { id: 4, name: T.p4, category: "fashion", price: 550, old: 650, tag: T.popular, art: "\u{1f455}", tone: "blue" },
  { id: 5, name: T.p5, category: "agri", price: 750, old: 900, tag: T.new, art: "\u{1f33f}", tone: "green" },
  { id: 6, name: T.p6, category: "food", price: 380, old: 0, tag: T.fresh, art: "\u{1f41f}", tone: "ice" },
];
const money = (n) => String.fromCodePoint(0x09F3) + " " + n.toLocaleString("bn-BD");

export default function App() {
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const visibleProducts = useMemo(() => products.filter((p) =>
    (active === "all" || p.category === active) && p.name.toLowerCase().includes(search.toLowerCase())
  ), [active, search]);
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return <div className="store-shell">
    <div className="top-strip">MS HABIB STORE <span>{"\\u2022"}</span> {T.tagline}</div>
    <header className="site-header">
      <a className="brand" href="#home"><span className="brand-mark">MS<span>*</span></span><span className="brand-copy"><b>MS HABIB STORE</b><small>{T.title2}</small></span></a>
      <nav className="desktop-nav"><a href="#home">{T.home}</a><a href="#categories">{T.categories}</a><a href="#products">{T.products}</a><a href="#about">{T.about}</a></nav>
      <button className="cart-button" onClick={() => setCartOpen(true)}>{T.bag} <span>{cart.length}</span></button>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> {T.welcome}</div>
          <h1>{T.title1}<br/><em>{T.title2}</em></h1>
          <p>{T.intro}</p>
          <div className="hero-actions"><a className="gold-button" href="#products">{T.shop} <span>{String.fromCodePoint(0x2197)}</span></a><a className="text-link" href="#categories">{T.viewCats}</a></div>
          <div className="hero-trust"><span>{"\\u2713"}</span> {T.trust1} <i></i> {T.trust2} <i></i> {T.trust3}</div>
        </div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-glow"></div>
          <div className="hero-card"><div className="hero-card-top">DISCOVER MORE <span>*</span></div><div className="shopping-art">{String.fromCodePoint(0x1F6D2)}</div><strong>{T.title1}<br/>{T.title2}</strong><small>MS HABIB STORE</small></div>
          <div className="float-label label-left">? &nbsp; Gadgets</div><div className="float-label label-right">{String.fromCodePoint(0x2302)} &nbsp; Home &amp; Living</div><div className="hero-spark">*</div>
        </div><div className="hero-count">01 <span>/ 04</span></div>
      </section>
      <section className="benefits">
        <div><span className="benefit-icon">{String.fromCodePoint(0x1F69A)}</span><p><b>{T.benefit1}</b><small>{T.benefit1s}</small></p></div>
        <div><span className="benefit-icon">{String.fromCodePoint(0x2661)}</span><p><b>{T.benefit2}</b><small>{T.benefit2s}</small></p></div>
        <div><span className="benefit-icon">{String.fromCodePoint(0x2315)}</span><p><b>{T.benefit3}</b><small>{T.benefit3s}</small></p></div>
      </section>
      <section className="catalog" id="categories">
        <div className="section-kicker">EXPLORE OUR STORE</div>
        <div className="section-heading"><div><h2>{T.explore} <em>{T.allCats}</em></h2><p>{T.choose}</p></div><div className="category-count"><b>{String.fromCodePoint(0x09E6,0x09EC)}</b><small>{T.count}</small></div></div>
        <div className="category-pills">{categories.map(cat => <button key={cat.id} className={active === cat.id ? "category-pill active" : "category-pill"} onClick={() => setActive(cat.id)}><span>{cat.icon}</span>{cat.name}</button>)}</div>
        <div className="product-toolbar" id="products"><label className="search-box"><span>{String.fromCodePoint(0x2315)}</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder={T.search}/></label><span className="results-note">{visibleProducts.length}{T.showing}</span></div>
        <div className="product-grid">{visibleProducts.map((p,i) => <article className="product-card" key={p.id}>
          <div className={`product-visual ${p.tone}`}><span className="product-number">{String(i+1).padStart(2,"0")}</span><span className="product-tag">{p.tag}</span><span className="product-art">{p.art}</span></div>
          <div className="product-info"><h3>{p.name}</h3><div className="price-row"><b>{money(p.price)}</b>{p.old>0 && <del>{money(p.old)}</del>}</div><button className="add-button" onClick={() => setCart(items => [...items,p])}>{T.add}<span>{String.fromCodePoint(0xFF0B)}</span></button></div>
        </article>)}{visibleProducts.length===0 && <div className="empty-state">{T.none}</div>}</div>
      </section>
      <section className="closing-banner" id="about"><div><span className="section-kicker">SHOP WITH CONFIDENCE</span><h2>{T.closing1}<br/><em>{T.closing2}</em></h2><p>{T.closing3}</p></div><a className="gold-button" href="#products">{T.products} -></a></section>
    </main>
    <footer><div className="footer-brand">MS HABIB STORE</div><p>{T.footer}</p><small>{T.rights}</small></footer>
    {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>{T.drawer}</h2><button onClick={() => setCartOpen(false)}>{String.fromCodePoint(0x2715)}</button></div>
      {cart.length ? <><div className="cart-items">{cart.map((item,i)=><div className="cart-item" key={`${item.id}-${i}`}><span>{item.art}</span><div><b>{item.name}</b><small>{money(item.price)}</small></div></div>)}</div><div className="cart-total"><b>{T.total}</b><strong>{money(cartTotal)}</strong></div><p className="cart-note">{T.checkout}</p></> : <div className="empty-cart">{T.empty}</div>}
    </aside></div>}
  </div>;
}
