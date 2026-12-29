// Old page addresses and the pages that replaced them
const movedPages = {
  "/about-2": "/about",
  "/why-ts-security-2": "/why-ts-security",
  "/services-2": "/services",
  "/gallery-2": "/gallery",
  "/contact-2": "/contact",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects() {
    return Object.entries(movedPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
