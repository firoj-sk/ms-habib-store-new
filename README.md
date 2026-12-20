# ms-habib-store-new
MS HABIB STORE - New E-commerce Website

A general multi-category marketplace project, starting with agricultural products and expanding to other product categories.


## Current implementation

- React/Vite storefront with responsive category navigation and cart.
- Supabase-backed active product catalogue, customer support messages, and guest checkout.
- Admin-only order dashboard, per-customer return/cancellation counts, order status updates, and manual courier tracking fields.
- Admin product creation, campaign landing-page creation, and Google/Meta/TikTok pixel settings.
- Admin access is checked against the Supabase Auth app_metadata.role = admin claim. Do not place service-role keys in browser code.

The admin route is opened with /?admin=1. A Supabase Auth user must have the admin app-metadata role to sign in. Third-party courier API automation and the AI assistant still require provider credentials and server-side integration.
