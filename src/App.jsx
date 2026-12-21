import React, { useEffect, useMemo, useRef, useState } from "react";
import { currentAdmin, signInAdmin, signOutAdmin, getAdminDashboard, getAdminSupportMessages, sendCustomerMessage, getStoreCatalog, createCustomerOrder, updateOrderStatus, replyToSupportMessage, uploadSupportChatImage, getCustomerChatMessages, subscribeAdminSupportMessages, getTrackingSettings, saveTrackingSettings, createStoreProduct, updateStoreProduct, deleteStoreProduct, createLandingPage, updateLandingPage, deleteLandingPage, getPublishedLandingPages, getPublishedLandingPage, updateCourierDetails, bookSteadfastOrder, reviewStoreChangeRequest, isOwnerAccount, isModeratorAccount, canManageStoreAccount, isStaffAccount, getStoreStaff, inviteStoreStaff, setStoreStaffActive, uploadStoreProductImage, askAdminAI, askCustomerChatAI, createNegotiatedOrder, generateAdVoice } from "./lib/storeApi.js";
import { installTrackingPixels, trackStoreEvent } from "./lib/pixels.js";
import { createProductAdVideo } from "./lib/adVideo.js";
const T = {
  tagline: '\u0986\u09aa\u09a8\u09be\u09b0 \u09ac\u09bf\u09b6\u09cd\u09ac\u09b8\u09cd\u09a4 \u0985\u09a8\u09b2\u09be\u0987\u09a8 \u09b6\u09aa\u09bf\u0982 \u0997\u09a8\u09cd\u09a4\u09ac\u09cd\u09af',
  home: '\u09b9\u09cb\u09ae',
  categories: '\u0995\u09cd\u09af\u09be\u099f\u09be\u0997\u09b0\u09bf',
  products: '\u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u09aa\u09a3\u09cd\u09af',
  about: '\u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u09b8\u09ae\u09cd\u09aa\u09b0\u09cd\u0995\u09c7',
  bag: 'Cart',
  welcome: '\u09b8\u09cd\u09ac\u09be\u0997\u09a4\u09ae MS HABIB STORE-\u098f',
  title1: '\u09aa\u099b\u09a8\u09cd\u09a6\u09c7\u09b0 \u09b8\u09ac\u0995\u09bf\u099b\u09c1,',
  title2: '\u098f\u0995 \u09a0\u09bf\u0995\u09be\u09a8\u09be\u09af\u09bc\u0964',
  intro: '\u0997\u09cd\u09af\u09be\u099c\u09c7\u099f, \u09ab\u09cd\u09af\u09be\u09b6\u09a8, \u0995\u09c3\u09b7\u09bf \u0993 \u09a6\u09c8\u09a8\u09a8\u09cd\u09a6\u09bf\u09a8 \u09aa\u09a3\u09cd\u09af\u2014\u09b8\u09ac \u098f\u0995 \u099c\u09be\u09af\u09bc\u0997\u09be\u09af\u0964',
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
  drawer: 'Your Cart',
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
  { id: "all", name: T.catAll, icon: "🛍️" },
  { id: "gadgets", dbId: "b5fb92a2-60c8-4a85-91cb-03d7fdfd2999", name: T.catGadgets, icon: "🎧" },
  { id: "home", dbId: "67cbe1b6-bc30-46af-a3fd-8efb914945cb", name: T.catHome, icon: "🏠" },
  { id: "fashion", dbId: "b763ff7a-cdd6-4cfb-9afc-192e0c3fa3e5", name: T.catFashion, icon: "👕" },
  { id: "agri", dbId: "842629ef-9158-45fc-bc77-aa9751984ab4", name: T.catAgri, icon: "🌱" },
  { id: "food", dbId: "d0019ea9-f80c-46b2-ba34-2b65f92217c9", name: T.catFood, icon: "🐟" },
  { id: "game-topup", dbId: "a4e341f9-62be-4447-9511-bb664b7519c2", name: "গেম ডায়মন্ড ও টপ-আপ", icon: "💎" },
  { id: "gift-cards", dbId: "2d9b5d60-4a9d-4996-b17d-ff7064952a5c", name: "গিফট কার্ড", icon: "🎁" },
  { id: "netflix-subscriptions", dbId: "ba4f8177-1a25-4e1a-82c6-0f31e54f09aa", name: "Netflix সাবস্ক্রিপশন", icon: "N", brand: "netflix" },
  { id: "youtube-premium", dbId: "3de353e5-d7db-41d2-bdf7-1d4fa8ad7ad3", name: "YouTube Premium", icon: "▶", brand: "youtube" },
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
const orderSummary = (notes) => { try { return JSON.parse(notes || "[]").map(item => `${item.product_name} × ${item.quantity}`).join(" · "); } catch { return notes || ""; } };

function LandingSalesPage({ page, catalogProducts, onOrder, money }) {
 const content=page.content||{}; const snapshot=content.product||{};
 const liveProduct=catalogProducts.find(p=>p.dbId===snapshot.id||p.id===snapshot.id);
 const product=liveProduct||(snapshot.id?{...snapshot,dbId:snapshot.id,name:snapshot.name||content.product_name,price:Number(snapshot.price||0),old:Number(snapshot.regular_price||0)>Number(snapshot.price||0)?Number(snapshot.regular_price):0,product_type:snapshot.product_type||"physical",image_urls:snapshot.image_urls||[]}:null);
 const images=product?(product.image_urls?.length?product.image_urls:(product.image_url?[product.image_url]:[])):[];
 const benefits=Array.isArray(content.benefits)?content.benefits:[];
 const whyItems=Array.isArray(content.why_buy)&&content.why_buy.length?content.why_buy:benefits;
 const steps=Array.isArray(content.order_steps)&&content.order_steps.length?content.order_steps:["ফর্ম পূরণ করুন — নাম, মোবাইল ও ঠিকানা দিন","কনফার্মেশন — আমরা কল করে নিশ্চিত করব","পণ্য গ্রহণ করুন — ডেলিভারি সম্পন্ন করুন"];
 const [activeImage,setActiveImage]=useState(0);
 const order=()=>product&&onOrder(product);
 const regular=Number(product?.old||0), price=Number(product?.price||0);
 return <div className="sales-page sales-video-layout">
  <section className="sales-product-intro">
   <div className="sales-gallery">
    {images.length?<><img className="sales-main-image" src={images[Math.min(activeImage,images.length-1)]} alt={product?.name||page.title}/>{images.length>1&&<div className="sales-thumbs">{images.map((url,i)=><button type="button" key={url+i} className={i===activeImage?"active":""} onClick={()=>setActiveImage(i)}><img src={url} alt={`পণ্যের ছবি ${i+1}`}/></button>)}</div>}</>:<div className="sales-image-empty">🛍️<small>পণ্যের ছবি শিগগির যোগ হবে</small></div>}
   </div>
   <div className="sales-intro-copy">
    <span className="sales-discount-pill">♨ {content.offer_label||"বিশেষ অফার"}</span>
    <h1>{page.title}</h1>
    {content.subtitle&&<h2>{content.subtitle}</h2>}
    {content.description&&<p className="sales-description">{content.description}</p>}
    {benefits.length>0&&<ul className="sales-benefits">{benefits.slice(0,5).map((item,i)=><li key={i}><b>✓</b><span>{item}</span></li>)}</ul>}
    {product&&<><div className="sales-price-line"><strong>{money(price)}</strong>{regular>price&&<del>{money(regular)}</del>}</div><button className="sales-main-order" onClick={order}>{content.cta_text||"অর্ডার করুন"}</button><div className="sales-delivery-points"><span>♧ হোম ডেলিভারি</span><span>▣ ক্যাশ অন ডেলিভারি</span></div></>}
   </div>
  </section>
  {whyItems.length>0&&<section className="sales-why sales-video-why"><div className="sales-section-heading"><span>WHY CHOOSE THIS PRODUCT</span><h2>{content.why_title||"কেন এই পণ্যটি বেছে নেবেন?"}</h2><p>{content.why_description||"পণ্যের গুরুত্বপূর্ণ সুবিধাগুলো জেনে নিন।"}</p></div><div className="sales-why-grid">{whyItems.slice(0,5).map((item,i)=><article key={i}><b>✓</b><p>{item}</p></article>)}</div></section>}
  <section className="sales-steps sales-video-steps"><div className="sales-section-heading"><span>ORDER PROCESS</span><h2>☼ অর্ডার করবেন যেভাবে</h2></div><div className="sales-step-grid">{steps.slice(0,4).map((item,i)=><article key={i}><b>{i+1}</b><div><strong>{["ফর্ম পূরণ করুন","কনফার্মেশন","ডেলিভারি"][i]||"অর্ডার সম্পন্ন"}</strong><p>{item}</p></div></article>)}</div></section>
  {product&&<section className="sales-last-cta"><h2>পণ্যটি অর্ডার করতে চান?</h2><p>এখনই অর্ডার করুন।</p><button onClick={order}>{content.cta_text||"অর্ডার করুন"} →</button></section>}
  <div className="sales-sticky"><div><b>{product?.name||page.title}</b><small>{regular>price&&<del>{money(regular)} </del>}{product?money(price):""}</small></div>{product&&<button onClick={order}>🛒 অর্ডার করুন</button>}</div>
 </div>;
}

export default function App() {
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState(new URLSearchParams(window.location.search).get("admin") === "1" ? "admin" : new URLSearchParams(window.location.search).has("page") ? "landing-detail" : "");
  const [adminUser, setAdminUser] = useState(currentAdmin());
  const [adminData, setAdminData] = useState({ orders: [], messages: [], products: [], landingPages: [], requests: [] });
  const [supportUnreadIds, setSupportUnreadIds] = useState([]);
  const [adminQuickMenuOpen, setAdminQuickMenuOpen] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState(() => typeof window !== "undefined" && "Notification" in window ? Notification.permission : "unsupported");
  const seenSupportRealtimeIds = useRef(new Set());
  const [adminError, setAdminError] = useState("");
  const [adminBusy, setAdminBusy] = useState(false);
  const [customerLookupPhone, setCustomerLookupPhone] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiActionPlan, setAiActionPlan] = useState(null);
  const [aiActionBusy, setAiActionBusy] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [supportName, setSupportName] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [supportStatus, setSupportStatus] = useState("");
  const [supportBusy, setSupportBusy] = useState(false);
  const [bargainProductId, setBargainProductId] = useState("");
  const [bargainHistory, setBargainHistory] = useState([]);
  const [bargainOffer, setBargainOffer] = useState(null);
  const [bargainAddress, setBargainAddress] = useState("");
  const [bargainDigitalInfo, setBargainDigitalInfo] = useState("");
  const [bargainBusy, setBargainBusy] = useState(false);
  const [catalogProducts, setCatalogProducts] = useState(products);
  const [catalogLive, setCatalogLive] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [orderStatus, setOrderStatus] = useState("");
  const [orderBusy, setOrderBusy] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [adminActionStatus, setAdminActionStatus] = useState("");
  const [courierBusyId, setCourierBusyId] = useState("");
  const [tracking, setTracking] = useState({ google_tag_id: "", meta_pixel_id: "", tiktok_pixel_id: "" });
  const [trackingStatus, setTrackingStatus] = useState("");
  const [newProduct, setNewProduct] = useState({ name: "", category_id: categories[1].dbId, price: "", compare_at_price: "", stock_quantity: "0", image_url: "", description: "", product_type: "physical", delivery_method: "manual", delivery_note: "", requires_player_id: false });
  const [editingProductId, setEditingProductId] = useState("");
  const [editProductDraft, setEditProductDraft] = useState({ name:"", category_id:"", price:"", compare_at_price:"", stock_quantity:"0", description:"", image_url:"", product_type:"physical", delivery_method:"manual", delivery_note:"", requires_player_id:false, image_urls:[] });
  const [digitalCustomerInfo, setDigitalCustomerInfo] = useState("");
  const [productImageFiles, setProductImageFiles] = useState([]);
  const [productImagePreviews, setProductImagePreviews] = useState([]);
  const [selectedProductImages, setSelectedProductImages] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productOrderQuantity, setProductOrderQuantity] = useState(1);
  const [productOrderStatus, setProductOrderStatus] = useState("");
  const [supportProductImageUrl, setSupportProductImageUrl] = useState("");
  const [productStatus, setProductStatus] = useState("");
  const [productBusy, setProductBusy] = useState(false);
  const [newLanding, setNewLanding] = useState({ title: "", slug: "", content: "", is_published: false });
  const [landingAiPrompt, setLandingAiPrompt] = useState("");
  const [editingLandingId, setEditingLandingId] = useState(null);
  const [landingPreviewOpen, setLandingPreviewOpen] = useState(false);
  const [landingAiBusy, setLandingAiBusy] = useState(false);
  const [landingAiDraft, setLandingAiDraft] = useState(null);
  const [landingProductId, setLandingProductId] = useState("");
  const [landingStatus, setLandingStatus] = useState("");
  const [landingBusy, setLandingBusy] = useState(false);
  const [publicLandingPages, setPublicLandingPages] = useState([]);
  const [activeLandingPage, setActiveLandingPage] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [customerChatImage, setCustomerChatImage] = useState(null);
  const [staffChatImages, setStaffChatImages] = useState({});
  const [customerChatMessages, setCustomerChatMessages] = useState([]);
  const [customerAiReplies, setCustomerAiReplies] = useState([]);
  const [chatToken] = useState(() => { let token = localStorage.getItem("mhs_support_chat_token"); if (!token) { token = crypto.randomUUID(); localStorage.setItem("mhs_support_chat_token", token); } return token; });
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffRole, setStaffRole] = useState("worker");
  const [staffList, setStaffList] = useState([]);
  const [staffStatus, setStaffStatus] = useState("");
  const [adForm, setAdForm] = useState({ title: "", description: "", regularPrice: "", offerPrice: "", duration: "10", images: [] });
  const [adImagePreviews, setAdImagePreviews] = useState([]);
  const [adScript, setAdScript] = useState("");
  const [adGeneratedVoice, setAdGeneratedVoice] = useState(null);
  const [adVoiceUrl, setAdVoiceUrl] = useState("");
  const [adBusy, setAdBusy] = useState(false);
  const [adProgress, setAdProgress] = useState(0);
  const [adStatus, setAdStatus] = useState("");
  const [adVideoUrl, setAdVideoUrl] = useState("");
  const [adVideoType, setAdVideoType] = useState("webm");
  useEffect(() => {
    if (panel !== "support" || !supportPhone.trim()) return;
    let active = true;
    const loadChat = () => getCustomerChatMessages(chatToken, supportPhone).then(rows => { if (active) setCustomerChatMessages(rows); }).catch(() => {});
    loadChat();
    const timer = window.setInterval(loadChat, 7000);
    return () => { active = false; window.clearInterval(timer); };
  }, [panel, supportPhone, chatToken]);

  useEffect(() => {
    if (panel !== "admin" || !adminUser) return;
    let active = true;
    let unsubscribe = null;
    subscribeAdminSupportMessages((row) => {
      if (!active || !row?.id || seenSupportRealtimeIds.current.has(row.id)) return;
      seenSupportRealtimeIds.current.add(row.id);
      setAdminData(current => current.messages.some(item => item.id === row.id) ? current : ({ ...current, messages: [row, ...current.messages] }));
      setSupportUnreadIds(current => current.includes(row.id) ? current : [...current, row.id]);
      if ("Notification" in window && Notification.permission === "granted") {
        const notice = new Notification("MS HABIB STORE · নতুন কাস্টমার মেসেজ", {
          body: (row.customer_name || "কাস্টমার") + " (" + (row.customer_phone || "") + "): " + (row.message || "ছবি পাঠিয়েছেন"),
          tag: "support-" + row.id,
          icon: "/favicon.ico"
        });
        notice.onclick = () => { window.focus(); document.getElementById("admin-support-inbox")?.scrollIntoView({ behavior: "smooth", block: "start" }); notice.close(); };
      }
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const oscillator = ctx.createOscillator();
          const gain = ctx.createGain();
          oscillator.connect(gain); gain.connect(ctx.destination);
          oscillator.frequency.value = 880; gain.gain.setValueAtTime(0.0001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
          oscillator.start(); oscillator.stop(ctx.currentTime + 0.23);
          oscillator.onended = () => ctx.close();
        }
      } catch {}
    }).then(stop => { if (active) unsubscribe = stop; else stop?.(); }).catch(error => console.warn("Support realtime connection failed", error));
    return () => { active = false; unsubscribe?.(); };
  }, [panel, adminUser]);
  
  useEffect(() => {
    if (panel !== "admin" || !adminUser) return;
    let active = true;
    let timer;
    const refreshAdminChat = async () => {
      try {
        const rows = await getAdminSupportMessages();
        if (active) setAdminData(current => ({ ...current, messages: rows }));
      } catch {}
      if (active) timer = window.setTimeout(refreshAdminChat, 7000);
    };
    refreshAdminChat();
    return () => { active = false; window.clearTimeout(timer); };
  }, [panel, adminUser]);

  // Keep the admin workspace data fresh without reloading the page.
  useEffect(() => {
    if (panel !== "admin" || !adminUser) return;
    let active = true;
    let dashboardTimer;
    let catalogTimer;
    let dashboardBusy = false;
    let catalogBusy = false;
    const refreshDashboard = async () => {
      if (dashboardBusy) return;
      dashboardBusy = true;
      try {
        const fresh = await getAdminDashboard();
        if (active) setAdminData(fresh);
      } catch (error) {
        console.warn("Admin background refresh failed", error);
      } finally {
        dashboardBusy = false;
        if (active) dashboardTimer = window.setTimeout(refreshDashboard, 15000);
      }
    };
    const refreshCatalog = async () => {
      if (catalogBusy) return;
      catalogBusy = true;
      try {
        const { products: rows } = await getStoreCatalog();
        if (active && Array.isArray(rows)) {
          const tones = ["lavender", "sand", "rose", "blue", "green", "ice"];
          setCatalogProducts(rows.map((p, i) => ({ id:p.id, dbId:p.id, name:p.name, description:p.description, category:({"home-living":"home", agriculture:"agri", "fish-food":"food"}[p.store_categories?.slug] || p.store_categories?.slug || "all"), product_type:p.product_type || "physical", price:Number(p.price), old:Number(p.compare_at_price || 0) > Number(p.price) ? Number(p.compare_at_price) : 0, tag:p.product_type === "digital" ? "ডিজিটাল" : "পণ্য", art:"🛍️", tone:tones[i % tones.length], image_url:p.image_url, image_urls:Array.isArray(p.image_urls) ? p.image_urls : (p.image_url ? [p.image_url] : []) })));
          setCatalogLive(true);
        }
      } catch (error) {
        console.warn("Product background refresh failed", error);
      } finally {
        catalogBusy = false;
        if (active) catalogTimer = window.setTimeout(refreshCatalog, 30000);
      }
    };
    refreshDashboard();
    refreshCatalog();
    return () => {
      active = false;
      window.clearTimeout(dashboardTimer);
      window.clearTimeout(catalogTimer);
    };
  }, [panel, adminUser]);

  useEffect(() => {
    getStoreCatalog().then(({ products: rows }) => {
      if (rows?.length) {
        const tones = ["lavender", "sand", "rose", "blue", "green", "ice"];
        setCatalogProducts(rows.map((p, i) => ({ id: p.id, dbId: p.id, name: p.name, description: p.description, category: ({ "home-living": "home", agriculture: "agri", "fish-food": "food" }[p.store_categories?.slug] || p.store_categories?.slug || "all"), product_type: p.product_type || "physical", price: Number(p.price), old: Number(p.compare_at_price || 0) > Number(p.price) ? Number(p.compare_at_price) : 0, tag: p.product_type === "digital" ? "ডিজিটাল" : "পণ্য", art: "🛍️", tone: tones[i % tones.length], image_url: p.image_url, image_urls: Array.isArray(p.image_urls) ? p.image_urls : (p.image_url ? [p.image_url] : []) })));
      } else { setCatalogProducts([]); }
      setCatalogLive(true);
    }).catch(() => setCatalogLive(false));
    if (currentAdmin()) { getAdminDashboard().then(setAdminData).catch(() => {}); if (currentAdmin()?.id === "6dcd255d-7e51-426f-ac54-337ff27d5aa5" || currentAdmin()?.app_metadata?.store_role === "moderator") getStoreStaff().then(setStaffList).catch(() => {}); }
    getTrackingSettings().then(settings => { setTracking(settings); installTrackingPixels(settings); trackStoreEvent("PageView", { page_path: window.location.pathname + window.location.search }); }).catch(() => {});
    getPublishedLandingPages().then(setPublicLandingPages).catch(() => {});
    const landingSlug = new URLSearchParams(window.location.search).get("page");
    if (landingSlug) getPublishedLandingPage(landingSlug).then(setActiveLandingPage).catch(() => {});
  }, []);
  useEffect(() => { trackStoreEvent("PageView", { page_path: window.location.pathname + window.location.search }); }, [panel]);
  const visibleProducts = useMemo(() => catalogProducts.filter((p) =>
    (active === "all" || p.category === active) && p.name.toLowerCase().includes(search.toLowerCase())
  ), [active, search, catalogProducts]);
  const specialOfferProducts = useMemo(() => catalogProducts.filter(p => Number(p.old || p.compare_at_price || 0) > Number(p.price || 0)), [catalogProducts]);
  const [specialOfferIndex, setSpecialOfferIndex] = useState(0);
  useEffect(() => {
    if (specialOfferProducts.length < 2) { setSpecialOfferIndex(0); return; }
    const timer = window.setInterval(() => setSpecialOfferIndex(index => (index + 1) % specialOfferProducts.length), 4200);
    return () => window.clearInterval(timer);
  }, [specialOfferProducts.length]);
  useEffect(() => { if (specialOfferIndex >= specialOfferProducts.length) setSpecialOfferIndex(0); }, [specialOfferIndex, specialOfferProducts.length]);
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const openPanel = (name) => { setPanel(name); setMenuOpen(false); window.scrollTo({top:0,behavior:"smooth"}); };
  const sendMessage = async (e) => { e.preventDefault(); if (!supportName.trim() || !supportPhone.trim() || (!message.trim() && !customerChatImage)) { setSupportStatus("নাম, ফোন এবং মেসেজ অথবা ছবি দিন।"); return; } if (bargainProductId && message.trim()) {
 const product = catalogProducts.find(p => p.id === bargainProductId);
 if (!product) { setSupportStatus("পণ্যটি পাওয়া যায়নি।"); return; }
 const regularPrice = Number(product.old || product.compare_at_price || 0);
 const currentPrice = Number(product.price || 0);
 if (regularPrice > currentPrice) {
  const previousOfferRefusal = bargainHistory.some(row => row.role === "assistant" && /বিশেষ অফারমূল্যে/.test(row.text || ""));
  const question = message.trim();
  if (previousOfferRefusal) {
   const reply = "আপনার অনুরোধটি এডমিন প্যানেলে পাঠিয়ে দেওয়া হয়েছে। আমাদের একজন এজেন্ট দ্রুত আপনার সঙ্গে যোগাযোগ করবেন এবং বিষয়টি নিয়ে কথা বলবেন।";
   setBargainBusy(true); setSupportStatus("");
   try {
    await sendCustomerMessage({ name:supportName || "কাস্টমার", phone:supportPhone || "", message:"বিশেষ অফারের পণ্যে অতিরিক্ত ছাড়ের অনুরোধ। পণ্য: " + product.name + "। বর্তমান অফার মূল্য: " + currentPrice + " টাকা। কাস্টমারের অনুরোধ: " + question, chat_token:chatToken });
    setBargainHistory(rows => [...rows, { role:"user", text:question }, { role:"assistant", text:reply }]);
    setCustomerAiReplies(rows => [...rows, { id:crypto.randomUUID(), answer:reply }]);
    setMessage("");
    setSupportStatus(reply);
    setCustomerChatMessages(await getCustomerChatMessages(chatToken, supportPhone));
   } catch (err) { setSupportStatus("আপনার অনুরোধটি পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"); }
   finally { setBargainBusy(false); }
   return;
  }
  const reply = "এটি আমাদের বিশেষ অফারমূল্যে দেওয়া হচ্ছে। এই পণ্যের দামে আর কোনো ছাড় বা দামাদামির সুযোগ নেই। অফার মূল্যেই অর্ডার করতে পারবেন।";
  setBargainHistory(rows => [...rows, { role:"user", text:question }, { role:"assistant", text:reply }]);
  setBargainOffer(null);
  setCustomerAiReplies(rows => [...rows, { id:crypto.randomUUID(), answer:reply }]);
  setMessage("");
  setSupportStatus(reply);
  return;
 }
 setBargainBusy(true); setSupportStatus("");
 const question = message.trim();
 try {
  const previousPrice = bargainOffer?.product?.id === product.id ? Number(bargainOffer.price) : currentPrice;
  const ai = await askCustomerChatAI(question, { product, history: bargainHistory, previous_offer_price:previousPrice });
  if (ai.special_offer) {
   setBargainOffer(null);
   setBargainHistory(rows => [...rows, { role:"user", text:question }, { role:"assistant", text:ai.reply }]);
   setCustomerAiReplies(rows => [...rows, { id:crypto.randomUUID(), answer:ai.reply }]);
   setMessage("");
   setSupportStatus(ai.reply);
   return;
  }
  if (ai.limit_reached) {
   setBargainHistory(rows => [...rows, { role:"user", text:question }, { role:"assistant", text:ai.reply }]);
   setCustomerAiReplies(rows => [...rows, { id:crypto.randomUUID(), answer:ai.reply }]);
   setMessage("");
   setSupportStatus(ai.reply);
   return;
  }
  const safePrice = Number.isFinite(Number(ai.offered_price))
   ? Math.max(Math.max(0, currentPrice - 50), Math.min(currentPrice, Number(ai.offered_price)))
   : Math.max(Math.max(0, currentPrice - 50), previousPrice - 10);
  setBargainHistory(rows => [...rows, { role:"user", text:question }, { role:"assistant", text:ai.reply }]);
  setBargainOffer({ product, price:safePrice });
  setCustomerAiReplies(rows => [...rows, { id:crypto.randomUUID(), answer:ai.reply }]);
  setMessage("");
  setSupportStatus("দরদামের প্রস্তাব এসেছে। রাজি হলে নিচের অর্ডার কনফার্ম বাটনে চাপ দিন।");
 } catch (err) { setSupportStatus(err.message || "দরদাম করা যায়নি।"); }
 finally { setBargainBusy(false); }
 return;
} setSupportBusy(true); setSupportStatus(""); try { const image_url = customerChatImage ? await uploadSupportChatImage(customerChatImage) : (supportProductImageUrl || null); const savedMessage = await sendCustomerMessage({ name:supportName, phone:supportPhone, message, image_url, chat_token:chatToken }); setMessage(""); setCustomerChatImage(null); setSupportProductImageUrl(""); setCustomerChatMessages(await getCustomerChatMessages(chatToken, supportPhone)); setSupportStatus("আপনার মেসেজ পাঠানো হয়েছে। AI উত্তর তৈরি করছে..."); if (message.trim()) { try { const chatHistory = customerChatMessages.slice(-8).flatMap(row => [{ role:"user", text:row.message || "" }, ...(row.ai_reply ? [{ role:"assistant", text:row.ai_reply }] : []), ...(row.admin_reply ? [{ role:"assistant", text:row.admin_reply }] : [])]); const ai = await askCustomerChatAI(message, { message_id:savedMessage?.id, chat_token:chatToken, customer_phone:supportPhone, history:chatHistory }); setCustomerChatMessages(await getCustomerChatMessages(chatToken, supportPhone)); setSupportStatus(ai.persisted ? "AI সহকারী উত্তর দিয়েছে। কথোপকথন সংরক্ষিত হয়েছে।" : "AI উত্তর দিয়েছে, তবে কথোপকথন সংরক্ষণ নিশ্চিত হয়নি।"); } catch (aiError) { setSupportStatus("মেসেজ পাঠানো হয়েছে, কিন্তু AI উত্তর দিতে পারেনি: " + (aiError?.message || "সাময়িক সমস্যা")); } } } catch (err) { setSupportStatus(err.message || "মেসেজ পাঠানো যায়নি।"); } finally { setSupportBusy(false); } };
  const confirmBargainOrder = async () => {
 if (!bargainOffer || !supportName.trim() || !supportPhone.trim()) { setSupportStatus("নাম ও মোবাইল নম্বর দিন।"); return; }
 const regularPrice = Number(bargainOffer.product?.old || bargainOffer.product?.compare_at_price || 0);
 if (regularPrice > Number(bargainOffer.product?.price || 0)) { setBargainOffer(null); setSupportStatus("এটি আমাদের বিশেষ অফারমূল্যের পণ্য। এই পণ্যে কোনো দামাদামি বা অতিরিক্ত ছাড় প্রযোজ্য নয়।"); return; }
 const safeAgreedPrice = Math.max(Math.max(0, Number(bargainOffer.product.price || 0) - 50), Math.min(Number(bargainOffer.product.price || 0), Number(bargainOffer.price)));
 setBargainBusy(true); setSupportStatus(""); try { const order = await createNegotiatedOrder({ name:supportName, phone:supportPhone, address:bargainAddress, digital_customer_info:bargainDigitalInfo, product:bargainOffer.product, agreed_price:safeAgreedPrice }); trackStoreEvent("Lead", { value:Number(order.total_amount || 0), currency:"BDT", content_ids:[bargainOffer.product.dbId || bargainOffer.product.id] }); setSupportStatus("অর্ডার জমা হয়েছে! অর্ডার নম্বর: " + order.order_number + " · মোট " + money(order.total_amount) + "। আপনার অর্ডার অ্যাডমিনের অনুমোদনের অপেক্ষায় আছে।"); setBargainHistory([]); setBargainOffer(null); setBargainProductId(""); setBargainAddress(""); setBargainDigitalInfo(""); } catch (err) { setSupportStatus(err.message || "অর্ডার জমা দেওয়া যায়নি।"); } finally { setBargainBusy(false); } };
  const submitOrder = async (e) => { e.preventDefault(); if (!cart.length) return; setOrderBusy(true); setOrderStatus(""); try { const order = await createCustomerOrder({ name: checkoutName, phone: checkoutPhone, address: checkoutAddress, digital_customer_info: digitalCustomerInfo, cart }); trackStoreEvent("Lead", { value:cart.reduce((sum,item)=>sum+Number(item.price||0),0), currency:"BDT", content_ids:cart.map(item=>item.dbId || item.id) }); setOrderStatus("আপনার অর্ডার গ্রহণ করা হয়েছে। আমাদের টিম ফোনে যোগাযোগ করবে।"); setCart([]); setCheckoutOpen(false); setCheckoutName(""); setCheckoutPhone(""); setCheckoutAddress(""); setDigitalCustomerInfo(""); } catch (err) { setOrderStatus(err.message || "অর্ডার করা যায়নি।"); } finally { setOrderBusy(false); } };
  const submitProductOrder = async (e) => { e.preventDefault(); if (!selectedProduct) return; setOrderBusy(true); setProductOrderStatus(""); try { const order = await createCustomerOrder({ name:checkoutName, phone:checkoutPhone, address:checkoutAddress, digital_customer_info:digitalCustomerInfo, cart:[{...selectedProduct, quantity:productOrderQuantity}] }); trackStoreEvent("Lead", { value:Number(selectedProduct.price||0)*productOrderQuantity, currency:"BDT", content_ids:[selectedProduct.dbId || selectedProduct.id] }); setProductOrderStatus("অর্ডার গ্রহণ করা হয়েছে! অর্ডার নম্বর: "+order.order_number+"। আমাদের টিম ফোনে যোগাযোগ করবে।"); setCheckoutName(""); setCheckoutPhone(""); setCheckoutAddress(""); setDigitalCustomerInfo(""); } catch(err) { setProductOrderStatus(err.message || "অর্ডার করা যায়নি।"); } finally { setOrderBusy(false); } };
  const handleAddLanding = async (e) => {
    e.preventDefault();
    if (!newLanding.title.trim() || !newLanding.slug.trim()) { setLandingStatus("পেজের নাম ও URL slug দিন।"); return; }
    setLandingBusy(true); setLandingStatus("");
    try {
      const payload = { ...newLanding, content: landingAiDraft ? { ...landingAiDraft, description: newLanding.content || landingAiDraft.description } : newLanding.content };
      const result = editingLandingId ? await updateLandingPage(editingLandingId, payload) : await createLandingPage(payload);
      if (!result?.pending) {
        setNewLanding({ title: "", slug: "", content: "", is_published: false });
        setLandingAiDraft(null); setLandingAiPrompt(""); setEditingLandingId(null); setLandingProductId(""); setLandingPreviewOpen(false);
      }
      setAdminData(await getAdminDashboard());
      setLandingStatus(result?.pending ? "অনুমোদনের জন্য Owner-এর কাছে পাঠানো হয়েছে।" : (editingLandingId ? "ল্যান্ডিং পেজ আপডেট হয়েছে।" : "ল্যান্ডিং পেজ তৈরি হয়েছে।"));
    } catch (err) { setLandingStatus(err.message || "ল্যান্ডিং পেজ সংরক্ষণ করা যায়নি।"); }
    finally { setLandingBusy(false); }
  };
  const handleGenerateLandingAI = async () => {
    if (!landingAiPrompt.trim()) return;
    setLandingAiBusy(true); setLandingStatus("");
    try {
      const editingPage = adminData.landingPages.find(p => p.id === editingLandingId);
      const selected = adminData.products.find(p => p.id === (landingProductId || editingPage?.content?.product?.id || editingPage?.content?.product_id));
      const answer = await askAdminAI(
        "Create or EDIT a premium, mobile-first Bengali product sales landing page. If existing page content is supplied, preserve useful content and apply the admin request as edits instead of starting over. Return ONLY valid JSON, no markdown, with keys title, subtitle, description, benefits (array of 3-5 short strings), why_title, why_description, why_buy (array of 3-5 short strings), order_steps (array of 3 short steps), offer_label, cta_text. Keep benefits and why_buy grounded strictly in supplied product details; if no factual benefit is available, return empty arrays rather than inventing. Never invent specifications, guarantees, delivery times, reviews, stock, or prices. The product image and prices are attached separately from the actual product record. Existing page content: " + JSON.stringify(editingPage?.content || null) + ". Admin instruction: " + landingAiPrompt,
        { selected_product: selected ? { id:selected.id, name:selected.name, description:selected.description || "", offer_price:Number(selected.price), regular_price:Number(selected.compare_at_price || selected.price), images:[...(selected.image_urls || []), ...(selected.image_url ? [selected.image_url] : [])].filter((url,index,all)=>url && all.indexOf(url)===index).slice(0,8), stock:selected.stock_quantity, type:selected.product_type } : null, available_products:adminData.products.slice(0,40).map(p=>({name:p.name,price:p.price,type:p.product_type})) }
      );
      const raw = String(answer || "").replace(/^```(?:json)?/i,"").replace(/```$/,"").trim();
      const parsed = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
      if (!parsed.title || !parsed.description) throw new Error("AI সম্পূর্ণ পেজের খসড়া দেয়নি। আবার চেষ্টা করুন।");
      const draft = { title:String(parsed.title), subtitle:String(parsed.subtitle || ""), description:String(parsed.description), benefits:Array.isArray(parsed.benefits) ? parsed.benefits.slice(0,5).map(String) : [], why_title:String(parsed.why_title || "কেন এই পণ্যটি বেছে নেবেন?"), why_description:String(parsed.why_description || ""), why_buy:Array.isArray(parsed.why_buy) ? parsed.why_buy.slice(0,5).map(String) : [], order_steps:Array.isArray(parsed.order_steps) ? parsed.order_steps.slice(0,4).map(String) : [], offer_label:String(parsed.offer_label || "বিশেষ অফার"), cta_text:String(parsed.cta_text || "এখনই অর্ডার করুন"), product_name:selected?.name || "", product_id:selected?.id || "", product:{ id:selected?.id || "", name:selected?.name || "", description:selected?.description || "", price:Number(selected?.price || 0), regular_price:Number(selected?.compare_at_price || selected?.price || 0), product_type:selected?.product_type || "physical", image_urls:[...(selected?.image_urls || []), ...(selected?.image_url ? [selected.image_url] : [])].filter((url,index,all)=>url && all.indexOf(url)===index).slice(0,8) } };
      setLandingAiDraft(draft);
      setNewLanding(v=>({...v,title:draft.title,slug:v.slug || draft.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,55) || "campaign-"+Date.now(),content:draft.description,is_published:false}));
      setLandingStatus("AI খসড়া তৈরি হয়েছে। নিচে দেখে সম্পাদনা করে ড্রাফট হিসেবে সংরক্ষণ করুন।");
    } catch (err) { setLandingStatus(err.message || "AI দিয়ে ল্যান্ডিং পেজ তৈরি করা যায়নি।"); }
    finally { setLandingAiBusy(false); }
  };
  const handleEditProduct = (p) => {
    if (!canManageStoreAccount()) return;
    setEditingProductId(p.id);
    setEditProductDraft({ name:p.name || "", category_id:p.category_id || p.category?.id || "", price:String(p.price ?? ""), compare_at_price:String(p.compare_at_price ?? ""), stock_quantity:String(p.stock_quantity ?? 0), description:p.description || "", image_url:p.image_url || "", product_type:p.product_type || "physical", delivery_method:p.delivery_method || "manual", delivery_note:p.delivery_note || "", requires_player_id:Boolean(p.requires_player_id), image_urls:p.image_urls || [] });
    setProductStatus("");
  };
  const handleSaveEditedProduct = async (e) => {
    e.preventDefault();
    if (!editingProductId || !canManageStoreAccount()) return;
    setProductBusy(true); setProductStatus("");
    try {
      const result = await updateStoreProduct(editingProductId, { ...editProductDraft, price:Number(editProductDraft.price), compare_at_price:editProductDraft.compare_at_price === "" ? null : Number(editProductDraft.compare_at_price), stock_quantity:Number(editProductDraft.stock_quantity), image_url:editProductDraft.image_url || "", image_urls:editProductDraft.image_urls || [] });
      setAdminData(await getAdminDashboard());
      setEditingProductId("");
      setProductStatus(result?.pending ? "সম্পাদনার অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।" : "পণ্যের তথ্য আপডেট হয়েছে।");
    } catch (err) { setProductStatus(err.message || "পণ্য আপডেট হয়নি।"); }
    finally { setProductBusy(false); }
  };
  const handleDeleteProduct = async (p) => {
    if (!canManageStoreAccount() || !window.confirm("এই পণ্যটি স্টোর থেকে সরাবেন?")) return;
    try { await deleteStoreProduct(p.id); setAdminData(await getAdminDashboard()); setProductStatus("পণ্যটি স্টোর থেকে সরানো হয়েছে।"); } catch (err) { setProductStatus(err.message || "পণ্য সরানো যায়নি।"); }
  };
  const handleEditLanding = (p) => {
    const content = p.content && typeof p.content === "object" ? p.content : { description: String(p.content || "") };
    setEditingLandingId(p.id);
    setNewLanding({ title:p.title || "", slug:p.slug || "", content:content.description || "", is_published:Boolean(p.is_published) });
    setLandingAiDraft({ title:p.title || content.title || "", subtitle:content.subtitle || "", description:content.description || "", benefits:Array.isArray(content.benefits)?content.benefits:[], why_title:content.why_title || "কেন এই পণ্যটি বেছে নেবেন?", why_description:content.why_description || "", why_buy:Array.isArray(content.why_buy)?content.why_buy:[], order_steps:Array.isArray(content.order_steps)?content.order_steps:[], offer_label:content.offer_label || "বিশেষ অফার", cta_text:content.cta_text || "এখনই অর্ডার করুন", product:content.product || null });
    setLandingProductId(content.product?.id || content.product_id || "");
    setLandingAiPrompt(""); setLandingPreviewOpen(false);
    setLandingStatus("পেজটি সম্পাদনার জন্য লোড হয়েছে। AI-কে পরিবর্তনের নির্দেশ দিন অথবা নিজে সম্পাদনা করুন।");
    document.querySelector(".landing-ai-builder")?.scrollIntoView({behavior:"smooth",block:"start"});
  };
  const handleToggleLanding = async (p) => {
    try { await updateLandingPage(p.id, { ...p, is_published: !p.is_published }); setAdminData(await getAdminDashboard()); setLandingStatus(p.is_published ? "পেজ আনপাবলিশ হয়েছে।" : "পেজ প্রকাশিত হয়েছে।"); } catch (err) { setLandingStatus(err.message || "পেজের প্রকাশ অবস্থা বদলানো যায়নি।"); }
  };
  const handleDeleteLanding = async (p) => {
    if (!window.confirm("এই ল্যান্ডিং পেজটি স্থায়ীভাবে মুছবেন?")) return;
    try { await deleteLandingPage(p.id); setAdminData(await getAdminDashboard()); setLandingStatus("ল্যান্ডিং পেজ মুছে ফেলা হয়েছে।"); } catch (err) { setLandingStatus(err.message || "পেজ মুছতে পারেনি।"); }
  };
  const handleAddProduct = async (e) => { e.preventDefault(); const regularPrice = Number(newProduct.compare_at_price); const offerPriceInput = newProduct.price.trim(); if (!Number.isFinite(regularPrice) || regularPrice <= 0) { setProductStatus("সঠিক আসল দাম লিখুন।"); return; } if (offerPriceInput && (!Number.isFinite(Number(offerPriceInput)) || Number(offerPriceInput) <= 0 || Number(offerPriceInput) > regularPrice)) { setProductStatus("অফার দাম আসল দামের সমান বা কম হতে হবে।"); return; } setProductBusy(true); setProductStatus(""); try { const uploadedImages = productImageFiles.length ? await Promise.all(productImageFiles.map(file => uploadStoreProductImage(file))) : []; const image_urls = [...(newProduct.image_url.trim() ? [newProduct.image_url.trim()] : []), ...uploadedImages]; const image_url = image_urls[0] || ""; const regularPrice = Number(newProduct.compare_at_price); const offerPrice = newProduct.price.trim() ? Number(newProduct.price) : regularPrice; const result = await createStoreProduct({ ...newProduct, price: offerPrice, compare_at_price: newProduct.price.trim() && offerPrice < regularPrice ? regularPrice : null, image_url, image_urls }); if (!result?.pending) { setNewProduct({ name: "", category_id: categories[1].dbId, price: "", compare_at_price: "", stock_quantity: "0", image_url: "", description: "", product_type: "physical", delivery_method: "manual", delivery_note: "", requires_player_id: false }); setProductImageFiles([]); setProductImagePreviews([]); } setAdminData(await getAdminDashboard()); setProductStatus(result?.pending ? "অনুমোদনের জন্য Owner-এর কাছে পাঠানো হয়েছে।" : "নতুন পণ্য ও ছবি যোগ হয়েছে।"); } catch (err) { setProductStatus(err.message || "পণ্য যোগ করা যায়নি।"); } finally { setProductBusy(false); } };
  const handleRefreshAdmin = async () => { setAdminBusy(true); setAdminActionStatus(""); try { const [dashboard, catalog] = await Promise.all([getAdminDashboard(), getStoreCatalog()]); setAdminData(dashboard); setCatalogProducts((catalog.products || []).map((p, i) => ({ id:p.id, dbId:p.id, name:p.name, description:p.description, category: ({ "home-living":"home", agriculture:"agri", "fish-food":"food" }[p.store_categories?.slug] || p.store_categories?.slug || "all"), product_type:p.product_type || "physical", price:Number(p.price), old:Number(p.compare_at_price || 0), tag:p.product_type === "digital" ? "ডিজিটাল" : "পণ্য", art:"🛍️", tone:["lavender","sand","rose","blue","green","ice"][i % 6], image_url:p.image_url, image_urls:p.image_urls || [] }))); setAdminActionStatus("তথ্য রিফ্রেশ হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "রিফ্রেশ করা যায়নি।"); } finally { setAdminBusy(false); } };
  const handleSaveTracking = async (e) => { e.preventDefault(); try { const result = await saveTrackingSettings(tracking); if (!result?.pending) installTrackingPixels(tracking); setTrackingStatus(result?.pending ? "অনুমোদনের জন্য Owner-এর কাছে পাঠানো হয়েছে।" : "পিক্সেল সেটিংস সংরক্ষণ হয়েছে।"); } catch (err) { setTrackingStatus(err.message || "সেটিংস সংরক্ষণ করা যায়নি।"); } };
  const handleCourierUpdate = async (id, field, value) => { try { const result = await updateCourierDetails(id, { [field]: value }); setAdminActionStatus(result?.pending ? "কুরিয়ার পরিবর্তনের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।" : "কুরিয়ার তথ্য সংরক্ষণ হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "কুরিয়ার তথ্য সংরক্ষণ করা যায়নি।"); } };
  const handleSteadfastBooking = async (id) => { if (!window.confirm("এই অর্ডারটি Steadfast Courier-এ বুক করবেন? বুকিং করলে বাস্তব পার্সেল তৈরি হবে।")) return; setCourierBusyId(id); setAdminActionStatus(""); try { const result = await bookSteadfastOrder(id); await setAdminData(await getAdminDashboard()); if (result?.pending) { setAdminActionStatus("Steadfast বুকিংয়ের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।"); } else setAdminActionStatus(result.alreadyBooked ? `আগেই বুক করা হয়েছে। Tracking: ${result.tracking_code || result.consignment_id}` : `Steadfast বুকিং সফল। Tracking: ${result.tracking_code}`); } catch (err) { setAdminActionStatus(err.message || "Steadfast বুকিং করা যায়নি।"); } finally { setCourierBusyId(""); } };
  const handleOrderStatus = async (id, status) => { try { const result = await updateOrderStatus(id, status); setAdminData(await getAdminDashboard()); setAdminActionStatus(result?.pending ? "অর্ডার পরিবর্তনের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।" : "অর্ডারের অবস্থা আপডেট হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "আপডেট করা যায়নি।"); } };
  const handleSupportReply = async (id) => { const reply = replyDrafts[id] || ""; const file = staffChatImages[id]; if (!reply.trim() && !file) return; try { const image_url = file ? await uploadSupportChatImage(file) : null; const result = await replyToSupportMessage(id, reply, image_url); if (!result?.pending) { setReplyDrafts(current => ({ ...current, [id]: "" })); setStaffChatImages(current => ({ ...current, [id]: null })); } setAdminData(await getAdminDashboard()); setAdminActionStatus(result?.pending ? "উত্তরের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।" : "কাস্টমারকে উত্তর ও ছবি পাঠানো হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "উত্তর পাঠানো যায়নি।"); } };
  const handleReviewRequest = async (id, decision) => { try { await reviewStoreChangeRequest(id, decision); setAdminData(await getAdminDashboard()); setAdminActionStatus(decision === "approve" ? "অনুরোধ অনুমোদন করে কাজ সম্পন্ন হয়েছে।" : "অনুরোধ বাতিল করা হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "অনুরোধ পর্যালোচনা করা যায়নি।"); } };
  const handleAskAdminAI = async (e) => {
    e.preventDefault(); if (!aiPrompt.trim()) return;
    setAiBusy(true); setAiAnswer(""); setAiActionPlan(null);
    try {
      const context = {
        order_count: adminData.orders.length,
        pending_orders: adminData.orders.filter(o=>o.status === "pending").length,
        returned_orders: adminData.orders.filter(o=>o.status === "returned").length,
        cancelled_orders: adminData.orders.filter(o=>o.status === "cancelled").length,
        products: adminData.products.slice(0,40).map(p=>({id:p.id,name:p.name,price:p.price,stock:p.stock_quantity,type:p.product_type})),
        landing_pages: adminData.landingPages.slice(0,30).map(p=>({id:p.id,title:p.title,slug:p.slug,published:p.is_published})),
        recent_orders: adminData.orders.slice(0,30).map(o=>({id:o.id,order_number:o.order_number,status:o.status,total:o.total_amount,items:orderSummary(o.notes)})),
        customer_messages: adminData.messages.slice(0,25).map(m=>({id:m.id,customer_name:m.customer_name,message:m.message,status:m.status})),
        allowed_actions:["refresh_dashboard","update_order_status","reply_to_support","save_tracking_settings","create_landing_page","update_product","update_landing_page"]
      };
      const plan = await askAdminAI(aiPrompt, context, "action");
      setAiActionPlan(plan);
      setAiAnswer(plan?.explanation || "নিচের প্রস্তাবটি দেখে অনুমোদন দিন।");
    } catch (err) { setAiAnswer(err.message || "AI সহকারীর সঙ্গে সংযোগ করা যায়নি।"); }
    finally { setAiBusy(false); }
  };
  const handleExecuteAiAction = async () => {
    const action = aiActionPlan?.action;
    if (!action || !canManageStoreAccount()) return;
    setAiActionBusy(true);
    try {
      if (action.type === "refresh_dashboard") {
        setAdminData(await getAdminDashboard());
      } else if (action.type === "update_order_status") {
        if (!adminData.orders.some(o=>o.id === action.order_id) || !["pending","confirmed","processing","shipped","delivered","cancelled","returned"].includes(action.status)) throw new Error("অর্ডার বা স্ট্যাটাস যাচাই করা যায়নি।");
        await updateOrderStatus(action.order_id, action.status);
        setAdminData(await getAdminDashboard());
      } else if (action.type === "reply_to_support") {
        if (!adminData.messages.some(m=>m.id === action.message_id) || !String(action.reply || "").trim()) throw new Error("কাস্টমার মেসেজ বা উত্তর যাচাই করা যায়নি।");
        await replyToSupportMessage(action.message_id, String(action.reply).slice(0,1500));
        setAdminData(await getAdminDashboard());
      } else if (action.type === "save_tracking_settings") {
        const settings = action.settings || {};
        await saveTrackingSettings({google_tag_id:String(settings.google_tag_id || "").slice(0,100),meta_pixel_id:String(settings.meta_pixel_id || "").slice(0,100),tiktok_pixel_id:String(settings.tiktok_pixel_id || "").slice(0,100)});
        setTracking(settings);
      } else if (action.type === "create_landing_page") {
        if (!String(action.title || "").trim() || !String(action.slug || "").trim()) throw new Error("ল্যান্ডিং পেজের শিরোনাম ও লিংক প্রয়োজন।");
        await createLandingPage({title:String(action.title).slice(0,120),slug:String(action.slug).slice(0,70),content:action.content || {},is_published:false});
        setAdminData(await getAdminDashboard());
      } else if (action.type === "update_product") {
        const p = adminData.products.find(item=>item.id === action.product_id);
        if (!p) throw new Error("পণ্যটি ড্যাশবোর্ডে পাওয়া যায়নি।");
        const fields = action.fields || {};
        await updateStoreProduct(p.id, { ...p, name:String(fields.name ?? p.name).slice(0,160), price:Number(fields.price ?? p.price), compare_at_price:fields.compare_at_price === undefined ? p.compare_at_price : fields.compare_at_price, stock_quantity:Number(fields.stock_quantity ?? p.stock_quantity), description:String(fields.description ?? p.description ?? "").slice(0,4000), image_url:p.image_url || "", image_urls:p.image_urls || [] });
        setAdminData(await getAdminDashboard());
      } else if (action.type === "update_landing_page") {
        const p = adminData.landingPages.find(item=>item.id === action.page_id);
        if (!p) throw new Error("ল্যান্ডিং পেজটি ড্যাশবোর্ডে পাওয়া যায়নি।");
        const fields = action.fields || {};
        await updateLandingPage(p.id, { ...p, title:String(fields.title ?? p.title).slice(0,120), slug:String(fields.slug ?? p.slug).slice(0,70), content:fields.content || p.content || {}, is_published:fields.is_published === undefined ? p.is_published : Boolean(fields.is_published) });
        setAdminData(await getAdminDashboard());
      } else throw new Error("এই ধরনের কাজ এখনো সমর্থিত নয়।");
      setAiAnswer("অনুমোদিত কাজটি সম্পন্ন হয়েছে।");
      setAiActionPlan(null);
    } catch (err) { setAiAnswer(err.message || "কাজটি সম্পন্ন করা যায়নি।"); }
    finally { setAiActionBusy(false); }
  };
  const handleGenerateAdScript = async () => {
    if (!adForm.title.trim() || !adForm.description.trim() || !adForm.regularPrice.trim()) { setAdStatus("পণ্যের নাম, বিবরণ ও আসল দাম দিন।"); return; }
    setAdBusy(true); setAdStatus("");
    try {
      const targetSeconds = Number(adForm.duration) || 10;
      const wordTarget = targetSeconds <= 10 ? "২২-২৮টি" : targetSeconds <= 15 ? "৩২-৪০টি" : targetSeconds <= 20 ? "৪৫-৫৫টি" : "৬৫-৮০টি";
      const prompt = `বাংলাদেশি ক্রেতাদের জন্য ঠিক ${targetSeconds} সেকেন্ডের বিজ্ঞাপনের বাংলা ভয়েসওভার স্ক্রিপ্ট লিখুন। স্ক্রিপ্টটি ${wordTarget} সহজ, স্বাভাবিক বাংলা শব্দের মধ্যে রাখুন, যাতে স্বাভাবিক গতিতে পড়লে নির্বাচিত সময়ের কাছাকাছি হয়। ২-৩টি ছোট বাক্য লিখুন। শুধু প্রদত্ত পণ্যের তথ্য, দাম ও অফার ব্যবহার করুন; অজানা বৈশিষ্ট্য বা দাবি বানাবেন না। অফার না থাকলে অফার দাবি করবেন না। শেষে সংক্ষিপ্তভাবে MS HABIB STORE-এ অর্ডারের আহ্বান রাখুন। শুধু ভয়েসে বলার স্ক্রিপ্ট দিন—শিরোনাম, ব্যাখ্যা, সময়ের লেবেল বা অতিরিক্ত কথা নয়।`;
      const answer = await askAdminAI(prompt, { product_name:adForm.title, description:adForm.description, regular_price:Number(adForm.regularPrice), offer_price:adForm.offerPrice ? Number(adForm.offerPrice) : null, duration_seconds:Number(adForm.duration) });
      setAdScript(String(answer || "").trim());
      setAdGeneratedVoice(null);
      if (adVoiceUrl) URL.revokeObjectURL(adVoiceUrl);
      setAdVoiceUrl("");
      setAdStatus("AI বিজ্ঞাপনের বাংলা স্ক্রিপ্ট তৈরি করেছে। এবার AI বাংলা ভয়েস তৈরি করুন।");
    } catch (err) { setAdStatus(err.message || "বিজ্ঞাপনের লেখা তৈরি করা যায়নি।"); }
    finally { setAdBusy(false); }
  };
  const handleGenerateAdVoice = async () => {
    if (!adScript.trim()) { setAdStatus("আগে AI দিয়ে বিজ্ঞাপনের লেখা তৈরি করুন।"); return; }
    setAdBusy(true); setAdStatus("AI বাংলা ভয়েস তৈরি হচ্ছে...");
    try {
      const blob = await generateAdVoice(adScript);
      if (adVoiceUrl) URL.revokeObjectURL(adVoiceUrl);
      const url = URL.createObjectURL(blob);
      setAdGeneratedVoice(blob);
      setAdVoiceUrl(url);
      setAdStatus("বাংলা AI ভয়েস তৈরি হয়েছে। শুনে পছন্দ হলে ভিডিও তৈরি করুন।");
    } catch (err) { setAdStatus(err.message || "বাংলা AI ভয়েস তৈরি করা যায়নি।"); }
    finally { setAdBusy(false); }
  };
  const handleCreateAdVideo = async () => {
    if (!adForm.images.length) { setAdStatus("পণ্যের অন্তত একটি ছবি আপলোড করুন।"); return; }
    if (!adForm.title.trim() || !adForm.regularPrice.trim()) { setAdStatus("পণ্যের নাম ও আসল দাম দিন।"); return; }
    if (!adScript.trim()) { setAdStatus("আগে AI দিয়ে বিজ্ঞাপনের বাংলা লেখা তৈরি করুন।"); return; }
    if (adForm.offerPrice && Number(adForm.offerPrice) > Number(adForm.regularPrice)) { setAdStatus("অফার দাম আসল দামের চেয়ে বেশি হতে পারবে না।"); return; }
    setAdBusy(true); setAdProgress(0); setAdStatus("AI ভয়েস ও মিউজিকসহ ভিডিও তৈরি হচ্ছে—এই পেজ খোলা রাখুন...");
    try {
      let voiceBlob = adGeneratedVoice;
      if (!voiceBlob) {
        voiceBlob = await generateAdVoice(adScript);
        setAdGeneratedVoice(voiceBlob);
        const voiceUrl = URL.createObjectURL(voiceBlob);
        if (adVoiceUrl) URL.revokeObjectURL(adVoiceUrl);
        setAdVoiceUrl(voiceUrl);
      }
      const result = await createProductAdVideo({ images:adForm.images, title:adForm.title, description:adForm.description, regularPrice:Number(adForm.regularPrice), offerPrice:adForm.offerPrice ? Number(adForm.offerPrice) : Number(adForm.regularPrice), duration:Number(adForm.duration), script:adScript, voiceBlob, onProgress:setAdProgress });
      if (adVideoUrl) URL.revokeObjectURL(adVideoUrl);
      const url = URL.createObjectURL(result.blob);
      setAdVideoUrl(url); setAdVideoType(result.extension);
      setAdStatus("বাংলা AI ভয়েস ও ব্যাকগ্রাউন্ড মিউজিকসহ ভিডিও তৈরি হয়েছে। নিচে দেখে সংরক্ষণ করুন।");
    } catch (err) { setAdStatus(err.message || "ভিডিও তৈরি করা যায়নি।"); }
    finally { setAdBusy(false); }
  };
  const handlePlayAdVoice = async () => {
    try {
      let voiceBlob = adGeneratedVoice;
      let previewUrl = adVoiceUrl;
      if (!voiceBlob) {
        if (!adScript.trim()) { setAdStatus("আগে AI দিয়ে বিজ্ঞাপনের লেখা তৈরি করুন।"); return; }
        setAdBusy(true); setAdStatus("AI বাংলা ভয়েস তৈরি হচ্ছে...");
        voiceBlob = await generateAdVoice(adScript);
        setAdGeneratedVoice(voiceBlob);
        previewUrl = URL.createObjectURL(voiceBlob);
        if (adVoiceUrl) URL.revokeObjectURL(adVoiceUrl);
        setAdVoiceUrl(previewUrl);
      }
      const player = new Audio(previewUrl);
      await player.play();
      setAdStatus("বাংলা AI ভয়েস বাজছে।");
    } catch (err) { setAdStatus(err.message || "বাংলা ভয়েস চালানো যায়নি।"); }
    finally { setAdBusy(false); }
  };
  const handleAdminLogin = async (e) => { e.preventDefault(); setAdminBusy(true); setAdminError(""); try { const user = await signInAdmin(adminEmail, adminPassword); setAdminUser(user); setAdminPassword(""); setAdminData(await getAdminDashboard()); if (user.id === "6dcd255d-7e51-426f-ac54-337ff27d5aa5" || user.app_metadata?.store_role === "moderator") setStaffList(await getStoreStaff()); } catch (err) { setAdminError(err.message || "লগইন ব্যর্থ হয়েছে।"); } finally { setAdminBusy(false); } };
  const handleInviteStaff = async (e) => { e.preventDefault(); setStaffStatus(""); try { const result = await inviteStoreStaff(staffEmail, staffRole); setStaffStatus(result.message || "কর্মীর আমন্ত্রণ পাঠানো হয়েছে।"); setStaffEmail(""); setStaffList(await getStoreStaff()); } catch (err) { setStaffStatus(err.message || "কর্মী যোগ করা যায়নি।"); } };
  const handleStaffToggle = async (id, active) => { setStaffStatus(""); try { await setStoreStaffActive(id, active); setStaffList(await getStoreStaff()); setStaffStatus(active ? "কর্মীর অ্যাক্সেস চালু হয়েছে।" : "কর্মীর অ্যাক্সেস বন্ধ হয়েছে।"); } catch (err) { setStaffStatus(err.message || "অ্যাক্সেস পরিবর্তন করা যায়নি।"); } };

  const normalizePhone = (value) => String(value || "").replace(/\D/g, "").replace(/^880/, "0");
  const searchedCustomerPhone = normalizePhone(customerLookupPhone);
  const customerOrders = searchedCustomerPhone.length >= 6
    ? adminData.orders.filter(order => normalizePhone(order.customer_phone) === searchedCustomerPhone)
    : [];
  const customerOrderStats = customerOrders.reduce((stats, order) => {
    stats.total += 1;
    if (order.status === "cancelled") stats.cancelled += 1;
    if (order.status === "delivered") stats.received += 1;
    if (order.status === "returned") stats.notReceived += 1;
    if (["pending","confirmed","processing","shipped"].includes(order.status)) stats.inProgress += 1;
    return stats;
  }, { total:0, cancelled:0, received:0, notReceived:0, inProgress:0 });
  const customerStats = Object.values(adminData.orders.reduce((acc, order) => {
    const key = normalizePhone(order.customer_phone) || order.customer_name;
    if (!acc[key]) acc[key] = { name: order.customer_name, phone: order.customer_phone, total: 0, returned: 0, cancelled: 0, received:0 };
    acc[key].total += 1;
    if (order.status === "returned") acc[key].returned += 1;
    if (order.status === "cancelled") acc[key].cancelled += 1;
    if (order.status === "delivered") acc[key].received += 1;
    return acc;
  }, {}));
  return <div className="store-shell">
    <div className="top-strip">MS HABIB STORE <span>•</span> {T.tagline}</div>
    <header className="site-header">
      <a className="brand" href="#home" onClick={() => setPanel("")}><span className="brand-mark">MS<span>*</span></span><span className="brand-copy"><b>MS HABIB STORE</b><small>{T.title2}</small></span></a>
      <nav className="desktop-nav"><a href="#home" onClick={() => setPanel("")}>{T.home}</a><a href="#categories" onClick={() => setPanel("")}>{T.categories}</a><a href="#products" onClick={() => setPanel("")}>{T.products}</a><a href="#about" onClick={() => setPanel("")}>{T.about}</a></nav>
      <div className="header-actions"><button className="cart-button" onClick={() => setCartOpen(true)}>Cart 🛒 <span>{cart.length}</span></button><button className="menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>⋮</button></div>
    </header>
    {panel === "support" ? <main className="subpage"><button className="back-link" onClick={() => setPanel("")}>← দোকানে ফিরে যান</button><div className="section-kicker">CUSTOMER SUPPORT</div><h1>কাস্টমার সাপোর্ট</h1><p>আপনার প্রশ্ন বা সমস্যা লিখে পাঠান। মেসেজটি সরাসরি স্টোরের সাপোর্ট ইনবক্সে যাবে।</p><div className="support-box"><div className="support-head">MS HABIB STORE সহায়তা</div><div className="support-messages"><div className="support-reply">আসসালামু আলাইকুম! কীভাবে সাহায্য করতে পারি?</div>{customerChatMessages.map(item=><React.Fragment key={item.id}><div className="support-customer">{item.message}{item.customer_image_url && <a href={item.customer_image_url} target="_blank" rel="noreferrer"><img className="chat-attachment" src={item.customer_image_url} alt="আপনার পাঠানো ছবি" /></a>}</div>{item.ai_reply && <div className="support-reply support-ai-reply"><b>🤖 AI সহকারী</b><br/>{item.ai_reply}</div>}{(item.admin_reply || item.admin_image_url) && <div className="support-reply">{item.admin_reply}{item.admin_image_url && <a href={item.admin_image_url} target="_blank" rel="noreferrer"><img className="chat-attachment" src={item.admin_image_url} alt="অ্যাডমিনের পাঠানো ছবি" /></a>}</div>}</React.Fragment>)}{customerAiReplies.map(item=><div className="support-reply support-ai-reply" key={item.id}><b>🤖 AI সহকারী</b><br/>{item.answer}</div>)}</div><form className="support-form support-form-stack" onSubmit={sendMessage}><input value={supportName} onChange={e=>setSupportName(e.target.value)} placeholder="আপনার নাম" required /><input value={supportPhone} onChange={e=>setSupportPhone(e.target.value)} placeholder="মোবাইল নম্বর" required /><label>দামাদামি করতে পণ্য নির্বাচন করুন<select value={bargainProductId} onChange={e=>{setBargainProductId(e.target.value);setBargainOffer(null);setBargainHistory([]);}}><option value="">সাধারণ প্রশ্ন / পণ্য নির্বাচন নয়</option>{catalogProducts.map(p=><option key={p.id} value={p.id}>{p.name} — {money(p.price)}</option>)}</select></label>{bargainProductId && <><input value={bargainAddress} onChange={e=>setBargainAddress(e.target.value)} placeholder="ডেলিভারি ঠিকানা (ফিজিক্যাল পণ্যের জন্য)" /><input value={bargainDigitalInfo} onChange={e=>setBargainDigitalInfo(e.target.value)} placeholder="Player ID / ডিজিটাল তথ্য (প্রযোজ্য হলে)" /></>}<input value={message} onChange={e=>setMessage(e.target.value)} placeholder={bargainProductId ? "আপনার দরদামের প্রস্তাব লিখুন..." : "আপনার মেসেজ লিখুন..."} /><label className="chat-image-picker">📎 গ্যালারি থেকে ছবি নির্বাচন<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e=>setCustomerChatImage(e.target.files?.[0] || null)} /></label>{customerChatImage && <small>নির্বাচিত: {customerChatImage.name}</small>}<small>ছবি সর্বোচ্চ ৫ MB (JPG, PNG, WEBP, GIF) · নতুন উত্তর স্বয়ংক্রিয়ভাবে দেখা যাবে</small><button type="submit" disabled={supportBusy}>{supportBusy || bargainBusy ? "পাঠানো হচ্ছে..." : bargainProductId ? "দরদামের মেসেজ পাঠান" : "মেসেজ / ছবি পাঠান"}</button></form>{bargainOffer && <div className="admin-list"><b>দরদামের প্রস্তাব</b><p>{bargainOffer.product.name}</p><p>মূল দাম: {money(bargainOffer.product.price)} · প্রস্তাবিত দাম: <strong>{money(bargainOffer.price)}</strong></p><button type="button" onClick={confirmBargainOrder} disabled={bargainBusy}>{bargainBusy ? "অর্ডার জমা হচ্ছে..." : "অর্ডার কনফার্ম"}</button><small>অর্ডারটি জমা হওয়ার পর অ্যাডমিন প্যানেলে Pending থাকবে।</small></div>}{supportStatus && <p className="form-status">{supportStatus}</p>}</div></main> : panel === "admin" ? <main className="subpage"><button className="back-link" onClick={() => { setPanel(""); if (new URLSearchParams(window.location.search).has("admin")) window.history.pushState({}, "", "/"); }}>← দোকানে ফিরে যান</button><div className="section-kicker">PRIVATE ADMIN AREA</div><h1>অ্যাডমিন প্যানেল</h1>{!adminUser ? <form className="admin-preview" onSubmit={handleAdminLogin}><h2>Admin sign in</h2><label>ইমেইল<input type="email" value={adminEmail} onChange={e=>setAdminEmail(e.target.value)} placeholder="Admin email" required /></label><label>পাসওয়ার্ড<input type="password" value={adminPassword} onChange={e=>setAdminPassword(e.target.value)} placeholder="Password" required /></label><button type="submit" disabled={adminBusy}>{adminBusy ? "লগইন হচ্ছে..." : "লগইন"}</button>{adminError && <p className="form-status">{adminError}</p>}<small>শুধু Supabase-এ admin role দেওয়া অ্যাকাউন্ট প্রবেশ করতে পারবে।</small></form> : <div className="admin-dashboard" id="admin-dashboard-home"><div className="admin-support-notice"><button type="button" className="admin-support-open" onClick={()=>{setSupportUnreadIds([]);document.getElementById("admin-support-inbox")?.scrollIntoView({behavior:"smooth",block:"start"});}}>✉ Help &amp; Support <b>{supportUnreadIds.length}</b><span>নতুন মেসেজ</span></button><div className="admin-notification-tools"><span>{notificationPermission === "granted" ? "🔔 নোটিফিকেশন চালু" : notificationPermission === "unsupported" ? "এই ব্রাউজারে নোটিফিকেশন নেই" : "নোটিফিকেশন বন্ধ"}</span>{notificationPermission !== "granted" && notificationPermission !== "unsupported" && <button type="button" onClick={async()=>{const result=await Notification.requestPermission();setNotificationPermission(result);}}>নোটিফিকেশন চালু করুন</button>}</div></div><div className="admin-topline"><span>{adminUser.email} · {isOwnerAccount() ? "Store Owner" : isModeratorAccount() ? "Moderator" : "Worker"}</span><div className="admin-topline-actions"><button type="button" onClick={handleRefreshAdmin} disabled={adminBusy}>{adminBusy ? "রিফ্রেশ হচ্ছে..." : "↻ রিফ্রেশ"}</button><div className="admin-quick-menu-wrap"><button type="button" className="admin-quick-menu-trigger" aria-label="অ্যাডমিন শর্টকাট মেনু" aria-expanded={adminQuickMenuOpen} onClick={()=>setAdminQuickMenuOpen(v=>!v)}>⋮</button>{adminQuickMenuOpen && <><button type="button" className="admin-quick-menu-dismiss" aria-label="মেনু বন্ধ করুন" onClick={()=>setAdminQuickMenuOpen(false)}></button><nav className="admin-quick-menu" aria-label="অ্যাডমিন নেভিগেশন"><div className="admin-drawer-brand"><div className="admin-drawer-logo">MS</div><div><b>MS HABIB STORE</b><small>{adminUser.email}</small></div><button type="button" aria-label="বন্ধ করুন" onClick={()=>setAdminQuickMenuOpen(false)}>×</button></div><div className="admin-drawer-items">{(canManageStoreAccount() ? [
{title:"মূল মেনু",items:[{id:"admin-dashboard-home",label:"▦  ড্যাশবোর্ড"}]},
{title:"স্টোর ব্যবস্থাপনা",items:[{id:"admin-recent-orders",label:"🛒  অর্ডার"},{id:"admin-add-product",label:"⬡  পণ্য"},{id:"admin-courier-delivery",label:"🚚  কুরিয়ার ও ডেলিভারি"}]},
{title:"কাস্টমার ও টিম",items:[{id:"admin-customer-stats",label:"♙  কাস্টমার হিসাব"},{id:"admin-support-inbox",label:"☏  মেসেজ ও কল"},...(canManageStoreAccount() ? [{id:"admin-staff-access",label:"♧  টিম / Staff"}] : [])]},
{title:"ওয়েবসাইট ও মার্কেটিং",items:[{id:"admin-landing-pages",label:"⌂  আমার ওয়েবসাইট"},{id:"admin-pixel-settings",label:"◎  পিক্সেল"},{id:"admin-pixel-settings",label:"📈  বিজ্ঞাপন ট্র্যাকিং"}]},
{title:"AI ও অতিরিক্ত টুলস",items:[{id:"admin-ai-assistant",label:"✧  অ্যাডমিন AI সহকারী"},{id:"admin-ad-video",label:"🎬  AI বিজ্ঞাপন ভিডিও"},{id:"admin-landing-editor-form",label:"＋  ল্যান্ডিং পেজ তৈরি / সম্পাদনা"}]}
] : [
{title:"কাজের মেনু",items:[{id:"admin-recent-orders",label:"🛒  অর্ডার"},{id:"admin-add-product",label:"⬡  নতুন পণ্য আপলোড"},{id:"admin-support-inbox",label:"☏  কাস্টমার মেসেজ"}]}
]).map(group=><section className="admin-drawer-group" key={group.title}><div className="admin-quick-menu-heading">{group.title}</div>{group.items.map(item=><button type="button" key={item.id+item.label} onClick={()=>{setAdminQuickMenuOpen(false);if(item.id==="admin-dashboard-home"){document.getElementById("admin-dashboard-home")?.scrollIntoView({behavior:"smooth",block:"start"});return;}document.getElementById(item.id)?.scrollIntoView({behavior:"smooth",block:"start"});}}>{item.label}</button>)}</section>)}</div><div className="admin-drawer-profile"><div className="admin-drawer-avatar">A</div><div><b>{adminUser.email}</b><small>{isOwnerAccount() ? "Admin · Store Owner" : isModeratorAccount() ? "Admin · Moderator" : "Admin · Worker"}</small></div><button type="button" onClick={()=>{setAdminQuickMenuOpen(false);signOutAdmin();setAdminUser(null);setAdminData({orders:[],messages:[]});}}>⋯</button></div></nav></>}</div><button onClick={()=>{signOutAdmin();setAdminUser(null);setAdminData({orders:[],messages:[]});setAdminQuickMenuOpen(false);}}>লগআউট</button></div></div>{canManageStoreAccount() && <><section className="staff-management"><h2 id="admin-ai-assistant" className="admin-menu-target">🤖 অ্যাডমিন AI সহকারী</h2><p>অর্ডার, পণ্য, স্টক ও দোকান পরিচালনা বিষয়ে প্রশ্ন করুন। AI শুধু অ্যাডমিনকে সহায়তা করবে।</p><form className="pixel-settings" onSubmit={handleAskAdminAI}><label>আপনার প্রশ্ন<textarea value={aiPrompt} onChange={e=>setAiPrompt(e.target.value)} rows="3" placeholder="যেমন: কোন অর্ডারগুলো এখনো নিশ্চিত করা হয়নি?" required /></label><button type="submit" disabled={aiBusy || !aiPrompt.trim()}>{aiBusy ? "উত্তর তৈরি হচ্ছে..." : "AI-কে জিজ্ঞাসা করুন"}</button></form>{aiAnswer && <div className="admin-list"><div><b>AI সহকারীর উত্তর</b><p style={{whiteSpace:"pre-wrap"}}>{aiAnswer}</p>{aiActionPlan?.action && <><small>প্রস্তাবিত কাজ: {({refresh_dashboard:"ড্যাশবোর্ড রিফ্রেশ",update_order_status:"অর্ডারের অবস্থা পরিবর্তন",reply_to_support:"কাস্টমারকে উত্তর",save_tracking_settings:"পিক্সেল সেটিংস সংরক্ষণ",create_landing_page:"ল্যান্ডিং পেজ ড্রাফট তৈরি"}[aiActionPlan.action.type] || "অ্যাডমিন কাজ")} · অনুমোদন ছাড়া পরিবর্তন হবে না।</small><div className="admin-reply-row"><button type="button" disabled={aiActionBusy} onClick={handleExecuteAiAction}>{aiActionBusy ? "কাজ হচ্ছে..." : "অনুমোদন করে কাজটি করো"}</button><button type="button" disabled={aiActionBusy} onClick={()=>setAiActionPlan(null)}>বাতিল</button></div></>}</div></div>}</section><section className="staff-management ad-video-builder" id="admin-ad-video"><h2>🎬 AI পণ্যের বিজ্ঞাপন ভিডিও</h2><p>পণ্যের ছবি, বিবরণ ও দাম দিন। AI বিজ্ঞাপনের বাংলা লেখা তৈরি করবে এবং ব্রাউজারেই অ্যানিমেশন ও মিউজিকসহ ভিডিও রেন্ডার করবে।</p><div className="pixel-settings"><label>পণ্যের ছবি (একসঙ্গে যত খুশি নির্বাচন করুন)<input type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" onChange={e=>{const files=Array.from(e.target.files || []);setAdForm(v=>({...v,images:files}));setAdImagePreviews(files.map(file=>URL.createObjectURL(file)));}} /></label>{adImagePreviews.length>0 && <div className="product-upload-previews">{adImagePreviews.map((src,idx)=><img key={src} src={src} alt={`বিজ্ঞাপনের ছবি ${idx+1}`} />)}</div>}<small>ছবির সংখ্যায় কোনো নির্দিষ্ট সীমা নেই · JPG, PNG, WEBP বা GIF</small><label>পণ্যের নাম<input value={adForm.title} onChange={e=>setAdForm(v=>({...v,title:e.target.value}))} placeholder="যেমন: Wireless Headphone" /></label><label>পণ্যের বিবরণ<textarea rows="3" value={adForm.description} onChange={e=>setAdForm(v=>({...v,description:e.target.value}))} placeholder="পণ্যের বৈশিষ্ট্য ও সুবিধা লিখুন" /></label><label>আসল দাম (৳)<input type="number" min="1" value={adForm.regularPrice} onChange={e=>setAdForm(v=>({...v,regularPrice:e.target.value}))} /></label><label>অফার দাম (না থাকলে খালি রাখুন)<input type="number" min="1" value={adForm.offerPrice} onChange={e=>setAdForm(v=>({...v,offerPrice:e.target.value}))} /></label><label>ভিডিওর দৈর্ঘ্য<select value={adForm.duration} onChange={e=>setAdForm(v=>({...v,duration:e.target.value}))}><option value="10">১০ সেকেন্ড</option><option value="15">১৫ সেকেন্ড</option><option value="20">২০ সেকেন্ড</option><option value="30">৩০ সেকেন্ড</option></select></label><button type="button" onClick={handleGenerateAdScript} disabled={adBusy}>✨ AI দিয়ে বিজ্ঞাপনের লেখা তৈরি</button>{adScript && <div className="landing-ai-preview"><b>বাংলা ভয়েসওভার স্ক্রিপ্ট</b><p>{adScript}</p><div className="admin-reply-row"><button type="button" onClick={handleGenerateAdVoice} disabled={adBusy}>{adBusy ? "AI ভয়েস তৈরি হচ্ছে..." : "🎙️ AI বাংলা ভয়েস তৈরি করুন"}</button><button type="button" onClick={handlePlayAdVoice} disabled={adBusy || !adScript.trim()}>🔊 ভয়েস শুনুন</button></div>{adVoiceUrl && <audio controls preload="metadata" src={adVoiceUrl} style={{width:"100%",marginTop:10}} />}</div>}<button type="button" onClick={handleCreateAdVideo} disabled={adBusy}>{adBusy ? "ভিডিও তৈরি হচ্ছে... " + adProgress + "%" : "🎥 বাংলা ভয়েস ও মিউজিকসহ ভিডিও তৈরি করুন"}</button>{adBusy && <div className="ad-progress"><span style={{width:adProgress + "%"}} /></div>}{adVideoUrl && <div className="ad-video-result"><video controls playsInline src={adVideoUrl} /><a className="gold-button" href={adVideoUrl} download={"ms-habib-ad." + adVideoType}>ভিডিও সংরক্ষণ করুন</a><small>ফাইল: {adVideoType.toUpperCase()} · MP4 সমর্থন না থাকলে WebM তৈরি হবে।</small></div>}{adStatus && <p className="form-status">{adStatus}</p>}<small>নোট: AI বাংলা ভয়েস Gemini TTS দিয়ে তৈরি হয় এবং ভিডিওর সঙ্গে ব্যাকগ্রাউন্ড মিউজিকসহ মিশে যায়। ভয়েস তৈরিতে Gemini API-এর TTS মডেলের অ্যাক্সেস প্রয়োজন।</small></div></section>{canManageStoreAccount() && <section className="staff-management" id="admin-staff-access"><h2>Staff Access Management</h2><p>কর্মী শুধু পণ্য আপলোড, নতুন অর্ডার নিশ্চিত এবং কাস্টমার মেসেজের উত্তর দিতে পারবেন।</p><form className="pixel-settings" onSubmit={handleInviteStaff}><label>কর্মীর ইমেইল<input type="email" required value={staffEmail} onChange={e=>setStaffEmail(e.target.value)} placeholder="staff@example.com" /></label><label>কর্মীর রোল<select value={staffRole} onChange={e=>setStaffRole(e.target.value)}><option value="worker">Worker — সীমিত অনুমতি</option><option value="moderator">Moderator — Owner-এর মতো অ্যাডমিন অনুমতি</option></select></label><button type="submit">কর্মীকে অ্যাক্সেস দিন</button></form>{staffStatus && <p className="form-status">{staffStatus}</p>}<div className="admin-list">{staffList.map(staff=><div key={staff.user_id}><b>{staff.email}</b><span>{staff.store_role === "moderator" ? "Moderator" : "Worker"} · {staff.is_active ? "সক্রিয়" : "অ্যাক্সেস বন্ধ"}</span><button type="button" onClick={()=>handleStaffToggle(staff.user_id,!staff.is_active)}>{staff.is_active ? "অ্যাক্সেস বন্ধ করুন" : "আবার চালু করুন"}</button></div>)}{!staffList.length && <p>এখনো কোনো কর্মী যোগ করা হয়নি।</p>}</div></section>}<div className="admin-stats">{canManageStoreAccount() && <><h2>আপনার অনুমোদনের অপেক্ষায় ({adminData.requests?.length || 0})</h2><div className="admin-list">{(adminData.requests || []).map(r=><div key={r.id}><b>{({order_status:"অর্ডারের অবস্থা পরিবর্তন",support_reply:"কাস্টমারকে উত্তর",tracking_settings:"পিক্সেল সেটিংস",product_create:"নতুন পণ্য",landing_page_create:"ল্যান্ডিং পেজ",courier_details:"কুরিয়ার তথ্য",steadfast_booking:"Steadfast বুকিং"}[r.action_type] || r.action_type)}</b><span>{r.requested_email} · {new Date(r.created_at).toLocaleString("bn-BD")}</span><small>{JSON.stringify(r.payload)}</small><div className="admin-reply-row"><button type="button" onClick={()=>handleReviewRequest(r.id,"approve")}>অনুমোদন করুন</button><button type="button" onClick={()=>handleReviewRequest(r.id,"reject")}>বাতিল করুন</button></div></div>)}{!adminData.requests?.length && <p>নতুন কোনো অনুমোদনের অনুরোধ নেই।</p>}</div></>}<div><b>{adminData.orders.length}</b><span>মোট অর্ডার</span></div><div><b>{adminData.orders.filter(o=>o.status === "returned").length}</b><span>মোট রিটার্ন</span></div><div><b>{adminData.orders.filter(o=>o.status === "cancelled").length}</b><span>বাতিল অর্ডার</span></div><div><b>{adminData.messages.length}</b><span>সাপোর্ট মেসেজ</span></div></div>{canManageStoreAccount() && <><h2 id="admin-landing-editor" className="admin-menu-target">🤖 AI ল্যান্ডিং পেজ নির্মাতা</h2><div className="landing-ai-builder">
<p>বাংলায় নির্দেশনা লিখুন—AI পেজের শিরোনাম, অফার, বিবরণ, সুবিধা ও অর্ডার অংশ তৈরি বা সম্পাদনা করবে।</p>
{editingLandingId && <p className="form-status">একটি পুরোনো পেজ সম্পাদনা করছেন। নতুন পেজ বানাতে “নতুন পেজ” চাপুন।</p>}
<label>যে পণ্যের জন্য পেজ (ঐচ্ছিক)<select value={landingProductId} onChange={e=>setLandingProductId(e.target.value)}><option value="">পণ্য নির্বাচন করুন</option>{adminData.products.map(p=><option key={p.id} value={p.id}>{p.name} · {p.price} ৳</option>)}</select></label>
<label>AI-কে নির্দেশনা<textarea rows="3" value={landingAiPrompt} onChange={e=>setLandingAiPrompt(e.target.value)} placeholder={editingLandingId ? "যেমন: শিরোনাম আরও আকর্ষণীয় করো, সুবিধাগুলো ছোট করো এবং অর্ডার বাটন স্পষ্ট করো।" : "যেমন: এই পণ্যের জন্য মোবাইল-ফ্রেন্ডলি আকর্ষণীয় অফার পেজ বানাও।"}/></label>
<div className="admin-action-row"><button type="button" onClick={handleGenerateLandingAI} disabled={landingAiBusy || !landingAiPrompt.trim()}>{landingAiBusy ? "AI কাজ করছে..." : editingLandingId ? "✨ AI দিয়ে পেজ সম্পাদনা" : "✨ AI দিয়ে পেজ তৈরি"}</button><button type="button" onClick={()=>{setEditingLandingId(null);setNewLanding({title:"",slug:"",content:"",is_published:false});setLandingAiDraft(null);setLandingAiPrompt("");setLandingProductId("");setLandingPreviewOpen(false);setLandingStatus("নতুন ল্যান্ডিং পেজ তৈরির ফর্ম প্রস্তুত।");}}>＋ নতুন পেজ</button></div>
</div>
<h2 id="admin-landing-editor-form" className="admin-menu-target">{editingLandingId ? "ল্যান্ডিং পেজ সম্পাদনা ও আপডেট" : "ল্যান্ডিং পেজ যাচাই ও সংরক্ষণ"}</h2>
<form className="pixel-settings landing-editor-form" onSubmit={handleAddLanding}>
<label>পেজের নাম<input required maxLength="120" value={newLanding.title} onChange={e=>{setNewLanding(v=>({...v,title:e.target.value}));setLandingAiDraft(d=>d?({...d,title:e.target.value}):d);}} placeholder="যেমন: ঈদ অফার"/></label>
<label>URL slug<input required pattern="[a-zA-Z0-9-]+" value={newLanding.slug} onChange={e=>setNewLanding(v=>({...v,slug:e.target.value}))} placeholder="eid-offer"/></label>
<label>সাব-শিরোনাম<input value={landingAiDraft?.subtitle || ""} onChange={e=>setLandingAiDraft(d=>({...d,subtitle:e.target.value}))} placeholder="আকর্ষণীয় ছোট উপশিরোনাম"/></label>
<label>পেজের বিবরণ<textarea rows="4" value={newLanding.content} onChange={e=>{setNewLanding(v=>({...v,content:e.target.value}));setLandingAiDraft(d=>d?({...d,description:e.target.value}):d);}} placeholder="পণ্যের বিবরণ ও অফারের কথা লিখুন"/></label>
<label>প্রধান সুবিধা (প্রতি লাইনে একটি)<textarea rows="3" value={(landingAiDraft?.benefits || []).join("\n")} onChange={e=>setLandingAiDraft(d=>({...d,benefits:e.target.value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,5)}))} placeholder="সহজ ব্যবহার\nসাশ্রয়ী দাম"/></label>
<label>কেন কিনবেন — শিরোনাম<input value={landingAiDraft?.why_title || ""} onChange={e=>setLandingAiDraft(d=>({...d,why_title:e.target.value}))}/></label>
<label>কেন কিনবেন — সুবিধা (প্রতি লাইনে একটি)<textarea rows="3" value={(landingAiDraft?.why_buy || []).join("\n")} onChange={e=>setLandingAiDraft(d=>({...d,why_buy:e.target.value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,5)}))}/></label>
<label>অর্ডার করার ধাপ (প্রতি লাইনে একটি)<textarea rows="3" value={(landingAiDraft?.order_steps || []).join("\n")} onChange={e=>setLandingAiDraft(d=>({...d,order_steps:e.target.value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,4)}))}/></label>
<label>অফার ব্যাজ<input value={landingAiDraft?.offer_label || ""} onChange={e=>setLandingAiDraft(d=>({...d,offer_label:e.target.value}))}/></label>
<label>অর্ডার বাটনের লেখা<input value={landingAiDraft?.cta_text || ""} onChange={e=>setLandingAiDraft(d=>({...d,cta_text:e.target.value}))}/></label>
<div className="admin-action-row"><button type="button" onClick={()=>setLandingPreviewOpen(v=>!v)}>{landingPreviewOpen ? "প্রিভিউ বন্ধ করুন" : "👁 সম্পূর্ণ পেজ প্রিভিউ"}</button><button type="button" onClick={()=>{setLandingAiDraft(d=>d?({...d,description:newLanding.content}):{title:newLanding.title,description:newLanding.content,benefits:[],why_buy:[],order_steps:[],offer_label:"বিশেষ অফার",cta_text:"এখনই অর্ডার করুন",product:null});setLandingPreviewOpen(true);}}>প্রিভিউ আপডেট</button></div>
{landingPreviewOpen && <div className="landing-full-preview"><div className="landing-preview-toolbar"><b>কাস্টমার যেভাবে পেজটি দেখবেন</b><span>শুধু প্রিভিউ · এখনো লাইভ নয়</span></div><LandingSalesPage page={{title:newLanding.title || "আপনার ল্যান্ডিং পেজ",slug:newLanding.slug,content:landingAiDraft || {description:newLanding.content}}} catalogProducts={catalogProducts} onOrder={()=>setLandingStatus("এটি প্রিভিউ মোড—এখান থেকে বাস্তব অর্ডার নেওয়া হয় না।")} money={money}/></div>}
<label className="checkbox-label"><input type="checkbox" checked={newLanding.is_published} onChange={e=>setNewLanding(v=>({...v,is_published:e.target.checked}))}/> আমি যাচাই করেছি, এখন প্রকাশ করুন</label>
<button type="submit" disabled={landingBusy}>{landingBusy ? "সংরক্ষণ হচ্ছে..." : editingLandingId ? (newLanding.is_published ? "পরিবর্তন সংরক্ষণ ও প্রকাশ" : "পরিবর্তন সংরক্ষণ") : (newLanding.is_published ? "ল্যান্ডিং পেজ প্রকাশ করুন" : "ড্রাফট সংরক্ষণ করুন")}</button>
{landingStatus && <p className="form-status">{landingStatus}</p>}
</form>
<h2 id="admin-landing-pages" className="admin-menu-target">তৈরি করা ল্যান্ডিং পেজ</h2><div className="admin-list">{adminData.landingPages.map(p=><div key={p.id}><b>{p.title}</b><span>/{p.slug} · {p.is_published ? "প্রকাশিত" : "ড্রাফট"}</span><div className="admin-action-row"><button type="button" onClick={()=>handleEditLanding(p)}>সম্পাদনা</button><button type="button" onClick={()=>handleToggleLanding(p)}>{p.is_published ? "আনপাবলিশ" : "প্রকাশ করুন"}</button><button type="button" onClick={()=>window.open("?page="+encodeURIComponent(p.slug),"_blank","noopener,noreferrer")}>লাইভ পেজ দেখুন</button><button type="button" onClick={()=>handleDeleteLanding(p)}>মুছুন</button></div></div>)}{!adminData.landingPages.length && <p>এখনো কোনো ল্যান্ডিং পেজ নেই।</p>}</div></>}
<h2 id="admin-add-product" className="admin-menu-target">Add product</h2><form className="pixel-settings" onSubmit={handleAddProduct}><label>পণ্যের নাম<input required value={newProduct.name} onChange={e=>setNewProduct(v=>({...v,name:e.target.value}))} placeholder="পণ্যের নাম" /></label><label>ক্যাটাগরি<select value={newProduct.category_id} onChange={e=>setNewProduct(v=>({...v,category_id:e.target.value}))}>{categories.slice(1).map(cat=><option key={cat.dbId} value={cat.dbId}>{cat.name}</option>)}</select></label><label>আসল দাম (৳)<input type="number" min="0.01" step="0.01" required value={newProduct.compare_at_price} onChange={e=>setNewProduct(v=>({...v,compare_at_price:e.target.value}))} placeholder="যেমন: ১৫০০" /></label><label>অফার দাম (৳) — না থাকলে খালি রাখুন<input type="number" min="0.01" step="0.01" value={newProduct.price} onChange={e=>setNewProduct(v=>({...v,price:e.target.value}))} placeholder="যেমন: ১২০০" /></label><small>অফার দাম আসল দামের চেয়ে কম হলে কাস্টমার ছাড়সহ দাম দেখবেন।</small><label>পণ্যের ধরন<select value={newProduct.product_type} onChange={e=>setNewProduct(v=>({...v,product_type:e.target.value}))}><option value="physical">ফিজিক্যাল পণ্য</option><option value="digital">ডিজিটাল পণ্য</option></select></label><label>ডেলিভারি পদ্ধতি<select value={newProduct.delivery_method} onChange={e=>setNewProduct(v=>({...v,delivery_method:e.target.value}))}><option value="manual">অ্যাডমিন ম্যানুয়ালি ডেলিভারি করবেন</option><option value="automatic">অটোমেটিক কোড/ডেলিভারি</option></select></label>{newProduct.product_type === "digital" && <><label>ডিজিটাল ডেলিভারি নির্দেশনা<input value={newProduct.delivery_note} onChange={e=>setNewProduct(v=>({...v,delivery_note:e.target.value}))} placeholder="যেমন: Player ID প্রয়োজন / কোড পাঠানো হবে" /></label><label><span><input type="checkbox" checked={newProduct.requires_player_id} onChange={e=>setNewProduct(v=>({...v,requires_player_id:e.target.checked}))} /> অর্ডারের সময় Player ID / প্রয়োজনীয় তথ্য নিতে হবে</span></label><small>শুধু বৈধ ও অনুমোদিত টপ-আপ, গিফট কোড বা সাবস্ক্রিপশন সরবরাহ করুন। গ্রাহকের পাসওয়ার্ড নেবেন না।</small></>}<label>স্টক সংখ্যা<input type="number" min="0" value={newProduct.stock_quantity} onChange={e=>setNewProduct(v=>({...v,stock_quantity:e.target.value}))} /></label><label>একাধিক ছবি গ্যালারি থেকে নির্বাচন করুন<input type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" onChange={e=>{const files=Array.from(e.target.files || []).slice(0,8);setProductImageFiles(files);setProductImagePreviews(files.map(file=>URL.createObjectURL(file)));}} /></label>{productImagePreviews.length>0 && <div className="product-upload-previews">{productImagePreviews.map((src,idx)=><img key={src} src={src} alt={`নির্বাচিত ছবি ${idx+1}`} />)}</div>}<small>সর্বোচ্চ ৮টি ছবি · JPG, PNG, WEBP বা GIF · প্রতিটি ছবি সর্বোচ্চ ৫ MB</small><label>অথবা ছবির URL<input type="url" value={newProduct.image_url} onChange={e=>setNewProduct(v=>({...v,image_url:e.target.value}))} placeholder="https://..." /></label><label>বিবরণ<textarea value={newProduct.description} onChange={e=>setNewProduct(v=>({...v,description:e.target.value}))} rows="2" /></label><button type="submit" disabled={productBusy}>{productBusy ? "যোগ হচ্ছে..." : "পণ্য যোগ করুন"}</button>{productStatus && <p className="form-status">{productStatus}</p>}</form><h2 id="admin-current-products" className="admin-menu-target">বর্তমান পণ্য</h2><div className="admin-list">{adminData.products.map(p=><div key={p.id}><b>{p.name}</b><span>{p.store_categories?.name || "ক্যাটাগরি"} · {p.price} ৳ · {p.product_type === "digital" ? "ডিজিটাল" : "ফিজিক্যাল"} · স্টক {p.stock_quantity}</span>{canManageStoreAccount() && <div className="admin-action-row"><button type="button" onClick={()=>handleEditProduct(p)}>সম্পাদনা</button><button type="button" onClick={()=>handleDeleteProduct(p)}>মুছুন</button></div>}</div>)}{!adminData.products.length && <p>এখনো কোনো পণ্য যোগ করা হয়নি।</p>}</div>{editingProductId && <div className="product-detail-backdrop" role="presentation"><form className="product-edit-modal" onSubmit={handleSaveEditedProduct}><div className="product-edit-heading"><div><span>PRODUCT MANAGEMENT</span><h3>পণ্য সম্পাদনা</h3></div><button type="button" className="product-edit-close" onClick={()=>setEditingProductId("")}>✕</button></div><label>পণ্যের নাম<input required value={editProductDraft.name} onChange={e=>setEditProductDraft(v=>({...v,name:e.target.value}))}/></label><label>ক্যাটাগরি<select value={editProductDraft.category_id} onChange={e=>setEditProductDraft(v=>({...v,category_id:e.target.value}))}>{categories.slice(1).map(cat=><option key={cat.dbId} value={cat.dbId}>{cat.name}</option>)}</select></label><div className="product-edit-grid"><label>বিক্রয় / অফার দাম (৳)<input type="number" min="0.01" step="0.01" required value={editProductDraft.price} onChange={e=>setEditProductDraft(v=>({...v,price:e.target.value}))}/></label><label>আসল দাম (৳)<input type="number" min="0" step="0.01" value={editProductDraft.compare_at_price} onChange={e=>setEditProductDraft(v=>({...v,compare_at_price:e.target.value}))}/></label><label>স্টক সংখ্যা<input type="number" min="0" step="1" value={editProductDraft.stock_quantity} onChange={e=>setEditProductDraft(v=>({...v,stock_quantity:e.target.value}))}/></label><label>পণ্যের ধরন<select value={editProductDraft.product_type} onChange={e=>setEditProductDraft(v=>({...v,product_type:e.target.value}))}><option value="physical">ফিজিক্যাল পণ্য</option><option value="digital">ডিজিটাল পণ্য</option></select></label></div><label>ছবির URL<input type="url" value={editProductDraft.image_url} onChange={e=>setEditProductDraft(v=>({...v,image_url:e.target.value}))} placeholder="https://..."/></label><label>পণ্যের বিবরণ<textarea rows="4" value={editProductDraft.description} onChange={e=>setEditProductDraft(v=>({...v,description:e.target.value}))}/></label>{editProductDraft.product_type === "digital" && <><label>ডেলিভারি পদ্ধতি<select value={editProductDraft.delivery_method} onChange={e=>setEditProductDraft(v=>({...v,delivery_method:e.target.value}))}><option value="manual">ম্যানুয়াল</option><option value="automatic">অটোমেটিক</option></select></label><label>ডিজিটাল ডেলিভারি নির্দেশনা<input value={editProductDraft.delivery_note} onChange={e=>setEditProductDraft(v=>({...v,delivery_note:e.target.value}))}/></label><label className="product-edit-check"><input type="checkbox" checked={editProductDraft.requires_player_id} onChange={e=>setEditProductDraft(v=>({...v,requires_player_id:e.target.checked}))}/> অর্ডারের সময় Player ID নিতে হবে</label></>}<div className="product-edit-actions"><button type="button" onClick={()=>setEditingProductId("")}>বাতিল</button><button type="submit" disabled={productBusy}>{productBusy ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}</button></div></form></div>}{canManageStoreAccount() && <><h2 id="admin-pixel-settings" className="admin-menu-target">Google, Meta ও TikTok Pixel সেটিংস</h2><form className="pixel-settings" onSubmit={handleSaveTracking}><label>Google Analytics / Google Tag ID<input value={tracking.google_tag_id || ""} onChange={e=>setTracking(v=>({...v,google_tag_id:e.target.value}))} placeholder="G-XXXXXXXXXX" /></label><label>Facebook / Meta Pixel ID<input value={tracking.meta_pixel_id || ""} onChange={e=>setTracking(v=>({...v,meta_pixel_id:e.target.value}))} placeholder="Meta Pixel ID" /></label><label>TikTok Pixel ID<input value={tracking.tiktok_pixel_id || ""} onChange={e=>setTracking(v=>({...v,tiktok_pixel_id:e.target.value}))} placeholder="TikTok Pixel ID" /></label><button type="submit">পিক্সেল সেটিংস সংরক্ষণ</button>{trackingStatus && <p className="form-status">{trackingStatus}</p>}</form></> }<h2 id="admin-courier-delivery" className="admin-menu-target">🚚 কুরিয়ার ও ডেলিভারি</h2><p className="admin-section-hint">Steadfast বুকিং, কুরিয়ার সার্ভিস ও ট্র্যাকিং নম্বর এখানে পরিচালনা করুন।</p><h2 id="admin-recent-orders" className="admin-menu-target">সাম্প্রতিক অর্ডার</h2>{adminActionStatus && <p className="form-status">{adminActionStatus}</p>}<div className="admin-list">{adminData.orders.map(o=><div key={o.id}><b>{o.order_number}</b><span>{o.customer_name} · {o.customer_phone}</span><strong>{o.total_amount} ৳ · {o.status}</strong><small>{orderSummary(o.notes)}</small>{o.delivery_address && <small>ডেলিভারি ঠিকানা: {o.delivery_address}</small>}{o.digital_customer_info && <small>ডিজিটাল পণ্যের তথ্য: {o.digital_customer_info}</small>}{canManageStoreAccount() ? <><div className="courier-fields"><input defaultValue={o.courier_name || ""} placeholder="কুরিয়ার সার্ভিস" onBlur={e=>handleCourierUpdate(o.id,"courier_name",e.target.value)} /><input defaultValue={o.tracking_number || ""} placeholder="ট্র্যাকিং নম্বর" onBlur={e=>handleCourierUpdate(o.id,"tracking_number",e.target.value)} /></div><button type="button" className="admin-status-select" disabled={courierBusyId===o.id || Boolean(o.steadfast_consignment_id) || !o.delivery_address || !["confirmed","processing"].includes(o.status)} onClick={()=>handleSteadfastBooking(o.id)}>{courierBusyId===o.id ? "বুকিং হচ্ছে..." : o.steadfast_consignment_id ? "Steadfast বুক হয়েছে" : "Steadfast-এ পাঠান"}</button><select className="admin-status-select" value={o.status} onChange={e=>handleOrderStatus(o.id,e.target.value)}><option value="pending">নতুন</option><option value="confirmed">নিশ্চিত</option><option value="processing">প্রস্তুত হচ্ছে</option><option value="shipped">কুরিয়ারে পাঠানো</option><option value="delivered">ডেলিভারি সম্পন্ন</option><option value="cancelled">বাতিল</option><option value="returned">রিটার্ন</option></select></> : <button type="button" className="admin-status-select" disabled={o.status !== "pending"} onClick={()=>handleOrderStatus(o.id,"confirmed")}>{o.status === "pending" ? "অর্ডার নিশ্চিত করুন" : "অবস্থা: "+o.status}</button>}</div>)}{!adminData.orders.length && <p>এখনো কোনো অর্ডার নেই।</p>}</div>{canManageStoreAccount() && <><h2>মোবাইল নম্বর দিয়ে কাস্টমার প্রোফাইল</h2>
<div className="customer-lookup">
<label>কাস্টমারের মোবাইল নম্বর<input type="tel" inputMode="numeric" value={customerLookupPhone} onChange={e=>setCustomerLookupPhone(e.target.value)} placeholder="01XXXXXXXXX" /></label>
{customerLookupPhone.trim().length>0 && searchedCustomerPhone.length<6 && <small>কমপক্ষে ৬টি সংখ্যা লিখুন।</small>}
{searchedCustomerPhone.length >= 6 ? (customerOrders.length > 0 ? <div className="customer-profile-result"><div className="customer-profile-head"><div><b>{customerOrders[0].customer_name || "কাস্টমার"}</b><span>{customerOrders[0].customer_phone}</span></div><button type="button" onClick={()=>setCustomerLookupPhone("")}>মুছুন</button></div><div className="customer-profile-stats"><div><b>{customerOrderStats.total}</b><span>মোট অর্ডার</span></div><div><b>{customerOrderStats.received}</b><span>রিসিভ করেছে</span></div><div><b>{customerOrderStats.cancelled}</b><span>ক্যানসেল</span></div><div><b>{customerOrderStats.notReceived}</b><span>রিসিভ করেনি / রিটার্ন</span></div><div><b>{customerOrderStats.inProgress}</b><span>চলমান</span></div></div><h3>এই কাস্টমারের অর্ডার ইতিহাস</h3><div className="admin-list">{customerOrders.map(order=><div key={order.id}><b>অর্ডার #{order.order_number || order.id.slice(0,8)}</b><span>{new Date(order.created_at).toLocaleString("bn-BD")} · {money(order.total_amount)}</span><strong>স্ট্যাটাস: {({pending:"নতুন / পেন্ডিং",confirmed:"নিশ্চিত",processing:"প্রস্তুত হচ্ছে",shipped:"কুরিয়ারে পাঠানো",delivered:"ডেলিভারি পেয়েছে",cancelled:"ক্যানসেল",returned:"রিসিভ করেনি / রিটার্ন"})[order.status] || order.status}</strong>{order.delivery_address && <small>ঠিকানা: {order.delivery_address}</small>}</div>)}</div></div> : <p>এই নম্বরে কোনো অর্ডার পাওয়া যায়নি।</p>) : null}
</div>
<h2 id="admin-customer-stats" className="admin-menu-target">কাস্টমারভিত্তিক অর্ডার হিসাব</h2><div className="admin-list">{customerStats.map(customer=><div key={customer.phone || customer.name}><b>{customer.name}</b><span>{customer.phone}</span><strong>মোট {customer.total}টি · রিসিভ {customer.received}টি · রিটার্ন {customer.returned}টি · বাতিল {customer.cancelled}টি</strong></div>)}{!customerStats.length && <p>কাস্টমারের অর্ডার আসলে এখানে হিসাব দেখা যাবে।</p>}</div></> }<h2 id="admin-support-inbox" className="admin-menu-target">কাস্টমার মেসেজ · Help &amp; Support Inbox</h2><div className="admin-list">{adminData.messages.map(m=><div key={m.id}><b>{m.customer_name} · {m.customer_phone}</b><span>{m.message}</span>{m.customer_image_url && <a href={m.customer_image_url} target="_blank" rel="noreferrer"><img className="chat-attachment" src={m.customer_image_url} alt="কাস্টমারের পাঠানো ছবি" /></a>}{m.ai_reply && <small>AI উত্তর: {m.ai_reply}</small>}<small>{m.status}</small>{m.admin_reply && <small>আপনার উত্তর: {m.admin_reply}</small>}{m.admin_image_url && <a href={m.admin_image_url} target="_blank" rel="noreferrer"><img className="chat-attachment" src={m.admin_image_url} alt="অ্যাডমিনের পাঠানো ছবি" /></a>}<div className="admin-reply-row"><input value={replyDrafts[m.id] || ""} onChange={e=>setReplyDrafts(current=>({...current,[m.id]:e.target.value}))} placeholder="কাস্টমারকে উত্তর লিখুন..." /><label className="chat-image-picker">📎 ছবি<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e=>setStaffChatImages(current=>({...current,[m.id]:e.target.files?.[0] || null}))} /></label><button onClick={()=>handleSupportReply(m.id)}>উত্তর / ছবি পাঠান</button></div></div>)}{!adminData.messages.length && <p>নতুন মেসেজ নেই।</p>}</div></>}</div></main> : panel === "landing-detail" ? (
      <main className="subpage">
        <button className="back-link" onClick={() => setPanel("")}>← দোকানে ফিরে যান</button>
        {activeLandingPage ? (
          <LandingSalesPage
            page={activeLandingPage}
            catalogProducts={catalogProducts}
            onOrder={product => {
              setCart(items => [...items, {...product, id: product.dbId || product.id}]);
              setCartOpen(true);
              setCheckoutOpen(true);
            }}
            money={money}
          />
        ) : (
          <div>
            <h1>এই ল্যান্ডিং পেজটি পাওয়া যায়নি</h1>
            <p>লিংকটি ভুল হতে পারে অথবা পেজটি প্রকাশ করা হয়নি।</p>
          </div>
        )}
      </main>
    ) : panel === "landing" ? (
      <main className="subpage">
        <button className="back-link" onClick={() => setPanel("")}>← দোকানে ফিরে যান</button>
        <div className="section-kicker">CAMPAIGN PAGES</div>
        <h1>লাইভ ল্যান্ডিং পেজ</h1>
        <p>প্রকাশিত অফার ও প্রচারাভিযানের পেজগুলো এখানে দেখা যাবে।</p>
        <div className="landing-preview-grid">
          {publicLandingPages.map(page => (
            <a key={page.slug} href={"/?page=" + encodeURIComponent(page.slug)}>
              <b>{page.title}</b><span>প্রচার পেজ খুলুন →</span>
            </a>
          ))}
          {!publicLandingPages.length && <div><b>এখনো কোনো পেজ প্রকাশ করা হয়নি</b><span>অ্যাডমিন প্যানেল থেকে পেজ তৈরি করুন।</span></div>}
        </div>
      </main>
    ) <><h1>এই ল্যান্ডিং পেজটি পাওয়া যায়নি</h1><p>লিংকটি ভুল হতে পারে অথবা পেজটি প্রকাশ করা হয়নি।</p></>}</main> : panel === "landing" ? <main className="subpage"><button className="back-link" onClick={() => setPanel("")}>← দোকানে ফিরে যান</button><div className="section-kicker">CAMPAIGN PAGES</div><h1>লাইভ ল্যান্ডিং পেজ</h1><p>প্রকাশিত অফার ও প্রচারাভিযানের পেজগুলো এখানে দেখা যাবে।</p><div className="landing-preview-grid">{publicLandingPages.map(page=><a key={page.slug} href={"/?page="+encodeURIComponent(page.slug)}><b>{page.title}</b><span>প্রচার পেজ খুলুন →</span></a>)}{!publicLandingPages.length && <div><b>এখনো কোনো পেজ প্রকাশ করা হয়নি</b><span>অ্যাডমিন প্যানেল থেকে পেজ তৈরি করুন।</span></div>}</div></main> : <>
    <main>
      <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><span></span> {T.welcome}</div><h1>{T.title1}<br/><em>{T.title2}</em></h1><p>{T.intro}</p><div className="hero-actions"><a className="gold-button" href="#products">{T.shop} <span>↗</span></a><a className="text-link" href="#categories">{T.viewCats}</a></div><div className="hero-trust"><span>✓</span> {T.trust1} <i></i> {T.trust2} <i></i> {T.trust3}</div></div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-glow"></div><div className="hero-card"><div className="hero-card-top">DISCOVER MORE <span>*</span></div><div className="shopping-art">🛒</div><strong>{T.title1}<br/>{T.title2}</strong><small>MS HABIB STORE</small></div><div className="float-label label-left">⌘ &nbsp; Gadgets</div><div className="float-label label-right">⌂ &nbsp; Home &amp; Living</div><div className="hero-spark">*</div></div><div className="hero-count">01 <span>/ 04</span></div>
      </section>
      <section className="benefits"><div><span className="benefit-icon">🚚</span><p><b>{T.benefit1}</b><small>{T.benefit1s}</small></p></div><div><span className="benefit-icon">♡</span><p><b>{T.benefit2}</b><small>{T.benefit2s}</small></p></div><div><span className="benefit-icon">⌕</span><p><b>{T.benefit3}</b><small>{T.benefit3s}</small></p></div></section>
      {specialOfferProducts.length > 0 && (() => { const p = specialOfferProducts[specialOfferIndex % specialOfferProducts.length]; const regular = Number(p.old || p.compare_at_price || 0); const price = Number(p.price || 0); const discount = regular > 0 ? Math.round((regular-price)*100/regular) : 0; const photo = p.image_urls?.[0] || p.image_url || ""; return <section className="special-offer-strip" aria-label="লাইভ বিশেষ অফার"><div className="special-offer-heading"><span className="special-offer-live"><i/> LIVE OFFER</span><div><h2>আজকের বিশেষ অফার</h2><p>সীমিত সময়ের ছাড় — মিস করবেন না!</p></div><span className="special-offer-count">{String((specialOfferIndex % specialOfferProducts.length)+1).padStart(2,"0")} / {String(specialOfferProducts.length).padStart(2,"0")}</span></div><button type="button" className="special-offer-slide" onClick={()=>{setSelectedProduct(p);setProductOrderQuantity(1);setProductOrderStatus("");}}><span className="special-offer-media">{photo ? <img src={photo} alt={p.name}/> : <span>🛍️</span>}<b>{discount>0 ? discount+"% ছাড়" : "বিশেষ অফার"}</b></span><span className="special-offer-copy"><small>FEATURED DEAL</small><strong>{p.name}</strong><span className="special-offer-prices"><b>{money(price)}</b><del>{money(regular)}</del></span><em>অফারটি দেখতে ক্লিক করুন <span>↗</span></em></span><span className="special-offer-play">↗</span></button><div className="special-offer-dots">{specialOfferProducts.map((item,i)=><button key={item.id} aria-label={"অফার "+(i+1)} className={i===specialOfferIndex?"active":""} onClick={()=>setSpecialOfferIndex(i)}/>)}</div></section>; })()}
      <section className="catalog" id="categories"><div className="section-kicker">EXPLORE OUR STORE</div><div className="section-heading"><div><h2>{T.explore} <em>{T.allCats}</em></h2><p>{T.choose}</p></div><div className="category-count"><b>১০</b><small>{T.count}</small></div></div>
        <div className="category-pills">{categories.map(cat => <button key={cat.id} className={active === cat.id ? "category-pill active" : "category-pill"} onClick={() => setActive(cat.id)}><span className={cat.brand ? "category-icon category-brand "+cat.brand : "category-icon"}>{cat.icon}</span>{cat.name}</button>)}</div>
        <div className="catalog-products-layout" id="products"><aside className="catalog-search-sidebar"><div className="catalog-search-title">পণ্য খুঁজুন</div><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder={T.search}/></label><span className="results-note">{visibleProducts.length}{T.showing}</span></aside><div className="catalog-products-main"><div className="product-grid">{visibleProducts.map((p,i) => <article className="product-card" key={p.id} onClick={()=>{setSelectedProduct(p);setProductOrderQuantity(1);setProductOrderStatus("");}} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelectedProduct(p);setProductOrderQuantity(1);setProductOrderStatus("");}}}><div className={`product-visual ${p.tone}`}><span className="product-number">{String(i+1).padStart(2,"0")}</span><span className="product-tag">{p.tag}</span>{(p.image_urls?.length || p.image_url) ? <img className="product-photo" src={(p.image_urls?.length ? p.image_urls : [p.image_url])[selectedProductImages[p.id] || 0]} alt={p.name} loading="lazy" /> : <span className="product-art">{p.art}</span>}</div><div className="product-info"><h3>{p.name}</h3><div className="price-row"><b>{money(p.price)}</b>{p.old>0 && <del>{money(p.old)}</del>}</div><button type="button" className="add-button" onClick={e=>{e.stopPropagation();setSelectedProduct(p);setProductOrderQuantity(1);setProductOrderStatus("");}}>বিস্তারিত দেখুন ও অর্ডার করুন <span>→</span></button></div></article>)}{visibleProducts.length===0 && <div className="empty-state">{T.none}</div>}</div></div></div>
      </section><section className="closing-banner" id="about"><div><span className="section-kicker">SHOP WITH CONFIDENCE</span><h2>{T.closing1}<br/><em>{T.closing2}</em></h2><p>{T.closing3}</p></div><a className="gold-button" href="#products">{T.products} →</a></section>
    </main><footer><div className="footer-brand">MS HABIB STORE</div><p>{T.footer}</p><div className="footer-address"><strong>ব্যবসায়িক ঠিকানা</strong><p>BABURHAT BAZAR, NAZIRPUR, PIROJPUR – 8540, BANGLADESH</p><a href="https://www.google.com/maps/search/?api=1&query=BABURHAT+BAZAR%2C+NAZIRPUR%2C+PIROJPUR+8540%2C+BANGLADESH" target="_blank" rel="noreferrer">Google Maps-এ ঠিকানা দেখুন ↗</a><div className="footer-contact"><strong>জরুরি যোগাযোগ (শুধু WhatsApp)</strong><p><a href="https://wa.me/8801518377817" target="_blank" rel="noreferrer">WhatsApp-এ মেসেজ করুন ↗</a></p></div></div><small>{T.rights}</small></footer></>}
    {menuOpen && <div className="drawer-backdrop menu-backdrop" onClick={() => setMenuOpen(false)}><aside className="side-menu" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>সব মেনু</h2><button onClick={()=>setMenuOpen(false)}>×</button></div><button onClick={()=>{setPanel("");setMenuOpen(false)}}>⌂ &nbsp; হোম</button><div className="menu-label">ক্যাটাগরি</div>{categories.slice(1).map(cat=><button key={cat.id} onClick={()=>{setActive(cat.id);setPanel("");setMenuOpen(false);setTimeout(()=>document.getElementById("categories")?.scrollIntoView({behavior:"smooth"}),50)}}>{cat.icon} &nbsp; {cat.name}</button>)}<div className="menu-label">ব্যবস্থাপনা ও সহায়তা</div><button onClick={()=>openPanel("landing")}>▣ &nbsp; লাইভ ল্যান্ডিং পেজ</button><button onClick={()=>openPanel("support")}>✉ &nbsp; কাস্টমার সাপোর্ট</button>{adminUser ? <><button onClick={()=>openPanel("admin")}>⚙ &nbsp; অ্যাডমিন প্যানেল</button><button onClick={()=>{signOutAdmin();setAdminUser(null);setAdminData({orders:[],messages:[],products:[],landingPages:[]});setAdminError("");setPanel("");setMenuOpen(false);}}>↪ &nbsp; অ্যাডমিন লগআউট</button></> : <button onClick={()=>openPanel("admin")}>🔐 &nbsp; অ্যাডমিন লগইন</button>}</aside></div>}
      {selectedProduct && <div className="product-detail-backdrop" onClick={()=>setSelectedProduct(null)}><section className="product-detail-modal" role="dialog" aria-modal="true" aria-label="পণ্যের বিস্তারিত" onClick={e=>e.stopPropagation()}><button type="button" className="product-detail-close" onClick={()=>setSelectedProduct(null)}>×</button><div className="product-detail-gallery">{(selectedProduct.image_urls?.length ? selectedProduct.image_urls : selectedProduct.image_url ? [selectedProduct.image_url] : []).length ? <><img className="product-detail-main-image" src={(selectedProduct.image_urls?.length ? selectedProduct.image_urls : [selectedProduct.image_url])[selectedProductImages[selectedProduct.id] || 0]} alt={selectedProduct.name}/>{(selectedProduct.image_urls?.length||0)>1 && <div className="product-detail-thumbs">{selectedProduct.image_urls.map((url,idx)=><button type="button" key={url+idx} className={(selectedProductImages[selectedProduct.id]||0)===idx?"active":""} onClick={()=>setSelectedProductImages(current=>({...current,[selectedProduct.id]:idx}))}><img src={url} alt={selectedProduct.name}/></button>)}</div>}</> : <div className="product-detail-placeholder">{selectedProduct.art || "পণ্য"}</div>}</div><div className="product-detail-content"><span className="section-kicker">PRODUCT DETAILS</span><h2>{selectedProduct.name}</h2><div className="product-detail-price"><strong>{money(selectedProduct.price)}</strong>{selectedProduct.old>0 && <del>{money(selectedProduct.old)}</del>}</div><p className="product-detail-description">{selectedProduct.description || "এই পণ্য সম্পর্কে বিস্তারিত জানতে Help & Support-এ যোগাযোগ করুন।"}</p><form className="product-direct-order" onSubmit={submitProductOrder}><h3>সরাসরি অর্ডার করুন</h3><label>আপনার নাম<input value={checkoutName} onChange={e=>setCheckoutName(e.target.value)} required minLength="2" placeholder="সম্পূর্ণ নাম"/></label><label>মোবাইল নম্বর<input type="tel" inputMode="tel" value={checkoutPhone} onChange={e=>setCheckoutPhone(e.target.value)} required minLength="6" placeholder="01XXXXXXXXX"/></label><label>ডেলিভারি ঠিকানা<textarea value={checkoutAddress} onChange={e=>setCheckoutAddress(e.target.value)} rows="2" required={selectedProduct.product_type!=="digital"} placeholder="সম্পূর্ণ ঠিকানা"/></label>{selectedProduct.product_type==="digital" && <label>Player ID / প্রয়োজনীয় তথ্য<input value={digitalCustomerInfo} onChange={e=>setDigitalCustomerInfo(e.target.value)} placeholder="প্রযোজ্য হলে লিখুন"/></label>}<label>কত পিস নিতে চান?<div className="product-quantity-control"><button type="button" onClick={()=>setProductOrderQuantity(q=>Math.max(1,q-1))}>−</button><input type="number" min="1" max="99" value={productOrderQuantity} onChange={e=>setProductOrderQuantity(Math.max(1,Math.min(99,Number(e.target.value)||1)))}/><button type="button" onClick={()=>setProductOrderQuantity(q=>Math.min(99,q+1))}>＋</button></div></label><div className="product-order-total">মোট: <strong>{money(Number(selectedProduct.price||0)*productOrderQuantity)}</strong></div><button type="submit" disabled={orderBusy}>{orderBusy?"অর্ডার জমা হচ্ছে...":"অর্ডার কনফার্ম করুন"}</button>{productOrderStatus && <p className="form-status">{productOrderStatus}</p>}</form><button type="button" className="product-question-button" onClick={()=>{const image=(selectedProduct.image_urls?.length?selectedProduct.image_urls:[selectedProduct.image_url]).filter(Boolean)[0]||"";setSupportProductImageUrl(image);setMessage("আমি এই পণ্যটি সম্পর্কে আরও জানতে চাই: "+selectedProduct.name+"। দাম: "+money(selectedProduct.price)+"। অনুগ্রহ করে বিস্তারিত জানান।");setBargainProductId("");setBargainOffer(null);setSelectedProduct(null);openPanel("support");}}>পণ্য সম্পর্কে আরও জানতে চান? Help &amp; Support-এ লিখুন</button></div></section></div>}
    {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>{T.drawer}</h2><button onClick={() => setCartOpen(false)}>×</button></div>{cart.length ? <><div className="cart-items">{cart.map((item,i)=><div className="cart-item" key={`${item.id}-${i}`}><span>{item.art}</span><div><b>{item.name}</b><small>{money(item.price)} · {item.product_type === "digital" ? "ডিজিটাল পণ্য" : "ফিজিক্যাল পণ্য"}</small></div></div>)}</div><div className="cart-total"><b>{T.total}</b><strong>{money(cartTotal)}</strong></div>{orderStatus && <p className="form-status">{orderStatus}</p>}{!checkoutOpen ? <button className="checkout-button" onClick={()=>setCheckoutOpen(true)}>অর্ডার সম্পন্ন করুন</button> : <form className="checkout-form" onSubmit={submitOrder}><h3>ডেলিভারি তথ্য</h3><input value={checkoutName} onChange={e=>setCheckoutName(e.target.value)} placeholder="আপনার নাম" required minLength="2" /><input value={checkoutPhone} onChange={e=>setCheckoutPhone(e.target.value)} placeholder="মোবাইল নম্বর" required minLength="6" /><textarea value={checkoutAddress} onChange={e=>setCheckoutAddress(e.target.value)} placeholder={cart.some(item=>item.product_type === "digital") ? "ডেলিভারি ঠিকানা (ফিজিক্যাল পণ্য থাকলে)" : "সম্পূর্ণ ডেলিভারি ঠিকানা"} required={cart.some(item=>item.product_type !== "digital")} rows="3" />{cart.some(item=>item.product_type === "digital") && <textarea value={digitalCustomerInfo} onChange={e=>setDigitalCustomerInfo(e.target.value)} placeholder="Player ID / গিফট কার্ড বা সাবস্ক্রিপশনের প্রয়োজনীয় তথ্য (পাসওয়ার্ড নয়)" rows="2" />}<button type="submit" disabled={orderBusy}>{orderBusy ? "অর্ডার হচ্ছে..." : "অর্ডার নিশ্চিত করুন"}</button></form>}</> : <div className="empty-cart">{T.empty}</div>}</aside></div>}
  </div>;
}
