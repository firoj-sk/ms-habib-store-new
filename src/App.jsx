import React, { useMemo, useState } from 'react'

const categories = [
  { id: 'all', icon: '✦', name: 'সব পণ্য', note: 'সব ক্যাটাগরি একসাথে' },
  { id: 'electronics', icon: '⌁', name: 'গ্যাজেট ও ইলেকট্রনিক্স', note: 'স্মার্ট ডিভাইস ও অ্যাক্সেসরিজ' },
  { id: 'home', icon: '⌂', name: 'ঘর ও জীবনযাপন', note: 'ঘরের প্রয়োজনীয় সামগ্রী' },
  { id: 'fashion', icon: '◇', name: 'ফ্যাশন ও পোশাক', note: 'দৈনন্দিন স্টাইল' },
  { id: 'agri', icon: '❋', name: 'কৃষি ও বাগান', note: 'কৃষি সরঞ্জাম ও উপকরণ' },
  { id: 'fish', icon: '≈', name: 'মাছ ও খাদ্যপণ্য', note: 'খাদ্য ও প্রয়োজনীয় পণ্য' },
]

const collections = [
  { icon: '🎧', title: 'গ্যাজেট ও ইলেকট্রনিক্স', desc: 'ইয়ারবাড, হেডফোন, স্মার্ট ডিভাইস', tone: 'lavender', id: 'electronics' },
  { icon: '⌚', title: 'স্মার্ট লাইফস্টাইল', desc: 'প্রযুক্তি ও দৈনন্দিন ব্যবহার', tone: 'blue', id: 'electronics' },
  { icon: '🏡', title: 'ঘর ও জীবনযাপন', desc: 'ঘর সাজানো ও প্রয়োজনীয় সামগ্রী', tone: 'peach', id: 'home' },
  { icon: '👕', title: 'ফ্যাশন ও পোশাক', desc: 'সবার জন্য প্রয়োজনীয় পোশাক', tone: 'pink', id: 'fashion' },
  { icon: '🌿', title: 'কৃষি ও বাগান', desc: 'কৃষি সরঞ্জাম ও বাগানের পণ্য', tone: 'green', id: 'agri' },
  { icon: '🐟', title: 'মাছ ও খাদ্যপণ্য', desc: 'খাদ্য ও অন্যান্য প্রয়োজনীয় পণ্য', tone: 'aqua', id: 'fish' },
]

function App() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('all')
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const visibleCollections = useMemo(() => collections.filter(item => {
    const categoryMatch = active === 'all' || item.id === active
    const textMatch = (item.title + ' ' + item.desc).toLowerCase().includes(query.toLowerCase())
    return categoryMatch && textMatch
  }), [active, query])

  return (
    <div className="site-shell">
      <div className="announcement"><span className="announcement-dot"></span> MS HABIB STORE — আপনার কেনাকাটার নতুন ঠিকানা <span className="announcement-extra">| সারা বাংলাদেশে অর্ডারের সুবিধা</span></div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="MS HABIB STORE home">
          <span className="brand-symbol">MS<span>✦</span></span>
          <span className="brand-copy"><strong>MS HABIB STORE</strong><small>সবকিছু, আপনার হাতের কাছে</small></span>
        </a>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>হোম</a>
          <a href="#collections" onClick={() => setMenuOpen(false)}>ক্যাটাগরি</a>
          <a href="#why-us" onClick={() => setMenuOpen(false)}>আমাদের সম্পর্কে</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>যোগাযোগ</a>
        </nav>
        <div className="header-actions">
          <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="কার্ট খুলুন"><span>▢</span><b>কার্ট</b><i>০</i></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="মেনু">{menuOpen ? '✕' : '☰'}</button>
        </div>
      </header>

      <main id="home">
        <section className="hero-wrap">
          <div className="hero-copy">
            <div className="hero-kicker"><span>✦</span> স্বাগতম MS HABIB STORE-এ</div>
            <h1>আপনার পছন্দের<br/><em>সবকিছু এক জায়গায়।</em></h1>
            <p>প্রযুক্তি, ঘর-গৃহস্থালি, ফ্যাশন, কৃষি ও দৈনন্দিন প্রয়োজন—বিভিন্ন ধরনের পণ্য খুঁজে নিন সহজেই।</p>
            <div className="hero-actions">
              <a className="button-primary" href="#collections">কেনাকাটা শুরু করুন <span>↗</span></a>
              <a className="button-quiet" href="#why-us">আরও জানুন</a>
            </div>
            <div className="hero-proof"><span className="proof-icon">✓</span><span>সহজ কেনাকাটা</span><b>·</b><span>বিভিন্ন পণ্যের সমাহার</span></div>
          </div>
          <div className="hero-visual" aria-label="অনলাইন শপিংয়ের প্রতীকী চিত্র">
            <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
            <div className="visual-main-card"><div className="visual-topline"><span>DISCOVER MORE</span><span>✦</span></div><div className="visual-big-icon">🛍️</div><div className="visual-caption">এক জায়গায়<br/><strong>অনেক আয়োজন</strong></div></div>
            <div className="float-card float-left"><span>🎧</span><small>Gadgets</small></div>
            <div className="float-card float-right"><span>⌂</span><small>Home & Living</small></div>
            <div className="float-card float-bottom"><span>✧</span><small>Everyday Finds</small></div>
            <div className="visual-spark spark-one">✳</div><div className="visual-spark spark-two">✦</div>
          </div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="benefit-strip" id="why-us">
          <div className="benefit"><span className="benefit-icon">🚚</span><div><strong>ডেলিভারি সুবিধা</strong><small>অর্ডার অনুযায়ী ডেলিভারি তথ্য</small></div></div>
          <div className="benefit"><span className="benefit-icon">♡</span><div><strong>গ্রাহককে গুরুত্ব</strong><small>সহজ যোগাযোগ ও সহায়তা</small></div></div>
          <div className="benefit"><span className="benefit-icon">⌕</span><div><strong>সহজে পণ্য খুঁজুন</strong><small>ক্যাটাগরি অনুযায়ী ব্রাউজ করুন</small></div></div>
        </section>

        <section className="collection-section" id="collections">
          <div className="section-heading"><div><span className="section-eyebrow">EXPLORE OUR STORE</span><h2>আপনার প্রয়োজনের <em>সব বিভাগ</em></h2><p>পছন্দের ক্যাটাগরি বেছে নিয়ে ঘুরে দেখুন।</p></div><span className="section-count">০৬ <small>ক্যাটাগরি</small></span></div>
          <div className="category-pills">
            {categories.map(cat => <button key={cat.id} className={active === cat.id ? 'category-pill active' : 'category-pill'} onClick={() => setActive(cat.id)}><span>{cat.icon}</span>{cat.name}</button>)}
          </div>
          <div className="search-row"><div className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="কোন পণ্য বা ক্যাটাগরি খুঁজছেন?" aria-label="পণ্য খুঁজুন"/>{query && <button onClick={() => setQuery('')} aria-label="মুছুন">×</button>}</div><span className="search-hint">আপনার পছন্দের বিভাগটি বেছে নিন</span></div>
          <div className="collection-grid">
            {visibleCollections.map((item, index) => <button className="collection-card" key={item.title} onClick={() => setActive(item.id)}>
              <span className={'collection-art ' + item.tone}><span className="art-orb"></span><span className="collection-emoji">{item.icon}</span><span className="art-number">0{index + 1}</span></span>
              <span className="collection-info"><strong>{item.title}</strong><small>{item.desc}</small><span className="collection-link">বিভাগটি দেখুন <b>↗</b></span></span>
            </button>)}
            {visibleCollections.length === 0 && <div className="empty-state">কোনো বিভাগ পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজে দেখুন।</div>}
          </div>
        </section>

        <section className="wide-promo">
          <div className="promo-decoration">✳</div><div className="promo-copy"><span className="section-eyebrow">MORE THAN JUST A STORE</span><h2>নতুন কিছু খুঁজুন।<br/><em>নিজের মতো করে বেছে নিন।</em></h2><p>MS HABIB STORE-এ বিভিন্ন ধরনের পণ্য ও নতুন ক্যাটাগরি যুক্ত করার প্রস্তুতি চলছে।</p><a href="#contact" className="promo-link">আমাদের সঙ্গে যোগাযোগ করুন <span>↗</span></a></div><div className="promo-art"><span className="promo-ring"></span><span className="promo-bag">🛒</span><span className="promo-star">✦</span></div>
        </section>

        <section className="contact-section" id="contact"><div><span className="section-eyebrow">WE ARE HERE TO HELP</span><h2>কিছু জানতে চান?</h2><p>পণ্য, অর্ডার বা অন্য যেকোনো বিষয়ে আমাদের সঙ্গে যোগাযোগ করুন।</p></div><a className="button-primary" href="#home">হোমে ফিরে যান <span>↗</span></a></section>
      </main>

      <footer className="site-footer"><div className="footer-main"><a className="brand footer-brand" href="#"><span className="brand-symbol">MS<span>✦</span></span><span className="brand-copy"><strong>MS HABIB STORE</strong><small>সবকিছু, আপনার হাতের কাছে</small></span></a><p>আপনার প্রয়োজনীয় নানা পণ্যের জন্য<br/>একটি সহজ ও নির্ভরযোগ্য ঠিকানা।</p><div className="footer-links"><a href="#home">হোম</a><a href="#collections">ক্যাটাগরি</a><a href="#contact">যোগাযোগ</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MS HABIB STORE. সর্বস্বত্ব সংরক্ষিত।</span><span>আপনার কেনাকাটা, আরও সহজ।</span></div></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><strong>আপনার কার্ট</strong><button onClick={() => setCartOpen(false)}>×</button></div><div className="cart-empty"><span>🛍️</span><strong>আপনার কার্ট এখন খালি</strong><p>পণ্য নির্বাচন ও অর্ডারের সুবিধা পরবর্তী ধাপে যুক্ত করা হবে।</p><button className="button-primary" onClick={() => { setCartOpen(false); document.getElementById('collections')?.scrollIntoView({behavior:'smooth'}) }}>ক্যাটাগরি দেখুন</button></div></aside></div>}
    </div>
  )
}

export
default App
