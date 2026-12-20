const SUPABASE_URL = "https://dioylmjixpphitiskuob.supabase.co";
const SUPABASE_KEY = "sb_publishable_6rHOh7KuWdc383kC44jtCA_wqDA5LfD";
const SESSION_KEY = "mshabib_admin_session";

const readSession = () => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
  catch { return null; }
};
const saveSession = (session) => {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
};

async function getAccessToken() {
  const session = readSession();
  if (!session?.access_token) return SUPABASE_KEY;
  if (session.expires_at && session.expires_at * 1000 < Date.now() + 60000 && session.refresh_token) {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST", headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: session.refresh_token }),
    });
    const refreshed = await response.json();
    if (!response.ok) { saveSession(null); throw new Error("সেশন শেষ হয়েছে। আবার অ্যাডমিন লগইন করুন।"); }
    const next = { ...session, access_token: refreshed.access_token, refresh_token: refreshed.refresh_token, expires_at: refreshed.expires_at };
    saveSession(next);
    return next.access_token;
  }
  return session.access_token;
}

async function api(path, { method = "GET", body, token, prefer } = {}) {
  const authToken = token || await getAccessToken();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${authToken}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) throw new Error(data?.message || data?.hint || data?.details || "ডেটাবেসে সংযোগ করা যায়নি।");
  return data;
}

export async function signInAdmin(email, password) {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const session = await response.json();
  if (!response.ok) throw new Error(session.msg || session.message || "ইমেইল বা পাসওয়ার্ড সঠিক নয়।");
  const userResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}` },
  });
  const user = await userResponse.json();
  if (!userResponse.ok || user?.app_metadata?.role !== "admin") {
    saveSession(null);
    throw new Error("এই অ্যাকাউন্টে অ্যাডমিন অনুমতি নেই।");
  }
  saveSession({ access_token: session.access_token, refresh_token: session.refresh_token, expires_at: session.expires_at, user });
  return user;
}

export function currentAdmin() {
  const session = readSession();
  return session?.user?.app_metadata?.role === "admin" ? session.user : null;
}

export function signOutAdmin() { saveSession(null); }

export async function getStoreCatalog() {
  const [categories, products] = await Promise.all([
    api("store_categories?select=id,name,slug,sort_order&is_active=eq.true&order=sort_order.asc"),
    api("store_products?select=id,name,description,price,compare_at_price,image_url,stock_quantity,category_id,store_categories(name,slug)&is_active=eq.true&order=created_at.desc"),
  ]);
  return { categories, products };
}

export async function sendCustomerMessage({ name, phone, message }) {
  return api("support_messages", {
    method: "POST",
    body: [{ customer_name: name.trim(), customer_phone: phone.trim(), subject: "সাধারণ জিজ্ঞাসা", message: message.trim() }],
    prefer: "return=minimal",
  });
}

export async function createCustomerOrder({ name, phone, address, cart }) {
  const items = cart.map(item => ({
    product_id: item.dbId || null,
    product_name: item.name,
    quantity: Number(item.quantity || 1),
    unit_price: Number(item.price),
  }));
  await api("store_orders", {
    method: "POST",
    body: [{
      customer_name: name.trim(),
      customer_phone: phone.trim(),
      delivery_address: address.trim(),
      status: "pending",
      total_amount: items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0),
      notes: JSON.stringify(items),
    }],
    prefer: "return=minimal",
  });
  return { accepted: true };
}

export async function getAdminDashboard() {
  if (!currentAdmin()) throw new Error("অ্যাডমিন হিসেবে লগইন করুন।");
  const [orders, messages, products, landingPages] = await Promise.all([
    api("store_orders?select=id,order_number,customer_name,customer_phone,status,total_amount,notes,created_at,courier_name,tracking_number,steadfast_consignment_id,steadfast_tracking_code,steadfast_status&order=created_at.desc"),
    api("support_messages?select=id,customer_name,customer_phone,message,status,admin_reply,created_at&order=created_at.desc"),
    api("store_products?select=id,name,price,stock_quantity,is_active,store_categories(name)&order=created_at.desc"),
    api("store_landing_pages?select=id,title,slug,is_published,created_at&order=created_at.desc"),
  ]);
  return { orders, messages, products, landingPages };
}


export async function updateOrderStatus(orderId, status) {
  await api(`store_orders?id=eq.${encodeURIComponent(orderId)}`, {
    method: "PATCH",
    body: { status },
    prefer: "return=minimal",
  });
}

export async function replyToSupportMessage(messageId, reply) {
  await api(`support_messages?id=eq.${encodeURIComponent(messageId)}`, {
    method: "PATCH",
    body: { admin_reply: reply.trim(), status: "উত্তর দেওয়া হয়েছে", replied_at: new Date().toISOString() },
    prefer: "return=minimal",
  });
}


export async function getTrackingSettings() {
  const rows = await api("store_tracking_settings?select=google_tag_id,meta_pixel_id,tiktok_pixel_id&limit=1");
  return rows?.[0] || {};
}

export async function saveTrackingSettings(settings) {
  await api("store_tracking_settings?on_conflict=id", {
    method: "POST",
    body: [{ id: 1, google_tag_id: settings.google_tag_id || null, meta_pixel_id: settings.meta_pixel_id || null, tiktok_pixel_id: settings.tiktok_pixel_id || null }],
    prefer: "resolution=merge-duplicates,return=minimal",
  });
}


export async function createStoreProduct(product) {
  await api("store_products", {
    method: "POST",
    body: [{
      name: product.name.trim(),
      description: (product.description || "").trim(),
      category_id: product.category_id,
      price: Number(product.price),
      stock_quantity: Number(product.stock_quantity || 0),
      image_url: product.image_url.trim() || null,
      is_active: true,
    }],
    prefer: "return=minimal",
  });
}

export async function createLandingPage({ title, slug, content, is_published }) {
  await api("store_landing_pages", {
    method: "POST",
    body: [{ title: title.trim(), slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"), content: { description: content.trim() }, is_published: Boolean(is_published) }],
    prefer: "return=minimal",
  });
}

export async function getPublishedLandingPages() { return api("store_landing_pages?select=title,slug,content&is_published=eq.true&order=created_at.desc"); }
export async function getPublishedLandingPage(slug) { const rows = await api("store_landing_pages?select=title,slug,content&slug=eq." + encodeURIComponent(slug) + "&is_published=eq.true&limit=1"); return rows?.[0] || null; }

export async function updateCourierDetails(orderId, details) {
  await api("store_orders?id=eq." + encodeURIComponent(orderId), { method: "PATCH", body: details, prefer: "return=minimal" });
}


export async function bookSteadfastOrder(orderId) {
  if (!currentAdmin()) throw new Error("অ্যাডমিন হিসেবে লগইন করুন।");
  const token = await getAccessToken();
  const response = await fetch(`${SUPABASE_URL}/functions/v1/steadfast-booking`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ orderId }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Steadfast বুকিং করা যায়নি।");
  return result;
}
