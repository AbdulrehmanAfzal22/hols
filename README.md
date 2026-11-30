# House of Ladies

A local preview of House of Ladies by Sana Zubair and its abaya catalog. The ZIP contains both the Vite source and the built site.

## Open the built preview

Run `node serve.mjs` from this folder, then open http://localhost:4173.

## Edit and rebuild

Run `npm ci` and then `npm run dev` for development or `npm run build` to refresh `dist/`. Product data is in `src/data/uploadedCatalogue.json` and the corresponding images are in `public/assets/catalog/`.

The catalog uses demo prices. Product names and groupings are descriptive labels for the preview. Fabric, sizing, stock and ordering details still need confirmation. The bag, wishlist and newsletter preview use browser storage. Checkout does not collect payment or place orders.

The Best Sellers row is a curated demo selection. The Instagram cards use catalog photos as covers and link to the supplied posts. Inline previews depend on each post’s Instagram embedding settings.
