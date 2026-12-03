# Updates in this project copy

- Added 10 bundled resin-inspired SVG illustration previews and a landscape social-share image, fixing missing local product and studio image paths from the original ZIP.
- Added a safe startup migration that changes only old bundled `/products/*.jpg` sample paths in existing database rows to the new `.svg` previews; uploaded `/api/images/` photos are not changed.
- Clearly marks the bundled illustrations as previews so they are not mistaken for photographs of finished products.
- Hides public WhatsApp buttons until `NEXT_PUBLIC_WHATSAPP_NUMBER` is configured and uses email/contact alternatives instead of broken links.
- Improved collection search to include product descriptions and details, and added a reset-all-filters action.
- Added product search to Admin → Products and a dashboard refresh action.
- Expanded Admin → Setup with the free manual WhatsApp workflow and the order-request-only process.
- Updated the README with Pop!_OS/Podman database instructions.
- Kept the checkout as an order request only. No payment gateway or online payment processing was added.
- Added the complete GNU AGPL-3.0 license text, copyright notice, and package SPDX metadata.
- Added visible copyright, no-warranty, AGPL license, and configurable source-code notices to storefront and admin interfaces.
- Added `NEXT_PUBLIC_SOURCE_CODE_URL`; configure it with the public source repository/archive for the exact version before public deployment.
