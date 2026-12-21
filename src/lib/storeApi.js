import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL = "https://dioylmjixpphitiskuob.supabase.co";
const SUPABASE_KEY = "sb_publishable_6rHOh7KuWdc383kC44jtCA_wqDA5LfD";
const SESSION_KEY = "mshabib_admin_session";
const STORE_OWNER_ID = "6dcd255d-7e51-426f-ac54-337ff27d5aa5";
const isStoreOwner = () => currentAdmin()?.id === STORE_OWNER_ID;
const isStoreModerator = () => currentAdmin()?.app_metadata?.store_role === "moderator" && !isStoreOwner();
const isStoreStaff = () => ["worker", "staff"].includes(currentAdmin()?.app_metadata?.store_role) && !isStoreOwner();
const canManageStore = () => isStoreOwner() || isStoreModerator();
const canPerformStaffTask = () => isStoreOwner() || isStoreStaff() || isStoreModerator();
async function queueChange(action_type, payload) {
  if (canManageStore()) return false;
  if (isStoreStaff()) {
    if (["product_create", "order_status", "support_reply"].includes(action_type)) return false;
    throw new Error("Worker এই কাজটি করতে পারবেন না।");
  }
  const user = currentAdmin();
  if (!user) throw new Error("অ্যাডমিন হিসেবে লগইন করুন।");
  await api("store_change_requests", { method: "POST", body: [{ action_type, payload, requested_by: user.id, requested_email: user.email, status: "pending" }], prefer: "return=minimal" });
  return true;
}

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

async function api(path, { method = "GET", body, token, prefer, headers = {} } = {}) {
  const authToken = token || await getAccessToken();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${authToken}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
      ...headers,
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
    api("store_products?select=id,name,description,price,compare_at_price,image_url,image_urls,stock_quantity,category_id,product_type,delivery_method,delivery_note,requires_player_id,store_categories(name,slug)&is_active=eq.true&order=created_at.desc"),
  ]);
  return { categories, products };
}

export async function uploadSupportChatImage(file) {
  if (!file || !["image/jpeg","image/png","image/webp","image/gif"].includes(file.type)) throw new Error("JPG, PNG, WEBP বা GIF ছবি নির্বাচন করুন।");
  if (file.size > 5 * 1024 * 1024) throw new Error("ছবির সাইজ ৫ MB-এর মধ্যে হতে হবে।");
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const token = await getAccessToken();
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/support-chat-images/${path}`, { method:"POST", headers:{apikey:SUPABASE_KEY,Authorization:`Bearer ${token}`,"Content-Type":file.type,"x-upsert":"false"}, body:file });
  const result = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(result.message || result.error || "ছবি আপলোড করা যায়নি।");
  return `${SUPABASE_URL}/storage/v1/object/public/support-chat-images/${path}`;
}
export async function askCustomerChatAI(question, options = {}) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/customer-chat-assistant`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      question, product: options.product || null, history: options.history || [],
      previous_offer_price: options.previous_offer_price ?? null,
      message_id: options.message_id || null, chat_token: options.chat_token || null,
      customer_phone: options.customer_phone || null
    }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "AI উত্তর পাওয়া যায়নি।");
  return result?.reply ? result : (options.product ? result : { reply: "উত্তর পাওয়া যায়নি।", persisted: false });
}
export async function createNegotiatedOrder({ name, phone, address, digital_customer_info, product, agreed_price }) {
  if (!product?.dbId && !product?.id) throw new Error("পণ্য নির্বাচন করুন।");
  const rows = await api("rpc/create_negotiated_store_order", {
    method: "POST",
    body: {
      p_customer_name: name.trim(),
      p_customer_phone: phone.trim(),
      p_delivery_address: (address || "").trim(),
      p_digital_customer_info: (digital_customer_info || "").trim() || null,
      p_items: [{ product_id: product.dbId || product.id, quantity: 1, agreed_unit_price: Number(agreed_price).toFixed(2) }],
    },
  });
  return rows;
}

export async function sendCustomerMessage({ name, phone, message, image_url, chat_token }) {
  const rows = await api("support_messages", { method:"POST", body:[{customer_name:name.trim(),customer_phone:phone.trim(),subject:"সাধারণ জিজ্ঞাসা",message:message.trim() || "ছবি পাঠিয়েছেন",customer_image_url:image_url || null,chat_token}], prefer:"return=representation", headers:{"x-chat-token":chat_token} });
  return rows?.[0] || null;
}
export async function getCustomerChatMessages(chat_token, phone) {
  if (!chat_token || !phone?.trim()) return [];
  return api("support_messages?select=id,message,customer_image_url,ai_reply,admin_reply,admin_image_url,status,created_at,replied_at&chat_token=eq."+encodeURIComponent(chat_token)+"&customer_phone=eq."+encodeURIComponent(phone.trim())+"&order=created_at.asc", { headers:{"x-chat-token":chat_token} });
}

export async function createCustomerOrder({ name, phone, address, digital_customer_info, cart }) {
  if (!Array.isArray(cart) || cart.length < 1 || cart.length > 50) throw new Error("কার্টে ১ থেকে ৫০টি পণ্য রাখুন।");
  const items = cart.map(item => ({
    product_id: item.dbId || item.id,
    quantity: Math.max(1, Math.min(99, Number(item.quantity) || 1)),
  }));
  if (items.some(item => !item.product_id)) throw new Error("কার্টের একটি পণ্যের পরিচয় পাওয়া যায়নি। পেজ রিফ্রেশ করে আবার চেষ্টা করুন।");
  const rows = await api("rpc/create_store_order", {
    method: "POST",
    body: {
      p_customer_name: name.trim(),
      p_customer_phone: phone.trim(),
      p_delivery_address: (address || "").trim(),
      p_digital_customer_info: (digital_customer_info || "").trim() || null,
      p_items: items,
    },
  });
  return rows;
}

export async function subscribeAdminSupportMessages(onInsert) {
  if (!currentAdmin()) throw new Error("অ্যাডমিন হিসেবে লগইন করুন।");
  const token = await getAccessToken();
  const realtimeClient = createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: "Bearer " + token } },
  });
  realtimeClient.realtime.setAuth(token);
  const channel = realtimeClient
    .channel("admin-support-inbox-" + currentAdmin().id)
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "support_messages" }, payload => onInsert?.(payload.new))
    .subscribe();
  return () => {
    realtimeClient.removeChannel(channel);
    realtimeClient.removeAllChannels();
  };
}

export async function getAdminSupportMessages() {
  if (!currentAdmin()) throw new Error("অ্যাডমিন হিসেবে লগইন করুন।");
  const rows = await api("support_messages?select=id,customer_name,customer_phone,message,status,ai_reply,admin_reply,customer_image_url,admin_image_url,created_at,replied_at&order=created_at.desc");
  return rows.sort((a, b) => new Date(b.replied_at || b.created_at || 0).getTime() - new Date(a.replied_at || a.created_at || 0).getTime());
}

export async function getAdminDashboard() {
  if (!currentAdmin()) throw new Error("অ্যাডমিন হিসেবে লগইন করুন।");
  const staff = isStoreStaff();
  const [orders, messages, products, landingPages, requests] = await Promise.all([
    api("store_orders?select=id,order_number,customer_name,customer_phone,delivery_address,status,total_amount,notes,digital_customer_info,created_at,courier_name,tracking_number,steadfast_consignment_id,steadfast_tracking_code,steadfast_status&order=created_at.desc"),
    api("support_messages?select=id,customer_name,customer_phone,message,status,ai_reply,admin_reply,customer_image_url,admin_image_url,created_at,replied_at&order=created_at.desc").then(rows => rows.sort((a, b) => new Date(b.replied_at || b.created_at || 0).getTime() - new Date(a.replied_at || a.created_at || 0).getTime())),
    api("store_products?select=id,name,description,price,compare_at_price,image_url,image_urls,category_id,stock_quantity,is_active,product_type,delivery_method,delivery_note,requires_player_id,store_categories(name)&order=created_at.desc"),
    canManageStore() ? api("store_landing_pages?select=id,title,slug,content,is_published,created_at&order=created_at.desc") : Promise.resolve([]),
    canManageStore() ? api("store_change_requests?select=id,action_type,payload,requested_by,requested_email,status,created_at&status=eq.pending&order=created_at.asc") : Promise.resolve([]),
  ]);
  return { orders, messages, products, landingPages, requests };
}


export async function updateOrderStatus(orderId, status) {
  if (await queueChange("order_status", { orderId, status })) return { pending: true };
  await api(`store_orders?id=eq.${encodeURIComponent(orderId)}`, {
    method: "PATCH",
    body: { status },
    prefer: "return=minimal",
  });
}

export async function replyToSupportMessage(messageId, reply, image_url = null) {
  if (await queueChange("support_reply", { messageId, reply: reply.trim(), image_url })) return { pending: true };
  await api(`support_messages?id=eq.${encodeURIComponent(messageId)}`, { method:"PATCH", body:{admin_reply:reply.trim() || (image_url ? "ছবি পাঠিয়েছেন" : ""),admin_image_url:image_url,status:"উত্তর দেওয়া হয়েছে",replied_at:new Date().toISOString()}, prefer:"return=minimal" });
}


export async function getTrackingSettings() {
  const rows = await api("store_tracking_settings?select=google_tag_id,meta_pixel_id,tiktok_pixel_id&limit=1");
  return rows?.[0] || {};
}

export async function saveTrackingSettings(settings) {
  if (await queueChange("tracking_settings", settings)) return { pending: true };
  await api("store_tracking_settings?on_conflict=id", {
    method: "POST",
    body: [{ id: 1, google_tag_id: settings.google_tag_id || null, meta_pixel_id: settings.meta_pixel_id || null, tiktok_pixel_id: settings.tiktok_pixel_id || null }],
    prefer: "resolution=merge-duplicates,return=minimal",
  });
}



export async function uploadStoreProductImage(file) {
  if (!file || !file.type?.startsWith("image/")) throw new Error("একটি ছবি নির্বাচন করুন।");
  if (file.size > 5 * 1024 * 1024) throw new Error("ছবির সাইজ ৫ MB-এর মধ্যে হতে হবে।");
  if (!canPerformStaffTask()) throw new Error("শুধু অনুমোদিত অ্যাডমিন/কর্মী ছবি আপলোড করতে পারবেন।");
  const token = await getAccessToken();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/store-product-images/${path}`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, "Content-Type": file.type, "x-upsert": "false" },
    body: file,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || result.error || "ছবি আপলোড করা যায়নি।");
  return `${SUPABASE_URL}/storage/v1/object/public/store-product-images/${path}`;
}

export async function updateStoreProduct(productId, product) {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator পণ্য সম্পাদনা করতে পারবেন।");
  if (await queueChange("product_update", { productId, product })) return { pending: true };
  const body = { updated_at: new Date().toISOString() };
  if (Object.prototype.hasOwnProperty.call(product, "name")) body.name = String(product.name || "").trim();
  if (Object.prototype.hasOwnProperty.call(product, "description")) body.description = String(product.description || "").trim();
  if (Object.prototype.hasOwnProperty.call(product, "category_id")) body.category_id = product.category_id || null;
  if (Object.prototype.hasOwnProperty.call(product, "price")) body.price = Number(product.price);
  if (Object.prototype.hasOwnProperty.call(product, "compare_at_price")) body.compare_at_price = product.compare_at_price ? Number(product.compare_at_price) : null;
  if (Object.prototype.hasOwnProperty.call(product, "stock_quantity")) body.stock_quantity = Number(product.stock_quantity || 0);
  if (Object.prototype.hasOwnProperty.call(product, "image_url")) body.image_url = product.image_url || product.image_urls?.[0] || null;
  if (Object.prototype.hasOwnProperty.call(product, "image_urls")) body.image_urls = Array.isArray(product.image_urls) ? product.image_urls.slice(0, 8) : [];
  if (Object.prototype.hasOwnProperty.call(product, "product_type")) body.product_type = product.product_type;
  if (Object.prototype.hasOwnProperty.call(product, "delivery_method")) body.delivery_method = product.delivery_method;
  if (Object.prototype.hasOwnProperty.call(product, "delivery_note")) body.delivery_note = String(product.delivery_note || "").trim() || null;
  if (Object.prototype.hasOwnProperty.call(product, "requires_player_id")) body.requires_player_id = Boolean(product.requires_player_id);
  await api("store_products?id=eq." + encodeURIComponent(productId), {
    method: "PATCH", body, prefer: "return=minimal"
  });
}
export async function deleteStoreProduct(productId) {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator পণ্য মুছতে পারবেন।");
  if (await queueChange("product_delete", { productId })) return { pending: true };
  await api("store_products?id=eq." + encodeURIComponent(productId), { method: "PATCH", body: { is_active: false }, prefer: "return=minimal" });
}
export async function createStoreProduct(product) {
  if (await queueChange("product_create", product)) return { pending: true };
  await api("store_products", {
    method: "POST",
    body: [{
      name: product.name.trim(),
      description: (product.description || "").trim(),
      category_id: product.category_id,
      price: Number(product.price),
      compare_at_price: product.compare_at_price ? Number(product.compare_at_price) : null,
      stock_quantity: Number(product.stock_quantity || 0),
      image_url: product.image_url.trim() || (product.image_urls?.[0] || null),
      image_urls: Array.isArray(product.image_urls) ? product.image_urls.slice(0, 8) : [],
      product_type: product.product_type || "physical",
      delivery_method: product.delivery_method || "manual",
      delivery_note: (product.delivery_note || "").trim() || null,
      requires_player_id: Boolean(product.requires_player_id),
      is_active: true,
    }],
    prefer: "return=minimal",
  });
}

export async function updateLandingPage(pageId, { title, slug, content, is_published }) {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator ল্যান্ডিং পেজ সম্পাদনা করতে পারবেন।");
  if (await queueChange("landing_page_update", { pageId, title, slug, content, is_published })) return { pending: true };
  await api("store_landing_pages?id=eq." + encodeURIComponent(pageId), { method: "PATCH", body: {
    title: title.trim(), slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"),
    content: typeof content === "string" ? { description: content.trim() } : (content || {}),
    is_published: Boolean(is_published)
  }, prefer: "return=minimal" });
}
export async function deleteLandingPage(pageId) {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator ল্যান্ডিং পেজ মুছতে পারবেন।");
  if (await queueChange("landing_page_delete", { pageId })) return { pending: true };
  await api("store_landing_pages?id=eq." + encodeURIComponent(pageId), { method: "DELETE", prefer: "return=minimal" });
}
export async function createLandingPage({ title, slug, content, is_published }) {
  if (await queueChange("landing_page_create", { title, slug, content, is_published })) return { pending: true };
  await api("store_landing_pages", {
    method: "POST",
    body: [{ title: title.trim(), slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"), content: typeof content === "string" ? { description: content.trim() } : (content || {}), is_published: Boolean(is_published) }],
    prefer: "return=minimal",
  });
}

export async function getPublishedLandingPages() { return api("store_landing_pages?select=title,slug,content&is_published=eq.true&order=created_at.desc"); }
export async function getPublishedLandingPage(slug) { const rows = await api("store_landing_pages?select=title,slug,content&slug=eq." + encodeURIComponent(slug) + "&is_published=eq.true&limit=1"); return rows?.[0] || null; }

export async function updateCourierDetails(orderId, details) {
  if (await queueChange("courier_details", { orderId, details })) return { pending: true };
  await api("store_orders?id=eq." + encodeURIComponent(orderId), { method: "PATCH", body: details, prefer: "return=minimal" });
}


export async function bookSteadfastOrder(orderId) {
  if (!currentAdmin()) throw new Error("অ্যাডমিন হিসেবে লগইন করুন।");
  if (await queueChange("steadfast_booking", { orderId })) return { pending: true };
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


export async function reviewStoreChangeRequest(requestId, decision) {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator অনুমোদন দিতে পারবেন।");
  const rows = await api("store_change_requests?id=eq." + encodeURIComponent(requestId) + "&select=id,action_type,payload,status&limit=1");
  const request = rows?.[0];
  if (!request || request.status !== "pending") throw new Error("অনুরোধটি পাওয়া যায়নি বা আগেই পর্যালোচনা হয়েছে।");
  if (decision === "reject") {
    await api("store_change_requests?id=eq." + encodeURIComponent(requestId), { method: "PATCH", body: { status: "rejected", reviewed_by: currentAdmin().id, reviewed_at: new Date().toISOString() }, prefer: "return=minimal" });
    return { rejected: true };
  }
  const p = request.payload || {};
  switch (request.action_type) {
    case "order_status": await updateOrderStatus(p.orderId, p.status); break;
    case "support_reply": await replyToSupportMessage(p.messageId, p.reply); break;
    case "tracking_settings": await saveTrackingSettings(p); break;
    case "product_create": await createStoreProduct(p); break;
    case "product_update": await updateStoreProduct(p.productId, p.product); break;
    case "product_delete": await deleteStoreProduct(p.productId); break;
    case "landing_page_update": await updateLandingPage(p.pageId, p); break;
    case "landing_page_delete": await deleteLandingPage(p.pageId); break;
    case "landing_page_create": await createLandingPage(p); break;
    case "courier_details": await updateCourierDetails(p.orderId, p.details); break;
    case "steadfast_booking": await bookSteadfastOrder(p.orderId); break;
    default: throw new Error("এই ধরনের অনুরোধ অনুমোদন করা যাচ্ছে না।");
  }
  await api("store_change_requests?id=eq." + encodeURIComponent(requestId), { method: "PATCH", body: { status: "completed", reviewed_by: currentAdmin().id, reviewed_at: new Date().toISOString() }, prefer: "return=minimal" });
  return { approved: true };
}


export const isOwnerAccount = () => isStoreOwner();
export const isModeratorAccount = () => isStoreModerator();
export const canManageStoreAccount = () => canManageStore();
export const isStaffAccount = () => isStoreStaff();

async function staffManagement(action, extra = {}) {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator কর্মী ব্যবস্থাপনা করতে পারবেন।");
  const token = await getAccessToken();
  const response = await fetch(`${SUPABASE_URL}/functions/v1/store-staff-management`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...extra }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "কর্মী ব্যবস্থাপনা সম্পন্ন হয়নি।");
  return result;
}
export async function getStoreStaff() { return (await staffManagement("list")).staff || []; }
export async function inviteStoreStaff(email, store_role = "worker") { return staffManagement("invite", { email, store_role }); }
export async function setStoreStaffActive(user_id, active) { return staffManagement(active ? "enable" : "disable", { user_id }); }


export async function generateAdVoice(script) {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator AI বিজ্ঞাপনের ভয়েস তৈরি করতে পারবেন।");
  const text = String(script || "").trim();
  if (!text) throw new Error("আগে বিজ্ঞাপনের বাংলা স্ক্রিপ্ট তৈরি করুন।");
  if (text.length > 1800) throw new Error("ভয়েস স্ক্রিপ্টটি বেশি বড়। সংক্ষিপ্ত করুন।");
  const token = await getAccessToken();
  const response = await fetch(`${SUPABASE_URL}/functions/v1/generate-ad-voice`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ script: text }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "বাংলা AI ভয়েস তৈরি করা যায়নি।");
  if (!result.audioBase64) throw new Error("AI ভয়েস ফাইল পাওয়া যায়নি।");
  const binary = atob(result.audioBase64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: result.mimeType || "audio/wav" });
}

export async function askAdminAI(question, dashboardContext, mode = "text") {
  if (!canManageStore()) throw new Error("শুধু Owner বা Moderator AI সহকারী ব্যবহার করতে পারবেন।");
  const token = await getAccessToken();
  const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-ai-assistant`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ question, dashboardContext, mode }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "AI সহকারীর উত্তর পাওয়া যায়নি।");
  return mode === "action" ? (result.actionPlan || null) : (result.answer || "উত্তর পাওয়া যায়নি।");
}
