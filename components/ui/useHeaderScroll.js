import { useEffect, useState } from "react";

// Tells the header if the page is scrolled, and if it should hide.
// It hides while scrolling down and comes back while scrolling up.
export default function useHeaderScroll() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let jumping = false; // moving to a section after a link was clicked
    let timer;

    function endJumpAfter(ms) {
      clearTimeout(timer);
      timer = setTimeout(() => (jumping = false), ms);
    }

    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 10);
      if (jumping) endJumpAfter(150);

      // Always show it near the top, and ignore very small movements
      if (y < 130 || jumping) setHidden(false);
      else if (Math.abs(y - lastY) < 5) return;
      else setHidden(y > lastY);

      lastY = y;
    }

    // Keep the header in place when a link scrolls to a section
    function handleClick(event) {
      if (!event.target.closest('a[href*="#"]')) return;
      jumping = true;
      endJumpAfter(1000);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleClick);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return { scrolled, hidden, showHeader: () => setHidden(false) };
}
