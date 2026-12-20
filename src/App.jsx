import React from 'react'

const categories = [
  ['🌱', 'কৃষি পণ্য', 'বীজ, সার ও কৃষি সরঞ্জাম'],
  ['🐟', 'মাছ ও সামুদ্রিক পণ্য', 'তাজা মাছ ও প্রয়োজনীয় পণ্য'],
  ['📱', 'গ্যাজেট ও ইলেকট্রনিক্স', 'দৈনন্দিন প্রযুক্তিপণ্য'],
  ['👕', 'পোশাক', 'সবার জন্য প্রয়োজনীয় পোশাক'],
  ['🛒', ' grocery ও খাবার', 'নিত্যপ্রয়োজনীয় পণ্য'],
  ['🏠', 'ঘর ও生活', 'বাড়ির প্রয়োজনীয় সামগ্রী'],
]

function App() {
  return (
    <div>
      <div className="topbar">সারা বাংলাদেশে পণ্য অর্ডারের সুবিধা</div>
      <header className="header">
        <a className="brand" href="#"><span className="brand-mark">MS</span><span>MS HABIB STORE<small>আপনার প্রয়োজন, এক জায়গায়</small></span></a>
        <a className="contact" href="https://wa.me/" target="_blank" rel="noreferrer">যোগাযোগ</a>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">স্বাগতম MS HABIB STORE-এ</span>
            <h1>আপনার প্রয়োজনীয়<br/><em>সবকিছু এক জায়গায়</em></h1>
            <p>কৃষি পণ্য থেকে শুরু করে গ্যাজেট, পোশাক ও দৈনন্দিন প্রয়োজনীয় পণ্য—সবকিছুর জন্য আমাদের সঙ্গে থাকুন।</p>
            <a className="primary" href="#categories">পণ্য দেখুন <span>→</span></a>
          </div>
          <div className="hero-art" aria-label="অনলাইন শপিং">
            <div className="sun"></div><div className="bag">🛍️</div><div className="leaf leaf-one">🌿</div><div className="leaf leaf-two">🌱</div>
            <div className="art-label">বিশ্বস্ত কেনাকাটা</div>
          </div>
        </section>
        <section className="features">
          <div><b>🚚</b><span>সারা দেশে ডেলিভারি</span></div>
          <div><b>💳</b><span>ক্যাশ অন ডেলিভারি</span></div>
          <div><b>🤝</b><span>গ্রাহক সেবায় যত্নশীল</span></div>
        </section>
        <section className="categories" id="categories">
          <div className="section-head"><div><span className="eyebrow">আমাদের সংগ্রহ</span><h2>ক্যাটাগরি অনুযায়ী পণ্য</h2></div><span className="hint">আরও ক্যাটাগরি যুক্ত হবে</span></div>
          <div className="grid">{categories.map(([icon, name, desc]) => <article className="category" key={name}><div className="cat-icon">{icon}</div><h3>{name}</h3><p>{desc}</p><span className="arrow">→</span></article>)}</div>
        </section>
        <section className="notice"><div><span className="eyebrow">MS HABIB STORE</span><h2>নতুন পণ্য ও অফার আসছে</h2><p>আমাদের অনলাইন স্টোরের কাজ চলছে। শিগগিরই পণ্য, দাম ও অর্ডারের সুবিধা যুক্ত হবে।</p></div><span className="notice-icon">✨</span></section>
      </main>
      <footer><strong>MS HABIB STORE</strong><span>© {new Date().getFullYear()} MS HABIB STORE. সর্বস্বত্ব সংরক্ষিত।</span></footer>
    </div>
  )
}

export default App
