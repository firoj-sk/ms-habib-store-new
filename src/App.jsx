import React, { useEffect, useMemo, useState } from "react";
import { currentAdmin, signInAdmin, signOutAdmin, getAdminDashboard, sendCustomerMessage, getStoreCatalog, createCustomerOrder, updateOrderStatus, replyToSupportMessage, getTrackingSettings, saveTrackingSettings, createStoreProduct, createLandingPage, getPublishedLandingPages, getPublishedLandingPage, updateCourierDetails, bookSteadfastOrder, reviewStoreChangeRequest } from "./lib/storeApi.js";
import { installTrackingPixels } from "./lib/pixels.js";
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
  { id: "all", name: T.catAll, icon: "\u2726" },
  { id: "gadgets", dbId: "b5fb92a2-60c8-4a85-91cb-03d7fdfd2999", name: T.catGadgets, icon: "\u2318" },
  { id: "home", dbId: "67cbe1b6-bc30-46af-a3fd-8efb914945cb", name: T.catHome, icon: "\u2302" },
  { id: "fashion", dbId: "b763ff7a-cdd6-4cfb-9afc-192e0c3fa3e5", name: T.catFashion, icon: "\u25c7" },
  { id: "agri", dbId: "842629ef-9158-45fc-bc77-aa9751984ab4", name: T.catAgri, icon: "\u2726" },
  { id: "food", dbId: "d0019ea9-f80c-46b2-ba34-2b65f92217c9", name: T.catFood, icon: "\u25c7" },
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

export default function App() {
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState(new URLSearchParams(window.location.search).get("admin") === "1" ? "admin" : new URLSearchParams(window.location.search).has("page") ? "landing-detail" : "");
  const [adminUser, setAdminUser] = useState(currentAdmin());
  const [adminData, setAdminData] = useState({ orders: [], messages: [], products: [], landingPages: [], requests: [] });
  const [adminError, setAdminError] = useState("");
  const [adminBusy, setAdminBusy] = useState(false);
  const [supportName, setSupportName] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [supportStatus, setSupportStatus] = useState("");
  const [supportBusy, setSupportBusy] = useState(false);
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
  const [newProduct, setNewProduct] = useState({ name: "", category_id: categories[1].dbId, price: "", stock_quantity: "0", image_url: "", description: "" });
  const [productStatus, setProductStatus] = useState("");
  const [productBusy, setProductBusy] = useState(false);
  const [newLanding, setNewLanding] = useState({ title: "", slug: "", content: "", is_published: false });
  const [landingStatus, setLandingStatus] = useState("");
  const [landingBusy, setLandingBusy] = useState(false);
  const [publicLandingPages, setPublicLandingPages] = useState([]);
  const [activeLandingPage, setActiveLandingPage] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  useEffect(() => {
    getStoreCatalog().then(({ products: rows }) => {
      if (rows?.length) {
        const tones = ["lavender", "sand", "rose", "blue", "green", "ice"];
        setCatalogProducts(rows.map((p, i) => ({ id: p.id, dbId: p.id, name: p.name, description: p.description, category: ({ "home-living": "home", agriculture: "agri", "fish-food": "food" }[p.store_categories?.slug] || p.store_categories?.slug || "all"), price: Number(p.price), old: Number(p.compare_at_price || 0), tag: "পণ্য", art: "🛍️", tone: tones[i % tones.length], image_url: p.image_url })));
      } else { setCatalogProducts([]); }
      setCatalogLive(true);
    }).catch(() => setCatalogLive(false));
    if (currentAdmin()) getAdminDashboard().then(setAdminData).catch(() => {});
    getTrackingSettings().then(settings => { setTracking(settings); installTrackingPixels(settings); }).catch(() => {});
    getPublishedLandingPages().then(setPublicLandingPages).catch(() => {});
    const landingSlug = new URLSearchParams(window.location.search).get("page");
    if (landingSlug) getPublishedLandingPage(landingSlug).then(setActiveLandingPage).catch(() => {});
  }, []);
  const visibleProducts = useMemo(() => catalogProducts.filter((p) =>
    (active === "all" || p.category === active) && p.name.toLowerCase().includes(search.toLowerCase())
  ), [active, search, catalogProducts]);
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const openPanel = (name) => { setPanel(name); setMenuOpen(false); window.scrollTo({top:0,behavior:"smooth"}); };
  const sendMessage = async (e) => { e.preventDefault(); if (!message.trim() || !supportName.trim() || !supportPhone.trim()) { setSupportStatus("নাম, ফোন ও মেসেজ লিখুন।"); return; } setSupportBusy(true); setSupportStatus(""); try { await sendCustomerMessage({ name: supportName, phone: supportPhone, message }); setMessage(""); setSupportStatus("আপনার মেসেজ অ্যাডমিনের কাছে পাঠানো হয়েছে।"); } catch (err) { setSupportStatus(err.message || "মেসেজ পাঠানো যায়নি।"); } finally { setSupportBusy(false); } };
  const submitOrder = async (e) => { e.preventDefault(); if (!cart.length) return; setOrderBusy(true); setOrderStatus(""); try { const order = await createCustomerOrder({ name: checkoutName, phone: checkoutPhone, address: checkoutAddress, cart }); setOrderStatus("আপনার অর্ডার গ্রহণ করা হয়েছে। আমাদের টিম ফোনে যোগাযোগ করবে।"); setCart([]); setCheckoutOpen(false); setCheckoutName(""); setCheckoutPhone(""); setCheckoutAddress(""); } catch (err) { setOrderStatus(err.message || "অর্ডার করা যায়নি।"); } finally { setOrderBusy(false); } };
  const handleAddLanding = async (e) => { e.preventDefault(); setLandingBusy(true); setLandingStatus(""); try { const result = await createLandingPage(newLanding); if (!result?.pending) { setNewLanding({ title: "", slug: "", content: "", is_published: false }); } setAdminData(await getAdminDashboard()); setLandingStatus(result?.pending ? "অনুমোদনের জন্য Owner-এর কাছে পাঠানো হয়েছে।" : "ল্যান্ডিং পেজ তৈরি হয়েছে।"); } catch (err) { setLandingStatus(err.message || "ল্যান্ডিং পেজ তৈরি করা যায়নি।"); } finally { setLandingBusy(false); } };
  const handleAddProduct = async (e) => { e.preventDefault(); setProductBusy(true); setProductStatus(""); try { const result = await createStoreProduct(newProduct); if (!result?.pending) setNewProduct({ name: "", category_id: categories[1].dbId, price: "", stock_quantity: "0", image_url: "", description: "" }); setAdminData(await getAdminDashboard()); setProductStatus(result?.pending ? "অনুমোদনের জন্য Owner-এর কাছে পাঠানো হয়েছে।" : "নতুন পণ্য যোগ হয়েছে।"); } catch (err) { setProductStatus(err.message || "পণ্য যোগ করা যায়নি।"); } finally { setProductBusy(false); } };
  const handleSaveTracking = async (e) => { e.preventDefault(); try { const result = await saveTrackingSettings(tracking); if (!result?.pending) installTrackingPixels(tracking); setTrackingStatus(result?.pending ? "অনুমোদনের জন্য Owner-এর কাছে পাঠানো হয়েছে।" : "পিক্সেল সেটিংস সংরক্ষণ হয়েছে।"); } catch (err) { setTrackingStatus(err.message || "সেটিংস সংরক্ষণ করা যায়নি।"); } };
  const handleCourierUpdate = async (id, field, value) => { try { const result = await updateCourierDetails(id, { [field]: value }); setAdminActionStatus(result?.pending ? "কুরিয়ার পরিবর্তনের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।" : "কুরিয়ার তথ্য সংরক্ষণ হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "কুরিয়ার তথ্য সংরক্ষণ করা যায়নি।"); } };
  const handleSteadfastBooking = async (id) => { if (!window.confirm("এই অর্ডারটি Steadfast Courier-এ বুক করবেন? বুকিং করলে বাস্তব পার্সেল তৈরি হবে।")) return; setCourierBusyId(id); setAdminActionStatus(""); try { const result = await bookSteadfastOrder(id); await setAdminData(await getAdminDashboard()); if (result?.pending) { setAdminActionStatus("Steadfast বুকিংয়ের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।"); } else setAdminActionStatus(result.alreadyBooked ? `আগেই বুক করা হয়েছে। Tracking: ${result.tracking_code || result.consignment_id}` : `Steadfast বুকিং সফল। Tracking: ${result.tracking_code}`); } catch (err) { setAdminActionStatus(err.message || "Steadfast বুকিং করা যায়নি।"); } finally { setCourierBusyId(""); } };
  const handleOrderStatus = async (id, status) => { try { const result = await updateOrderStatus(id, status); setAdminData(await getAdminDashboard()); setAdminActionStatus(result?.pending ? "অর্ডার পরিবর্তনের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।" : "অর্ডারের অবস্থা আপডেট হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "আপডেট করা যায়নি।"); } };
  const handleSupportReply = async (id) => { const reply = replyDrafts[id] || ""; if (!reply.trim()) return; try { const result = await replyToSupportMessage(id, reply); if (!result?.pending) setReplyDrafts(current => ({ ...current, [id]: "" })); setAdminData(await getAdminDashboard()); setAdminActionStatus(result?.pending ? "উত্তরের অনুরোধ Owner-এর অনুমোদনের অপেক্ষায়।" : "কাস্টমারকে উত্তর পাঠানো হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "উত্তর পাঠানো যায়নি।"); } };
  const handleReviewRequest = async (id, decision) => { try { await reviewStoreChangeRequest(id, decision); setAdminData(await getAdminDashboard()); setAdminActionStatus(decision === "approve" ? "অনুরোধ অনুমোদন করে কাজ সম্পন্ন হয়েছে।" : "অনুরোধ বাতিল করা হয়েছে।"); } catch (err) { setAdminActionStatus(err.message || "অনুরোধ পর্যালোচনা করা যায়নি।"); } };
  const handleAdminLogin = async (e) => { e.preventDefault(); setAdminBusy(true); setAdminError(""); try { const user = await signInAdmin(adminEmail, adminPassword); setAdminUser(user); setAdminPassword(""); setAdminData(await getAdminDashboard()); } catch (err) { setAdminError(err.message || "লগইন ব্যর্থ হয়েছে।"); } finally { setAdminBusy(false); } };

  const customerStats = Object.values(adminData.orders.reduce((acc, order) => {
    const key = order.customer_phone || order.customer_name;
    if (!acc[key]) acc[key] = { name: order.customer_name, phone: order.customer_phone, total: 0, returned: 0, cancelled: 0 };
    acc[key].total += 1;
    if (order.status === "returned") acc[key].returned += 1;
    if (order.status === "cancelled") acc[key].cancelled += 1;
    return acc;
  }, {}));
  return <div className="store-shell">
    <div className="top-strip">MS HABIB STORE <span>•</span> {T.tagline}</div>
    <header className="site-header">
      <a className="brand" href="#home" onClick={() => setPanel("")}><span className="brand-mark">MS<span>*</span></span><span className="brand-copy"><b>MS HABIB STORE</b><small>{T.title2}</small></span></a>
      <nav className="desktop-nav"><a href="#home" onClick={() => setPanel("")}>{T.home}</a><a href="#categories" onClick={() => setPanel("")}>{T.categories}</a><a href="#products" onClick={() => setPanel("")}>{T.products}</a><a href="#about" onClick={() => setPanel("")}>{T.about}</a></nav>
      <div className="header-actions"><button className="cart-button" onClick={() => setCartOpen(true)}>Cart 🛒 <span>{cart.length}</span></button><button className="menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>⋮</button></div>
    </header>
    {panel === "support" ? <main className="subpage"><button className="back-link" onClick={() => setPanel("")}>← দোকানে ফিরে যান</button><div className="section-kicker">CUSTOMER SUPPORT</div><h1>কাস্টমার সাপোর্ট</h1><p>আপনার প্রশ্ন বা সমস্যা লিখে পাঠান। মেসেজটি সরাসরি স্টোরের সাপোর্ট ইনবক্সে যাবে।</p><div className="support-box"><div className="support-head">MS HABIB STORE সহায়তা</div><div className="support-messages"><div className="support-reply">আসসালামু আলাইকুম! কীভাবে সাহায্য করতে পারি?</div></div><form className="support-form support-form-stack" onSubmit={sendMessage}><input value={supportName} onChange={e=>setSupportName(e.target.value)} placeholder="আপনার নাম" required /><input value={supportPhone} onChange={e=>setSupportPhone(e.target.value)} placeholder="মোবাইল নম্বর" required /><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="আপনার মেসেজ লিখুন..." required /><button type="submit" disabled={supportBusy}>{supportBusy ? "পাঠানো হচ্ছে..." : "পাঠান"}</button></form>{supportStatus && <p className="form-status">{supportStatus}</p>}</div></main> : panel === "admin" ? <main className="subpage"><button className="back-link" onClick={() => { setPanel(""); if (new URLSearchParams(window.location.search).has("admin")) window.history.pushState({}, "", "/"); }}>← দোকানে ফিরে যান</button><div className="section-kicker">PRIVATE ADMIN AREA</div><h1>অ্যাডমিন প্যানেল</h1>{!adminUser ? <form className="admin-preview" onSubmit={handleAdminLogin}><h2>Admin sign in</h2><label>ইমেইল<input type="email" value={adminEmail} onChange={e=>setAdminEmail(e.target.value)} placeholder="Admin email" required /></label><label>পাসওয়ার্ড<input type="password" value={adminPassword} onChange={e=>setAdminPassword(e.target.value)} placeholder="Password" required /></label><button type="submit" disabled={adminBusy}>{adminBusy ? "লগইন হচ্ছে..." : "লগইন"}</button>{adminError && <p className="form-status">{adminError}</p>}<small>শুধু Supabase-এ admin role দেওয়া অ্যাকাউন্ট প্রবেশ করতে পারবে।</small></form> : <div className="admin-dashboard"><div className="admin-topline"><span>{adminUser.email}</span><button onClick={()=>{signOutAdmin();setAdminUser(null);setAdminData({orders:[],messages:[]});}}>লগআউট</button></div><div className="admin-stats">{adminUser?.id === "6dcd255d-7e51-426f-ac54-337ff27d5aa5" && <><h2>আপনার অনুমোদনের অপেক্ষায় ({adminData.requests?.length || 0})</h2><div className="admin-list">{(adminData.requests || []).map(r=><div key={r.id}><b>{({order_status:"অর্ডারের অবস্থা পরিবর্তন",support_reply:"কাস্টমারকে উত্তর",tracking_settings:"পিক্সেল সেটিংস",product_create:"নতুন পণ্য",landing_page_create:"ল্যান্ডিং পেজ",courier_details:"কুরিয়ার তথ্য",steadfast_booking:"Steadfast বুকিং"}[r.action_type] || r.action_type)}</b><span>{r.requested_email} · {new Date(r.created_at).toLocaleString("bn-BD")}</span><small>{JSON.stringify(r.payload)}</small><div className="admin-reply-row"><button type="button" onClick={()=>handleReviewRequest(r.id,"approve")}>অনুমোদন করুন</button><button type="button" onClick={()=>handleReviewRequest(r.id,"reject")}>বাতিল করুন</button></div></div>)}{!adminData.requests?.length && <p>নতুন কোনো অনুমোদনের অনুরোধ নেই।</p>}</div></>}<div><b>{adminData.orders.length}</b><span>মোট অর্ডার</span></div><div><b>{adminData.orders.filter(o=>o.status === "returned").length}</b><span>মোট রিটার্ন</span></div><div><b>{adminData.orders.filter(o=>o.status === "cancelled").length}</b><span>বাতিল অর্ডার</span></div><div><b>{adminData.messages.length}</b><span>সাপোর্ট মেসেজ</span></div></div><h2>নতুন ল্যান্ডিং পেজ তৈরি</h2><form className="pixel-settings" onSubmit={handleAddLanding}><label>পেজের নাম<input required value={newLanding.title} onChange={e=>setNewLanding(v=>({...v,title:e.target.value}))} placeholder="যেমন: ঈদ অফার" /></label><label>URL slug<input required pattern="[a-zA-Z0-9-]+" value={newLanding.slug} onChange={e=>setNewLanding(v=>({...v,slug:e.target.value}))} placeholder="eid-offer" /></label><label>পেজের বিবরণ<textarea rows="3" value={newLanding.content} onChange={e=>setNewLanding(v=>({...v,content:e.target.value}))} /></label><label className="checkbox-label"><input type="checkbox" checked={newLanding.is_published} onChange={e=>setNewLanding(v=>({...v,is_published:e.target.checked}))} /> প্রকাশ করুন</label><button type="submit" disabled={landingBusy}>{landingBusy ? "তৈরি হচ্ছে..." : "ল্যান্ডিং পেজ তৈরি করুন"}</button>{landingStatus && <p className="form-status">{landingStatus}</p>}</form><h2>তৈরি করা ল্যান্ডিং পেজ</h2><div className="admin-list">{adminData.landingPages.map(p=><div key={p.id}><b>{p.title}</b><span>/{p.slug} · {p.is_published ? "প্রকাশিত" : "ড্রাফট"}</span></div>)}{!adminData.landingPages.length && <p>এখনো কোনো ল্যান্ডিং পেজ নেই।</p>}</div><h2>নতুন পণ্য যোগ করুন</h2><form className="pixel-settings" onSubmit={handleAddProduct}><label>পণ্যের নাম<input required value={newProduct.name} onChange={e=>setNewProduct(v=>({...v,name:e.target.value}))} placeholder="পণ্যের নাম" /></label><label>ক্যাটাগরি<select value={newProduct.category_id} onChange={e=>setNewProduct(v=>({...v,category_id:e.target.value}))}>{categories.slice(1).map(cat=><option key={cat.dbId} value={cat.dbId}>{cat.name}</option>)}</select></label><label>দাম (৳)<input type="number" min="0" step="0.01" required value={newProduct.price} onChange={e=>setNewProduct(v=>({...v,price:e.target.value}))} /></label><label>স্টক সংখ্যা<input type="number" min="0" value={newProduct.stock_quantity} onChange={e=>setNewProduct(v=>({...v,stock_quantity:e.target.value}))} /></label><label>ছবির URL<input type="url" value={newProduct.image_url} onChange={e=>setNewProduct(v=>({...v,image_url:e.target.value}))} placeholder="https://..." /></label><label>বিবরণ<textarea value={newProduct.description} onChange={e=>setNewProduct(v=>({...v,description:e.target.value}))} rows="2" /></label><button type="submit" disabled={productBusy}>{productBusy ? "যোগ হচ্ছে..." : "পণ্য যোগ করুন"}</button>{productStatus && <p className="form-status">{productStatus}</p>}</form><h2>বর্তমান পণ্য</h2><div className="admin-list">{adminData.products.map(p=><div key={p.id}><b>{p.name}</b><span>{p.store_categories?.name || "ক্যাটাগরি"} · {p.price} ৳ · স্টক {p.stock_quantity}</span></div>)}{!adminData.products.length && <p>এখনো কোনো পণ্য যোগ করা হয়নি।</p>}</div><h2>পিক্সেল সেটিংস</h2><form className="pixel-settings" onSubmit={handleSaveTracking}><label>Google Tag ID<input value={tracking.google_tag_id || ""} onChange={e=>setTracking(v=>({...v,google_tag_id:e.target.value}))} placeholder="G-XXXXXXXXXX" /></label><label>Facebook / Meta Pixel ID<input value={tracking.meta_pixel_id || ""} onChange={e=>setTracking(v=>({...v,meta_pixel_id:e.target.value}))} placeholder="Meta Pixel ID" /></label><label>TikTok Pixel ID<input value={tracking.tiktok_pixel_id || ""} onChange={e=>setTracking(v=>({...v,tiktok_pixel_id:e.target.value}))} placeholder="TikTok Pixel ID" /></label><button type="submit">পিক্সেল সেটিংস সংরক্ষণ</button>{trackingStatus && <p className="form-status">{trackingStatus}</p>}</form><h2>সাম্প্রতিক অর্ডার</h2>{adminActionStatus && <p className="form-status">{adminActionStatus}</p>}<div className="admin-list">{adminData.orders.map(o=><div key={o.id}><b>{o.order_number}</b><span>{o.customer_name} · {o.customer_phone}</span><strong>{o.total_amount} ৳ · {o.status}</strong><small>{orderSummary(o.notes)}</small><div className="courier-fields"><input defaultValue={o.courier_name || ""} placeholder="কুরিয়ার সার্ভিস" onBlur={e=>handleCourierUpdate(o.id,"courier_name",e.target.value)} /><input defaultValue={o.tracking_number || ""} placeholder="ট্র্যাকিং নম্বর" onBlur={e=>handleCourierUpdate(o.id,"tracking_number",e.target.value)} /></div><button type="button" className="admin-status-select" disabled={courierBusyId===o.id || Boolean(o.steadfast_consignment_id)} onClick={()=>handleSteadfastBooking(o.id)}>{courierBusyId===o.id ? "বুকিং হচ্ছে..." : o.steadfast_consignment_id ? "Steadfast বুক হয়েছে" : "Steadfast-এ পাঠান"}</button><select className="admin-status-select" value={o.status} onChange={e=>handleOrderStatus(o.id,e.target.value)}><option value="pending">নতুন</option><option value="confirmed">নিশ্চিত</option><option value="processing">প্রস্তুত হচ্ছে</option><option value="shipped">কুরিয়ারে পাঠানো</option><option value="delivered">ডেলিভারি সম্পন্ন</option><option value="cancelled">বাতিল</option><option value="returned">রিটার্ন</option></select></div>)}{!adminData.orders.length && <p>এখনো কোনো অর্ডার নেই।</p>}</div><h2>কাস্টমারভিত্তিক অর্ডার হিসাব</h2><div className="admin-list">{customerStats.map(customer=><div key={customer.phone || customer.name}><b>{customer.name}</b><span>{customer.phone}</span><strong>মোট {customer.total}টি · রিটার্ন {customer.returned}টি · বাতিল {customer.cancelled}টি</strong></div>)}{!customerStats.length && <p>কাস্টমারের অর্ডার আসলে এখানে হিসাব দেখা যাবে।</p>}</div><h2>কাস্টমার মেসেজ</h2><div className="admin-list">{adminData.messages.map(m=><div key={m.id}><b>{m.customer_name} · {m.customer_phone}</b><span>{m.message}</span><small>{m.status}</small>{m.admin_reply && <small>আপনার উত্তর: {m.admin_reply}</small>}<div className="admin-reply-row"><input value={replyDrafts[m.id] || ""} onChange={e=>setReplyDrafts(current=>({...current,[m.id]:e.target.value}))} placeholder="কাস্টমারকে উত্তর লিখুন..." /><button onClick={()=>handleSupportReply(m.id)}>উত্তর পাঠান</button></div></div>)}{!adminData.messages.length && <p>নতুন মেসেজ নেই।</p>}</div></div>}</main> : panel === "landing-detail" ? <main className="subpage"><button className="back-link" onClick={() => { setPanel(""); window.history.pushState({}, "", "/"); }}>← দোকানে ফিরে যান</button>{activeLandingPage ? <><div className="section-kicker">MS HABIB STORE CAMPAIGN</div><h1>{activeLandingPage.title}</h1><p>{activeLandingPage.content?.description || ""}</p><a className="gold-button" href="/#products">পণ্য দেখুন →</a></> : <><h1>এই ল্যান্ডিং পেজটি পাওয়া যায়নি</h1><p>লিংকটি ভুল হতে পারে অথবা পেজটি প্রকাশ করা হয়নি।</p></>}</main> : panel === "landing" ? <main className="subpage"><button className="back-link" onClick={() => setPanel("")}>← দোকানে ফিরে যান</button><div className="section-kicker">CAMPAIGN PAGES</div><h1>লাইভ ল্যান্ডিং পেজ</h1><p>প্রকাশিত অফার ও প্রচারাভিযানের পেজগুলো এখানে দেখা যাবে।</p><div className="landing-preview-grid">{publicLandingPages.map(page=><a key={page.slug} href={"/?page="+encodeURIComponent(page.slug)}><b>{page.title}</b><span>প্রচার পেজ খুলুন →</span></a>)}{!publicLandingPages.length && <div><b>এখনো কোনো পেজ প্রকাশ করা হয়নি</b><span>অ্যাডমিন প্যানেল থেকে পেজ তৈরি করুন।</span></div>}</div></main> : <>
    <main>
      <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><span></span> {T.welcome}</div><h1>{T.title1}<br/><em>{T.title2}</em></h1><p>{T.intro}</p><div className="hero-actions"><a className="gold-button" href="#products">{T.shop} <span>↗</span></a><a className="text-link" href="#categories">{T.viewCats}</a></div><div className="hero-trust"><span>✓</span> {T.trust1} <i></i> {T.trust2} <i></i> {T.trust3}</div></div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-glow"></div><div className="hero-card"><div className="hero-card-top">DISCOVER MORE <span>*</span></div><div className="shopping-art">🛒</div><strong>{T.title1}<br/>{T.title2}</strong><small>MS HABIB STORE</small></div><div className="float-label label-left">⌘ &nbsp; Gadgets</div><div className="float-label label-right">⌂ &nbsp; Home &amp; Living</div><div className="hero-spark">*</div></div><div className="hero-count">01 <span>/ 04</span></div>
      </section>
      <section className="benefits"><div><span className="benefit-icon">🚚</span><p><b>{T.benefit1}</b><small>{T.benefit1s}</small></p></div><div><span className="benefit-icon">♡</span><p><b>{T.benefit2}</b><small>{T.benefit2s}</small></p></div><div><span className="benefit-icon">⌕</span><p><b>{T.benefit3}</b><small>{T.benefit3s}</small></p></div></section>
      <section className="catalog" id="categories"><div className="section-kicker">EXPLORE OUR STORE</div><div className="section-heading"><div><h2>{T.explore} <em>{T.allCats}</em></h2><p>{T.choose}</p></div><div className="category-count"><b>০৬</b><small>{T.count}</small></div></div>
        <div className="category-pills">{categories.map(cat => <button key={cat.id} className={active === cat.id ? "category-pill active" : "category-pill"} onClick={() => setActive(cat.id)}><span>{cat.icon}</span>{cat.name}</button>)}</div>
        <div className="product-toolbar" id="products"><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder={T.search}/></label><span className="results-note">{visibleProducts.length}{T.showing}</span></div>
        <div className="product-grid">{visibleProducts.map((p,i) => <article className="product-card" key={p.id}><div className={`product-visual ${p.tone}`}><span className="product-number">{String(i+1).padStart(2,"0")}</span><span className="product-tag">{p.tag}</span>{p.image_url ? <img className="product-photo" src={p.image_url} alt={p.name} loading="lazy" /> : <span className="product-art">{p.art}</span>}</div><div className="product-info"><h3>{p.name}</h3><div className="price-row"><b>{money(p.price)}</b>{p.old>0 && <del>{money(p.old)}</del>}</div><button className="add-button" onClick={() => setCart(items => [...items,p])}>{T.add}<span>＋</span></button></div></article>)}{visibleProducts.length===0 && <div className="empty-state">{T.none}</div>}</div>
      </section><section className="closing-banner" id="about"><div><span className="section-kicker">SHOP WITH CONFIDENCE</span><h2>{T.closing1}<br/><em>{T.closing2}</em></h2><p>{T.closing3}</p></div><a className="gold-button" href="#products">{T.products} →</a></section>
    </main><footer><div className="footer-brand">MS HABIB STORE</div><p>{T.footer}</p><small>{T.rights}</small></footer></>}
    {menuOpen && <div className="drawer-backdrop menu-backdrop" onClick={() => setMenuOpen(false)}><aside className="side-menu" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>সব মেনু</h2><button onClick={()=>setMenuOpen(false)}>×</button></div><button onClick={()=>{setPanel("");setMenuOpen(false)}}>⌂ &nbsp; হোম</button><div className="menu-label">ক্যাটাগরি</div>{categories.slice(1).map(cat=><button key={cat.id} onClick={()=>{setActive(cat.id);setPanel("");setMenuOpen(false);setTimeout(()=>document.getElementById("categories")?.scrollIntoView({behavior:"smooth"}),50)}}>{cat.icon} &nbsp; {cat.name}</button>)}<div className="menu-label">ব্যবস্থাপনা ও সহায়তা</div><button onClick={()=>openPanel("landing")}>▣ &nbsp; লাইভ ল্যান্ডিং পেজ</button><button onClick={()=>openPanel("support")}>✉ &nbsp; কাস্টমার সাপোর্ট</button>{adminUser ? <><button onClick={()=>openPanel("admin")}>⚙ &nbsp; অ্যাডমিন প্যানেল</button><button onClick={()=>{signOutAdmin();setAdminUser(null);setAdminData({orders:[],messages:[],products:[],landingPages:[]});setAdminError("");setPanel("");setMenuOpen(false);}}>↪ &nbsp; অ্যাডমিন লগআউট</button></> : <button onClick={()=>openPanel("admin")}>🔐 &nbsp; অ্যাডমিন লগইন</button>}</aside></div>}
    {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>{T.drawer}</h2><button onClick={() => setCartOpen(false)}>×</button></div>{cart.length ? <><div className="cart-items">{cart.map((item,i)=><div className="cart-item" key={`${item.id}-${i}`}><span>{item.art}</span><div><b>{item.name}</b><small>{money(item.price)}</small></div></div>)}</div><div className="cart-total"><b>{T.total}</b><strong>{money(cartTotal)}</strong></div>{orderStatus && <p className="form-status">{orderStatus}</p>}{!checkoutOpen ? <button className="checkout-button" onClick={()=>setCheckoutOpen(true)}>অর্ডার সম্পন্ন করুন</button> : <form className="checkout-form" onSubmit={submitOrder}><h3>ডেলিভারি তথ্য</h3><input value={checkoutName} onChange={e=>setCheckoutName(e.target.value)} placeholder="আপনার নাম" required minLength="2" /><input value={checkoutPhone} onChange={e=>setCheckoutPhone(e.target.value)} placeholder="মোবাইল নম্বর" required minLength="6" /><textarea value={checkoutAddress} onChange={e=>setCheckoutAddress(e.target.value)} placeholder="সম্পূর্ণ ডেলিভারি ঠিকানা" required rows="3" /><button type="submit" disabled={orderBusy}>{orderBusy ? "অর্ডার হচ্ছে..." : "অর্ডার নিশ্চিত করুন"}</button></form>}</> : <div className="empty-cart">{T.empty}</div>}</aside></div>}
  </div>;
}
