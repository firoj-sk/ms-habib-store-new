export function installTrackingPixels(settings = {}) {
  if (typeof window === "undefined") return;
  const signature = JSON.stringify(settings);
  if (window.__mshabibPixelSignature === signature) return;
  window.__mshabibPixelSignature = signature;

  if (settings.google_tag_id) {
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(settings.google_tag_id);
      document.head.appendChild(script);
    }
    window.__mshabibGoogleIds = window.__mshabibGoogleIds || [];
    if (!window.__mshabibGoogleIds.includes(settings.google_tag_id)) {
      window.gtag("config", settings.google_tag_id);
      window.__mshabibGoogleIds.push(settings.google_tag_id);
    }
  }

  if (settings.meta_pixel_id) {
    if (!window.fbq) {
      window.fbq = function () {
        window.fbq.callMethod ? window.fbq.callMethod.apply(window.fbq, arguments) : window.fbq.queue.push(arguments);
      };
      window.fbq.queue = [];
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }
    window.__mshabibMetaIds = window.__mshabibMetaIds || [];
    if (!window.__mshabibMetaIds.includes(settings.meta_pixel_id)) {
      window.fbq("init", settings.meta_pixel_id);
      window.__mshabibMetaIds.push(settings.meta_pixel_id);
    }
  }

  if (settings.tiktok_pixel_id) {
    if (!window.ttq) {
      const script = document.createElement("script");
      script.text = "!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var n='https://analytics.tiktok.com/i18n/pixel/events.js';ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=n;var o=d.createElement('script');o.type='text/javascript';o.async=true;o.src=n+'?sdkid='+e+'&lib='+t;var a=d.getElementsByTagName('script')[0];a.parentNode.insertBefore(o,a)}}(window,document,'ttq');";
      document.head.appendChild(script);
    }
    window.__mshabibTikTokIds = window.__mshabibTikTokIds || [];
    if (!window.__mshabibTikTokIds.includes(settings.tiktok_pixel_id)) {
      window.ttq.load(settings.tiktok_pixel_id);
      window.__mshabibTikTokIds.push(settings.tiktok_pixel_id);
    }
  }
}

export function trackStoreEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  const value = Number(params.value || 0);
  const currency = params.currency || "BDT";
  const ecommerce = { ...params, value, currency };
  if (eventName === "PageView") {
    if (window.gtag) window.gtag("event", "page_view", { page_path: params.page_path || window.location.pathname + window.location.search });
    if (window.fbq) window.fbq("track", "PageView");
    if (window.ttq?.page) window.ttq.page();
    return;
  }
  if (eventName === "AddToCart") {
    if (window.gtag) window.gtag("event", "add_to_cart", { currency, value, items: params.items || [] });
    if (window.fbq) window.fbq("track", "AddToCart", { value, currency, content_ids: params.content_ids || [] });
    if (window.ttq?.track) window.ttq.track("AddToCart", { value, currency, content_id: (params.content_ids || [])[0] || "" });
    return;
  }
  if (eventName === "Lead") {
    if (window.gtag) window.gtag("event", "generate_lead", ecommerce);
    if (window.fbq) window.fbq("track", "Lead", { value, currency });
    if (window.ttq?.track) window.ttq.track("SubmitForm", { value, currency });
  }
}
