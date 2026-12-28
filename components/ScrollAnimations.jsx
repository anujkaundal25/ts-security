"use client";

import { useEffect } from "react";

// Opens every .open-image and .open-card when it scrolls into view (styles in globals.css)
export default function ScrollAnimations() {
  useEffect(() => {
    const viewObserver = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.dataset.open = "true";
          viewObserver.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    function watchNewItems() {
      const items = document.querySelectorAll(
        ".open-image:not([data-open]), .open-card:not([data-open])",
      );
      items.forEach((item) => viewObserver.observe(item));
    }

    watchNewItems();

    // Also covers items added later: other pages and the gallery filter
    const pageObserver = new MutationObserver(watchNewItems);
    pageObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      viewObserver.disconnect();
      pageObserver.disconnect();
    };
  }, []);

  return null;
}
