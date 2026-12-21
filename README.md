# ms-habib-store-new
MS HABIB STORE - New E-commerce Website

A general multi-category marketplace project, starting with agricultural products and expanding to other product categories.


## Current implementation

- React/Vite storefront with responsive category navigation and cart.
- Supabase-backed active product catalogue, customer support messages, and guest checkout.
- Admin-only order dashboard, per-customer return/cancellation counts, order status updates, and Steadfast one-click parcel booking.
- Admin product creation, campaign landing-page creation, and Google/Meta/TikTok pixel settings.
- Admin access is checked against the Supabase Auth app_metadata.role = admin claim. Do not place service-role keys in browser code.

The admin route is opened with /?admin=1. A Supabase Auth user must have the admin app-metadata role to sign in. Steadfast booking is handled by the `steadfast-booking` Supabase Edge Function (JWT required; admin app_metadata role checked). Before live booking, add `STEADFAST_API_KEY` and `STEADFAST_SECRET_KEY` as Supabase Edge Function secrets. Never put these values in GitHub or frontend code. The admin order panel includes a deliberate confirmation before a real parcel is booked. The AI assistant still requires its own model/provider credentials and server-side integration.

- Product gallery supports up to eight photos selected directly from a device gallery; full images are displayed without cropping.
