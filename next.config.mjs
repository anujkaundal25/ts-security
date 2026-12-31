// Old page addresses and the pages that replaced them
// (public/.htaccess has the same list for Apache hosting)
const movedPages = {
  "/about-2": "/about",
  "/why-ts-security-2": "/why-ts-security",
  "/services-2": "/services",
  "/gallery-2": "/gallery",
  "/contact-2": "/contact",
};

// "npm run export" builds a static site into the out folder.
// Static hosting has no Node.js server, so image resizing, redirects and *.server.js routes are left out.
const isExport = process.env.npm_lifecycle_event === "export";

/** @type {import('next').NextConfig} */
const serverConfig = {
  pageExtensions: ["server.js", "jsx", "js"],
  redirects() {
    return Object.entries(movedPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

/** @type {import('next').NextConfig} */
const exportConfig = {
  output: "export",
  pageExtensions: ["jsx", "js"],
  images: { unoptimized: true },
};

export default isExport ? exportConfig : serverConfig;
