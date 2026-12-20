import React, { useMemo, useState } from "react";

const categories = [
  { id: "all", name: "рж╕ржм ржкржгрзНржп", icon: "тЬж" },
  { id: "gadgets", name: "ржЧрзНржпрж╛ржЬрзЗржЯ ржУ ржЗрж▓рзЗржХржЯрзНрж░ржирж┐ржХрзНрж╕", icon: "тМБ" },
  { id: "home", name: "ржШрж░ ржУ ржЬрзАржмржиржпрж╛ржкржи", icon: "тМВ" },
  { id: "fashion", name: "ржлрзНржпрж╛рж╢ржи ржУ ржкрзЛрж╢рж╛ржХ", icon: "тЧЗ" },
  { id: "agri", name: "ржХрзГрж╖рж┐ ржУ ржмрж╛ржЧрж╛ржи", icon: "тЭз" },
  { id: "food", name: "ржорж╛ржЫ ржУ ржЦрж╛ржмрж╛рж░", icon: "тЧИ" },
];

const products = [
  { id: 1, name: "ржУржпрж╝рзНржпрж╛рж░рж▓рзЗрж╕ рж╣рзЗржбржлрзЛржи", category: "gadgets", price: "рз│ рзз,рзирзлрзж", old: "рз│ рзз,рзлрзжрзж", tag: "ржЬржиржкрзНрж░рж┐ржпрж╝", art: "ЁЯОз", tone: "lavender" },
  { id: 2, name: "рж╕рзНржорж╛рж░рзНржЯ ржУржпрж╝рж╛ржЪ", category: "gadgets", price: "рз│ рзз,рзорзпрзж", old: "рз│ рзи,рзирзжрзж", tag: "ржирждрзБржи", art: "тМЪ", tone: "sand" },
  { id: 3, name: "ржкрзНрж░рж┐ржорж┐ржпрж╝рж╛ржо рж╣рзЛржо ржбрзЗржХрж░", category: "home", price: "рз│ рзпрзлрзж", old: "рз│ рзз,рззрзлрзж", tag: "ржЕржлрж╛рж░", art: "ЁЯПб", tone: "rose" },
  { id: 4, name: "ржХрзНржпрж╛ржЬрзБржпрж╝рж╛рж▓ ржЯрж┐-рж╢рж╛рж░рзНржЯ", category: "fashion", price: "рз│ рзлрзлрзж", old: "рз│ рзмрзлрзж", tag: "ржЬржиржкрзНрж░рж┐ржпрж╝", art: "ЁЯСХ", tone: "blue" },
  { id: 5, name: "ржЧрж╛рж░рзНржбрзЗржи ржХрзЗржпрж╝рж╛рж░ рж╕рзЗржЯ", category: "agri", price: "рз│ рзнрзлрзж", old: "рз│ рзпрзжрзж", tag: "ржирждрзБржи", art: "ЁЯМ┐", tone: "green" },
  { id: 6, name: "рждрж╛ржЬрж╛ ржорж╛ржЫ", category: "food", price: "рз│ рзйрзорзж", old: "", tag: "ржлрзНрж░рзЗрж╢", art: "ЁЯРЯ", tone: "ice" },
];

export default function App() {
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = useMemo(() => products.filter((p) => {
    const categoryMatch = active === "all" || p.category === active;
    const searchMatch = p.name.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [active, search]);

  const addToCart = (product) => setCart((items) => [...items, product]);
  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price.replace(/[^\d]/g, "")), 0);

  return (
    <div className="store-shell">
      <div className="top-strip">MS HABIB STORE <span>тАв</span> ржЖржкржирж╛рж░ ржмрж┐рж╢рзНржмрж╕рзНржд ржЕржирж▓рж╛ржЗржи рж╢ржкрж┐ржВ ржЧржирзНрждржмрзНржп</div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="MS HABIB STORE">
          <span className="brand-mark">MS<span>тЬж</span></span>
          <span className="brand-copy"><b>MS HABIB STORE</b><small>ржПржХ ржарж┐ржХрж╛ржирж╛ржпрж╝ ржЖржкржирж╛рж░ ржкржЫржирзНржж</small></span>
        </a>
        <nav className="desktop-nav">
          <a href="#home">рж╣рзЛржо</a><a href="#categories">ржХрзНржпрж╛ржЯрж╛ржЧрж░рж┐</a><a href="#products">ржЖржорж╛ржжрзЗрж░ ржкржгрзНржп</a><a href="#about">ржЖржорж╛ржжрзЗрж░ рж╕ржорзНржкрж░рзНржХрзЗ</a>
        </nav>
        <button className="cart-button" onClick={() => setCartOpen(true)}>ржмрзНржпрж╛ржЧ <span>{cart.length}</span></button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> рж╕рзНржмрж╛ржЧрждржо MS HABIB STORE-ржП</div>
            <h1>ржкржЫржирзНржжрзЗрж░ рж╕ржмржХрж┐ржЫрзБ,<br /><em>ржПржХ ржарж┐ржХрж╛ржирж╛ржпрж╝ред</em></h1>
            <p>ржЧрзНржпрж╛ржЬрзЗржЯ, ржлрзНржпрж╛рж╢ржи, ржШрж░-рж╕ржВрж╕рж╛рж░, ржХрзГрж╖рж┐ ржУ ржжрзИржиржирзНржжрж┐ржи ржкрзНрж░ржпрж╝рзЛржЬржитАФржмрзЗржЫрзЗ ржирж┐ржи ржЖржкржирж╛рж░ ржкржЫржирзНржжрзЗрж░ ржкржгрзНржп, ржирж┐рж╢рзНржЪрж┐ржирзНрждрзЗред</p>
            <div className="hero-actions"><a className="gold-button" href="#products">ржПржЦржиржЗ ржХрзЗржирж╛ржХрж╛ржЯрж╛ ржХрж░рзБржи <span>тЖЧ</span></a><a className="text-link" href="#categories">ржмрж┐ржнрж╛ржЧ ржжрзЗржЦрзБржи</a></div>
            <div className="hero-trust"><span>тЬУ</span> рж╕рж╣ржЬ ржЕрж░рзНржбрж╛рж░ <i></i> ржирж┐рж░рж╛ржкржж ржХрзЗржирж╛ржХрж╛ржЯрж╛ <i></i> ржирж┐рж░рзНржнрж░ржпрзЛржЧрзНржп рж╕рзЗржмрж╛</div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="hero-glow"></div>
            <div className="hero-card"><div className="hero-card-top">DISCOVER MORE <span>тЬж</span></div><div className="shopping-art">ЁЯЫНя╕П</div><strong>ржЖржкржирж╛рж░ ржкржЫржирзНржжрзЗрж░<br />ржирждрзБржи ржарж┐ржХрж╛ржирж╛</strong><small>MS HABIB STORE</small></div>
            <div className="float-label label-left">тЬз &nbsp; Gadgets</div><div className="float-label label-right">тМВ &nbsp; Home & Living</div>
            <div className="hero-spark">тЬж</div>
          </div>
          <div className="hero-count">01 <span>/ 04</span></div>
        </section>

        <section className="benefits">
          <div><span className="benefit-icon">ЁЯЪЪ</span><p><b>ржбрзЗрж▓рж┐ржнрж╛рж░рж┐ рж╕рзБржмрж┐ржзрж╛</b><small>рж╕рзБржмрж┐ржзрж╛ржЬржиржХ ржбрзЗрж▓рж┐ржнрж╛рж░рж┐ рж╕рзЗржмрж╛</small></p></div>
          <div><span className="benefit-icon">тЩб</span><p><b>ржЧрзНрж░рж╛рж╣ржХрзЗрж░ ржЖрж╕рзНржерж╛</b><small>рж╕ржирзНрждрзБрж╖рзНржЯрж┐ржЗ ржЖржорж╛ржжрзЗрж░ ржЕржЧрзНрж░рж╛ржзрж┐ржХрж╛рж░</small></p></div>
          <div><span className="benefit-icon">тМХ</span><p><b>рж╕рж╣ржЬ ржкржгрзНржп ржЦрзБржБржЬрзБржи</b><small>ржкржЫржирзНржжрзЗрж░ ржкржгрзНржп рж╕рж╣ржЬрзЗ ржмрзЗржЫрзЗ ржирж┐ржи</small></p></div>
        </section>

        <section className="catalog" id="categories">
          <div className="section-kicker">EXPLORE OUR STORE</div>
          <div className="section-heading"><div><h2>ржЖржкржирж╛рж░ ржкрзНрж░ржпрж╝рзЛржЬржирзЗрж░ <em>рж╕ржм ржмрж┐ржнрж╛ржЧ</em></h2><p>ржкржЫржирзНржжрзЗрж░ ржХрзНржпрж╛ржЯрж╛ржЧрж░рж┐ ржмрзЗржЫрзЗ ржирж┐ржпрж╝рзЗ ржХрзЗржирж╛ржХрж╛ржЯрж╛ рж╢рзБрж░рзБ ржХрж░рзБржиред</p></div><div className="category-count"><b>рзжрзм</b><small>ржХрзНржпрж╛ржЯрж╛ржЧрж░рж┐</small></div></div>
          <div className="category-pills">
            {categories.map((cat) => <button key={cat.id} className={active === cat.id ? "category-pill active" : "category-pill"} onClick={() => setActive(cat.id)}><span>{cat.icon}</span>{cat.name}</button>)}
          </div>
          <div className="product-toolbar" id="products"><label className="search-box"><span>тМХ</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ржкржгрзНржпрзЗрж░ ржирж╛ржо ржмрж╛ ржХрзНржпрж╛ржЯрж╛ржЧрж░рж┐ ржЦрзБржБржЬрзБржи..." /></label><span className="results-note">{visibleProducts.length}ржЯрж┐ ржкржгрзНржп ржжрзЗржЦрж╛ржирзЛ рж╣ржЪрзНржЫрзЗ</span></div>
          <div className="product-grid">
            {visibleProducts.map((product, index) => <article className="product-card" key={product.id}>
              <div className={`product-visual ${product.tone}`}><span className="product-number">{String(index + 1).padStart(2, "0")}</span><span className="product-tag">{product.tag}</span><span className="product-art">{product.art}</span></div>
              <div className="product-info"><h3>{product.name}</h3><div className="price-row"><b>{product.price}</b>{product.old && <del>{product.old}</del>}</div><button className="add-button" onClick={() => addToCart(product)}>ржмрзНржпрж╛ржЧрзЗ ржпрзЛржЧ ржХрж░рзБржи <span>я╝Л</span></button></div>
            </article>)}
            {visibleProducts.length === 0 && <div className="empty-state">ржХрзЛржирзЛ ржкржгрзНржп ржкрж╛ржУржпрж╝рж╛ ржпрж╛ржпрж╝ржирж┐ред ржЕржирзНржп ржирж╛ржорзЗ ржЦрзБржБржЬрзЗ ржжрзЗржЦрзБржиред</div>}
          </div>
        </section>

        <section className="closing-banner" id="about"><div><span className="section-kicker">SHOP WITH CONFIDENCE</span><h2>ржЖржкржирж╛рж░ ржХрзЗржирж╛ржХрж╛ржЯрж╛ рж╣рзЛржХ<br /><em>ржЖрж░ржУ рж╕рж╣ржЬ, ржЖрж░ржУ ржЖржиржирзНржжрзЗрж░ред</em></h2><p>MS HABIB STORE тАФ ржЖржкржирж╛рж░ ржкрзНрж░рждрж┐ржжрж┐ржирзЗрж░ ржкржЫржирзНржжрзЗрж░ рж╕ржЩрзНржЧрзАред</p></div><a className="gold-button" href="#products">ржкржгрзНржп ржжрзЗржЦрзБржи тЖЧ</a></section>
      </main>
      <footer><div className="footer-brand">MS HABIB STORE</div><p>ржЖржкржирж╛рж░ ржкржЫржирзНржж, ржЖржорж╛ржжрзЗрж░ ржЕржЩрзНржЧрзАржХрж╛рж░ред</p><small>┬й 2026 MS HABIB STORE. рж╕рж░рзНржмрж╕рзНржмрждрзНржм рж╕ржВрж░ржХрзНрж╖рж┐рждред</small></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}><div className="drawer-head"><h2>ржЖржкржирж╛рж░ рж╢ржкрж┐ржВ ржмрзНржпрж╛ржЧ</h2><button onClick={() => setCartOpen(false)}>тЬХ</button></div>{cart.length ? <><div className="cart-items">{cart.map((item, i) => <div className="cart-item" key={`${item.id}-${i}`}><span>{item.art}</span><div><b>{item.name}</b><small>{item.price}</small></div></div>)}</div><div className="cart-total"><b>ржорзЛржЯ</b><strong>рз│ {cartTotal.toLocaleString("bn-BD")}</strong></div><p className="cart-note">ржЕрж░рзНржбрж╛рж░ рж╕ржорзНржкржирзНржи ржХрж░рж╛рж░ рж╕рзБржмрж┐ржзрж╛ рж╢рж┐ржЧржЧрж┐рж░ржЗ ржпрзБржХрзНржд рж╣ржмрзЗред</p></> : <div className="empty-cart">ржЖржкржирж╛рж░ ржмрзНржпрж╛ржЧ ржПржЦржирзЛ ржЦрж╛рж▓рж┐ред</div>}</aside></div>}
    </div>
  );
}
