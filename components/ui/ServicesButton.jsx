import { ChevronDown } from "lucide-react";

// Small arrow that opens the list of services
export default function ServicesButton({ isOpen, onClick }) {
  return (
    <button aria-label="Show services" aria-expanded={isOpen} onClick={onClick} className="p-1">
      <ChevronDown size={18} className={`services-arrow ${isOpen ? "services-arrow-open" : ""}`} />
    </button>
  );
}
